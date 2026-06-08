<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Club;
use App\Models\Zone;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PublicClubSettingsController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        /** @var Club|null $club */
        $club = $request->attributes->get('currentClub');

        abort_if($club === null, 404);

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

        $services = array_values(array_filter(
            $serviceArchive,
            static fn (array $service): bool => in_array($service['key'], $serviceKeys, true)
        ));

        $galleryPaths = isset($settings['gallery_paths']) && is_array($settings['gallery_paths'])
            ? array_values(array_filter($settings['gallery_paths'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
            : [];

        $galleryImages = array_map(
            static fn (string $path): string => Storage::disk('public')->url($path),
            $galleryPaths
        );

        return response()->json([
            'club' => [
                'id' => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
                'currency' => (string) ($settings['currency'] ?? 'KZT'),
                'timezone' => (string) ($settings['timezone'] ?? 'Asia/Almaty'),
                'average_price_per_hour' => $this->averagePricePerHour($club->id),
                'billing_priority' => (string) ($settings['billing_priority'] ?? $loyaltySettings['billing_priority'] ?? 'bonus_balance'),
                'allow_bonus_shop_payment' => (bool) ($settings['allow_bonus_shop_payment'] ?? true),
                'bonus_shop_payment_max_percent' => (float) ($settings['bonus_shop_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? 100.0),
                'allow_bonus_tariff_payment' => (bool) ($settings['allow_bonus_tariff_payment'] ?? false),
                'bonus_tariff_payment_max_percent' => (float) ($settings['bonus_tariff_payment_max_percent'] ?? $settings['bonus_payment_max_percent'] ?? $loyaltySettings['bonus_payment_max_percent'] ?? 100.0),
                'auto_logout_after_minutes' => isset($settings['auto_logout_after_minutes']) ? (int) $settings['auto_logout_after_minutes'] : null,
                'address' => (string) ($settings['address'] ?? ''),
                'phone' => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'contact_phone' => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'logo_url' => isset($settings['logo_path']) && is_string($settings['logo_path'])
                    ? Storage::disk('public')->url($settings['logo_path'])
                    : null,
                'gallery_images' => $galleryImages,
                'service_keys' => $serviceKeys,
                'services' => $services,
            ],
        ]);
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

    private function averagePricePerHour(int $clubId): float
    {
        $value = Zone::query()
            ->where('club_id', $clubId)
            ->where('status', 'active')
            ->avg('price_per_hour');

        return round((float) ($value ?? 0), 2);
    }
}