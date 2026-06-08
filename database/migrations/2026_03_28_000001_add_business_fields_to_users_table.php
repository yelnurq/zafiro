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
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->decimal('balance', 12, 2)->default(0)->after('phone');
            $table->decimal('bonus_balance', 12, 2)->default(0)->after('balance');
            $table->string('role')->default('user')->after('bonus_balance');
            $table->unsignedBigInteger('club_id')->nullable()->index()->after('role');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['phone', 'balance', 'bonus_balance', 'role', 'club_id']);
        });
    }
};
