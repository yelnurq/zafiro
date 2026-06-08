<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Models\Club;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class LoyaltySettingsController extends Controller
{
    public function edit(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        return Inertia::render('settings/loyalty', [
            'club' => [
                'id' => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
            ],
            'loyalty' => [
                'show_program_in_shell' => (bool) ($loyalty['show_program_in_shell'] ?? true),
                'promo_codes_mode' => (string) ($loyalty['promo_codes_mode'] ?? 'active'),
                'topup_bonus_mode' => (string) ($loyalty['topup_bonus_mode'] ?? 'fixed_amount'),
                'topup_bonus_ranges' => is_array($loyalty['topup_bonus_ranges'] ?? null) ? $loyalty['topup_bonus_ranges'] : [],
                'topup_bonus_percent' => (string) ($loyalty['topup_bonus_percent'] ?? ''),
                'allow_subscription_discount' => (bool) ($loyalty['allow_subscription_discount'] ?? false),
                'count_subscriptions_for_level' => (bool) ($loyalty['count_subscriptions_for_level'] ?? false),
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $settings = is_array($club->settings) ? $club->settings : [];

        $data = $request->validate([
            'show_program_in_shell' => ['required', 'boolean'],
            'promo_codes_mode' => ['required', Rule::in(['active', 'hidden'])],
            'topup_bonus_mode' => ['required', Rule::in(['fixed_amount', 'percent', 'disabled'])],
            'topup_bonus_ranges' => ['nullable', 'array'],
            'topup_bonus_ranges.*.min_amount' => ['nullable', 'numeric', 'min:0'],
            'topup_bonus_ranges.*.max_amount' => ['nullable', 'numeric', 'min:0'],
            'topup_bonus_ranges.*.bonus_amount' => ['nullable', 'numeric', 'min:0'],
            'topup_bonus_percent' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'allow_subscription_discount' => ['required', 'boolean'],
            'count_subscriptions_for_level' => ['required', 'boolean'],
        ]);

        $settings['loyalty'] = [
            'show_program_in_shell' => (bool) $data['show_program_in_shell'],
            'promo_codes_mode' => (string) $data['promo_codes_mode'],
            'topup_bonus_mode' => (string) $data['topup_bonus_mode'],
            'topup_bonus_ranges' => is_array($data['topup_bonus_ranges'] ?? null) ? $data['topup_bonus_ranges'] : [],
            'topup_bonus_percent' => (string) ($data['topup_bonus_percent'] ?? ''),
            'allow_subscription_discount' => (bool) $data['allow_subscription_discount'],
            'count_subscriptions_for_level' => (bool) $data['count_subscriptions_for_level'],
        ];

        $club->update([
            'settings' => $settings,
        ]);

        return to_route('settings.loyalty')->with('success', 'Настройки лоялности сохранены');
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        if ($currentClub !== null) {
            return Club::query()->findOrFail($currentClub->id);
        }

        return Club::query()->where('status', 'active')->orderBy('id')->firstOrFail();
    }
}
