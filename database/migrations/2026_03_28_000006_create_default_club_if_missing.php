<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $hasClubs = DB::table('clubs')->exists();

        if ($hasClubs) {
            return;
        }

        $now = Carbon::now();

        DB::table('clubs')->insert([
            'name' => 'Main Club',
            'slug' => 'main-club',
            'status' => 'active',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::table('clubs')->where('slug', 'main-club')->delete();
    }
};
