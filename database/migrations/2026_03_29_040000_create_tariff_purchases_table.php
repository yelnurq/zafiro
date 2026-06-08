<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tariff_purchases', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('tariff_id')->constrained('tariffs')->cascadeOnDelete();
            $table->foreignId('club_map_spot_id')->nullable()->constrained('club_map_spots')->nullOnDelete();
            $table->decimal('price', 12, 2);
            $table->unsignedInteger('duration_minutes');
            $table->string('status', 20)->default('pending');
            $table->timestamp('purchased_at');
            $table->timestamp('activated_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['club_id', 'user_id', 'status']);
            $table->index(['user_id', 'status', 'purchased_at']);
            $table->index(['status', 'expires_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tariff_purchases');
    }
};
