<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('club_map_spots', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->unsignedInteger('number');
            $table->unsignedInteger('x')->default(40);
            $table->unsignedInteger('y')->default(40);
            $table->string('status')->default('free');
            $table->timestamps();

            $table->unique(['club_id', 'number']);
            $table->index(['club_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('club_map_spots');
    }
};
