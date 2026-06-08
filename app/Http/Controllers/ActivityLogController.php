<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\Order;
use App\Models\PlayerClubTransaction;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ActivityLogController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $action = (string) $request->query('action', 'all');
        $allowedActions = ['all', 'order', 'topup', 'session'];
        if (! in_array($action, $allowedActions, true)) {
            $action = 'all';
        }

        $orderEvents = Order::with(['customer:id,name,phone', 'items:id,order_id,product_name,quantity,subtotal'])
            ->where('club_id', $club->id)
            ->latest()
            ->limit(150)
            ->get()
            ->map(fn (Order $o) => [
                'id' => 'order-'.$o->id,
                'type' => 'order',
                'title' => 'Новый заказ #'.$o->id,
                'description' => ($o->customer?->name ?? $o->customer?->phone ?? 'Гость').
                    ' · '.match($o->payment_method) {
                        'cash'    => 'Наличные',
                        'card'    => 'Карта',
                        'balance' => 'Баланс',
                        'mixed'   => 'Смешанный',
                        default   => (string) ($o->payment_method ?? '—'),
                    }.
                    ' · '.number_format((float) $o->total_amount, 0, '.', ' ').' ₸',
                'created_at' => $o->created_at?->toISOString(),
                'ts' => $o->created_at?->timestamp ?? 0,
                'items' => $o->items->map(fn ($item) => [
                    'product_name' => $item->product_name,
                    'quantity' => $item->quantity,
                    'subtotal' => (float) $item->subtotal,
                ])->toArray(),
                'total_amount' => (float) $o->total_amount,
            ]);

        $topupEvents = PlayerClubTransaction::with(['user:id,name,phone', 'performer:id,name,phone'])
            ->where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->latest()
            ->limit(150)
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

        $sessionEvents = ClubMapSession::with(['spot:id,number', 'startedBy:id,name,phone'])
            ->where('club_id', $club->id)
            ->latest('started_at')
            ->limit(150)
            ->get()
            ->map(fn (ClubMapSession $s) => [
                'id' => 'session-'.$s->id,
                'type' => 'session',
                'title' => 'Старт сессии ПК '.($s->spot?->number ?? '—'),
                'description' => $s->startedBy?->name ?? $s->startedBy?->phone ?? 'Гость',
                'created_at' => $s->started_at?->toISOString(),
                'ts' => $s->started_at?->timestamp ?? 0,
            ]);

        $activities = $orderEvents
            ->concat($topupEvents)
            ->concat($sessionEvents)
            ->filter(fn (array $item) => $action === 'all' || $item['type'] === $action)
            ->sortByDesc('ts')
            ->take(200)
            ->values()
            ->map(fn (array $item) => [
                'id' => $item['id'],
                'type' => $item['type'],
                'title' => $item['title'],
                'description' => $item['description'],
                'created_at' => $item['created_at'],
                'items' => $item['items'] ?? null,
                'total_amount' => $item['total_amount'] ?? null,
            ]);

        return Inertia::render('activity-log', [
            'club' => $club->only(['id', 'name', 'slug']),
            'filters' => [
                'action' => $action,
            ],
            'activities' => $activities,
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
