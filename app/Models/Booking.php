<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'user_id',
        'player_club_account_id',
        'tariff_id',
        'booking_code',
        'status',
        'currency',
        'timezone',
        'booking_date',
        'start_at',
        'end_at',
        'start_at_local',
        'end_at_local',
        'duration_minutes',
        'spots_count',
        'subtotal',
        'discount_amount',
        'total',
        'main_balance_debited',
        'bonus_balance_debited',
        'meta',
    ];

    protected function casts(): array
    {
        return [
            'booking_date' => 'date',
            'start_at' => 'datetime',
            'end_at' => 'datetime',
            'start_at_local' => 'datetime',
            'end_at_local' => 'datetime',
            'duration_minutes' => 'integer',
            'spots_count' => 'integer',
            'subtotal' => 'decimal:2',
            'discount_amount' => 'decimal:2',
            'total' => 'decimal:2',
            'main_balance_debited' => 'decimal:2',
            'bonus_balance_debited' => 'decimal:2',
            'meta' => 'array',
        ];
    }

    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(PlayerClubAccount::class, 'player_club_account_id');
    }

    public function tariff(): BelongsTo
    {
        return $this->belongsTo(Tariff::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(BookingItem::class);
    }
}