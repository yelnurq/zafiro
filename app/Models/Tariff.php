<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Tariff extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'zone_id',
        'name',
        'application_scope',
        'payment_mode',
        'duration_value',
        'duration_unit',
        'allow_discount',
        'color',
        'settings',
        'price_per_hour',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'price_per_hour' => 'decimal:2',
            'duration_value' => 'integer',
            'allow_discount' => 'boolean',
            'settings' => 'array',
        ];
    }

    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    public function zone(): BelongsTo
    {
        return $this->belongsTo(Zone::class);
    }
}
