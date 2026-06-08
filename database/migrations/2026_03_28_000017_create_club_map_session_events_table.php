<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('club_map_session_events', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->foreignId('club_map_spot_id')->nullable()->constrained('club_map_spots')->nullOnDelete();
            $table->foreignId('performed_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('action', 32);
            $table->timestamps();

            $table->index(['club_id', 'created_at']);
            $table->index(['club_map_spot_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('club_map_session_events');
    }
};
