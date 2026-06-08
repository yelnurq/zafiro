<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (! Schema::hasTable('player_club_accounts')) {
            return;
        }

        DB::table('player_club_accounts')->update([
            'currency' => 'KZT',
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (! Schema::hasTable('player_club_accounts')) {
            return;
        }

        DB::table('player_club_accounts')->update([
            'currency' => 'RUB',
        ]);
    }
};
