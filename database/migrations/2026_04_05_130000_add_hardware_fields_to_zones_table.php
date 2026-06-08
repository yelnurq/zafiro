<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('zones', function (Blueprint $table): void {
            $table->string('monitor')->nullable()->after('price_per_hour');
            $table->string('mouse')->nullable()->after('monitor');
            $table->string('keyboard')->nullable()->after('mouse');
            $table->string('processor')->nullable()->after('keyboard');
            $table->string('video_card')->nullable()->after('processor');
            $table->string('ram')->nullable()->after('video_card');
            $table->string('chair')->nullable()->after('ram');
            $table->string('headphones')->nullable()->after('chair');
        });
    }

    public function down(): void
    {
        Schema::table('zones', function (Blueprint $table): void {
            $table->dropColumn([
                'monitor',
                'mouse',
                'keyboard',
                'processor',
                'video_card',
                'ram',
                'chair',
                'headphones',
            ]);
        });
    }
};