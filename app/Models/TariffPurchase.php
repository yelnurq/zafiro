<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TariffPurchase extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'user_id',
        'tariff_id',
        'club_map_spot_id',
        'price',
        'duration_minutes',
        'status',
        'purchased_at',
        'activated_at',
        'session_id',
        'session_expires_at',
        'expires_at',
        'meta',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'duration_minutes' => 'integer',
            'purchased_at' => 'datetime',
            'activated_at' => 'datetime',
            'session_expires_at' => 'datetime',
            'expires_at' => 'datetime',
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

    public function tariff(): BelongsTo
    {
        return $this->belongsTo(Tariff::class);
    }

    public function spot(): BelongsTo
    {
        return $this->belongsTo(ClubMapSpot::class, 'club_map_spot_id');
    }
}
