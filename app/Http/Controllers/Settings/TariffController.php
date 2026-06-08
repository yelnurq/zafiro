<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\StoreTariffRequest;
use App\Models\Club;
use App\Models\Tariff;
use App\Models\Zone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class TariffController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $tariffs = Tariff::query()
            ->where('club_id', $club->id)
            ->with('zone:id,name')
            ->latest('id')
            ->get()
            ->map(function (Tariff $tariff): array {
                $settings = is_array($tariff->settings) ? $tariff->settings : [];

                return [
                    'id' => $tariff->id,
                    'zone_id' => $tariff->zone_id,
                    'zone' => $tariff->zone?->name,
                    'name' => $tariff->name,
                    'application_scope' => $tariff->application_scope,
                    'payment_mode' => $tariff->payment_mode,
                    'duration_value' => $tariff->duration_value,
                    'duration_unit' => $tariff->duration_unit,
                    'allow_discount' => (bool) $tariff->allow_discount,
                    'color' => $tariff->color,
                    'price_per_hour' => number_format((float) $tariff->price_per_hour, 2, '.', ''),
                    'status' => $tariff->status,
                    'user_roles' => $settings['user_roles'] ?? [],
                    'usage_limit_enabled' => (bool) ($settings['usage_limit_enabled'] ?? false),
                    'usage_limit_value' => $settings['usage_limit_value'] ?? null,
                    'usage_limit_unit' => $settings['usage_limit_unit'] ?? null,
                    'sales_limit_enabled' => (bool) ($settings['sales_limit_enabled'] ?? false),
                    'sales_limit_value' => $settings['sales_limit_value'] ?? null,
                    'validity_start_day' => $settings['validity_start_day'] ?? null,
                    'validity_start_time' => $settings['validity_start_time'] ?? null,
                    'validity_end_day' => $settings['validity_end_day'] ?? null,
                    'validity_end_time' => $settings['validity_end_time'] ?? null,
                    'sale_start_day' => $settings['sale_start_day'] ?? null,
                    'sale_start_time' => $settings['sale_start_time'] ?? null,
                    'sale_end_day' => $settings['sale_end_day'] ?? null,
                    'sale_end_time' => $settings['sale_end_time'] ?? null,
                    'created_at' => optional($tariff->created_at)?->toISOString(),
                ];
            });

        return Inertia::render('settings/tariffs-index', [
            'club' => $club->only(['id', 'name', 'slug']),
            'tariffs' => $tariffs,
        ]);
    }

    public function create(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $zones = Zone::query()
            ->where('club_id', $club->id)
            ->orderBy('name')
            ->get(['id', 'name', 'status']);

        return Inertia::render('settings/tariffs', [
            'club' => $club->only(['id', 'name', 'slug']),
            'zones' => $zones,
        ]);
    }

    public function store(StoreTariffRequest $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $data = $request->validated();
        $zone = $this->resolveZone($club, (int) $data['zone_id']);

        $alreadyExists = Tariff::query()
            ->where('club_id', $club->id)
            ->where('zone_id', $zone->id)
            ->whereRaw('LOWER(name) = ?', [mb_strtolower($data['name'])])
            ->exists();

        if ($alreadyExists) {
            throw ValidationException::withMessages([
                'name' => 'Тариф с таким названием уже есть в выбранной зоне.',
            ]);
        }

        $validityRanges = [];

        if (isset($data['validity_ranges']) && is_array($data['validity_ranges'])) {
            $validityRanges = array_values(array_filter(
                $data['validity_ranges'],
                static fn ($range): bool => is_array($range)
                    && isset($range['start_day'], $range['start_time'], $range['end_day'], $range['end_time'])
            ));
        }

        $firstValidityRange = $validityRanges[0] ?? null;
        $saleRanges = [];

        if (isset($data['sale_ranges']) && is_array($data['sale_ranges'])) {
            $saleRanges = array_values(array_filter(
                $data['sale_ranges'],
                static fn ($range): bool => is_array($range)
                    && isset($range['start_day'], $range['start_time'], $range['end_day'], $range['end_time'])
            ));
        }

        $firstSaleRange = $saleRanges[0] ?? null;

        $settings = [
            'user_roles' => $data['user_roles'] ?? [],
            'usage_limit_enabled' => (bool) ($data['usage_limit_enabled'] ?? false),
            'usage_limit_value' => isset($data['usage_limit_value']) ? (int) $data['usage_limit_value'] : null,
            'usage_limit_unit' => $data['usage_limit_unit'] ?? null,
            'sales_limit_enabled' => (bool) ($data['sales_limit_enabled'] ?? false),
            'sales_limit_value' => isset($data['sales_limit_value']) ? (int) $data['sales_limit_value'] : null,
            'validity_ranges' => $validityRanges,
            'sale_ranges' => $saleRanges,
            'validity_start_day' => $firstValidityRange['start_day'] ?? ($data['validity_start_day'] ?? null),
            'validity_start_time' => $firstValidityRange['start_time'] ?? ($data['validity_start_time'] ?? null),
            'validity_end_day' => $firstValidityRange['end_day'] ?? ($data['validity_end_day'] ?? null),
            'validity_end_time' => $firstValidityRange['end_time'] ?? ($data['validity_end_time'] ?? null),
            'sale_start_day' => $firstSaleRange['start_day'] ?? ($data['sale_start_day'] ?? null),
            'sale_start_time' => $firstSaleRange['start_time'] ?? ($data['sale_start_time'] ?? null),
            'sale_end_day' => $firstSaleRange['end_day'] ?? ($data['sale_end_day'] ?? null),
            'sale_end_time' => $firstSaleRange['end_time'] ?? ($data['sale_end_time'] ?? null),
        ];

        Tariff::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'name' => $data['name'],
            'application_scope' => $data['application_scope'] ?? 'applications',
            'payment_mode' => $data['payment_mode'] ?? 'balance_only',
            'duration_value' => $data['duration_value'],
            'duration_unit' => $data['duration_unit'],
            'allow_discount' => (bool) ($data['allow_discount'] ?? false),
            'color' => $data['color'] ?? null,
            'settings' => $settings,
            'price_per_hour' => $data['price_per_hour'],
            'status' => 'active',
        ]);

        return to_route('settings.tariffs')->with('success', 'Тариф добавлен');
    }

    public function edit(Request $request, Tariff $tariff): Response
    {
        $club = $this->resolveWorkingClub($request);
        abort_unless($tariff->club_id === $club->id, 404);

        $zones = Zone::query()
            ->where('club_id', $club->id)
            ->orderBy('name')
            ->get(['id', 'name', 'status']);

        $settings = is_array($tariff->settings) ? $tariff->settings : [];

        return Inertia::render('settings/tariffs-edit', [
            'club' => $club->only(['id', 'name', 'slug']),
            'zones' => $zones,
            'tariff' => [
                'id' => $tariff->id,
                'zone_id' => (string) $tariff->zone_id,
                'name' => $tariff->name,
                'application_scope' => $tariff->application_scope ?? 'applications',
                'payment_mode' => $tariff->payment_mode ?? 'balance_only',
                'duration_value' => (string) $tariff->duration_value,
                'duration_unit' => $tariff->duration_unit,
                'price_per_hour' => number_format((float) $tariff->price_per_hour, 2, '.', ''),
                'allow_discount' => (bool) $tariff->allow_discount,
                'color' => $tariff->color ?? '#ef4444',
                'status' => $tariff->status ?? 'active',
                'usage_limit_enabled' => (bool) ($settings['usage_limit_enabled'] ?? false),
                'usage_limit_value' => (string) ($settings['usage_limit_value'] ?? ''),
                'usage_limit_unit' => $settings['usage_limit_unit'] ?? 'hours',
                'sales_limit_enabled' => (bool) ($settings['sales_limit_enabled'] ?? false),
                'sales_limit_value' => (string) ($settings['sales_limit_value'] ?? ''),
                'validity_ranges' => $settings['validity_ranges'] ?? [
                    ['start_day' => 'Пн', 'start_time' => '00:00', 'end_day' => 'Вс', 'end_time' => '23:59'],
                ],
                'sale_ranges' => $settings['sale_ranges'] ?? [
                    ['start_day' => 'Пн', 'start_time' => '00:00', 'end_day' => 'Вс', 'end_time' => '23:59'],
                ],
                'validity_start_day' => $settings['validity_start_day'] ?? 'Пн',
                'validity_start_time' => $settings['validity_start_time'] ?? '00:00',
                'validity_end_day' => $settings['validity_end_day'] ?? 'Вс',
                'validity_end_time' => $settings['validity_end_time'] ?? '23:59',
                'sale_start_day' => $settings['sale_start_day'] ?? 'Пн',
                'sale_start_time' => $settings['sale_start_time'] ?? '00:00',
                'sale_end_day' => $settings['sale_end_day'] ?? 'Вс',
                'sale_end_time' => $settings['sale_end_time'] ?? '23:59',
            ],
        ]);
    }

    public function update(Request $request, Tariff $tariff): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        abort_unless($tariff->club_id === $club->id, 404);

        $data = $request->validate([
            'zone_id' => ['required', 'integer', 'exists:zones,id'],
            'application_scope' => ['nullable', 'in:applications,cashier_only'],
            'payment_mode' => ['nullable', 'in:balance_only,any'],
            'name' => ['required', 'string', 'max:255'],
            'duration_value' => ['required', 'integer', 'min:1', 'max:10000'],
            'duration_unit' => ['required', 'in:minutes,hours,days'],
            'price_per_hour' => ['required', 'numeric', 'min:0'],
            'allow_discount' => ['nullable', 'boolean'],
            'color' => ['nullable', 'string', 'max:20'],
            'status' => ['nullable', 'in:active,inactive'],
            'usage_limit_enabled' => ['nullable', 'boolean'],
            'usage_limit_value' => ['nullable', 'integer', 'min:1', 'max:10000'],
            'usage_limit_unit' => ['nullable', 'in:minutes,hours,days'],
            'sales_limit_enabled' => ['nullable', 'boolean'],
            'sales_limit_value' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'validity_ranges' => ['nullable', 'array', 'min:1'],
            'validity_ranges.*.start_day' => ['required_with:validity_ranges', 'string', 'max:10'],
            'validity_ranges.*.start_time' => ['required_with:validity_ranges', 'date_format:H:i'],
            'validity_ranges.*.end_day' => ['required_with:validity_ranges', 'string', 'max:10'],
            'validity_ranges.*.end_time' => ['required_with:validity_ranges', 'date_format:H:i'],
            'validity_start_day' => ['nullable', 'string', 'max:10'],
            'validity_start_time' => ['nullable', 'date_format:H:i'],
            'validity_end_day' => ['nullable', 'string', 'max:10'],
            'validity_end_time' => ['nullable', 'date_format:H:i'],
            'sale_start_day' => ['nullable', 'string', 'max:10'],
            'sale_start_time' => ['nullable', 'date_format:H:i'],
            'sale_end_day' => ['nullable', 'string', 'max:10'],
            'sale_end_time' => ['nullable', 'date_format:H:i'],
            'sale_ranges' => ['nullable', 'array', 'min:1'],
            'sale_ranges.*.start_day' => ['required_with:sale_ranges', 'string', 'max:10'],
            'sale_ranges.*.start_time' => ['required_with:sale_ranges', 'date_format:H:i'],
            'sale_ranges.*.end_day' => ['required_with:sale_ranges', 'string', 'max:10'],
            'sale_ranges.*.end_time' => ['required_with:sale_ranges', 'date_format:H:i'],
        ]);

        $zone = $this->resolveZone($club, (int) $data['zone_id']);

        $alreadyExists = Tariff::query()
            ->where('club_id', $club->id)
            ->where('zone_id', $zone->id)
            ->whereRaw('LOWER(name) = ?', [mb_strtolower($data['name'])])
            ->where('id', '!=', $tariff->id)
            ->exists();

        if ($alreadyExists) {
            throw ValidationException::withMessages([
                'name' => 'Тариф с таким названием уже есть в выбранной зоне.',
            ]);
        }

        $validityRanges = [];

        if (isset($data['validity_ranges']) && is_array($data['validity_ranges'])) {
            $validityRanges = array_values(array_filter(
                $data['validity_ranges'],
                static fn ($range): bool => is_array($range)
                    && isset($range['start_day'], $range['start_time'], $range['end_day'], $range['end_time'])
            ));
        }

        $firstValidityRange = $validityRanges[0] ?? null;
        $saleRanges = [];

        if (isset($data['sale_ranges']) && is_array($data['sale_ranges'])) {
            $saleRanges = array_values(array_filter(
                $data['sale_ranges'],
                static fn ($range): bool => is_array($range)
                    && isset($range['start_day'], $range['start_time'], $range['end_day'], $range['end_time'])
            ));
        }

        $firstSaleRange = $saleRanges[0] ?? null;
        $existingSettings = is_array($tariff->settings) ? $tariff->settings : [];

        $settings = [
            'user_roles' => $existingSettings['user_roles'] ?? [],
            'usage_limit_enabled' => (bool) ($data['usage_limit_enabled'] ?? false),
            'usage_limit_value' => isset($data['usage_limit_value']) ? (int) $data['usage_limit_value'] : null,
            'usage_limit_unit' => $data['usage_limit_unit'] ?? null,
            'sales_limit_enabled' => (bool) ($data['sales_limit_enabled'] ?? false),
            'sales_limit_value' => isset($data['sales_limit_value']) ? (int) $data['sales_limit_value'] : null,
            'validity_ranges' => $validityRanges,
            'sale_ranges' => $saleRanges,
            'validity_start_day' => $firstValidityRange['start_day'] ?? ($data['validity_start_day'] ?? null),
            'validity_start_time' => $firstValidityRange['start_time'] ?? ($data['validity_start_time'] ?? null),
            'validity_end_day' => $firstValidityRange['end_day'] ?? ($data['validity_end_day'] ?? null),
            'validity_end_time' => $firstValidityRange['end_time'] ?? ($data['validity_end_time'] ?? null),
            'sale_start_day' => $firstSaleRange['start_day'] ?? ($data['sale_start_day'] ?? null),
            'sale_start_time' => $firstSaleRange['start_time'] ?? ($data['sale_start_time'] ?? null),
            'sale_end_day' => $firstSaleRange['end_day'] ?? ($data['sale_end_day'] ?? null),
            'sale_end_time' => $firstSaleRange['end_time'] ?? ($data['sale_end_time'] ?? null),
        ];

        $tariff->update([
            'zone_id' => $zone->id,
            'name' => $data['name'],
            'application_scope' => $data['application_scope'] ?? 'applications',
            'payment_mode' => $data['payment_mode'] ?? 'balance_only',
            'duration_value' => $data['duration_value'],
            'duration_unit' => $data['duration_unit'],
            'allow_discount' => (bool) ($data['allow_discount'] ?? false),
            'color' => $data['color'] ?? null,
            'settings' => $settings,
            'price_per_hour' => $data['price_per_hour'],
            'status' => $data['status'] ?? 'active',
        ]);

        return to_route('settings.tariffs')->with('success', 'Тариф обновлён');
    }

    public function destroy(Request $request, Tariff $tariff): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        abort_unless($tariff->club_id === $club->id, 404);

        $tariff->delete();

        return to_route('settings.tariffs')->with('success', 'Тариф удалён');
    }

    private function resolveZone(Club $club, int $zoneId): Zone
    {
        return Zone::query()
            ->where('club_id', $club->id)
            ->findOrFail($zoneId);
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
