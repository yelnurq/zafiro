<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tariff_purchases', function (Blueprint $table): void {
            $table->unsignedBigInteger('session_id')->nullable()->after('activated_at');
            $table->timestamp('session_expires_at')->nullable()->after('session_id');
            $table->index('session_expires_at');
        });
    }

    public function down(): void
    {
        Schema::table('tariff_purchases', function (Blueprint $table): void {
            $table->dropIndex(['session_expires_at']);
            $table->dropColumn(['session_id', 'session_expires_at']);
        });
    }
};
