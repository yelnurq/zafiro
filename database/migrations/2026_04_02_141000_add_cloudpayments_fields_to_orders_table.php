<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_provider')->nullable()->after('payment_method');
            $table->string('payment_status')->default('unpaid')->after('payment_provider');
            $table->string('payment_invoice_id')->nullable()->after('payment_status');
            $table->string('provider_payment_id')->nullable()->after('payment_invoice_id');
            $table->json('payment_payload')->nullable()->after('provider_payment_id');
            $table->timestamp('paid_at')->nullable()->after('payment_payload');

            $table->index(['payment_provider', 'payment_status']);
            $table->unique('payment_invoice_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropUnique(['payment_invoice_id']);
            $table->dropIndex(['payment_provider', 'payment_status']);
            $table->dropColumn([
                'payment_provider',
                'payment_status',
                'payment_invoice_id',
                'provider_payment_id',
                'payment_payload',
                'paid_at',
            ]);
        });
    }
};
