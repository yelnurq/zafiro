<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PlayerClubAccount extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'user_id',
        'balance',
        'bonus_balance',
        'discount',
        'currency',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'balance' => 'decimal:2',
            'bonus_balance' => 'decimal:2',
            'discount' => 'decimal:2',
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

    public function transactions(): HasMany
    {
        return $this->hasMany(PlayerClubTransaction::class, 'account_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'player_club_account_id');
    }
}
