<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ClubMapSpot extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'zone_id',
        'number',
        'hostname',
        'ip_address',
        'mac_address',
        'x',
        'y',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'zone_id' => 'integer',
            'number' => 'integer',
            'x' => 'integer',
            'y' => 'integer',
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
