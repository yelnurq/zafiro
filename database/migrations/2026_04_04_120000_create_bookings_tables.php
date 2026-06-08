<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('player_club_account_id')->constrained('player_club_accounts')->cascadeOnDelete();
            $table->foreignId('tariff_id')->constrained('tariffs')->cascadeOnDelete();
            $table->string('booking_code', 6)->unique();
            $table->string('status', 20)->default('confirmed');
            $table->string('currency', 3)->default('KZT');
            $table->date('booking_date');
            $table->timestamp('start_at');
            $table->timestamp('end_at');
            $table->unsignedInteger('duration_minutes');
            $table->unsignedInteger('spots_count')->default(1);
            $table->decimal('subtotal', 12, 2);
            $table->decimal('discount_amount', 12, 2)->default(0);
            $table->decimal('total', 12, 2);
            $table->decimal('main_balance_debited', 12, 2)->default(0);
            $table->decimal('bonus_balance_debited', 12, 2)->default(0);
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['club_id', 'user_id', 'status']);
            $table->index(['club_id', 'start_at', 'end_at']);
            $table->index(['booking_date', 'status']);
        });

        Schema::create('booking_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->foreignId('club_map_spot_id')->constrained('club_map_spots')->cascadeOnDelete();
            $table->unsignedInteger('spot_number');
            $table->string('status', 20)->default('confirmed');
            $table->decimal('price', 12, 2);
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['club_id', 'club_map_spot_id', 'status']);
            $table->index(['booking_id', 'club_map_spot_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_items');
        Schema::dropIfExists('bookings');
    }
};