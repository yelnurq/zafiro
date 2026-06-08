<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ClubSettingsUpdateRequest;
use App\Models\Club;
use App\Models\Zone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ClubSettingsController extends Controller
{
    public function edit(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);
        $settings = is_array($club->settings) ? $club->settings : [];
        $loyaltySettings = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];
        $serviceArchive = $this->serviceArchive();
        $serviceArchiveKeys = array_column($serviceArchive, 'key');

        $serviceKeys = isset($settings['service_keys']) && is_array($settings['service_keys'])
            ? array_values(array_filter(
                $settings['service_keys'],
                static fn (mixed $key): bool => is_string($key) && in_array($key, $serviceArchiveKeys, true)
            ))
            : [];

        $galleryPaths = isset($settings['gallery_paths']) && is_array($settings['gallery_paths'])
            ? array_values(array_filter($settings['gallery_paths'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
            : [];

        $galleryImages = array_map(static fn (string $path): array => [
            'path' => $path,
            'url' => Storage::disk('public')->url($path),
        ], $galleryPaths);

        $averagePricePerHour = Zone::query()
            ->where('club_id', $club->id)
            ->where('status', 'active')
            ->avg('price_per_hour');

        return Inertia::render('settings/club', [
            'club' => [
                'id' => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
                'currency' => (string) ($settings['currency'] ?? 'KZT'),
                'timezone' => (string) ($settings['timezone'] ?? 'Asia/Almaty'),
                'average_price_per_hour' => round((float) ($averagePricePerHour ?? 0), 2),
                'billing_priority' => (string) ($settings['billing_priority'] ?? $loyaltySettings['billing_priority'] ?? 'bonus_balance'),
                'allow_bonus_shop_payment' => (bool) ($settings['allow_bonus_shop_payment'] ?? true),
                'bonus_shop_payment_max_percent' => (string) ($settings['bonus_shop_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? '100'),
                'allow_bonus_tariff_payment' => (bool) ($settings['allow_bonus_tariff_payment'] ?? false),
                'bonus_tariff_payment_max_percent' => (string) ($settings['bonus_tariff_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? '100'),
                'auto_logout_after_minutes' => isset($settings['auto_logout_after_minutes']) ? (int) $settings['auto_logout_after_minutes'] : null,
                'agent_key' => (string) ($settings['agent_key'] ?? Str::lower(Str::random(40))),
                'address' => (string) ($settings['address'] ?? ''),
                'contact_phone' => (string) ($settings['contact_phone'] ?? ''),
                'logo_url' => isset($settings['logo_path']) && is_string($settings['logo_path'])
                    ? Storage::disk('public')->url($settings['logo_path'])
                    : null,
                'gallery_images' => $galleryImages,
                'service_keys' => $serviceKeys,
            ],
            'service_archive' => $serviceArchive,
        ]);
    }

    public function update(ClubSettingsUpdateRequest $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $settings = is_array($club->settings) ? $club->settings : [];

        $data = $request->validated();
        $removeLogo = (bool) ($data['remove_logo'] ?? false);
        $serviceArchive = $this->serviceArchive();
        $serviceArchiveKeys = array_column($serviceArchive, 'key');

        $currentLogoPath = isset($settings['logo_path']) && is_string($settings['logo_path'])
            ? $settings['logo_path']
            : null;

        if ($request->hasFile('logo')) {
            if ($currentLogoPath !== null) {
                Storage::disk('public')->delete($currentLogoPath);
            }

            $settings['logo_path'] = $request->file('logo')->store('clubs/logos', 'public');
        } elseif ($removeLogo && $currentLogoPath !== null) {
            Storage::disk('public')->delete($currentLogoPath);
            unset($settings['logo_path']);
        }

        $currentGalleryPaths = isset($settings['gallery_paths']) && is_array($settings['gallery_paths'])
            ? array_values(array_filter($settings['gallery_paths'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
            : [];

        $removeGalleryPaths = isset($data['remove_gallery_images']) && is_array($data['remove_gallery_images'])
            ? array_values(array_filter($data['remove_gallery_images'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
            : [];

        if ($removeGalleryPaths !== []) {
            foreach ($removeGalleryPaths as $removePath) {
                if (in_array($removePath, $currentGalleryPaths, true)) {
                    Storage::disk('public')->delete($removePath);
                }
            }

            $currentGalleryPaths = array_values(array_filter(
                $currentGalleryPaths,
                static fn (string $path): bool => ! in_array($path, $removeGalleryPaths, true)
            ));
        }

        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $galleryImage) {
                $currentGalleryPaths[] = $galleryImage->store('clubs/gallery', 'public');
            }
        }

        $currentGalleryPaths = array_values(array_unique($currentGalleryPaths));
        if ($currentGalleryPaths === []) {
            unset($settings['gallery_paths']);
        } else {
            $settings['gallery_paths'] = $currentGalleryPaths;
        }

        $settings['currency'] = strtoupper((string) $data['currency']);
        $settings['timezone'] = (string) ($data['timezone'] ?? 'Asia/Almaty');
        $settings['billing_priority'] = (string) $data['billing_priority'];
        $settings['allow_bonus_shop_payment'] = (bool) $data['allow_bonus_shop_payment'];
        $settings['bonus_shop_payment_max_percent'] = (string) $data['bonus_shop_payment_max_percent'];
        $settings['allow_bonus_tariff_payment'] = (bool) $data['allow_bonus_tariff_payment'];
        $settings['bonus_tariff_payment_max_percent'] = (string) $data['bonus_tariff_payment_max_percent'];
        if (isset($data['auto_logout_after_minutes']) && $data['auto_logout_after_minutes'] !== null && $data['auto_logout_after_minutes'] !== '') {
            $settings['auto_logout_after_minutes'] = (int) $data['auto_logout_after_minutes'];
        } else {
            unset($settings['auto_logout_after_minutes']);
        }

        if (isset($settings['loyalty']) && is_array($settings['loyalty'])) {
            unset($settings['loyalty']['billing_priority']);
        }

        $settings['contact_phone'] = isset($data['contact_phone'])
            ? trim((string) $data['contact_phone'])
            : '';

        $serviceKeys = isset($data['services']) && is_array($data['services'])
            ? array_values(array_filter(
                $data['services'],
                static fn (mixed $key): bool => is_string($key) && in_array($key, $serviceArchiveKeys, true)
            ))
            : [];

        $settings['service_keys'] = array_values(array_unique($serviceKeys));

        $club->update([
            'name' => $data['name'],
            'settings' => $settings,
        ]);

        return to_route('settings.club')->with('success', 'Настройки клуба сохранены');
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

    /**
     * @return array<int, array{key: string, name: string, icon: string}>
     */
    private function serviceArchive(): array
    {
        return [
            ['key' => 'wifi', 'name' => 'Wi-Fi', 'icon' => 'Wifi'],
            ['key' => 'ps5', 'name' => 'PlayStation 5', 'icon' => 'Gamepad2'],
            ['key' => 'xbox', 'name' => 'Xbox', 'icon' => 'Gamepad'],
            ['key' => 'vr', 'name' => 'VR зона', 'icon' => 'Glasses'],
            ['key' => 'snacks', 'name' => 'Снеки', 'icon' => 'Popcorn'],
            ['key' => 'coffee', 'name' => 'Кофе-бар', 'icon' => 'Coffee'],
            ['key' => 'streaming', 'name' => 'Стриминг', 'icon' => 'Megaphone'],
            ['key' => 'bootcamp', 'name' => 'Bootcamp', 'icon' => 'Users'],
            ['key' => 'tournaments', 'name' => 'Турниры', 'icon' => 'Trophy'],
            ['key' => 'parking', 'name' => 'Парковка', 'icon' => 'Car'],
            ['key' => 'air', 'name' => 'Кондиционер', 'icon' => 'Wind'],
            ['key' => 'food', 'name' => 'Доставка еды', 'icon' => 'UtensilsCrossed'],
        ];
    }
}
