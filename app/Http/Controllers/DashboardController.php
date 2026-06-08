<?php

namespace App\Http\Controllers;

use App\Models\CashShift;
use App\Models\BookingItem;
use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\ClubMapSpot;
use App\Models\ClubMembership;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PlayerClubTransaction;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use App\Models\SupportMessage;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);
        $today = Carbon::today();
        $yesterday = Carbon::yesterday();
        $now = now();

        // ── Stats ──────────────────────────────────────────────────────────
        $totalPcs = ClubMapSpot::where('club_id', $club->id)->count();
        $activePcs = ClubMapSpot::where('club_id', $club->id)->where('status', 'occupied')->count();

        $sessionsToday = ClubMapSession::where('club_id', $club->id)
            ->whereDate('started_at', $today)
            ->count();

        // Revenue from products sold through cashier (performed_by is set).
        $cashierOrderRevenueToday = Order::where('club_id', $club->id)
            ->whereNotNull('performed_by')
            ->where('status', 'completed')
            ->whereDate('created_at', $today)
            ->sum('total_amount');

        // Cashier top-ups are also real revenue for the day.
        $topupRevenueToday = PlayerClubTransaction::where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->whereNotNull('performed_by')
            ->whereDate('created_at', $today)
            ->sum('amount');

        $revenueToday = (float) $cashierOrderRevenueToday + (float) $topupRevenueToday;

        $cashierOrderRevenueYesterday = Order::where('club_id', $club->id)
            ->whereNotNull('performed_by')
            ->where('status', 'completed')
            ->whereDate('created_at', $yesterday)
            ->sum('total_amount');

        $topupRevenueYesterday = PlayerClubTransaction::where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->whereNotNull('performed_by')
            ->whereDate('created_at', $yesterday)
            ->sum('amount');

        $revenueYesterday = (float) $cashierOrderRevenueYesterday + (float) $topupRevenueYesterday;

        $currentShift = CashShift::query()
            ->where('club_id', $club->id)
            ->where('status', 'open')
            ->latest('opened_at')
            ->first();

        $shiftRevenue = 0.0;
        $shiftOpenedAtIso = null;
        $shiftOpenedAt = null;

        if ($currentShift !== null) {
            $shiftOpenedAt = $currentShift->opened_at ?? $currentShift->created_at;
            $shiftOpenedAtIso = $currentShift->opened_at?->toISOString();

            // Tie shift product revenue strictly to the active cash shift.
            $shiftOrderRevenue = Order::where('club_id', $club->id)
                ->where('cash_shift_id', $currentShift->id)
                ->where('status', 'completed')
                ->sum('total_amount');

            $shiftTopupRevenue = PlayerClubTransaction::where('club_id', $club->id)
                ->where('type', 'top_up')
                ->where('direction', 'credit')
                ->whereNotNull('performed_by')
                ->where('created_at', '>=', $shiftOpenedAt)
                ->sum('amount');

            $shiftRevenue = (float) $shiftOrderRevenue + (float) $shiftTopupRevenue;
        }

        $totalMembers = ClubMembership::where('club_id', $club->id)->count();
        $sessionsYesterday = ClubMapSession::where('club_id', $club->id)
            ->whereDate('started_at', $yesterday)
            ->count();

        $occupancyPercent = $totalPcs > 0
            ? round(((float) $activePcs / (float) $totalPcs) * 100, 1)
            : 0.0;

        $growthPercent = static fn (float $current, float $previous): float => $previous > 0.0
            ? round((($current - $previous) / $previous) * 100, 1)
            : ($current > 0.0 ? 100.0 : 0.0);

        $revenueGrowthPercent = $growthPercent((float) $revenueToday, (float) $revenueYesterday);
        $sessionsGrowthPercent = $growthPercent((float) $sessionsToday, (float) $sessionsYesterday);

        $todayOrdersBase = Order::query()
            ->where('club_id', $club->id)
            ->where('status', 'completed')
            ->whereDate('created_at', $today);

        $todayCompletedOrdersCount = (clone $todayOrdersBase)->count();
        $todayCompletedOrdersRevenue = (float) (clone $todayOrdersBase)->sum('total_amount');
        $averageCheckToday = $todayCompletedOrdersCount > 0
            ? round($todayCompletedOrdersRevenue / $todayCompletedOrdersCount, 2)
            : 0.0;

        $hourlyRevenue = array_fill(0, 24, 0.0);

        $todayOrderValues = Order::query()
            ->where('club_id', $club->id)
            ->where('status', 'completed')
            ->whereDate('created_at', $today)
            ->get(['created_at', 'total_amount', 'payment_method']);

        foreach ($todayOrderValues as $orderValue) {
            if ($orderValue->created_at === null) {
                continue;
            }

            $hour = (int) $orderValue->created_at->format('G');
            $hourlyRevenue[$hour] += (float) $orderValue->total_amount;
        }

        $todayTopupValues = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->whereDate('created_at', $today)
            ->get(['created_at', 'amount']);

        foreach ($todayTopupValues as $topupValue) {
            if ($topupValue->created_at === null) {
                continue;
            }

            $hour = (int) $topupValue->created_at->format('G');
            $hourlyRevenue[$hour] += (float) $topupValue->amount;
        }

        $peakHour = 0;
        $peakHourRevenue = 0.0;
        foreach ($hourlyRevenue as $hour => $value) {
            if ($value <= $peakHourRevenue) {
                continue;
            }

            $peakHour = (int) $hour;
            $peakHourRevenue = (float) $value;
        }

        $paymentSplit = [
            'cash' => 0.0,
            'card' => 0.0,
            'online' => 0.0,
            'other' => 0.0,
        ];

        foreach ($todayOrderValues as $orderValue) {
            $method = Str::lower((string) ($orderValue->payment_method ?? 'other'));
            $bucket = match ($method) {
                'cash' => 'cash',
                'card' => 'card',
                'cloudpayments', 'online' => 'online',
                default => 'other',
            };

            $paymentSplit[$bucket] += (float) $orderValue->total_amount;
        }

        $todayTopupsWithMethod = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->whereDate('created_at', $today)
            ->get(['amount', 'meta']);

        foreach ($todayTopupsWithMethod as $topupWithMethod) {
            $method = Str::lower((string) data_get($topupWithMethod->meta, 'method', 'other'));
            $bucket = match ($method) {
                'cash' => 'cash',
                'card' => 'card',
                'cloudpayments', 'online' => 'online',
                default => 'other',
            };

            $paymentSplit[$bucket] += (float) $topupWithMethod->amount;
        }

        $previousShift = CashShift::query()
            ->where('club_id', $club->id)
            ->where('status', 'closed')
            ->when($shiftOpenedAt !== null, fn ($query) => $query->where('closed_at', '<', $shiftOpenedAt))
            ->latest('closed_at')
            ->first();

        $previousShiftRevenue = 0.0;

        if ($previousShift !== null) {
            $prevOpenedAt = $previousShift->opened_at ?? $previousShift->created_at;
            $prevClosedAt = $previousShift->closed_at ?? $previousShift->updated_at;

            $previousShiftOrdersRevenue = Order::query()
                ->where('club_id', $club->id)
                ->where('cash_shift_id', $previousShift->id)
                ->where('status', 'completed')
                ->sum('total_amount');

            $previousShiftTopupsRevenue = PlayerClubTransaction::query()
                ->where('club_id', $club->id)
                ->where('type', 'top_up')
                ->where('direction', 'credit')
                ->whereNotNull('performed_by')
                ->whereBetween('created_at', [$prevOpenedAt, $prevClosedAt])
                ->sum('amount');

            $previousShiftRevenue = (float) $previousShiftOrdersRevenue + (float) $previousShiftTopupsRevenue;
        }

        $shiftGrowthPercent = $growthPercent((float) $shiftRevenue, (float) $previousShiftRevenue);

        $shiftProjection = null;
        if ($shiftOpenedAt !== null) {
            $elapsedMinutes = max(1, $shiftOpenedAt->diffInMinutes($now));
            $plannedShiftMinutes = 12 * 60;
            $runRatePerMinute = $shiftRevenue / $elapsedMinutes;
            $remainingMinutes = max(0, $plannedShiftMinutes - $elapsedMinutes);

            $shiftProjection = [
                'elapsed_minutes' => $elapsedMinutes,
                'progress_percent' => min(100, round(($elapsedMinutes / $plannedShiftMinutes) * 100, 1)),
                'projected_revenue' => round($shiftRevenue + ($runRatePerMinute * $remainingMinutes), 2),
            ];
        }

        $todayOrderIds = (clone $todayOrdersBase)->pluck('id');

        $topItemsToday = OrderItem::query()
            ->selectRaw('product_name, SUM(quantity) as qty, SUM(subtotal) as revenue')
            ->whereIn('order_id', $todayOrderIds)
            ->groupBy('product_name')
            ->orderByDesc('revenue')
            ->limit(8)
            ->get();

        $topProducts = $topItemsToday
            ->reject(fn (OrderItem $item) => Str::contains(Str::lower((string) $item->product_name), ['тариф', 'час', 'session', 'hour']))
            ->take(5)
            ->values()
            ->map(fn (OrderItem $item) => [
                'name' => (string) $item->product_name,
                'qty' => (int) $item->qty,
                'revenue' => (float) $item->revenue,
            ]);

        $topServices = $topItemsToday
            ->filter(fn (OrderItem $item) => Str::contains(Str::lower((string) $item->product_name), ['тариф', 'час', 'session', 'hour']))
            ->take(5)
            ->values()
            ->map(fn (OrderItem $item) => [
                'name' => (string) $item->product_name,
                'qty' => (int) $item->qty,
                'revenue' => (float) $item->revenue,
            ]);

        $vipFreeSpots = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->where('status', 'free')
            ->whereHas('zone', fn ($query) => $query->whereRaw('LOWER(name) LIKE ?', ['%vip%']))
            ->count();

        $recentSpotIds = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->where('started_at', '>=', $now->copy()->subHours(3))
            ->pluck('club_map_spot_id')
            ->filter()
            ->unique()
            ->all();

        $idlePcs = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->where('status', 'free')
            ->when(!empty($recentSpotIds), fn ($query) => $query->whereNotIn('id', $recentSpotIds))
            ->count();

        // ── Active Sessions ───────────────────────────────────────────────
        $activeSessionsCollection = ClubMapSession::with([
            'spot:id,number,zone_id',
            'spot.zone:id,name',
            'startedBy:id,name,phone',
        ])
            ->where('club_id', $club->id)
            ->whereNull('ended_at')
            ->orderBy('started_at')
            ->get();

        $activeBookingUsersBySpot = BookingItem::query()
            ->with(['booking.user:id,name,phone'])
            ->where('club_id', $club->id)
            ->whereIn('club_map_spot_id', $activeSessionsCollection->pluck('club_map_spot_id')->filter()->unique()->all())
            ->whereHas('booking', fn ($query) => $query
                ->where('status', 'active')
                ->where('start_at', '<=', now())
                ->where('end_at', '>', now())
            )
            ->latest('id')
            ->get()
            ->keyBy('club_map_spot_id');

        $activeSessions = $activeSessionsCollection
            ->map(fn (ClubMapSession $s) => [
                'id' => $s->id,
                'pc_number' => $s->spot?->number,
                'zone' => $s->spot?->zone?->name,
                'started_at' => $s->started_at?->toISOString(),
                'is_vip' => Str::contains(Str::lower((string) $s->spot?->zone?->name), 'vip'),
                'player' => $s->startedBy?->name
                    ?? $s->startedBy?->phone
                    ?? $activeBookingUsersBySpot->get($s->club_map_spot_id)?->booking?->user?->name
                    ?? $activeBookingUsersBySpot->get($s->club_map_spot_id)?->booking?->user?->phone,
            ]);

        // ── Recent Orders ─────────────────────────────────────────────────
        $recentOrders = Order::with(['customer:id,name,phone', 'cashier:id,name'])
            ->where('club_id', $club->id)
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (Order $o) => [
                'id' => $o->id,
                'total_amount' => (float) $o->total_amount,
                'payment_method' => $o->payment_method,
                'payment_status' => $o->payment_status,
                'status' => $o->status,
                'customer' => $o->customer?->name ?? $o->customer?->phone,
                'cashier' => $o->cashier?->name,
                'created_at' => $o->created_at?->toISOString(),
            ]);

        // ── Recent Top-ups ───────────────────────────────────────────────
        $recentTopups = PlayerClubTransaction::with(['user:id,name,phone', 'performer:id,name,phone'])
            ->where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (PlayerClubTransaction $t) => [
                'id' => $t->id,
                'amount' => (float) $t->amount,
                'method' => (string) data_get($t->meta, 'method', '—'),
                'player' => $t->user?->name ?? $t->user?->phone,
                'cashier' => $t->performer?->name ?? $t->performer?->phone,
                'created_at' => $t->created_at?->toISOString(),
            ]);

        $recentSupportMessages = SupportMessage::with(['user:id,name,phone'])
            ->where('club_id', $club->id)
            ->whereColumn('sender_id', 'user_id')
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (SupportMessage $message) => [
                'id' => $message->id,
                'user_id' => $message->user_id,
                'user' => $message->user?->name ?? $message->user?->phone ?? 'Пользователь',
                'message' => $message->message,
                'created_at' => $message->created_at?->toISOString(),
            ]);

        // ── Activity Log ─────────────────────────────────────────────────
        $orderEvents = Order::with(['customer:id,name,phone'])
            ->where('club_id', $club->id)
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (Order $o) => [
                'id' => 'order-'.$o->id,
                'type' => 'order',
                'title' => 'Новый заказ #'.$o->id,
                'description' => ($o->customer?->name ?? $o->customer?->phone ?? 'Гость').
                    ' · '.Str::upper((string) ($o->payment_method ?? '—')).
                    ' · '.number_format((float) $o->total_amount, 0, '.', ' ').' ₸',
                'created_at' => $o->created_at?->toISOString(),
                'ts' => $o->created_at?->timestamp ?? 0,
            ]);

        $topupEvents = PlayerClubTransaction::with(['user:id,name,phone', 'performer:id,name,phone'])
            ->where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (PlayerClubTransaction $t) => [
                'id' => 'topup-'.$t->id,
                'type' => 'topup',
                'title' => 'Пополнение баланса',
                'description' => ($t->user?->name ?? $t->user?->phone ?? 'Гость').
                    ' · +'.number_format((float) $t->amount, 0, '.', ' ').' ₸'.
                    ' · кассир: '.($t->performer?->name ?? $t->performer?->phone ?? '—'),
                'created_at' => $t->created_at?->toISOString(),
                'ts' => $t->created_at?->timestamp ?? 0,
            ]);

        $sessionsCollection = ClubMapSession::with(['spot:id,number', 'startedBy:id,name,phone'])
            ->where('club_id', $club->id)
            ->latest('started_at')
            ->limit(10)
            ->get();

        $bookingUsersBySpot = BookingItem::query()
            ->with(['booking.user:id,name,phone'])
            ->where('club_id', $club->id)
            ->whereIn('club_map_spot_id', $sessionsCollection->pluck('club_map_spot_id')->filter()->unique()->all())
            ->get()
            ->keyBy('club_map_spot_id');

        $sessionEvents = $sessionsCollection
            ->map(fn (ClubMapSession $s) => [
                'id' => 'session-'.$s->id,
                'type' => 'session',
                'title' => 'Старт сессии ПК '.($s->spot?->number ?? '—'),
                'description' => $s->startedBy?->name
                    ?? $s->startedBy?->phone
                    ?? $bookingUsersBySpot->get($s->club_map_spot_id)?->booking?->user?->name
                    ?? $bookingUsersBySpot->get($s->club_map_spot_id)?->booking?->user?->phone
                    ?? 'Гость',
                'created_at' => $s->started_at?->toISOString(),
                'ts' => $s->started_at?->timestamp ?? 0,
            ]);

        $activityLog = $orderEvents
            ->concat($topupEvents)
            ->concat($sessionEvents)
            ->sortByDesc('ts')
            ->take(12)
            ->values()
            ->map(fn (array $item) => [
                'id' => $item['id'],
                'type' => $item['type'],
                'title' => $item['title'],
                'description' => $item['description'],
                'created_at' => $item['created_at'],
            ]);

        $avgSessionDurationMinutes = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->whereDate('started_at', $today)
            ->whereNotNull('ended_at')
            ->get(['started_at', 'ended_at'])
            ->avg(function (ClubMapSession $session): float {
                if ($session->started_at === null || $session->ended_at === null) {
                    return 0.0;
                }

                return (float) $session->started_at->diffInMinutes($session->ended_at);
            }) ?? 0.0;

        $mostActivePlayers = ClubMapSession::query()
            ->with(['startedBy:id,name,phone'])
            ->where('club_id', $club->id)
            ->whereDate('started_at', $today)
            ->whereNotNull('started_by_user_id')
            ->get()
            ->groupBy('started_by_user_id')
            ->map(function ($sessions) {
                /** @var ClubMapSession $first */
                $first = $sessions->first();

                return [
                    'name' => $first?->startedBy?->name ?? $first?->startedBy?->phone ?? 'Игрок',
                    'sessions' => $sessions->count(),
                ];
            })
            ->sortByDesc('sessions')
            ->take(5)
            ->values();

        $viewerRole = ClubMembership::query()
            ->where('club_id', $club->id)
            ->where('user_id', $request->user()?->id)
            ->value('role') ?? 'operator';

        return Inertia::render('dashboard', [
            'club' => $club->only(['id', 'name', 'slug']),
            'stats' => [
                'total_pcs' => $totalPcs,
                'active_pcs' => $activePcs,
                'sessions_today' => $sessionsToday,
                'revenue_today' => (float) $revenueToday,
                'revenue_shift' => (float) $shiftRevenue,
                'shift_opened_at' => $shiftOpenedAtIso,
                'total_members' => $totalMembers,
            ],
            'viewer_role' => $viewerRole,
            'analytics' => [
                'revenue_yesterday' => (float) $revenueYesterday,
                'revenue_growth_percent' => $revenueGrowthPercent,
                'sessions_yesterday' => $sessionsYesterday,
                'sessions_growth_percent' => $sessionsGrowthPercent,
                'occupancy_percent' => $occupancyPercent,
                'hourly_revenue' => array_map(fn (float $value) => round($value, 2), $hourlyRevenue),
                'peak_hour' => [
                    'label' => sprintf('%02d:00-%02d:00', $peakHour, ($peakHour + 1) % 24),
                    'revenue' => round($peakHourRevenue, 2),
                ],
                'payment_split' => [
                    'cash' => round((float) $paymentSplit['cash'], 2),
                    'card' => round((float) $paymentSplit['card'], 2),
                    'online' => round((float) $paymentSplit['online'], 2),
                    'other' => round((float) $paymentSplit['other'], 2),
                ],
                'average_check_today' => (float) $averageCheckToday,
                'shift' => [
                    'previous_revenue' => (float) $previousShiftRevenue,
                    'growth_percent' => $shiftGrowthPercent,
                    'projection' => $shiftProjection,
                ],
                'top_products' => $topProducts,
                'top_services' => $topServices,
                'club_load' => [
                    'total_pcs' => $totalPcs,
                    'active_pcs' => $activePcs,
                    'free_pcs' => max(0, $totalPcs - $activePcs),
                    'vip_free_spots' => $vipFreeSpots,
                    'idle_pcs' => $idlePcs,
                    'problematic_pcs' => $activeSessionsCollection
                        ->filter(fn (ClubMapSession $session) => $session->started_at !== null && $session->started_at->diffInHours($now) >= 6)
                        ->count(),
                    'avg_session_duration_minutes' => round((float) $avgSessionDurationMinutes, 1),
                    'most_active_players' => $mostActivePlayers,
                ],
            ],
            'active_sessions' => $activeSessions,
            'recent_orders' => $recentOrders,
            'recent_topups' => $recentTopups,
            'recent_support_messages' => $recentSupportMessages,
            'activity_log' => $activityLog,
        ]);
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        abort_if($currentClub === null, 404);

        $club = Club::query()->findOrFail($currentClub->id);

        $user = $request->user();
        abort_unless(
            $user && $user->clubs()->where('club_id', $club->id)->exists(),
            403
        );

        return $club;
    }
}
