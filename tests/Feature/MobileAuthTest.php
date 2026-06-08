<?php

namespace Tests\Feature;

use App\Models\Club;
use App\Models\ClubMembership;
use App\Models\PlayerClubAccount;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MobileAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_creates_missing_player_club_accounts_for_active_memberships(): void
    {
        $user = User::factory()->create([
            'phone' => '+77005554433',
            'password' => 'password',
        ]);

        $club = Club::query()->create([
            'name' => 'Login Club',
            'slug' => 'login-club',
            'status' => 'active',
            'settings' => [
                'currency' => 'KZT',
            ],
        ]);

        ClubMembership::query()->create([
            'club_id' => $club->id,
            'user_id' => $user->id,
            'role' => 'player',
            'status' => 'active',
        ]);

        $this->assertDatabaseMissing('player_club_accounts', [
            'club_id' => $club->id,
            'user_id' => $user->id,
        ]);

        $response = $this->postJson('/api/mobile/auth/login', [
            'phone' => '+77005554433',
            'password' => 'password',
        ]);

        $response->assertOk()
            ->assertJsonStructure([
                'token_type',
                'access_token',
                'expires_at',
                'user' => ['id', 'name', 'email', 'phone'],
            ]);

        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        $this->assertNotNull($account);
        $this->assertSame(0.0, (float) $account->balance);
        $this->assertSame(0.0, (float) $account->bonus_balance);
        $this->assertSame('KZT', (string) $account->currency);
        $this->assertSame('active', (string) $account->status);
    }
}