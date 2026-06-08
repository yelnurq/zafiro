<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('club_map_spots', function (Blueprint $table): void {
            $table->string('hostname')->nullable()->after('number');
            $table->string('ip_address', 45)->nullable()->after('hostname');
            $table->string('mac_address', 32)->nullable()->after('ip_address');

            $table->index(['club_id', 'hostname']);
            $table->index(['club_id', 'ip_address']);
            $table->index(['club_id', 'mac_address']);
        });
    }

    public function down(): void
    {
        Schema::table('club_map_spots', function (Blueprint $table): void {
            $table->dropIndex(['club_id', 'hostname']);
            $table->dropIndex(['club_id', 'ip_address']);
            $table->dropIndex(['club_id', 'mac_address']);

            $table->dropColumn(['hostname', 'ip_address', 'mac_address']);
        });
    }
};
