<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_archives', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->string('image_path')->nullable();
            $table->decimal('price', 12, 2)->default(0);
            $table->decimal('purchase_price', 12, 2)->default(0);
            $table->text('description')->nullable();
            $table->enum('bonus_type', ['fixed_amount', 'percentage', 'no_bonus'])->default('no_bonus');
            $table->decimal('bonus_value', 10, 2)->nullable();
            $table->string('status')->default('active');
            $table->timestamps();

            $table->index(['status', 'name']);
            $table->index(['category']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_archives');
    }
};
