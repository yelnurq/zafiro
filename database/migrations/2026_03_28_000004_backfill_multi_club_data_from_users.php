<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $now = Carbon::now();

        $clubIds = DB::table('users')
            ->whereNotNull('club_id')
            ->distinct()
            ->pluck('club_id')
            ->map(fn ($id) => (int) $id)
            ->values();

        foreach ($clubIds as $clubId) {
            DB::table('clubs')->updateOrInsert(
                ['id' => $clubId],
                [
                    'name' => 'Club '.$clubId,
                    'slug' => 'club-'.$clubId,
                    'status' => 'active',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]
            );
        }

        $users = DB::table('users')
            ->whereNotNull('club_id')
            ->select(['id', 'club_id', 'role', 'balance', 'bonus_balance'])
            ->cursor();

        foreach ($users as $user) {
            DB::table('club_memberships')->updateOrInsert(
                [
                    'club_id' => (int) $user->club_id,
                    'user_id' => (int) $user->id,
                ],
                [
                    'role' => $user->role ?? 'player',
                    'status' => 'active',
                    'updated_at' => $now,
                    'created_at' => $now,
                ]
            );

            DB::table('player_club_accounts')->updateOrInsert(
                [
                    'club_id' => (int) $user->club_id,
                    'user_id' => (int) $user->id,
                ],
                [
                    'balance' => $user->balance ?? 0,
                    'bonus_balance' => $user->bonus_balance ?? 0,
                    'currency' => 'KZT',
                    'status' => 'active',
                    'updated_at' => $now,
                    'created_at' => $now,
                ]
            );
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::table('player_club_accounts')->delete();
        DB::table('club_memberships')->delete();
        DB::table('clubs')->delete();
    }
};
