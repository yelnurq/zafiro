<?php

namespace Tests\Feature;

use App\Models\Club;
use App\Models\PlayerClubAccount;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_request_on_club_subdomain_creates_missing_membership_and_account(): void
    {
        $club = Club::query()->create([
            'name' => 'Asia Arena',
            'slug' => 'asia-arena',
            'status' => 'active',
            'settings' => [
                'currency' => 'KZT',
            ],
        ]);

        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->assertDatabaseMissing('club_memberships', [
            'club_id' => $club->id,
            'user_id' => $user->id,
        ]);

        $response = $this->actingAs($user)
            ->withServerVariables(['HTTP_HOST' => 'asia-arena.zafiro.kz'])
            ->get('/dashboard');

        $response->assertOk();

        $this->assertDatabaseHas('club_memberships', [
            'club_id' => $club->id,
            'user_id' => $user->id,
            'status' => 'active',
        ]);

        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        $this->assertNotNull($account);
        $this->assertSame('KZT', (string) $account->currency);
        $this->assertSame('active', (string) $account->status);
    }
}