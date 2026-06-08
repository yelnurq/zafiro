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
        Schema::create('cloud_payment_events', function (Blueprint $table) {
            $table->id();
            $table->string('event');
            $table->string('invoice_id')->nullable();
            $table->string('transaction_id')->nullable();
            $table->foreignId('order_id')->nullable()->constrained('orders')->nullOnDelete();
            $table->boolean('processed')->default(false);
            $table->json('payload');
            $table->timestamps();

            $table->index(['event', 'invoice_id']);
            $table->index(['transaction_id']);
            $table->unique(['event', 'transaction_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cloud_payment_events');
    }
};
