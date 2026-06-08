<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('club_map_spots', function (Blueprint $table): void {
            $table->foreignId('zone_id')
                ->nullable()
                ->after('club_id')
                ->constrained('zones')
                ->nullOnDelete();

            $table->index(['club_id', 'zone_id']);
        });
    }

    public function down(): void
    {
        Schema::table('club_map_spots', function (Blueprint $table): void {
            $table->dropIndex(['club_id', 'zone_id']);
            $table->dropConstrainedForeignId('zone_id');
        });
    }
};
