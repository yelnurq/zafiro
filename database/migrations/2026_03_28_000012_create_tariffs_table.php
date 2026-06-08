<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tariffs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->foreignId('zone_id')->constrained('zones')->cascadeOnDelete();
            $table->string('name');
            $table->decimal('price_per_hour', 12, 2);
            $table->unsignedInteger('min_minutes')->default(60);
            $table->string('status')->default('active');
            $table->timestamps();

            $table->unique(['zone_id', 'name']);
            $table->index(['club_id', 'zone_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tariffs');
    }
};
