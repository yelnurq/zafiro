<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BookingItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'club_id',
        'club_map_spot_id',
        'spot_number',
        'status',
        'price',
        'meta',
    ];

    protected function casts(): array
    {
        return [
            'spot_number' => 'integer',
            'price' => 'decimal:2',
            'meta' => 'array',
        ];
    }

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    public function spot(): BelongsTo
    {
        return $this->belongsTo(ClubMapSpot::class, 'club_map_spot_id');
    }
}