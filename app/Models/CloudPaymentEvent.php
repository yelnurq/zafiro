<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CloudPaymentEvent extends Model
{
    use HasFactory;

    protected $fillable = [
        'event',
        'invoice_id',
        'transaction_id',
        'order_id',
        'processed',
        'payload',
    ];

    protected function casts(): array
    {
        return [
            'processed' => 'boolean',
            'payload' => 'array',
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
