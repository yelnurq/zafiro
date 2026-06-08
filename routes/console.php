<?php

use App\Models\Booking;
use App\Models\BookingItem;
use App\Models\ClubMapSession;
use App\Models\ClubMapSpot;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('bookings:complete-expired', function () {
    $now = now();

    $bookingsToActivate = Booking::query()
        ->with(['items', 'tariff'])
        ->where('status', 'confirmed')
        ->where('start_at', '<=', $now)
        ->where('end_at', '>', $now)
        ->orderBy('start_at')
        ->get();

    $activatedBookings = 0;
    $activatedItems = 0;
    $startedSessions = 0;

    foreach ($bookingsToActivate as $booking) {
        DB::transaction(function () use ($booking, $now, &$activatedBookings, &$activatedItems, &$startedSessions): void {
            $booking->loadMissing('items');
            $sessionStartedAt = $booking->start_at ?? $now;

            $spotIds = $booking->items
                ->pluck('club_map_spot_id')
                ->filter()
                ->unique()
                ->values()
                ->all();

            if ($spotIds === []) {
                $booking->update(['status' => 'active']);
                $activatedBookings++;

                return;
            }

            $activeSessionsBySpot = ClubMapSession::query()
                ->where('club_id', $booking->club_id)
                ->whereIn('club_map_spot_id', $spotIds)
                ->whereNull('ended_at')
                ->get()
                ->keyBy('club_map_spot_id');

            $sessionsCreatedForBooking = 0;

            foreach ($booking->items as $item) {
                $spotId = (int) $item->club_map_spot_id;
                if ($spotId <= 0) {
                    continue;
                }

                $bookingTimezone = (string) ($booking->timezone ?: 'Asia/Almaty');
                $bookingExpiresAt = $booking->end_at?->copy()->setTimezone($bookingTimezone)->toIso8601String();
                $bookingExpiresAtLocal = $booking->end_at_local?->format('Y-m-d H:i:s')
                    ?? $booking->end_at?->copy()->setTimezone($bookingTimezone)->format('Y-m-d H:i:s');

                $existingSession = $activeSessionsBySpot->get($spotId);
                if ($existingSession instanceof ClubMapSession) {
                    $metadata = is_array($existingSession->metadata) ? $existingSession->metadata : [];
                    $metadata['source'] = 'booking_auto_start';
                    $metadata['booking_id'] = $booking->id;
                    $metadata['booking_item_id'] = $item->id;
                    $metadata['active_tariff'] = [
                        'tariff_name' => $booking->tariff?->name,
                        'expires_at' => $bookingExpiresAt,
                        'expires_at_local' => $bookingExpiresAtLocal,
                        'timezone' => $bookingTimezone,
                    ];

                    $existingSession->update([
                        'started_by_user_id' => $existingSession->started_by_user_id ?? $booking->user_id,
                        'last_heartbeat_at' => $now,
                        'metadata' => $metadata,
                    ]);

                    continue;
                }

                $createdSession = ClubMapSession::query()->create([
                    'club_id' => $booking->club_id,
                    'club_map_spot_id' => $spotId,
                    'started_by_user_id' => $booking->user_id,
                    'started_at' => $sessionStartedAt,
                    'last_heartbeat_at' => $now,
                    'metadata' => [
                        'source' => 'booking_auto_start',
                        'booking_id' => $booking->id,
                        'booking_item_id' => $item->id,
                        'active_tariff' => [
                            'tariff_name' => $booking->tariff?->name,
                            'expires_at' => $bookingExpiresAt,
                            'expires_at_local' => $bookingExpiresAtLocal,
                            'timezone' => $bookingTimezone,
                        ],
                    ],
                ]);

                $activeSessionsBySpot->put($spotId, $createdSession);
                $sessionsCreatedForBooking++;
            }

            ClubMapSpot::query()
                ->where('club_id', $booking->club_id)
                ->whereIn('id', $spotIds)
                ->update(['status' => 'occupied']);

            $booking->update(['status' => 'active']);

            $updatedItems = BookingItem::query()
                ->where('booking_id', $booking->id)
                ->where('status', 'confirmed')
                ->update(['status' => 'active']);

            $activatedBookings++;
            $activatedItems += $updatedItems;
            $startedSessions += $sessionsCreatedForBooking;
        });
    }

    $expiredBookings = Booking::query()
        ->with('items')
        ->whereIn('status', ['confirmed', 'active'])
        ->where('end_at', '<=', $now)
        ->orderBy('end_at')
        ->get();

    $completedBookings = 0;
    $completedItems = 0;
    $endedSessions = 0;
    $freedSpots = 0;

    foreach ($expiredBookings as $booking) {
        DB::transaction(function () use ($booking, $now, &$completedBookings, &$completedItems, &$endedSessions, &$freedSpots): void {
            $booking->loadMissing('items');
            $sessionEndedAt = $booking->end_at ?? $now;

            $spotIds = $booking->items
                ->pluck('club_map_spot_id')
                ->filter()
                ->unique()
                ->values()
                ->all();

            $sessions = ClubMapSession::query()
                ->where('club_id', $booking->club_id)
                ->whereIn('club_map_spot_id', $spotIds)
                ->whereNull('ended_at')
                ->get();

            $sessionIdsToEnd = $sessions
                ->filter(fn (ClubMapSession $session): bool => (int) data_get($session->metadata, 'booking_id') === (int) $booking->id)
                ->pluck('id')
                ->all();

            if ($sessionIdsToEnd !== []) {
                $endedSessions += ClubMapSession::query()
                    ->whereIn('id', $sessionIdsToEnd)
                    ->update([
                        'ended_at' => $sessionEndedAt,
                        'ended_by_user_id' => null,
                    ]);
            }

            $completedBookings += Booking::query()
                ->where('id', $booking->id)
                ->whereIn('status', ['confirmed', 'active'])
                ->update(['status' => 'completed']);

            $completedItems += BookingItem::query()
                ->where('booking_id', $booking->id)
                ->whereIn('status', ['confirmed', 'active'])
                ->update(['status' => 'completed']);

            if ($spotIds !== []) {
                $stillActiveSpotIds = ClubMapSession::query()
                    ->where('club_id', $booking->club_id)
                    ->whereIn('club_map_spot_id', $spotIds)
                    ->whereNull('ended_at')
                    ->pluck('club_map_spot_id')
                    ->unique()
                    ->all();

                $spotIdsToFree = array_values(array_diff($spotIds, $stillActiveSpotIds));

                if ($spotIdsToFree !== []) {
                    $freedSpots += ClubMapSpot::query()
                        ->where('club_id', $booking->club_id)
                        ->whereIn('id', $spotIdsToFree)
                        ->update(['status' => 'free']);
                }
            }
        });
    }

    if ($activatedBookings === 0 && $completedBookings === 0) {
        $this->info('No bookings to synchronize.');

        return;
    }

    $this->info("Activated bookings: {$activatedBookings}, items: {$activatedItems}, sessions started: {$startedSessions}. Completed bookings: {$completedBookings}, items: {$completedItems}, sessions ended: {$endedSessions}, spots freed: {$freedSpots}.");
})->purpose('Synchronize bookings with PC sessions and complete expired bookings');

Schedule::command('bookings:complete-expired')->everyMinute();
