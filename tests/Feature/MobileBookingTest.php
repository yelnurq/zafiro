<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\ClubMapSpot;
use App\Models\ClubMembership;
use App\Models\PlayerClubAccount;
use App\Models\Tariff;
use App\Models\User;
use App\Models\Zone;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MobileBookingTest extends TestCase
{
    use RefreshDatabase;

    public function test_preview_respects_bonus_tariff_percent_limit(): void
    {
        [$user, $club, $token] = $this->createMobileMemberContext([
            'allow_bonus_tariff_payment' => true,
            'bonus_tariff_payment_max_percent' => 25,
        ], 5000, 9000, 10);

        $zone = $this->createZone($club->id);

        $tariff = Tariff::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'name' => '2 hours',
            'application_scope' => 'club_map',
            'payment_mode' => 'prepaid',
            'duration_value' => 2,
            'duration_unit' => 'hours',
            'allow_discount' => true,
            'color' => '#ffffff',
            'settings' => null,
            'price_per_hour' => 3000,
            'status' => 'active',
        ]);

        $spot = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 26,
            'x' => 0,
            'y' => 0,
            'status' => 'free',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/mobile/clubs/'.$club->id.'/booking/preview', [
                'tariff_id' => $tariff->id,
                'booking_date' => now()->addDay()->toDateString(),
                'start_at' => '18:00',
                'spot_ids' => [$spot->id],
            ]);

        $response->assertOk();

        $this->assertSame(2700.0, (float) $response->json('pricing.total'));
        $this->assertSame(675.0, (float) $response->json('pricing.max_bonus_amount'));
        $this->assertSame(675.0, (float) $response->json('pricing.bonus_balance_debited'));
        $this->assertSame(2025.0, (float) $response->json('pricing.main_balance_debited'));
    }

    public function test_store_creates_multi_spot_booking_and_debits_account(): void
    {
        [$user, $club, $token] = $this->createMobileMemberContext([
            'allow_bonus_tariff_payment' => true,
            'bonus_tariff_payment_max_percent' => 50,
        ], 10000, 4000, 0);

        $zone = $this->createZone($club->id);

        $tariff = Tariff::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'name' => '1 hour',
            'application_scope' => 'club_map',
            'payment_mode' => 'prepaid',
            'duration_value' => 1,
            'duration_unit' => 'hours',
            'allow_discount' => false,
            'color' => '#ffffff',
            'settings' => null,
            'price_per_hour' => 2000,
            'status' => 'active',
        ]);

        $spotA = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 1,
            'x' => 0,
            'y' => 0,
            'status' => 'free',
        ]);

        $spotB = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 2,
            'x' => 10,
            'y' => 10,
            'status' => 'free',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/mobile/clubs/'.$club->id.'/bookings', [
                'tariff_id' => $tariff->id,
                'booking_date' => now()->addDay()->toDateString(),
                'start_at' => '19:30',
                'spot_ids' => [$spotA->id, $spotB->id],
                'bonus_amount' => 2000,
            ]);

        $response->assertCreated()
            ->assertJsonPath('booking.spots_count', 2);

        $this->assertSame(4000.0, (float) $response->json('booking.total'));
        $this->assertSame(2000.0, (float) $response->json('booking.bonus_balance_debited'));
        $this->assertSame(2000.0, (float) $response->json('booking.main_balance_debited'));

        $bookingId = (int) $response->json('booking.id');
        $booking = Booking::query()->with('items')->findOrFail($bookingId);

        $this->assertMatchesRegularExpression('/^\d{6}$/', $booking->booking_code);
        $this->assertCount(2, $booking->items);

        $account = PlayerClubAccount::query()->where('club_id', $club->id)->where('user_id', $user->id)->firstOrFail();
        $this->assertSame(8000.0, (float) $account->balance);
        $this->assertSame(2000.0, (float) $account->bonus_balance);
    }

    public function test_available_spots_excludes_overlapping_sessions_and_bookings(): void
    {
        [$user, $club, $token] = $this->createMobileMemberContext([], 5000, 0, 0);

        $zone = $this->createZone($club->id);

        $tariff = Tariff::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'name' => '1 hour',
            'application_scope' => 'club_map',
            'payment_mode' => 'prepaid',
            'duration_value' => 1,
            'duration_unit' => 'hours',
            'allow_discount' => false,
            'color' => '#ffffff',
            'settings' => null,
            'price_per_hour' => 1000,
            'status' => 'active',
        ]);

        $freeSpot = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 10,
            'x' => 0,
            'y' => 0,
            'status' => 'free',
        ]);
        $sessionSpot = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 11,
            'x' => 10,
            'y' => 0,
            'status' => 'occupied',
        ]);
        $bookingSpot = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 12,
            'x' => 20,
            'y' => 0,
            'status' => 'free',
        ]);

        ClubMapSession::query()->create([
            'club_id' => $club->id,
            'club_map_spot_id' => $sessionSpot->id,
            'started_by_user_id' => $user->id,
            'started_at' => now(),
            'last_heartbeat_at' => now(),
            'ended_at' => null,
            'metadata' => null,
        ]);

        $otherUser = User::factory()->create();
        ClubMembership::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'role' => 'player',
            'status' => 'active',
        ]);
        $otherAccount = PlayerClubAccount::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'balance' => 1000,
            'bonus_balance' => 0,
            'discount' => 0,
            'currency' => 'KZT',
            'status' => 'active',
        ]);

        $booking = Booking::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'player_club_account_id' => $otherAccount->id,
            'tariff_id' => $tariff->id,
            'booking_code' => '123456',
            'status' => 'confirmed',
            'currency' => 'KZT',
            'booking_date' => now()->addDay()->toDateString(),
            'start_at' => now()->addDay()->setTime(18, 0),
            'end_at' => now()->addDay()->setTime(19, 0),
            'duration_minutes' => 60,
            'spots_count' => 1,
            'subtotal' => 1000,
            'discount_amount' => 0,
            'total' => 1000,
            'main_balance_debited' => 1000,
            'bonus_balance_debited' => 0,
            'meta' => null,
        ]);

        $booking->items()->create([
            'club_id' => $club->id,
            'club_map_spot_id' => $bookingSpot->id,
            'spot_number' => $bookingSpot->number,
            'status' => 'confirmed',
            'price' => 1000,
            'meta' => null,
        ]);

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/mobile/clubs/'.$club->id.'/booking/spots?tariff_id='.$tariff->id.'&booking_date='.now()->addDay()->toDateString().'&start_at=18:00');

        $response->assertOk()
            ->assertJsonPath('spots.0.is_available', true)
            ->assertJsonPath('spots.1.is_available', false)
            ->assertJsonPath('spots.2.is_available', false);
    }

    public function test_index_returns_only_current_user_bookings_in_mobile_friendly_shape(): void
    {
        [$user, $club, $token] = $this->createMobileMemberContext([], 5000, 1000, 0);

        $zone = $this->createZone($club->id);

        $tariff = Tariff::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'name' => '3 hours',
            'application_scope' => 'club_map',
            'payment_mode' => 'prepaid',
            'duration_value' => 3,
            'duration_unit' => 'hours',
            'allow_discount' => false,
            'color' => '#ffffff',
            'settings' => null,
            'price_per_hour' => 2000,
            'status' => 'active',
        ]);

        $spot = ClubMapSpot::query()->create([
            'club_id' => $club->id,
            'zone_id' => $zone->id,
            'number' => 7,
            'x' => 0,
            'y' => 0,
            'status' => 'free',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/mobile/clubs/'.$club->id.'/bookings', [
                'tariff_id' => $tariff->id,
                'booking_date' => now()->addDay()->toDateString(),
                'start_at' => '21:00',
                'spot_ids' => [$spot->id],
                'bonus_amount' => 0,
            ]);

        $response->assertCreated();

        $otherUser = User::factory()->create();
        ClubMembership::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'role' => 'player',
            'status' => 'active',
        ]);
        $otherAccount = PlayerClubAccount::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'balance' => 10000,
            'bonus_balance' => 0,
            'discount' => 0,
            'currency' => 'KZT',
            'status' => 'active',
        ]);

        $foreignBooking = Booking::query()->create([
            'club_id' => $club->id,
            'user_id' => $otherUser->id,
            'player_club_account_id' => $otherAccount->id,
            'tariff_id' => $tariff->id,
            'booking_code' => '654321',
            'status' => 'confirmed',
            'currency' => 'KZT',
            'booking_date' => now()->addDays(2)->toDateString(),
            'start_at' => now()->addDays(2)->setTime(12, 0),
            'end_at' => now()->addDays(2)->setTime(15, 0),
            'duration_minutes' => 180,
            'spots_count' => 1,
            'subtotal' => 2000,
            'discount_amount' => 0,
            'total' => 2000,
            'main_balance_debited' => 2000,
            'bonus_balance_debited' => 0,
            'meta' => null,
        ]);

        $foreignBooking->items()->create([
            'club_id' => $club->id,
            'club_map_spot_id' => $spot->id,
            'spot_number' => $spot->number,
            'status' => 'confirmed',
            'price' => 2000,
            'meta' => null,
        ]);

        $listResponse = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/mobile/clubs/'.$club->id.'/bookings');

        $listResponse->assertOk()
            ->assertJsonCount(1, 'items')
            ->assertJsonCount(1, 'data.items')
            ->assertJsonPath('items.0.spots.0.number', 7)
            ->assertJsonPath('data.items.0.spots_count', 1);
    }

    private function createMobileMemberContext(array $clubSettings, float $balance, float $bonusBalance, float $discount): array
    {
        $user = User::factory()->create([
            'phone' => '+77001234567',
            'password' => 'password',
        ]);

        $club = Club::query()->create([
            'name' => 'Test Club',
            'slug' => 'test-club',
            'status' => 'active',
            'settings' => array_merge([
                'currency' => 'KZT',
                'allow_bonus_tariff_payment' => false,
                'bonus_tariff_payment_max_percent' => 0,
                'loyalty' => ['allow_subscription_discount' => true],
            ], $clubSettings),
        ]);

        ClubMembership::query()->create([
            'club_id' => $club->id,
            'user_id' => $user->id,
            'role' => 'player',
            'status' => 'active',
        ]);

        PlayerClubAccount::query()->create([
            'club_id' => $club->id,
            'user_id' => $user->id,
            'balance' => $balance,
            'bonus_balance' => $bonusBalance,
            'discount' => $discount,
            'currency' => 'KZT',
            'status' => 'active',
        ]);

        $token = $this->postJson('/api/mobile/auth/login', [
            'phone' => '+77001234567',
            'password' => 'password',
        ])->assertOk()->json('access_token');

        return [$user, $club, $token];
    }

    private function createZone(int $clubId): Zone
    {
        return Zone::query()->create([
            'club_id' => $clubId,
            'name' => 'Standard',
            'status' => 'active',
        ]);
    }
}