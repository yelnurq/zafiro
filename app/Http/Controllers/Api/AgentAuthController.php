<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Club;
use App\Models\ClubMembership;
use App\Models\ClubMapSession;
use App\Models\ClubMapSpot;
use App\Models\News;
use App\Models\PlayerClubAccount;
use App\Models\PlayerClubTransaction;
use App\Models\Product;
use App\Models\SupportMessage;
use App\Models\Tariff;
use App\Models\TariffPurchase;
use App\Models\User;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class AgentAuthController extends Controller
{
    public function clubSettings(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyaltySettings = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        return response()->json([
            'club' => [
                'id' => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
                'currency' => (string) ($settings['currency'] ?? 'KZT'),
                'billing_priority' => (string) ($settings['billing_priority'] ?? $loyaltySettings['billing_priority'] ?? 'bonus_balance'),
                'allow_bonus_tariff_payment' => (bool) ($settings['allow_bonus_tariff_payment'] ?? false),
                'bonus_shop_payment_max_percent' => (float) ($settings['bonus_shop_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? 100.0),
                'bonus_tariff_payment_max_percent' => (float) ($settings['bonus_tariff_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? 100.0),
                'auto_logout_after_minutes' => isset($settings['auto_logout_after_minutes']) ? (int) $settings['auto_logout_after_minutes'] : null,
                'address' => (string) ($settings['address'] ?? ''),
                'logo_url' => isset($settings['logo_path']) && is_string($settings['logo_path'])
                    ? Storage::disk('public')->url($settings['logo_path'])
                    : null,
            ],
        ]);
    }

    public function login(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        $data = $request->validate([
            'login' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        /** @var User|null $user */
        $user = User::query()
            ->where('email', $data['login'])
            ->orWhere('phone', $data['login'])
            ->first();

        if ($user === null || ! Hash::check($data['password'], (string) $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials.',
            ], 401);
        }

        $isMember = DB::table('club_memberships')
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->exists();

        if (! $isMember) {
            return response()->json([
                'message' => 'User is not an active member of this club.',
            ], 403);
        }

        $expiresAt = now()->addHours(12);
        $payload = [
            'uid' => $user->id,
            'cid' => $club->id,
            'iat' => now()->timestamp,
            'exp' => $expiresAt->timestamp,
        ];

        $payloadEncoded = $this->base64UrlEncode((string) json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        $signature = hash_hmac('sha256', $payloadEncoded, $this->signingKey());
        $token = $payloadEncoded.'.'.$signature;

        return response()->json([
            'token_type' => 'Bearer',
            'access_token' => $token,
            'expires_at' => $expiresAt->toISOString(),
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ]);
    }

    public function register(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30', 'unique:users,phone'],
            'password' => ['required', 'string', 'min:6', 'max:255'],
        ]);

        $settings = is_array($club->settings) ? $club->settings : [];
        $currency = (string) ($settings['currency'] ?? 'KZT');

        /** @var User $user */
        $user = DB::transaction(function () use ($club, $data, $currency): User {
            $user = User::query()->create([
                'name' => (string) $data['name'],
                'phone' => (string) $data['phone'],
                'password' => (string) $data['password'],
            ]);

            ClubMembership::query()->updateOrCreate(
                [
                    'club_id' => $club->id,
                    'user_id' => $user->id,
                ],
                [
                    'role' => 'player',
                    'status' => 'active',
                ]
            );

            PlayerClubAccount::query()->updateOrCreate(
                [
                    'club_id' => $club->id,
                    'user_id' => $user->id,
                ],
                [
                    'balance' => 0,
                    'bonus_balance' => 0,
                    'currency' => $currency,
                    'status' => 'active',
                ]
            );

            return $user;
        });

        $expiresAt = now()->addHours(12);
        $payload = [
            'uid' => $user->id,
            'cid' => $club->id,
            'iat' => now()->timestamp,
            'exp' => $expiresAt->timestamp,
        ];

        $payloadEncoded = $this->base64UrlEncode((string) json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        $signature = hash_hmac('sha256', $payloadEncoded, $this->signingKey());
        $token = $payloadEncoded.'.'.$signature;

        return response()->json([
            'token_type' => 'Bearer',
            'access_token' => $token,
            'expires_at' => $expiresAt->toISOString(),
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ], 201);
    }

    public function me(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        /** @var User|null $user */
        $user = $request->attributes->get('agentUser');

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ]);
    }

    public function balance(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        /** @var User|null $user */
        $user = $request->attributes->get('agentUser');

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        /** @var PlayerClubAccount|null $account */
        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        if ($account === null) {
            return response()->json([
                'message' => 'Account not found.',
            ], 404);
        }

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
            ],
            'balance' => (float) $account->balance,
            'bonus_balance' => (float) $account->bonus_balance,
            'currency' => (string) $account->currency,
            'status' => (string) $account->status,
        ]);
    }

    public function tariffs(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        $playerDiscount = ($account && $account->discount !== null) ? (float) $account->discount : null;

        $tariffs = Tariff::query()
            ->where('club_id', $club->id)
            ->where('status', 'active')
            ->with('zone:id,name')
            ->orderBy('name')
            ->get()
            ->map(function (Tariff $tariff) use ($club, $playerDiscount): array {
                $minutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
                $price = (float) $tariff->price_per_hour;
                $discountAllowed = $this->isSubscriptionDiscountAllowed($club, $tariff);
                $effectiveDiscount = ($discountAllowed && $playerDiscount !== null && $playerDiscount > 0) ? $playerDiscount : null;
                $discountAmount = $effectiveDiscount !== null ? round($price * ($effectiveDiscount / 100), 2) : 0.0;
                $finalPrice = round($price - $discountAmount, 2);

                return [
                    'id' => $tariff->id,
                    'name' => $tariff->name,
                    'zone_id' => $tariff->zone_id,
                    'zone' => $tariff->zone?->name,
                    'application_scope' => $tariff->application_scope,
                    'payment_mode' => $tariff->payment_mode,
                    'duration_value' => (int) $tariff->duration_value,
                    'duration_unit' => (string) $tariff->duration_unit,
                    'duration_minutes' => $minutes,
                    'price' => $price,
                    'allow_discount' => (bool) $tariff->allow_discount,
                    'subscription_discount_allowed' => $discountAllowed,
                    'player_discount_percent' => $effectiveDiscount,
                    'discount_amount' => $discountAmount,
                    'final_price' => $finalPrice,
                    'currency' => 'KZT',
                ];
            })
            ->values();

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'discount_percent' => $playerDiscount,
            ],
            'items' => $tariffs,
        ]);
    }

    public function purchaseTariff(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $data = $request->validate([
            'tariff_id' => ['required', 'integer'],
            'spot_id' => ['nullable', 'integer'],
        ]);

        $result = DB::transaction(function () use ($club, $user, $data): array {
            /** @var Tariff|null $tariff */
            $tariff = Tariff::query()
                ->where('club_id', $club->id)
                ->where('status', 'active')
                ->where('id', $data['tariff_id'])
                ->first();

            if ($tariff === null) {
                return [
                    'error' => [
                        'message' => 'Tariff not found.',
                        'status' => 404,
                    ],
                ];
            }

            $spot = null;

            if (isset($data['spot_id']) && $data['spot_id'] !== null) {
                /** @var ClubMapSpot|null $spot */
                $spot = ClubMapSpot::query()
                    ->where('club_id', $club->id)
                    ->where('id', $data['spot_id'])
                    ->first();

                if ($spot === null) {
                    return [
                        'error' => [
                            'message' => 'Spot not found.',
                            'status' => 404,
                        ],
                    ];
                }

                if ((int) $spot->zone_id !== (int) $tariff->zone_id) {
                    return [
                        'error' => [
                            'message' => 'Tariff zone does not match spot zone.',
                            'status' => 422,
                            'tariff_zone_id' => (int) $tariff->zone_id,
                            'spot_zone_id' => $spot->zone_id === null ? null : (int) $spot->zone_id,
                        ],
                    ];
                }
            }

            /** @var PlayerClubAccount|null $account */
            $account = PlayerClubAccount::query()
                ->where('club_id', $club->id)
                ->where('user_id', $user->id)
                ->lockForUpdate()
                ->first();

            if ($account === null) {
                return [
                    'error' => [
                        'message' => 'Account not found.',
                        'status' => 404,
                    ],
                ];
            }

            if ((string) $account->status !== 'active') {
                return [
                    'error' => [
                        'message' => 'Account is not active.',
                        'status' => 403,
                    ],
                ];
            }

            $basePrice = (float) $tariff->price_per_hour;
            $discountAllowed = $this->isSubscriptionDiscountAllowed($club, $tariff);
            $accountDiscount = ($account->discount !== null) ? (float) $account->discount : null;

            $discountAmount = 0.0;

            if ($discountAllowed && $accountDiscount !== null && $accountDiscount > 0) {
                $discountAmount = round($basePrice * ($accountDiscount / 100), 2);
            }

            if ($discountAmount > $basePrice) {
                $discountAmount = $basePrice;
            }

            $price = round($basePrice - $discountAmount, 2);

            $maxBonusPercent = $this->bonusPaymentMaxPercentForTariff($club);
            $maxBonusAmount = round($price * ($maxBonusPercent / 100), 2);
            $bonusDebit = min((float) $account->bonus_balance, $maxBonusAmount);
            $mainDebit = round($price - $bonusDebit, 2);

            if ((float) $account->balance < $mainDebit) {
                return [
                    'error' => [
                        'message' => 'Insufficient balance.',
                        'status' => 422,
                        'required' => $mainDebit,
                        'available' => (float) $account->balance,
                    ],
                ];
            }

            if ($mainDebit > 0) {
                $account->decrement('balance', $mainDebit);
            }
            if ($bonusDebit > 0) {
                $account->decrement('bonus_balance', $bonusDebit);
            }
            $account->refresh();

            $durationMinutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
            $now = now();
            $purchase = TariffPurchase::query()->create([
                'club_id' => $club->id,
                'user_id' => $user->id,
                'tariff_id' => $tariff->id,
                'club_map_spot_id' => $spot?->id,
                'price' => $price,
                'duration_minutes' => $durationMinutes,
                'status' => 'pending',
                'purchased_at' => $now,
                'meta' => [
                    'tariff_name' => $tariff->name,
                    'spot_id' => $spot?->id,
                    'base_price' => $basePrice,
                    'discount_amount' => $discountAmount,
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited' => $bonusDebit,
                    'bonus_payment_max_percent' => $maxBonusPercent,
                    'final_price' => $price,
                ],
            ]);

            PlayerClubTransaction::query()->create([
                'account_id' => $account->id,
                'club_id' => $club->id,
                'user_id' => $user->id,
                'type' => 'tariff_purchase',
                'direction' => 'debit',
                'amount' => $price,
                'performed_by' => $user->id,
                'meta' => [
                    'tariff_id' => $tariff->id,
                    'tariff_name' => $tariff->name,
                    'spot_id' => $spot?->id,
                    'tariff_purchase_id' => $purchase->id,
                    'duration_minutes' => $durationMinutes,
                    'base_price' => $basePrice,
                    'discount_amount' => $discountAmount,
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited' => $bonusDebit,
                    'bonus_payment_max_percent' => $maxBonusPercent,
                    'final_price' => $price,
                    'source' => 'agent_tariff_purchase',
                ],
                'reference_type' => 'tariff',
                'reference_id' => $tariff->id,
            ]);

            return [
                'id' => $purchase->id,
                'purchase' => [
                    'status' => 'pending',
                    'base_price' => $basePrice,
                    'discount_amount' => $discountAmount,
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited' => $bonusDebit,
                    'final_price' => $price,
                ],
            ];
        });

        if (isset($result['error']) && is_array($result['error'])) {
            return response()->json($result['error'], (int) ($result['error']['status'] ?? 422));
        }

        return response()->json($result, 201);
    }

    public function pendingTariffPurchases(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $items = TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'pending')
            ->with(['tariff:id,name,duration_value,duration_unit', 'spot:id,number'])
            ->orderByDesc('id')
            ->get()
            ->map(static fn (TariffPurchase $purchase): array => [
                'id' => $purchase->id,
                'tariff_id' => $purchase->tariff_id,
                'tariff_title' => $purchase->tariff?->name,
                'price' => (float) $purchase->price,
                'currency' => 'KZT',
                'status' => (string) $purchase->status,
            ])
            ->values();

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
            ],
            'items' => $items,
        ]);
    }

    public function activateTariffPurchase(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $data = $request->validate([
            'purchase_id' => ['required', 'integer'],
            'spot_id' => ['required', 'integer'],
        ]);

        $result = DB::transaction(function () use ($club, $user, $data): array {
            /** @var TariffPurchase|null $purchase */
            $purchase = TariffPurchase::query()
                ->where('club_id', $club->id)
                ->where('user_id', $user->id)
                ->where('id', $data['purchase_id'])
                ->lockForUpdate()
                ->first();

            if ($purchase === null) {
                return [
                    'error' => [
                        'message' => 'Tariff purchase not found.',
                        'status' => 404,
                    ],
                ];
            }

            if ((string) $purchase->status !== 'pending') {
                return [
                    'error' => [
                        'message' => 'Tariff purchase is not pending.',
                        'status' => 422,
                    ],
                ];
            }

            /** @var Tariff|null $tariff */
            $tariff = Tariff::query()
                ->where('club_id', $club->id)
                ->where('status', 'active')
                ->where('id', $purchase->tariff_id)
                ->first();

            if ($tariff === null) {
                return [
                    'error' => [
                        'message' => 'Tariff is not available for activation.',
                        'status' => 422,
                    ],
                ];
            }

            /** @var ClubMapSpot|null $spot */
            $spot = ClubMapSpot::query()
                ->where('club_id', $club->id)
                ->where('id', $data['spot_id'])
                ->first();

            if ($spot === null) {
                return [
                    'error' => [
                        'message' => 'Spot not found.',
                        'status' => 404,
                    ],
                ];
            }

            if ((int) $spot->zone_id !== (int) $tariff->zone_id) {
                return [
                    'error' => [
                        'message' => 'Tariff zone does not match spot zone.',
                        'status' => 422,
                        'tariff_zone_id' => (int) $tariff->zone_id,
                        'spot_zone_id' => $spot->zone_id === null ? null : (int) $spot->zone_id,
                    ],
                ];
            }

            $now = now();
            $expiresAt = (clone $now)->addMinutes((int) $purchase->duration_minutes);

            /** @var ClubMapSession|null $session */
            $session = ClubMapSession::query()
                ->where('club_id', $club->id)
                ->where('club_map_spot_id', $spot->id)
                ->whereNull('ended_at')
                ->lockForUpdate()
                ->first();

            if ($session === null) {
                $session = ClubMapSession::query()->create([
                    'club_id' => $club->id,
                    'club_map_spot_id' => $spot->id,
                    'started_by_user_id' => $user->id,
                    'started_at' => $now,
                    'last_heartbeat_at' => $now,
                    'metadata' => [],
                ]);
            }

            $metadata = is_array($session->metadata) ? $session->metadata : [];
            $purchases = isset($metadata['tariff_purchases']) && is_array($metadata['tariff_purchases'])
                ? $metadata['tariff_purchases']
                : [];

            $purchaseRecord = [
                'purchase_id' => $purchase->id,
                'tariff_id' => $tariff->id,
                'tariff_name' => $tariff->name,
                'price' => (float) $purchase->price,
                'duration_minutes' => (int) $purchase->duration_minutes,
                'purchased_at' => $purchase->purchased_at?->toISOString(),
                'activated_at' => $now->toISOString(),
                'expires_at' => $expiresAt->toISOString(),
                'user_id' => $user->id,
                'spot_id' => $spot->id,
            ];

            $purchases[] = $purchaseRecord;
            $metadata['active_tariff'] = $purchaseRecord;
            $metadata['tariff_purchases'] = array_slice($purchases, -20);

            $session->update([
                'started_by_user_id' => $session->started_by_user_id ?? $user->id,
                'last_heartbeat_at' => $now,
                'metadata' => $metadata,
            ]);

            $purchase->update([
                'status' => 'activated',
                'club_map_spot_id' => $spot->id,
                'activated_at' => $now,
                'session_id' => $session->id,
                'session_expires_at' => $expiresAt,
                'expires_at' => $expiresAt,
                'meta' => array_merge(
                    is_array($purchase->meta) ? $purchase->meta : [],
                    ['activated_spot_id' => $spot->id]
                ),
            ]);

            return [
                'purchase' => [
                    'id' => $purchase->id,
                    'status' => 'activated',
                ],
                'session' => [
                    'expires_at' => $expiresAt->toISOString(),
                ],
            ];
        });

        if (isset($result['error']) && is_array($result['error'])) {
            return response()->json($result['error'], (int) ($result['error']['status'] ?? 422));
        }

        return response()->json($result);
    }

    public function activeUserSessions(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);
        $now = now();

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        /** @var ClubMapSession|null $session */
        $session = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->where('started_by_user_id', $user->id)
            ->whereNull('ended_at')
            ->orderByDesc('started_at')
            ->first();

        /** @var Booking|null $activeBooking */
        $activeBooking = Booking::query()
            ->with(['items', 'tariff'])
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->where('start_at', '<=', $now)
            ->where('end_at', '>', $now)
            ->orderByDesc('start_at')
            ->first();

        if ($session === null && $activeBooking !== null) {
            $spotIds = $activeBooking->items
                ->pluck('club_map_spot_id')
                ->filter()
                ->unique()
                ->values()
                ->all();

            if ($spotIds !== []) {
                $session = ClubMapSession::query()
                    ->where('club_id', $club->id)
                    ->whereIn('club_map_spot_id', $spotIds)
                    ->whereNull('ended_at')
                    ->orderByDesc('started_at')
                    ->first();
            }
        }

        if ($session === null) {
            return response()->json([
                'status' => null,
                'tariff_name' => null,
                'expires_at' => null,
            ]);
        }

        $metadata = is_array($session->metadata) ? $session->metadata : [];
        $activeTariff = $metadata['active_tariff'] ?? null;

        $tariffName = $activeTariff['tariff_name']
            ?? $activeBooking?->tariff?->name
            ?? null;

        $timezone = (string) ($activeTariff['timezone']
            ?? $activeBooking?->timezone
            ?? 'Asia/Almaty');

        $expiresAt = $activeBooking?->end_at?->copy()->setTimezone($timezone)->toIso8601String()
            ?? $activeTariff['expires_at']
            ?? null;

        $expiresAtLocal = $activeBooking?->end_at_local?->format('Y-m-d H:i:s')
            ?? $activeTariff['expires_at_local']
            ?? ($activeBooking?->end_at?->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'))
            ?? null;

        return response()->json([
            'status' => 'active',
            'tariff_name' => $tariffName,
            'expires_at' => $expiresAt,
            'expires_at_local' => $expiresAtLocal,
            'timezone' => $timezone,
        ]);
    }

    public function transactionHistory(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $topupsTotal = (float) PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->sum('amount');

        $tariffPurchasesTotal = (float) TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->sum('price');

        $tariffActivationsTotal = (float) TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNotNull('activated_at')
            ->sum('price');

        $topupItems = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->orderByDesc('created_at')
            ->get()
            ->map(static fn (PlayerClubTransaction $transaction): array => [
                'type' => 'deposit',
                'id' => $transaction->id,
                'amount' => (float) $transaction->amount,
                'currency' => 'KZT',
                'status' => 'completed',
                'created_at' => $transaction->created_at?->toISOString(),
                'meta' => [
                    'method' => $transaction->meta['method'] ?? null,
                    'notes' => $transaction->meta['notes'] ?? null,
                ],
            ]);

        $tariffPurchaseItems = TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->with('tariff:id,name')
            ->orderByDesc('purchased_at')
            ->get()
            ->map(static fn (TariffPurchase $purchase): array => [
                'type' => 'tariff_purchase',
                'id' => $purchase->id,
                'purchase_id' => $purchase->id,
                'tariff_id' => $purchase->tariff_id,
                'tariff_title' => $purchase->tariff?->name,
                'amount' => (float) $purchase->price,
                'currency' => 'KZT',
                'description' => 'Покупка тарифа ' . ($purchase->tariff?->name ?? ''),
                'main_balance_debited' => (float) ($purchase->meta['main_balance_debited'] ?? $purchase->price),
                'bonus_balance_debited' => (float) ($purchase->meta['bonus_balance_debited'] ?? 0),
                'status' => (string) $purchase->status,
                'created_at' => $purchase->purchased_at?->toISOString(),
                'meta' => [
                    'tariff_id' => $purchase->tariff_id,
                    'tariff_title' => $purchase->tariff?->name,
                ],
            ]);

        $tariffActivationItems = TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNotNull('activated_at')
            ->with('tariff:id,name')
            ->orderByDesc('activated_at')
            ->get()
            ->map(static fn (TariffPurchase $purchase): array => [
                'type' => 'tariff_activate',
                'id' => $purchase->id,
                'purchase_id' => $purchase->id,
                'session_id' => $purchase->session_id,
                'tariff_id' => $purchase->tariff_id,
                'tariff_title' => $purchase->tariff?->name,
                'amount' => (float) $purchase->price,
                'currency' => 'KZT',
                'status' => 'activated',
                'created_at' => $purchase->activated_at?->toISOString(),
                'expires_at' => $purchase->session_expires_at?->toISOString() ?? $purchase->expires_at?->toISOString(),
                'meta' => [
                    'tariff_id' => $purchase->tariff_id,
                    'tariff_title' => $purchase->tariff?->name,
                    'session_id' => $purchase->session_id,
                    'expires_at' => $purchase->session_expires_at?->toISOString() ?? $purchase->expires_at?->toISOString(),
                ],
            ]);

        $shopTransactions = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'purchase')
            ->where('direction', 'debit')
            ->where('reference_type', 'order')
            ->orderByDesc('created_at')
            ->get();

        $orderIds = $shopTransactions
            ->pluck('reference_id')
            ->filter(static fn ($orderId): bool => $orderId !== null)
            ->map(static fn ($orderId): int => (int) $orderId)
            ->unique()
            ->values();

        $ordersById = Order::query()
            ->whereIn('id', $orderIds)
            ->with('items:id,order_id,product_name,quantity,unit_price')
            ->get()
            ->keyBy('id');

        $shopPurchaseItems = $shopTransactions->map(function (PlayerClubTransaction $transaction) use ($ordersById): array {
            $meta = is_array($transaction->meta) ? $transaction->meta : [];
            $products = [];

            if (isset($meta['items']) && is_array($meta['items'])) {
                $products = array_map(static fn (array $item): array => [
                    'name' => (string) ($item['product_name'] ?? $item['name'] ?? ''),
                    'qty' => (int) ($item['quantity'] ?? $item['qty'] ?? 0),
                    'price' => (float) ($item['unit_price'] ?? $item['price'] ?? 0),
                ], $meta['items']);
            } elseif ($transaction->reference_id !== null) {
                /** @var Order|null $order */
                $order = $ordersById->get((int) $transaction->reference_id);

                if ($order !== null) {
                    $products = $order->items
                        ->map(static fn ($item): array => [
                            'name' => (string) $item->product_name,
                            'qty' => (int) $item->quantity,
                            'price' => (float) $item->unit_price,
                        ])
                        ->values()
                        ->all();
                }
            }

            return [
                'type' => 'shop_purchase',
                'id' => $transaction->id,
                'amount' => (float) $transaction->amount,
                'currency' => 'KZT',
                'description' => 'Куплено в магазине',
                'main_balance_debited' => (float) ($meta['main_balance_debited'] ?? $transaction->amount),
                'bonus_balance_debited' => (float) ($meta['bonus_balance_debited'] ?? 0),
                'status' => 'completed',
                'created_at' => $transaction->created_at?->toISOString(),
                'meta' => [
                    'order_id' => $transaction->reference_id === null ? null : (int) $transaction->reference_id,
                    'products' => array_values(array_filter($products, static fn (array $item): bool => $item['name'] !== '')),
                ],
            ];
        });

        $items = collect()
            ->concat($topupItems)
            ->concat($tariffPurchaseItems)
            ->concat($tariffActivationItems)
            ->concat($shopPurchaseItems)
            ->sortByDesc('created_at')
            ->values();

        return response()->json([
            'summary' => [
                'topups_total' => $topupsTotal,
                'tariff_purchases_total' => $tariffPurchasesTotal,
                'tariff_activations_total' => $tariffActivationsTotal,
                'currency' => 'KZT',
            ],
            'items' => $items,
        ]);
    }

    public function supportSummary(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $lastMessage = SupportMessage::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->first();

        $unreadCount = (int) SupportMessage::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNull('read_at')
            ->where('sender_id', '!=', $user->id)
            ->count();

        return response()->json([
            'unread_count' => $unreadCount,
            'last_message' => $lastMessage?->message,
            'last_message_at' => $lastMessage?->created_at?->toISOString(),
        ]);
    }

    public function supportMessages(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        SupportMessage::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNull('read_at')
            ->where('sender_id', '!=', $user->id)
            ->update(['read_at' => now()]);

        $items = SupportMessage::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->with('sender:id,name')
            ->orderBy('created_at')
            ->get()
            ->map(static fn (SupportMessage $message): array => [
                'id' => $message->id,
                'sender_id' => $message->sender_id,
                'sender_name' => $message->sender?->name,
                'message' => $message->message,
                'is_mine' => (int) $message->sender_id === (int) $user->id,
                'created_at' => $message->created_at?->toISOString(),
                'read_at' => $message->read_at?->toISOString(),
            ])
            ->values();

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
            ],
            'items' => $items,
        ]);
    }

    public function sendSupportMessage(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $data = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $message = SupportMessage::query()->create([
            'club_id' => $club->id,
            'user_id' => $user->id,
            'sender_id' => $user->id,
            'message' => $data['message'],
        ]);

        return response()->json([
            'id' => $message->id,
            'status' => 'sent',
            'created_at' => $message->created_at?->toISOString(),
        ], 201);
    }

    public function shopProducts(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $products = Product::query()
            ->where('club_id', $club->id)
            ->orderBy('name')
            ->get()
            ->map(static fn (Product $product): array => [
                'id' => $product->id,
                'name' => $product->name,
                'category' => $product->category,
                'description' => $product->description,
                'quantity' => (int) $product->quantity,
                'price' => (float) $product->price,
                'image_url' => $product->image_path ? Storage::disk('public')->url($product->image_path) : null,
            ])
            ->values();

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
            ],
            'items' => $products,
        ]);
    }

    public function purchaseShop(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        $user = $this->resolveAgentUser($request);

        if ($user === null) {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        $data = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'spot_id' => ['nullable', 'integer'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $result = DB::transaction(function () use ($club, $user, $data): array {
            /** @var PlayerClubAccount|null $account */
            $account = PlayerClubAccount::query()
                ->where('club_id', $club->id)
                ->where('user_id', $user->id)
                ->lockForUpdate()
                ->first();

            if ($account === null) {
                return [
                    'error' => [
                        'message' => 'Account not found.',
                        'status' => 404,
                    ],
                ];
            }

            if ((string) $account->status !== 'active') {
                return [
                    'error' => [
                        'message' => 'Account is not active.',
                        'status' => 403,
                    ],
                ];
            }

            $total = 0.0;
            $orderItems = [];

            foreach ($data['items'] as $item) {
                /** @var Product|null $product */
                $product = Product::query()
                    ->where('club_id', $club->id)
                    ->where('id', $item['product_id'])
                    ->lockForUpdate()
                    ->first();

                if ($product === null) {
                    return [
                        'error' => [
                            'message' => 'Product not found.',
                            'status' => 404,
                            'product_id' => (int) $item['product_id'],
                        ],
                    ];
                }

                if ((int) $product->quantity < (int) $item['quantity']) {
                    return [
                        'error' => [
                            'message' => 'Insufficient stock.',
                            'status' => 422,
                            'product_id' => $product->id,
                            'available' => (int) $product->quantity,
                            'requested' => (int) $item['quantity'],
                        ],
                    ];
                }

                $unitPrice = (float) $product->price;
                $quantity = (int) $item['quantity'];
                $subtotal = round($unitPrice * $quantity, 2);
                $total = round($total + $subtotal, 2);

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'subtotal' => $subtotal,
                ];

                $product->decrement('quantity', $quantity);
            }

            $maxBonusPercent = $this->bonusPaymentMaxPercent($club);
            $maxBonusAmount = round($total * ($maxBonusPercent / 100), 2);
            $bonusDebit = min((float) $account->bonus_balance, $maxBonusAmount);
            $mainDebit = round($total - $bonusDebit, 2);

            if ((float) $account->balance < $mainDebit) {
                return [
                    'error' => [
                        'message' => 'Insufficient balance.',
                        'status' => 422,
                        'required' => $mainDebit,
                        'available' => (float) $account->balance,
                    ],
                ];
            }

            $order = Order::query()->create([
                'club_id' => $club->id,
                'user_id' => $user->id,
                'total_amount' => $total,
                'payment_method' => 'balance',
                'performed_by' => $user->id,
                'status' => 'completed',
                'notes' => $data['notes'] ?? null,
            ]);

            foreach ($orderItems as $orderItem) {
                $order->items()->create($orderItem);
            }

            if ($mainDebit > 0) {
                $account->decrement('balance', $mainDebit);
            }
            if ($bonusDebit > 0) {
                $account->decrement('bonus_balance', $bonusDebit);
            }
            $account->refresh();

            PlayerClubTransaction::query()->create([
                'account_id' => $account->id,
                'club_id' => $club->id,
                'user_id' => $user->id,
                'type' => 'purchase',
                'direction' => 'debit',
                'amount' => $total,
                'performed_by' => $user->id,
                'meta' => [
                    'order_id' => $order->id,
                    'spot_id' => isset($data['spot_id']) ? (int) $data['spot_id'] : null,
                    'source' => 'agent_shop',
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited' => $bonusDebit,
                    'bonus_payment_max_percent' => $maxBonusPercent,
                    'items' => array_map(static fn (array $line): array => [
                        'product_id' => $line['product_id'],
                        'quantity' => $line['quantity'],
                        'unit_price' => $line['unit_price'],
                        'subtotal' => $line['subtotal'],
                    ], $orderItems),
                ],
                'reference_type' => 'order',
                'reference_id' => $order->id,
            ]);

            return [
                'club' => $club->only(['id', 'name', 'slug']),
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                ],
                'order' => [
                    'id' => $order->id,
                    'total_amount' => (float) $order->total_amount,
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited' => $bonusDebit,
                    'payment_method' => $order->payment_method,
                    'status' => $order->status,
                    'items' => $orderItems,
                ],
                'account' => [
                    'balance' => (float) $account->balance,
                    'bonus_balance' => (float) $account->bonus_balance,
                    'currency' => (string) $account->currency,
                    'status' => (string) $account->status,
                ],
            ];
        });

        if (isset($result['error']) && is_array($result['error'])) {
            return response()->json($result['error'], (int) ($result['error']['status'] ?? 422));
        }

        return response()->json($result, 201);
    }

    public function news(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        $items = News::query()
            ->where('club_id', $club->id)
            ->orderByDesc('created_at')
            ->get(['id', 'title', 'content', 'image_path', 'created_at', 'updated_at'])
            ->map(static fn (News $item): array => [
                'id' => $item->id,
                'title' => $item->title,
                'content' => $item->content,
                'image_url' => $item->image_path ? Storage::disk('public')->url($item->image_path) : null,
                'created_at' => $item->created_at?->toISOString(),
                'updated_at' => $item->updated_at?->toISOString(),
            ])
            ->values();

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'items' => $items,
        ]);
    }

    private function resolveAgentClub(Request $request): Club
    {
        /** @var Club|null $club */
        $club = $request->attributes->get('agentClub');

        if ($club === null) {
            abort(401, 'Invalid agent key.');
        }

        return $club;
    }

    private function resolveAgentUser(Request $request): ?User
    {
        /** @var User|null $user */
        $user = $request->attributes->get('agentUser');

        return $user;
    }

    private function durationToMinutes(int $durationValue, string $durationUnit): int
    {
        $value = max(1, $durationValue);

        return match ($durationUnit) {
            'minutes' => $value,
            'hours' => $value * 60,
            'days' => $value * 24 * 60,
            default => $value * 60,
        };
    }

    private function isSubscriptionDiscountAllowed(Club $club, Tariff $tariff): bool
    {
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        return (bool) ($loyalty['allow_subscription_discount'] ?? false) && (bool) $tariff->allow_discount;
    }

    private function bonusPaymentMaxPercent(Club $club): float
    {
        $settings = is_array($club->settings) ? $club->settings : [];

        if (! (bool) ($settings['allow_bonus_shop_payment'] ?? true)) {
            return 0.0;
        }

        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        $value = (float) ($settings['bonus_shop_payment_max_percent']
            ?? $settings['bonus_payment_max_percent']
            ?? $loyalty['bonus_payment_max_percent']
            ?? 100.0);

        return max(0.0, min(100.0, $value));
    }

    private function bonusPaymentMaxPercentForTariff(Club $club): float
    {
        $settings = is_array($club->settings) ? $club->settings : [];

        if (! (bool) ($settings['allow_bonus_tariff_payment'] ?? false)) {
            return 0.0;
        }

        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        $value = (float) ($settings['bonus_tariff_payment_max_percent']
            ?? $settings['bonus_payment_max_percent']
            ?? $loyalty['bonus_payment_max_percent']
            ?? 100.0);

        return max(0.0, min(100.0, $value));
    }

    private function signingKey(): string
    {
        $key = (string) config('app.key');

        if (str_starts_with($key, 'base64:')) {
            $decoded = base64_decode(substr($key, 7), true);

            if (is_string($decoded) && $decoded !== '') {
                return $decoded;
            }
        }

        return $key;
    }

    private function base64UrlEncode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }
}
