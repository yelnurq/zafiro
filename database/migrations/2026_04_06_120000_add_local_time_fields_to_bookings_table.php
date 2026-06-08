<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table): void {
            $table->string('timezone', 64)->nullable()->after('currency');
            $table->dateTime('start_at_local')->nullable()->after('end_at');
            $table->dateTime('end_at_local')->nullable()->after('start_at_local');
        });

        foreach (
            DB::table('bookings')
                ->join('clubs', 'clubs.id', '=', 'bookings.club_id')
                ->select([
                    'bookings.id',
                    'bookings.start_at',
                    'bookings.end_at',
                    'clubs.settings as club_settings',
                ])
                ->orderBy('bookings.id')
                ->cursor() as $booking
        ) {
            $settings = json_decode((string) $booking->club_settings, true);
            $timezone = is_array($settings) ? (string) ($settings['timezone'] ?? 'Asia/Almaty') : 'Asia/Almaty';

            if ($timezone === '' || ! in_array($timezone, timezone_identifiers_list(), true)) {
                $timezone = 'Asia/Almaty';
            }

            $startAtLocal = $booking->start_at !== null
                ? Carbon::parse($booking->start_at, 'UTC')->setTimezone($timezone)->format('Y-m-d H:i:s')
                : null;

            $endAtLocal = $booking->end_at !== null
                ? Carbon::parse($booking->end_at, 'UTC')->setTimezone($timezone)->format('Y-m-d H:i:s')
                : null;

            DB::table('bookings')
                ->where('id', $booking->id)
                ->update([
                    'timezone' => $timezone,
                    'start_at_local' => $startAtLocal,
                    'end_at_local' => $endAtLocal,
                ]);
        }
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table): void {
            $table->dropColumn(['timezone', 'start_at_local', 'end_at_local']);
        });
    }
};