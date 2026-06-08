<?php

namespace Tests\Feature;

use App\Models\Club;
use App\Models\Zone;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ClubSettingsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_returns_public_club_settings_for_subdomain(): void
    {
        config()->set('app.base_domain', 'zafiro.kz');
        config()->set('app.admin_subdomain', 'zafiroadmin');

        Storage::fake('public');

        $club = Club::query()->create([
            'name' => 'Asia Arena',
            'slug' => 'asia-arena',
            'status' => 'active',
            'settings' => [
                'currency' => 'KZT',
                'timezone' => 'Asia/Almaty',
                'billing_priority' => 'main_balance',
                'allow_bonus_shop_payment' => true,
                'bonus_shop_payment_max_percent' => '75',
                'allow_bonus_tariff_payment' => true,
                'bonus_tariff_payment_max_percent' => '50',
                'auto_logout_after_minutes' => 30,
                'address' => 'Almaty',
                'contact_phone' => '+77000000000',
                'logo_path' => 'clubs/logos/logo.png',
                'gallery_paths' => ['clubs/gallery/one.png'],
                'service_keys' => ['wifi', 'coffee', 'invalid'],
            ],
        ]);

        Zone::query()->create([
            'club_id' => $club->id,
            'name' => 'VIP',
            'price_per_hour' => 2500,
            'status' => 'active',
        ]);

        Zone::query()->create([
            'club_id' => $club->id,
            'name' => 'Bootcamp',
            'price_per_hour' => 3500,
            'status' => 'active',
        ]);

        $response = $this
            ->withHeader('Host', 'asia-arena.zafiro.kz')
            ->getJson('/api/settings/club');

        $response->assertOk()
            ->assertJsonPath('club.id', $club->id)
            ->assertJsonPath('club.slug', 'asia-arena')
            ->assertJsonPath('club.currency', 'KZT')
            ->assertJsonPath('club.billing_priority', 'main_balance')
            ->assertJsonPath('club.average_price_per_hour', 3000.0)
            ->assertJsonPath('club.allow_bonus_shop_payment', true)
            ->assertJsonPath('club.allow_bonus_tariff_payment', true)
            ->assertJsonPath('club.phone', '+77000000000')
            ->assertJsonPath('club.contact_phone', '+77000000000')
            ->assertJsonPath('club.service_keys', ['wifi', 'coffee'])
            ->assertJsonCount(2, 'club.services')
            ->assertJsonPath('club.gallery_images.0', '/storage/clubs/gallery/one.png')
            ->assertJsonPath('club.logo_url', '/storage/clubs/logos/logo.png');
    }

    public function test_it_returns_not_found_without_club_subdomain(): void
    {
        config()->set('app.base_domain', 'zafiro.kz');
        config()->set('app.admin_subdomain', 'zafiroadmin');

        $response = $this
            ->withHeader('Host', 'zafiro.kz')
            ->getJson('/api/settings/club');

        $response->assertNotFound();
    }
}