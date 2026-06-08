<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\StoreZoneRequest;
use App\Http\Requests\Settings\UpdateZoneRequest;
use App\Models\Club;
use App\Models\Zone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ZoneController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $zones = Zone::query()
            ->where('club_id', $club->id)
            ->latest('id')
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
                'created_at',
            ])
            ->map(fn (Zone $zone) => [
                'id' => $zone->id,
                'name' => $zone->name,
                'price_per_hour' => number_format((float) $zone->price_per_hour, 2, '.', ''),
                'monitor' => $zone->monitor,
                'mouse' => $zone->mouse,
                'keyboard' => $zone->keyboard,
                'processor' => $zone->processor,
                'video_card' => $zone->video_card,
                'ram' => $zone->ram,
                'chair' => $zone->chair,
                'headphones' => $zone->headphones,
                'status' => $zone->status,
                'created_at' => optional($zone->created_at)?->toISOString(),
            ]);

        return Inertia::render('settings/zones', [
            'club' => $club->only(['id', 'name', 'slug']),
            'zones' => $zones,
        ]);
    }

    public function store(StoreZoneRequest $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $data = $request->validated();

        $alreadyExists = Zone::query()
            ->where('club_id', $club->id)
            ->whereRaw('LOWER(name) = ?', [mb_strtolower($data['name'])])
            ->exists();

        if ($alreadyExists) {
            throw ValidationException::withMessages([
                'name' => 'Зона с таким названием уже существует.',
            ]);
        }

        Zone::query()->create([
            'club_id' => $club->id,
            'name' => $data['name'],
            'price_per_hour' => $data['price_per_hour'],
            'monitor' => $data['monitor'] ?? null,
            'mouse' => $data['mouse'] ?? null,
            'keyboard' => $data['keyboard'] ?? null,
            'processor' => $data['processor'] ?? null,
            'video_card' => $data['video_card'] ?? null,
            'ram' => $data['ram'] ?? null,
            'chair' => $data['chair'] ?? null,
            'headphones' => $data['headphones'] ?? null,
            'status' => 'active',
        ]);

        return to_route('settings.zones')->with('success', 'Зона добавлена');
    }

    public function update(UpdateZoneRequest $request, Zone $zone): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureZoneBelongsToClub($zone, $club);
        $data = $request->validated();

        $alreadyExists = Zone::query()
            ->where('club_id', $club->id)
            ->where('id', '!=', $zone->id)
            ->whereRaw('LOWER(name) = ?', [mb_strtolower($data['name'])])
            ->exists();

        if ($alreadyExists) {
            throw ValidationException::withMessages([
                'name' => 'Зона с таким названием уже существует.',
            ]);
        }

        $zone->update([
            'name' => $data['name'],
            'price_per_hour' => $data['price_per_hour'],
            'monitor' => $data['monitor'] ?? null,
            'mouse' => $data['mouse'] ?? null,
            'keyboard' => $data['keyboard'] ?? null,
            'processor' => $data['processor'] ?? null,
            'video_card' => $data['video_card'] ?? null,
            'ram' => $data['ram'] ?? null,
            'chair' => $data['chair'] ?? null,
            'headphones' => $data['headphones'] ?? null,
            'status' => $data['status'],
        ]);

        return to_route('settings.zones')->with('success', 'Зона обновлена');
    }

    public function destroy(Request $request, Zone $zone): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureZoneBelongsToClub($zone, $club);

        $zone->delete();

        return to_route('settings.zones')->with('success', 'Зона удалена');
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

    private function ensureZoneBelongsToClub(Zone $zone, Club $club): void
    {
        abort_unless($zone->club_id === $club->id, 404);
    }
}
