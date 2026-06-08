<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('player_club_accounts', function (Blueprint $table) {
            $table->decimal('discount', 5, 2)->nullable()->default(null)->after('bonus_balance');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('player_club_accounts', function (Blueprint $table) {
            $table->dropColumn('discount');
        });
    }
};
