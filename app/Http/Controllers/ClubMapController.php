<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\ClubMapSessionEvent;
use App\Models\ClubMapSpot;
use App\Models\Zone;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ClubMapController extends Controller
{
    public function identifyAgent(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        $data = $request->validate([
            'hostname' => ['nullable', 'string', 'max:255'],
            'ip_address' => ['nullable', 'ip'],
            'mac_address' => ['nullable', 'regex:/^[0-9A-Fa-f]{2}([:-]?[0-9A-Fa-f]{2}){5}$/'],
        ]);

        $assignedSpot = $this->findOrCreateSpotForAgent(
            $club->id,
            $data['hostname'] ?? null,
            $data['ip_address'] ?? null,
            $data['mac_address'] ?? null,
        );

        $spots = $this->buildSpotsPayload($club->id);

        $assignedSpotPayload = null;

        if ($assignedSpot !== null) {
            $matchedSpot = collect($spots)->firstWhere('id', $assignedSpot->id);
            $zoneDisplay = (string) ($matchedSpot['zone_name'] ?? 'Без зоны');

            $assignedSpotPayload = [
                'id' => $assignedSpot->id,
                'pc_number' => $assignedSpot->number,
                'number' => $assignedSpot->number,
                'hostname' => $assignedSpot->hostname,
                'ip_address' => $assignedSpot->ip_address,
                'mac_address' => $assignedSpot->mac_address,
                'zone_name' => $matchedSpot['zone_name'] ?? null,
                'zoneName' => $zoneDisplay,
                'zone' => $zoneDisplay,
            ];
        }

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'assigned_spot' => $assignedSpotPayload,
            'spots' => $spots,
        ]);
    }

    public function apiSpots(Request $request): JsonResponse
    {
        $club = $this->resolveWorkingClub($request);

        $this->closeStaleSessions($club->id);

        $activeSpotIds = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->whereNull('ended_at')
            ->pluck('club_map_spot_id')
            ->all();

        $activeSpotMap = array_fill_keys($activeSpotIds, true);

        $spots = $this->buildSpotsPayload($club->id, $activeSpotMap);

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'spots' => $spots,
            'generated_at' => now()->toISOString(),
        ]);
    }

    public function agentSpots(Request $request): JsonResponse
    {
        $club = $this->resolveAgentClub($request);

        $this->closeStaleSessions($club->id);

        $activeSpotIds = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->whereNull('ended_at')
            ->pluck('club_map_spot_id')
            ->all();

        $activeSpotMap = array_fill_keys($activeSpotIds, true);

        $spots = $this->buildSpotsPayload($club->id, $activeSpotMap);

        return response()->json([
            'club' => $club->only(['id', 'name', 'slug']),
            'spots' => $spots,
            'generated_at' => now()->toISOString(),
        ]);
    }

    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $this->closeStaleSessions($club->id);

        $activeSpotIds = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->whereNull('ended_at')
            ->pluck('club_map_spot_id')
            ->all();

        $activeSpotMap = array_fill_keys($activeSpotIds, true);

        $spots = collect($this->buildSpotsPayload($club->id, $activeSpotMap));

        $sessionHistory = ClubMapSessionEvent::query()
            ->where('club_id', $club->id)
            ->with([
                'spot:id,number',
                'performer:id,name',
            ])
            ->latest('id')
            ->limit(300)
            ->get()
            ->map(fn (ClubMapSessionEvent $event): array => [
                'id' => $event->id,
                'spot_id' => $event->club_map_spot_id,
                'spot_number' => $event->spot?->number,
                'action' => $event->action,
                'performed_by' => $event->performer?->name,
                'created_at' => optional($event->created_at)?->toISOString(),
            ]);

        $zones = Zone::query()
            ->where('club_id', $club->id)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Zone $zone): array => [
                'id' => $zone->id,
                'name' => $zone->name,
            ])
            ->values();

        return Inertia::render('club-map/index', [
            'club' => $club->only(['id', 'name', 'slug']),
            'spots' => $spots,
            'session_history' => $sessionHistory,
            'zones' => $zones,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);

        $nextNumber = (int) ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->max('number') + 1;

        ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'number' => $nextNumber,
            'x' => 40,
            'y' => 40,
            'status' => 'free',
        ]);

        return to_route('club-map.index');
    }

    public function update(Request $request, ClubMapSpot $spot): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        abort_unless($spot->club_id === $club->id, 404);

        $data = $request->validate([
            'x' => ['nullable', 'integer', 'min:0', 'max:10000'],
            'y' => ['nullable', 'integer', 'min:0', 'max:10000'],
            'status' => ['nullable', 'in:free,occupied'],
            'number' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'zone_id' => ['nullable', 'integer'],
            'hostname' => ['nullable', 'string', 'max:255'],
            'ip_address' => ['nullable', 'ip'],
            'mac_address' => ['nullable', 'regex:/^[0-9A-Fa-f]{2}([:-]?[0-9A-Fa-f]{2}){5}$/'],
        ]);

        if ($this->hasZoneColumn() && array_key_exists('zone_id', $data) && $data['zone_id'] !== null) {
            $zoneExistsInClub = Zone::query()
                ->where('club_id', $club->id)
                ->where('id', $data['zone_id'])
                ->exists();

            if (! $zoneExistsInClub) {
                throw ValidationException::withMessages([
                    'zone_id' => 'Zone does not belong to current club.',
                ]);
            }
        }

        $updateData = array_filter([
            'x' => $data['x'] ?? null,
            'y' => $data['y'] ?? null,
            'status' => $data['status'] ?? null,
            'number' => $data['number'] ?? null,
            'hostname' => $data['hostname'] ?? null,
            'ip_address' => $data['ip_address'] ?? null,
            'mac_address' => $data['mac_address'] ?? null,
        ], static fn ($value) => $value !== null);

        if ($this->hasZoneColumn() && array_key_exists('zone_id', $data)) {
            $updateData['zone_id'] = $data['zone_id'];
        }

        $spot->update($updateData);

        if (isset($data['status'])) {
            $this->syncSpotSessionStatus(
                $club->id,
                $spot->id,
                $data['status'],
                $request->user()?->id,
            );
        }

        return to_route('club-map.index');
    }

    public function destroy(Request $request, ClubMapSpot $spot): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        abort_unless($spot->club_id === $club->id, 404);

        $spot->delete();

        return to_route('club-map.index');
    }

    public function action(Request $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);

        $data = $request->validate([
            'spot_ids' => ['required', 'array', 'min:1'],
            'spot_ids.*' => ['required', 'integer'],
            'action' => ['required', 'in:power_on,restart,shutdown'],
        ]);

        $spotIds = array_values(array_unique($data['spot_ids']));

        $spots = ClubMapSpot::query()
            ->where('club_id', $club->id)
            ->whereIn('id', $spotIds)
            ->get();

        abort_unless($spots->count() === count($spotIds), 404);

        $performedByUserId = $request->user()?->id;
        $now = now();

        if ($data['action'] === 'power_on') {
            ClubMapSpot::query()
                ->where('club_id', $club->id)
                ->whereIn('id', $spotIds)
                ->update(['status' => 'occupied']);

            foreach ($spotIds as $spotId) {
                $this->ensureActiveSession($club->id, $spotId, $request->user()?->id);
            }
        }

        if ($data['action'] === 'shutdown') {
            ClubMapSpot::query()
                ->where('club_id', $club->id)
                ->whereIn('id', $spotIds)
                ->update(['status' => 'free']);

            ClubMapSession::query()
                ->where('club_id', $club->id)
                ->whereIn('club_map_spot_id', $spotIds)
                ->whereNull('ended_at')
                ->update([
                    'ended_at' => $now,
                    'ended_by_user_id' => $performedByUserId,
                ]);
        }

        if ($data['action'] === 'restart') {
            ClubMapSpot::query()
                ->where('club_id', $club->id)
                ->whereIn('id', $spotIds)
                ->update(['updated_at' => now()]);

            ClubMapSession::query()
                ->where('club_id', $club->id)
                ->whereIn('club_map_spot_id', $spotIds)
                ->whereNull('ended_at')
                ->update(['last_heartbeat_at' => $now]);
        }

        ClubMapSessionEvent::query()->insert(
            $spots
                ->map(fn (ClubMapSpot $spot): array => [
                    'club_id' => $club->id,
                    'club_map_spot_id' => $spot->id,
                    'performed_by_user_id' => $performedByUserId,
                    'action' => $data['action'],
                    'created_at' => $now,
                    'updated_at' => $now,
                ])
                ->all()
        );

        return to_route('club-map.index');
    }

    public function heartbeat(Request $request, ClubMapSpot $spot): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        abort_unless($spot->club_id === $club->id, 403);

        $data = $request->validate([
            'hostname' => ['nullable', 'string', 'max:255'],
            'ip_address' => ['nullable', 'ip'],
            'mac_address' => ['nullable', 'regex:/^[0-9A-Fa-f]{2}([:-]?[0-9A-Fa-f]{2}){5}$/'],
        ]);

        $now = now();

        $this->ensureActiveSession($club->id, $spot->id, $request->user()?->id);

        ClubMapSession::query()
            ->where('club_id', $club->id)
            ->where('club_map_spot_id', $spot->id)
            ->whereNull('ended_at')
            ->update(['last_heartbeat_at' => $now]);

        $spot->update(array_filter([
            'status' => 'occupied',
            'updated_at' => $now,
            'hostname' => $data['hostname'] ?? null,
            'ip_address' => $data['ip_address'] ?? null,
            'mac_address' => $data['mac_address'] ?? null,
        ], static fn ($value) => $value !== null));

        return response()->json([
            'success' => true,
            'club_id' => $club->id,
            'spot_id' => $spot->id,
            'status' => 'occupied',
            'heartbeat_at' => $now->toISOString(),
        ]);
    }

    public function agentSpotActiveSession(Request $request, ClubMapSpot $spot): JsonResponse
    {
        $club = $this->resolveAgentClub($request);
        abort_unless($spot->club_id === $club->id, 403);

        $this->closeStaleSessions($club->id);

        $now = now();

        /** @var ClubMapSession|null $session */
        $session = ClubMapSession::query()
            ->where('club_id', $club->id)
            ->where('club_map_spot_id', $spot->id)
            ->whereNull('ended_at')
            ->orderByDesc('started_at')
            ->first();

        /** @var Booking|null $activeBooking */
        $activeBooking = Booking::query()
            ->with('tariff:id,name')
            ->where('club_id', $club->id)
            ->where('status', 'active')
            ->where('start_at', '<=', $now)
            ->where('end_at', '>', $now)
            ->whereHas('items', static function ($query) use ($spot): void {
                $query->where('club_map_spot_id', $spot->id);
            })
            ->orderByDesc('start_at')
            ->first();

        if ($session === null && $activeBooking === null) {
            return response()->json([
                'spot' => [
                    'id' => $spot->id,
                    'number' => $spot->number,
                ],
                'status' => null,
                'tariff_name' => null,
                'expires_at' => null,
                'expires_at_local' => null,
                'timezone' => null,
                'source' => null,
            ]);
        }

        $metadata = is_array($session?->metadata) ? $session->metadata : [];
        $activeTariff = isset($metadata['active_tariff']) && is_array($metadata['active_tariff'])
            ? $metadata['active_tariff']
            : null;

        $tariffName = $activeBooking?->tariff?->name
            ?? ($activeTariff['tariff_name'] ?? null);

        $timezone = (string) ($activeBooking?->timezone
            ?? ($activeTariff['timezone'] ?? 'Asia/Almaty'));

        $expiresAt = $activeBooking?->end_at?->copy()->setTimezone($timezone)->toIso8601String()
            ?? ($activeTariff['expires_at'] ?? null);

        $expiresAtLocal = $activeBooking?->end_at_local?->format('Y-m-d H:i:s')
            ?? ($activeTariff['expires_at_local'] ?? null)
            ?? ($activeBooking?->end_at?->copy()->setTimezone($timezone)->format('Y-m-d H:i:s'));

        return response()->json([
            'spot' => [
                'id' => $spot->id,
                'number' => $spot->number,
            ],
            'status' => 'active',
            'tariff_name' => $tariffName,
            'expires_at' => $expiresAt,
            'expires_at_local' => $expiresAtLocal,
            'timezone' => $timezone,
            'source' => $activeBooking !== null ? 'booking' : ($activeTariff !== null ? 'tariff_purchase' : null),
            'booking_id' => $activeBooking?->id,
            'session_id' => $session?->id,
        ]);
    }

    private function ensureActiveSession(int $clubId, int $spotId, ?int $userId): void
    {
        $activeSessionExists = ClubMapSession::query()
            ->where('club_id', $clubId)
            ->where('club_map_spot_id', $spotId)
            ->whereNull('ended_at')
            ->exists();

        if ($activeSessionExists) {
            return;
        }

        $now = now();

        ClubMapSession::query()->create([
            'club_id' => $clubId,
            'club_map_spot_id' => $spotId,
            'started_by_user_id' => $userId,
            'started_at' => $now,
            'last_heartbeat_at' => $now,
        ]);
    }

    private function syncSpotSessionStatus(int $clubId, int $spotId, string $status, ?int $userId): void
    {
        if ($status === 'occupied') {
            $this->ensureActiveSession($clubId, $spotId, $userId);
            return;
        }

        ClubMapSession::query()
            ->where('club_id', $clubId)
            ->where('club_map_spot_id', $spotId)
            ->whereNull('ended_at')
            ->update([
                'ended_at' => now(),
                'ended_by_user_id' => $userId,
            ]);
    }

    private function closeStaleSessions(int $clubId): void
    {
        $threshold = now()->subMinutes(5);

        $staleSessions = ClubMapSession::query()
            ->where('club_id', $clubId)
            ->whereNull('ended_at')
            ->whereNotNull('last_heartbeat_at')
            ->where('last_heartbeat_at', '<', $threshold)
            ->get(['id', 'club_map_spot_id']);

        if ($staleSessions->isEmpty()) {
            return;
        }

        $sessionIds = $staleSessions->pluck('id')->all();
        $spotIds = $staleSessions->pluck('club_map_spot_id')->unique()->values()->all();

        ClubMapSession::query()
            ->whereIn('id', $sessionIds)
            ->update(['ended_at' => now()]);

        ClubMapSpot::query()
            ->where('club_id', $clubId)
            ->whereIn('id', $spotIds)
            ->update(['status' => 'free']);
    }

    private function findOrCreateSpotForAgent(
        int $clubId,
        ?string $hostname,
        ?string $ipAddress,
        ?string $macAddress,
    ): ?ClubMapSpot {
        if ($macAddress === null && $hostname === null && $ipAddress === null) {
            return null;
        }

        $normalizedMac = $macAddress === null ? null : strtoupper(str_replace('-', ':', $macAddress));

        $spot = null;

        if ($normalizedMac !== null) {
            $spot = ClubMapSpot::query()
                ->where('club_id', $clubId)
                ->where('mac_address', $normalizedMac)
                ->first();
        }

        if ($spot === null && $hostname !== null) {
            $spot = ClubMapSpot::query()
                ->where('club_id', $clubId)
                ->where('hostname', $hostname)
                ->first();
        }

        if ($spot === null && $ipAddress !== null) {
            $spot = ClubMapSpot::query()
                ->where('club_id', $clubId)
                ->where('ip_address', $ipAddress)
                ->first();
        }

        if ($spot === null) {
            $nextNumber = (int) ClubMapSpot::query()
                ->where('club_id', $clubId)
                ->max('number') + 1;

            $spot = ClubMapSpot::query()->create([
                'club_id' => $clubId,
                'number' => $nextNumber,
                'hostname' => $hostname,
                'ip_address' => $ipAddress,
                'mac_address' => $normalizedMac,
                'x' => 40,
                'y' => 40,
                'status' => 'free',
            ]);

            return $spot;
        }

        $spot->update(array_filter([
            'hostname' => $hostname,
            'ip_address' => $ipAddress,
            'mac_address' => $normalizedMac,
        ], static fn ($value) => $value !== null));

        return $spot;
    }

    private function resolveAgentClub(Request $request): Club
    {
        /** @var Club|null $club */
        $club = $request->attributes->get('agentClub');

        abort_if($club === null, 401);

        return $club;
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        if ($currentClub !== null) {
            $club = Club::query()->findOrFail($currentClub->id);
        } else {
            if (app()->isProduction()) {
                abort(404);
            }
            $club = $request->user()?->clubs()->first();
            abort_if($club === null, 404);
        }

        $user = $request->user();
        abort_unless(
            $user && $user->clubs()->where('club_id', $club->id)->exists(),
            403
        );

        return $club;
    }

    private function hasZoneColumn(): bool
    {
        return Schema::hasColumn('club_map_spots', 'zone_id');
    }

    /**
     * @param  array<int, bool>  $activeSpotMap
     * @return array<int, array<string, mixed>>
     */
    private function buildSpotsPayload(int $clubId, array $activeSpotMap = []): array
    {
        $hasZoneColumn = $this->hasZoneColumn();

        $query = ClubMapSpot::query()
            ->where('club_id', $clubId)
            ->orderBy('number');

        if ($hasZoneColumn) {
            $query->with('zone:id,name');
        }

        $columns = ['id', 'number', 'hostname', 'ip_address', 'mac_address', 'x', 'y', 'status'];

        if ($hasZoneColumn) {
            $columns[] = 'zone_id';
        }

        return $query->get($columns)
            ->map(function (ClubMapSpot $spot) use ($activeSpotMap, $hasZoneColumn): array {
                $status = isset($activeSpotMap[$spot->id]) ? 'occupied' : 'free';
                $zoneId = $hasZoneColumn ? $spot->zone_id : null;
                $zoneName = $hasZoneColumn ? $spot->zone?->name : null;
                $zoneDisplay = $zoneName ?? 'Без зоны';

                return [
                    'id' => $spot->id,
                    'pc_number' => $spot->number,
                    'number' => $spot->number,
                    'hostname' => $spot->hostname,
                    'ip_address' => $spot->ip_address,
                    'mac_address' => $spot->mac_address,
                    'x' => $spot->x,
                    'y' => $spot->y,
                    'status' => $status,
                    'zone_id' => $zoneId,
                    'zone_name' => $zoneName,
                    'zoneName' => $zoneDisplay,
                    'zone' => $zoneDisplay,
                ];
            })
            ->values()
            ->all();
    }
}
