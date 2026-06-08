<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\BookingItem;
use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\ClubMapSpot;
use App\Models\PlayerClubAccount;
use App\Models\PlayerClubTransaction;
use App\Models\Tariff;
use App\Models\User;
use App\Models\Zone;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MobileBookingController extends Controller
{
    public function zones(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $zones = Zone::query()
            ->where('club_id', $club->id)
            ->where('status', 'active')
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'price_per_hour',
                'monitor',
                'mouse',
                'keyboard',
                'processor',
                'video_card',
                'ram',
                'chair',
                'headphones',
                'status',
            ])
            ->map(fn (Zone $zone): array => [
                'id' => $zone->id,
                'name' => $zone->name,
                'price_per_hour' => (float) $zone->price_per_hour,
                'monitor' => $zone->monitor,
                'mouse' => $zone->mouse,
                'keyboard' => $zone->keyboard,
                'processor' => $zone->processor,
                'video_card' => $zone->video_card,
                'ram' => $zone->ram,
                'chair' => $zone->chair,
                'headphones' => $zone->headphones,
                'status' => (string) $zone->status,
            ])
            ->values();

        return response()->json([
            'club' => $this->clubPayload($club),
            'items' => $zones,
            // Backward-compatible shape for clients expecting data.items
            'data' => [
                'items' => $zones,
            ],
        ]);
    }

    public function tariffs(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);
        $account = $this->resolveAccount($club->id, $user->id);

        if ($account === null) {
            return response()->json(['message' => 'Account not found.'], 404);
        }

        $playerDiscount = $account->discount !== null ? (float) $account->discount : null;

        $items = Tariff::query()
            ->where('club_id', $club->id)
            ->where('status', 'active')
            ->with('zone:id,name')
            ->orderBy('name')
            ->get()
            ->map(function (Tariff $tariff) use ($club, $playerDiscount, $account): array {
                $minutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
                $basePrice = $this->baseTariffPrice($tariff, $minutes);
                $discountAllowed = $this->isSubscriptionDiscountAllowed($club, $tariff);
                $effectiveDiscount = ($discountAllowed && $playerDiscount !== null && $playerDiscount > 0) ? $playerDiscount : null;
                $discountAmount = $effectiveDiscount !== null ? round($basePrice * ($effectiveDiscount / 100), 2) : 0.0;
                $finalPrice = round($basePrice - $discountAmount, 2);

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
                    'price_per_hour' => (float) $tariff->price_per_hour,
                    'base_price' => $basePrice,
                    'allow_discount' => (bool) $tariff->allow_discount,
                    'subscription_discount_allowed' => $discountAllowed,
                    'player_discount_percent' => $effectiveDiscount,
                    'discount_amount' => $discountAmount,
                    'final_price' => $finalPrice,
                    'currency' => (string) $account->currency,
                ];
            })
            ->values();

        return response()->json([
            'club' => $this->clubPayload($club),
            'account' => $this->accountPayload($account),
            'payment_rules' => $this->paymentRules($club),
            'items' => $items,
            // Backward-compatible shape for clients expecting data.items
            'data' => [
                'items' => $items,
            ],
        ]);
    }

    public function spots(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $zoneId = $request->query('zone_id') !== null ? (int) $request->query('zone_id') : null;
        $timezone = (string) ($booking->timezone ?: $this->clubTimezone($club));
        $now = now();

        $activeSessions = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->whereNull('ended_at')
            ->get(['club_map_spot_id', 'started_at', 'last_heartbeat_at', 'metadata'])
            ->keyBy('club_map_spot_id');

        $spots = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->when($zoneId !== null, fn ($q) => $q->where('zone_id', $zoneId))
            ->with('zone:id,name')
            ->orderBy('number')
            ->get(['id', 'zone_id', 'number', 'hostname', 'ip_address', 'status', 'x', 'y']);

        $spotIds = $spots->pluck('id')->all();

        $currentBookingsBySpot = DB::table('booking_items')
            ->join('bookings', 'bookings.id', '=', 'booking_items.booking_id')
            ->leftJoin('tariffs', 'tariffs.id', '=', 'bookings.tariff_id')
            ->where('bookings.club_id', $club->id)
            ->whereIn('booking_items.club_map_spot_id', $spotIds)
            ->whereIn('bookings.status', ['confirmed', 'active'])
            ->where('bookings.start_at', '<=', $now)
            ->where('bookings.end_at', '>', $now)
            ->orderBy('bookings.end_at')
            ->get([
                'booking_items.club_map_spot_id',
                'bookings.id as booking_id',
                'bookings.tariff_id',
                'tariffs.name as tariff_name',
                'bookings.start_at',
                'bookings.end_at',
            ])
            ->unique('club_map_spot_id')
            ->keyBy('club_map_spot_id');

        $nextBookingsBySpot = DB::table('booking_items')
            ->join('bookings', 'bookings.id', '=', 'booking_items.booking_id')
            ->leftJoin('tariffs', 'tariffs.id', '=', 'bookings.tariff_id')
            ->where('bookings.club_id', $club->id)
            ->whereIn('booking_items.club_map_spot_id', $spotIds)
            ->whereIn('bookings.status', ['confirmed', 'active'])
            ->where('bookings.start_at', '>', $now)
            ->orderBy('bookings.start_at')
            ->get([
                'booking_items.club_map_spot_id',
                'bookings.id as booking_id',
                'bookings.tariff_id',
                'tariffs.name as tariff_name',
                'bookings.start_at',
                'bookings.end_at',
            ])
            ->unique('club_map_spot_id')
            ->keyBy('club_map_spot_id');

        $spots = $spots->map(function (ClubMapSpot $spot) use ($activeSessions, $currentBookingsBySpot, $nextBookingsBySpot, $timezone): array {
            $activeSession = $activeSessions->get($spot->id);
            $currentBooking = $currentBookingsBySpot->get($spot->id);
            $nextBooking = $nextBookingsBySpot->get($spot->id);
            $currentBookingStartAt = $currentBooking?->start_at !== null ? Carbon::parse($currentBooking->start_at) : null;
            $currentBookingEndAt = $currentBooking?->end_at !== null ? Carbon::parse($currentBooking->end_at) : null;
            $nextBookingStartAt = $nextBooking?->start_at !== null ? Carbon::parse($nextBooking->start_at) : null;
            $nextBookingEndAt = $nextBooking?->end_at !== null ? Carbon::parse($nextBooking->end_at) : null;

            return [
                'id' => $spot->id,
                'number' => $spot->number,
                'zone_id' => $spot->zone_id,
                'zone_name' => $spot->zone?->name,
                'hostname' => $spot->hostname,
                'ip_address' => $spot->ip_address,
                'x' => $spot->x,
                'y' => $spot->y,
                'status' => $activeSession !== null ? 'occupied' : 'free',
                'occupancy' => [
                    'timezone' => $timezone,
                    'occupied_since' => $activeSession?->started_at?->toISOString(),
                    'occupied_since_local' => $activeSession?->started_at?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                    'last_heartbeat_at' => $activeSession?->last_heartbeat_at?->toISOString(),
                    'last_heartbeat_at_local' => $activeSession?->last_heartbeat_at?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                    'current_booking' => $currentBooking !== null ? [
                        'id' => (int) $currentBooking->booking_id,
                        'tariff' => [
                            'id' => (int) $currentBooking->tariff_id,
                            'name' => (string) ($currentBooking->tariff_name ?? ''),
                        ],
                        'start_at' => $currentBookingStartAt?->toISOString(),
                        'start_at_local' => $currentBookingStartAt?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                        'end_at' => $currentBookingEndAt?->toISOString(),
                        'end_at_local' => $currentBookingEndAt?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                    ] : null,
                    'next_booking' => $nextBooking !== null ? [
                        'id' => (int) $nextBooking->booking_id,
                        'tariff' => [
                            'id' => (int) $nextBooking->tariff_id,
                            'name' => (string) ($nextBooking->tariff_name ?? ''),
                        ],
                        'start_at' => $nextBookingStartAt?->toISOString(),
                        'start_at_local' => $nextBookingStartAt?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                        'end_at' => $nextBookingEndAt?->toISOString(),
                        'end_at_local' => $nextBookingEndAt?->setTimezone($timezone)->format('Y-m-d H:i:s'),
                    ] : null,
                ],
            ];
        })
            ->values();

        return response()->json([
            'club' => $this->clubPayload($club),
            'spots' => $spots,
            'data' => ['spots' => $spots],
        ]);
    }

    public function availableSpots(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $data = $request->validate([
            'tariff_id' => ['required', 'integer'],
            'booking_date' => ['required', 'date_format:Y-m-d'],
            'start_at' => ['required', 'regex:/^\d{2}:\d{2}(:\d{2})?$/'],
        ]);

        $tariff = $this->resolveTariff($club->id, (int) $data['tariff_id']);
        if ($tariff === null) {
            return response()->json(['message' => 'Tariff not found.'], 404);
        }

        $timezone = $this->clubTimezone($club);
        $startAt = $this->bookingStartAt($club, (string) $data['booking_date'], (string) $data['start_at']);
        if ($startAt === null) {
            return response()->json(['message' => 'Invalid booking datetime.'], 422);
        }
        if ($startAt->lt(now($timezone))) {
            return response()->json(['message' => 'Booking time must be in the future.'], 422);
        }

        $durationMinutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
        $endAt = $startAt->copy()->addMinutes($durationMinutes);

        $spots = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->when($tariff->zone_id !== null, fn ($query) => $query->where('zone_id', $tariff->zone_id))
            ->whereIn('status', ['free', 'occupied'])
            ->orderBy('number')
            ->get(['id', 'zone_id', 'number', 'status', 'x', 'y']);

        $unavailable = $this->unavailableSpotIds($club->id, $spots->pluck('id')->all(), $startAt, $endAt);

        $spotsPayload = $spots->map(fn (ClubMapSpot $spot): array => [
            'id' => $spot->id,
            'number' => $spot->number,
            'zone_id' => $spot->zone_id,
            'status' => (string) $spot->status,
            'x' => $spot->x,
            'y' => $spot->y,
            'is_available' => ! isset($unavailable[$spot->id]),
        ])->values();

        $periodPayload = [
            'timezone' => $timezone,
            'booking_date' => $startAt->toDateString(),
            'start_at' => $startAt->format('H:i'),
            'end_at' => $endAt->format('H:i'),
            'start_at_local' => $startAt->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'),
            'end_at_local' => $endAt->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'),
            'start_at_iso' => $startAt->toISOString(),
            'end_at_iso' => $endAt->toISOString(),
        ];

        return response()->json([
            'club' => $this->clubPayload($club),
            'tariff' => [
                'id' => $tariff->id,
                'name' => $tariff->name,
                'duration_minutes' => $durationMinutes,
            ],
            'period' => $periodPayload,
            'spots' => $spotsPayload,
            // Backward-compatible shape for clients expecting data.spots
            'data' => [
                'period' => $periodPayload,
                'spots' => $spotsPayload,
            ],
        ]);
    }

    public function preview(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);
        $account = $this->resolveAccount($club->id, $user->id);
        if ($account === null) {
            return response()->json(['message' => 'Account not found.'], 404);
        }

        $data = $this->validateBookingPayload($request);
        $prepared = $this->prepareBookingContext($club, $account, $data);
        if ($prepared instanceof JsonResponse) {
            return $prepared;
        }

        return response()->json($prepared);
    }

    public function store(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);
        $data = $this->validateBookingPayload($request);

        $result = DB::transaction(function () use ($club, $user, $data): array {
            $account = PlayerClubAccount::query()
                ->where('club_id', $club->id)
                ->where('user_id', $user->id)
                ->lockForUpdate()
                ->first();

            if ($account === null) {
                return [
                    'error' => ['message' => 'Account not found.', 'status' => 404],
                ];
            }

            $prepared = $this->prepareBookingContext($club, $account, $data, true);
            if ($prepared instanceof JsonResponse) {
                return [
                    'error' => [
                        'message' => (string) data_get($prepared->getData(true), 'message', 'Booking validation failed.'),
                        'status' => $prepared->getStatusCode(),
                        'details' => $prepared->getData(true),
                    ],
                ];
            }

            if ($prepared['pricing']['main_balance_debited'] > 0) {
                $account->balance = round((float) $account->balance - $prepared['pricing']['main_balance_debited'], 2);
            }
            if ($prepared['pricing']['bonus_balance_debited'] > 0) {
                $account->bonus_balance = round((float) $account->bonus_balance - $prepared['pricing']['bonus_balance_debited'], 2);
            }
            $account->save();

            $booking = Booking::query()->create([
                'club_id' => $club->id,
                'user_id' => $user->id,
                'player_club_account_id' => $account->id,
                'tariff_id' => $prepared['tariff']['id'],
                'booking_code' => $this->generateBookingCode(),
                'status' => 'confirmed',
                'currency' => (string) $account->currency,
                'timezone' => $prepared['period']['timezone'],
                'booking_date' => $prepared['period']['booking_date'],
                'start_at' => $prepared['period']['start_at_iso'],
                'end_at' => $prepared['period']['end_at_iso'],
                'start_at_local' => $prepared['period']['start_at_local'],
                'end_at_local' => $prepared['period']['end_at_local'],
                'duration_minutes' => $prepared['period']['duration_minutes'],
                'spots_count' => count($prepared['spots']),
                'subtotal' => $prepared['pricing']['subtotal'],
                'discount_amount' => $prepared['pricing']['discount_amount'],
                'total' => $prepared['pricing']['total'],
                'main_balance_debited' => $prepared['pricing']['main_balance_debited'],
                'bonus_balance_debited' => $prepared['pricing']['bonus_balance_debited'],
                'meta' => [
                    'spot_ids' => array_column($prepared['spots'], 'id'),
                    'spot_numbers' => array_column($prepared['spots'], 'number'),
                    'requested_bonus_amount' => $prepared['pricing']['requested_bonus_amount'],
                    'bonus_payment_max_percent' => $prepared['pricing']['bonus_payment_max_percent'],
                    'source' => 'mobile_booking',
                ],
            ]);

            $itemRows = [];
            foreach ($prepared['spots'] as $spot) {
                $itemRows[] = [
                    'booking_id' => $booking->id,
                    'club_id' => $club->id,
                    'club_map_spot_id' => $spot['id'],
                    'spot_number' => $spot['number'],
                    'status' => 'confirmed',
                    'price' => $prepared['pricing']['final_price_per_spot'],
                    'meta' => null,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }
            BookingItem::query()->insert($itemRows);

            PlayerClubTransaction::query()->create([
                'account_id' => $account->id,
                'club_id' => $club->id,
                'user_id' => $user->id,
                'type' => 'booking_purchase',
                'direction' => 'debit',
                'amount' => $prepared['pricing']['total'],
                'bonus_amount' => $prepared['pricing']['bonus_balance_debited'],
                'performed_by' => $user->id,
                'meta' => [
                    'booking_id' => $booking->id,
                    'booking_code' => $booking->booking_code,
                    'tariff_id' => $prepared['tariff']['id'],
                    'tariff_name' => $prepared['tariff']['name'],
                    'spot_ids' => array_column($prepared['spots'], 'id'),
                    'spot_numbers' => array_column($prepared['spots'], 'number'),
                    'main_balance_debited' => $prepared['pricing']['main_balance_debited'],
                    'bonus_balance_debited' => $prepared['pricing']['bonus_balance_debited'],
                    'bonus_payment_max_percent' => $prepared['pricing']['bonus_payment_max_percent'],
                    'source' => 'mobile_booking',
                ],
                'reference_type' => 'booking',
                'reference_id' => $booking->id,
            ]);

            $booking->load('items');

            return [
                'booking' => $this->bookingPayload($booking, $club),
                'account' => $this->accountPayload($account->fresh()),
            ];
        });

        if (isset($result['error'])) {
            return response()->json($result['error']['details'] ?? ['message' => $result['error']['message']], (int) $result['error']['status']);
        }

        return response()->json($result, 201);
    }

    public function index(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);

        $bookings = Booking::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->with('items')
            ->latest('start_at')
            ->get();

        $items = $bookings->map(fn (Booking $booking): array => $this->bookingPayload($booking, $club))->values();

        return response()->json([
            'club' => $this->clubPayload($club),
            'items' => $items,
            'data' => [
                'items' => $items,
            ],
        ]);
    }

    public function show(Request $request, int $clubId, Booking $booking): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);

        if ((int) $booking->club_id !== (int) $club->id || (int) $booking->user_id !== (int) $user->id) {
            return response()->json(['message' => 'Booking not found.'], 404);
        }

        $booking->load('items');

        $bookingPayload = $this->bookingPayload($booking, $club);

        return response()->json([
            'booking' => $bookingPayload,
            'data' => [
                'booking' => $bookingPayload,
            ],
        ]);
    }

    public function cancel(Request $request, int $clubId, Booking $booking): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);

        if ((int) $booking->club_id !== (int) $club->id || (int) $booking->user_id !== (int) $user->id) {
            return response()->json(['message' => 'Booking not found.'], 404);
        }

        if ((string) $booking->status !== 'confirmed') {
            return response()->json([
                'message' => 'Only confirmed bookings can be cancelled.',
                'status' => (string) $booking->status,
            ], 422);
        }

        $result = DB::transaction(function () use ($booking, $club, $user): array {
            $account = PlayerClubAccount::query()
                ->where('id', $booking->player_club_account_id)
                ->lockForUpdate()
                ->first();

            if ($account !== null) {
                if ((float) $booking->main_balance_debited > 0) {
                    $account->balance = round((float) $account->balance + (float) $booking->main_balance_debited, 2);
                }
                if ((float) $booking->bonus_balance_debited > 0) {
                    $account->bonus_balance = round((float) $account->bonus_balance + (float) $booking->bonus_balance_debited, 2);
                }
                $account->save();

                PlayerClubTransaction::query()->create([
                    'account_id' => $account->id,
                    'club_id' => $club->id,
                    'user_id' => $user->id,
                    'type' => 'booking_refund',
                    'direction' => 'credit',
                    'amount' => (float) $booking->main_balance_debited,
                    'bonus_amount' => (float) $booking->bonus_balance_debited,
                    'performed_by' => $user->id,
                    'meta' => [
                        'booking_id' => $booking->id,
                        'source' => 'mobile_cancel',
                    ],
                    'reference_type' => 'booking',
                    'reference_id' => $booking->id,
                ]);
            }

            $booking->items()->update(['status' => 'cancelled']);
            $booking->update(['status' => 'cancelled']);
            $booking->load('items');

            return [
                'booking' => $this->bookingPayload($booking, $club),
                'account' => $account !== null ? $this->accountPayload($account->fresh()) : null,
            ];
        });

        return response()->json($result);
    }

    private function validateBookingPayload(Request $request): array
    {
        return $request->validate([
            'tariff_id' => ['required', 'integer'],
            'booking_date' => ['required', 'date_format:Y-m-d'],
            'start_at' => ['required', 'regex:/^\d{2}:\d{2}(:\d{2})?$/'],
            'spot_ids' => ['required', 'array', 'min:1'],
            'spot_ids.*' => ['required', 'integer', 'distinct'],
            'bonus_amount' => ['nullable', 'numeric', 'min:0'],
        ]);
    }

    private function prepareBookingContext(Club $club, PlayerClubAccount $account, array $data, bool $lockSpots = false): array|JsonResponse
    {
        if ((string) $account->status !== 'active') {
            return response()->json(['message' => 'Account is not active.'], 403);
        }

        $tariff = $this->resolveTariff($club->id, (int) $data['tariff_id']);
        if ($tariff === null) {
            return response()->json(['message' => 'Tariff not found.'], 404);
        }

        $timezone = $this->clubTimezone($club);
        $startAt = $this->bookingStartAt($club, (string) $data['booking_date'], (string) $data['start_at']);
        if ($startAt === null) {
            return response()->json(['message' => 'Invalid booking datetime.'], 422);
        }
        if ($startAt->lt(now($timezone))) {
            return response()->json(['message' => 'Booking time must be in the future.'], 422);
        }

        $durationMinutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
        $endAt = $startAt->copy()->addMinutes($durationMinutes);

        $spotQuery = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->whereIn('id', array_values(array_unique(array_map('intval', $data['spot_ids']))));

        if ($lockSpots) {
            $spotQuery->lockForUpdate();
        }

        $spots = $spotQuery->orderBy('number')->get();

        if ($spots->count() !== count(array_unique(array_map('intval', $data['spot_ids'])))) {
            return response()->json(['message' => 'One or more spots were not found.'], 404);
        }

        foreach ($spots as $spot) {
            if ($tariff->zone_id !== null && (int) $spot->zone_id !== (int) $tariff->zone_id) {
                return response()->json([
                    'message' => 'Tariff zone does not match one of the selected spots.',
                    'spot_id' => $spot->id,
                ], 422);
            }
        }

        $unavailable = $this->unavailableSpotIds($club->id, $spots->pluck('id')->all(), $startAt, $endAt);
        if ($unavailable !== []) {
            return response()->json([
                'message' => 'One or more selected spots are no longer available.',
                'spot_ids' => array_keys($unavailable),
            ], 409);
        }

        $pricing = $this->pricingPayload(
            $club,
            $tariff,
            $account,
            $spots->count(),
            array_key_exists('bonus_amount', $data) && $data['bonus_amount'] !== null ? (float) $data['bonus_amount'] : null,
        );

        if (isset($pricing['error'])) {
            return response()->json($pricing['error'], 422);
        }

        return [
            'club' => $this->clubPayload($club),
            'account' => $this->accountPayload($account),
            'payment_rules' => $this->paymentRules($club),
            'tariff' => [
                'id' => $tariff->id,
                'name' => $tariff->name,
                'duration_minutes' => $durationMinutes,
                'duration_value' => (int) $tariff->duration_value,
                'duration_unit' => (string) $tariff->duration_unit,
            ],
            'period' => [
                'timezone' => $timezone,
                'booking_date' => $startAt->toDateString(),
                'start_at' => $startAt->format('H:i'),
                'end_at' => $endAt->format('H:i'),
                'start_at_iso' => $startAt->toISOString(),
                'end_at_iso' => $endAt->toISOString(),
                'start_at_local' => $startAt->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'),
                'end_at_local' => $endAt->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'),
                'duration_minutes' => $durationMinutes,
            ],
            'spots' => $spots->map(fn (ClubMapSpot $spot): array => [
                'id' => $spot->id,
                'number' => $spot->number,
                'zone_id' => $spot->zone_id,
            ])->values()->all(),
            'pricing' => $pricing,
        ];
    }

    private function pricingPayload(Club $club, Tariff $tariff, PlayerClubAccount $account, int $spotsCount, ?float $requestedBonusAmount): array
    {
        $durationMinutes = $this->durationToMinutes((int) $tariff->duration_value, (string) $tariff->duration_unit);
        $basePricePerSpot = $this->baseTariffPrice($tariff, $durationMinutes);
        $discountAllowed = $this->isSubscriptionDiscountAllowed($club, $tariff);
        $discountPercent = ($discountAllowed && $account->discount !== null && (float) $account->discount > 0)
            ? (float) $account->discount
            : null;
        $discountAmountPerSpot = $discountPercent !== null ? round($basePricePerSpot * ($discountPercent / 100), 2) : 0.0;
        $finalPricePerSpot = round($basePricePerSpot - $discountAmountPerSpot, 2);

        $subtotal = round($basePricePerSpot * $spotsCount, 2);
        $discountAmount = round($discountAmountPerSpot * $spotsCount, 2);
        $total = round($finalPricePerSpot * $spotsCount, 2);

        $maxBonusPercent = $this->bonusPaymentMaxPercentForTariff($club);
        $maxBonusAmount = round($total * ($maxBonusPercent / 100), 2);
        $availableBonus = min((float) $account->bonus_balance, $maxBonusAmount);

        if ($requestedBonusAmount !== null) {
            if ($requestedBonusAmount > $maxBonusAmount) {
                return [
                    'error' => [
                        'message' => 'Requested bonus payment exceeds club limit.',
                        'max_bonus_amount' => $maxBonusAmount,
                    ],
                ];
            }

            if ($requestedBonusAmount > (float) $account->bonus_balance) {
                return [
                    'error' => [
                        'message' => 'Requested bonus payment exceeds available bonus balance.',
                        'available_bonus_balance' => (float) $account->bonus_balance,
                    ],
                ];
            }
        }

        $bonusDebit = $requestedBonusAmount !== null ? round($requestedBonusAmount, 2) : round($availableBonus, 2);
        $mainDebit = round($total - $bonusDebit, 2);

        if ((float) $account->balance < $mainDebit) {
            return [
                'error' => [
                    'message' => 'Insufficient balance.',
                    'required_main_balance' => $mainDebit,
                    'available_main_balance' => (float) $account->balance,
                    'available_bonus_balance' => (float) $account->bonus_balance,
                ],
            ];
        }

        return [
            'currency' => (string) $account->currency,
            'spots_count' => $spotsCount,
            'base_price_per_spot' => $basePricePerSpot,
            'discount_percent' => $discountPercent,
            'discount_amount_per_spot' => $discountAmountPerSpot,
            'final_price_per_spot' => $finalPricePerSpot,
            'subtotal' => $subtotal,
            'discount_amount' => $discountAmount,
            'total' => $total,
            'requested_bonus_amount' => $requestedBonusAmount,
            'bonus_payment_max_percent' => $maxBonusPercent,
            'max_bonus_amount' => $maxBonusAmount,
            'bonus_balance_debited' => $bonusDebit,
            'main_balance_debited' => $mainDebit,
            'available_main_balance' => (float) $account->balance,
            'available_bonus_balance' => (float) $account->bonus_balance,
            'remaining_main_balance' => round((float) $account->balance - $mainDebit, 2),
            'remaining_bonus_balance' => round((float) $account->bonus_balance - $bonusDebit, 2),
        ];
    }

    private function resolveClubForMember(Request $request, int $clubId): Club|JsonResponse
    {
        /** @var User $user */
        $user = $this->resolveMobileUser($request);

        /** @var Club|null $club */
        $club = Club::query()->where('id', $clubId)->where('status', 'active')->first();
        if ($club === null) {
            return response()->json(['message' => 'Club not found.'], 404);
        }

        $isMember = DB::table('club_memberships')
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->exists();

        if (! $isMember) {
            return response()->json(['message' => 'User is not a member of this club.'], 403);
        }

        return $club;
    }

    private function resolveMobileUser(Request $request): User
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        return $user;
    }

    private function resolveAccount(int $clubId, int $userId): ?PlayerClubAccount
    {
        return PlayerClubAccount::query()
            ->where('club_id', $clubId)
            ->where('user_id', $userId)
            ->first();
    }

    private function resolveTariff(int $clubId, int $tariffId): ?Tariff
    {
        return Tariff::query()
            ->where('club_id', $clubId)
            ->where('status', 'active')
            ->where('id', $tariffId)
            ->first();
    }

    private function bookingStartAt(Club $club, string $bookingDate, string $startAt): ?Carbon
    {
        $value = trim($startAt);
        $timezone = $this->clubTimezone($club);

        foreach (['Y-m-d H:i:s', 'Y-m-d H:i'] as $format) {
            try {
                return Carbon::createFromFormat($format, $bookingDate.' '.$value, $timezone);
            } catch (\Throwable) {
                // Try next format.
            }
        }

        return null;
    }

    private function unavailableSpotIds(int $clubId, array $spotIds, Carbon $startAt, Carbon $endAt): array
    {
        if ($spotIds === []) {
            return [];
        }

        // DB timestamps are stored/compared in UTC, so normalize booking window first.
        $startAtUtc = $startAt->copy()->utc();
        $endAtUtc = $endAt->copy()->utc();

        $sessionIds = ClubMapSession::query()
            ->where('club_id', $clubId)
            ->whereIn('club_map_spot_id', $spotIds)
            ->where('started_at', '<', $endAtUtc)
            ->where(function ($query) use ($startAtUtc): void {
                $query->whereNull('ended_at')
                    ->orWhere('ended_at', '>', $startAtUtc);
            })
            ->pluck('club_map_spot_id')
            ->all();

        $bookingIds = DB::table('booking_items')
            ->join('bookings', 'bookings.id', '=', 'booking_items.booking_id')
            ->where('bookings.club_id', $clubId)
            ->whereIn('booking_items.club_map_spot_id', $spotIds)
            ->whereIn('bookings.status', ['confirmed', 'active'])
            ->where('bookings.start_at', '<', $endAtUtc)
            ->where('bookings.end_at', '>', $startAtUtc)
            ->pluck('booking_items.club_map_spot_id')
            ->all();

        return array_fill_keys(array_unique(array_merge($sessionIds, $bookingIds)), true);
    }

    private function generateBookingCode(): string
    {
        for ($attempt = 0; $attempt < 20; $attempt++) {
            $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

            $exists = Booking::query()->where('booking_code', $code)->exists();
            if (! $exists) {
                return $code;
            }
        }

        throw new \RuntimeException('Unable to generate unique booking code.');
    }

    private function clubPayload(Club $club): array
    {
        return $club->only(['id', 'name', 'slug']);
    }

    private function accountPayload(PlayerClubAccount $account): array
    {
        return [
            'balance' => (float) $account->balance,
            'bonus_balance' => (float) $account->bonus_balance,
            'discount' => (float) $account->discount,
            'currency' => (string) $account->currency,
            'status' => (string) $account->status,
        ];
    }

    private function paymentRules(Club $club): array
    {
        return [
            'allow_bonus_tariff_payment' => $this->bonusPaymentMaxPercentForTariff($club) > 0,
            'bonus_tariff_payment_max_percent' => $this->bonusPaymentMaxPercentForTariff($club),
        ];
    }

    private function bookingPayload(Booking $booking, Club $club): array
    {
        $timezone = (string) ($booking->timezone ?: $this->clubTimezone($club));

        return [
            'id' => $booking->id,
            'club' => $this->clubPayload($club),
            'booking_code' => (string) $booking->booking_code,
            'status' => (string) $booking->status,
            'currency' => (string) $booking->currency,
            'timezone' => $timezone,
            'booking_date' => optional($booking->booking_date)?->toDateString(),
            'start_at' => optional($booking->start_at)?->toISOString(),
            'end_at' => optional($booking->end_at)?->toISOString(),
            'start_at_local' => $booking->start_at_local?->format('Y-m-d H:i:s')
                ?? optional($booking->start_at)?->setTimezone($timezone)->format('Y-m-d H:i:s'),
            'end_at_local' => $booking->end_at_local?->format('Y-m-d H:i:s')
                ?? optional($booking->end_at)?->setTimezone($timezone)->format('Y-m-d H:i:s'),
            'duration_minutes' => (int) $booking->duration_minutes,
            'spots_count' => (int) $booking->spots_count,
            'subtotal' => (float) $booking->subtotal,
            'discount_amount' => (float) $booking->discount_amount,
            'total' => (float) $booking->total,
            'main_balance_debited' => (float) $booking->main_balance_debited,
            'bonus_balance_debited' => (float) $booking->bonus_balance_debited,
            'spots' => $booking->items->map(fn (BookingItem $item): array => [
                'id' => $item->club_map_spot_id,
                'number' => (int) $item->spot_number,
                'status' => (string) $item->status,
                'price' => (float) $item->price,
            ])->values(),
        ];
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

    private function baseTariffPrice(Tariff $tariff, int $durationMinutes): float
    {
        return round((float) $tariff->price_per_hour, 2);
    }

    private function isSubscriptionDiscountAllowed(Club $club, Tariff $tariff): bool
    {
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty']) ? $settings['loyalty'] : [];

        return (bool) ($loyalty['allow_subscription_discount'] ?? false) && (bool) $tariff->allow_discount;
    }

    private function bonusPaymentMaxPercentForTariff(Club $club): float
    {
        $settings = is_array($club->settings) ? $club->settings : [];

        if (! (bool) ($settings['allow_bonus_tariff_payment'] ?? false)) {
            return 0.0;
        }

        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty']) ? $settings['loyalty'] : [];
        $value = (float) ($settings['bonus_tariff_payment_max_percent']
            ?? $settings['bonus_payment_max_percent']
            ?? $loyalty['bonus_payment_max_percent']
            ?? 100.0);

        return max(0.0, min(100.0, $value));
    }

    private function clubTimezone(Club $club): string
    {
        $settings = is_array($club->settings) ? $club->settings : [];
        $timezone = (string) ($settings['timezone'] ?? 'Asia/Almaty');

        if ($timezone === '' || ! in_array($timezone, timezone_identifiers_list(), true)) {
            return 'Asia/Almaty';
        }

        return $timezone;
    }
}