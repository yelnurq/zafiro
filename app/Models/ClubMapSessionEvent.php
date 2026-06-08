<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ClubMapSessionEvent extends Model
{
    use HasFactory;

    protected $fillable = [
        'club_id',
        'club_map_spot_id',
        'performed_by_user_id',
        'action',
    ];

    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    public function spot(): BelongsTo
    {
        return $this->belongsTo(ClubMapSpot::class, 'club_map_spot_id');
    }

    public function performer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'performed_by_user_id');
    }
}
