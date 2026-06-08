<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\PlayerClubAccount;
use App\Models\PlayerClubTransaction;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BalanceController extends Controller
{
    public function topUp(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:0.01|max:9999999',
            'method' => 'required|in:cash,card,transfer',
            'notes' => 'nullable|string|max:500',
        ]);

        $club = $this->resolveWorkingClub($request);

        $result = DB::transaction(function () use ($validated, $club, $user, $request) {
            $account = PlayerClubAccount::firstOrCreate(
                ['club_id' => $club->id, 'user_id' => $user->id],
                ['balance' => 0, 'currency' => 'KZT', 'status' => 'active']
            );

            $amount = (float) $validated['amount'];
            $settings = is_array($club->settings) ? $club->settings : [];
            $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
                ? $settings['loyalty']
                : [];
            $bonusMode = (string) ($loyalty['topup_bonus_mode'] ?? 'disabled');
            $bonusAmount = $this->calculateTopupBonus($club, $amount);
            $balanceCredit = $amount;
            $bonusBalanceCredit = $bonusAmount;

            $creditedTotal = round($balanceCredit + $bonusBalanceCredit, 2);

            $account->increment('balance', $balanceCredit);

            if ($bonusBalanceCredit > 0) {
                $account->increment('bonus_balance', $bonusBalanceCredit);
            }

            PlayerClubTransaction::create([
                'account_id' => $account->id,
                'club_id' => $club->id,
                'user_id' => $user->id,
                'type' => 'top_up',
                'direction' => 'credit',
                'amount' => $amount,
                'bonus_amount' => $bonusAmount,
                'performed_by' => $request->user()->id,
                'meta' => [
                    'method' => $validated['method'],
                    'notes' => $validated['notes'] ?? null,
                    'credited_total' => $creditedTotal,
                    'bonus_applied_to' => 'bonus_balance',
                ],
            ]);

            return [
                'bonus_amount' => $bonusAmount,
                'credited_total' => $creditedTotal,
                'bonus_mode' => $bonusMode,
            ];
        });

        $bonusAmount = (float) ($result['bonus_amount'] ?? 0);
        $creditedTotal = (float) ($result['credited_total'] ?? (float) $validated['amount']);

        if ($bonusAmount > 0) {
            return back()->with(
                'success',
                sprintf('Баланс пополнен на %.2f KZT, бонус %.2f KZT зачислен в бонусный баланс (итого %.2f KZT).', (float) $validated['amount'], $bonusAmount, $creditedTotal)
            );
        }

        return back()->with('success', 'Баланс успешно пополнен');
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        if ($currentClub !== null) {
            return $currentClub;
        }

        return Club::query()->where('status', 'active')->orderBy('id')->firstOrFail();
    }

    private function calculateTopupBonus(Club $club, float $amount): float
    {
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        $mode = (string) ($loyalty['topup_bonus_mode'] ?? 'disabled');

        if ($mode === 'percent') {
            $percent = (float) ($loyalty['topup_bonus_percent'] ?? 0);

            if ($percent <= 0) {
                return 0.0;
            }

            return round($amount * ($percent / 100), 2);
        }

        if ($mode === 'fixed_amount') {
            $ranges = $loyalty['topup_bonus_ranges'] ?? [];

            if (! is_array($ranges)) {
                $ranges = [];
            }

            foreach ($ranges as $range) {
                if (! is_array($range)) {
                    continue;
                }

                $minAmount = $this->toFloatOrNull($range['min_amount'] ?? null);
                $maxAmount = $this->toFloatOrNull($range['max_amount'] ?? null);
                $bonusAmount = $this->toFloatOrNull($range['bonus_amount'] ?? null) ?? 0.0;

                if ($minAmount === null) {
                    continue;
                }

                $matchesMin = $amount >= $minAmount;
                $matchesMax = $maxAmount === null || $amount <= $maxAmount;

                if ($matchesMin && $matchesMax && $bonusAmount > 0) {
                    return round($bonusAmount, 2);
                }
            }

            $legacyFixedAmount = $this->toFloatOrNull($loyalty['topup_bonus_fixed_amount'] ?? null);

            if ($legacyFixedAmount !== null && $legacyFixedAmount > 0) {
                return round($legacyFixedAmount, 2);
            }

            $legacyFixedAmounts = $loyalty['topup_bonus_fixed_amounts'] ?? null;

            if (is_array($legacyFixedAmounts)) {
                foreach ($legacyFixedAmounts as $value) {
                    $parsed = $this->toFloatOrNull($value);

                    if ($parsed !== null && $parsed > 0) {
                        return round($parsed, 2);
                    }
                }
            }
        }

        return 0.0;
    }

    private function toFloatOrNull(mixed $value): ?float
    {
        if ($value === null || $value === '') {
            return null;
        }

        if (is_string($value)) {
            $normalized = str_replace([',', ' '], '', $value);

            if ($normalized === '' || ! is_numeric($normalized)) {
                return null;
            }

            return (float) $normalized;
        }

        if (! is_numeric($value)) {
            return null;
        }

        return (float) $value;
    }
}
