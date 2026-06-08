<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tariffs', function (Blueprint $table) {
            $table->string('application_scope')->default('applications')->after('name');
            $table->string('payment_mode')->default('balance_only')->after('application_scope');
            $table->unsignedInteger('duration_value')->default(1)->after('payment_mode');
            $table->string('duration_unit')->default('hours')->after('duration_value');
            $table->boolean('allow_discount')->default(false)->after('duration_unit');
            $table->string('color', 20)->nullable()->after('allow_discount');
            $table->json('settings')->nullable()->after('color');
        });
    }

    public function down(): void
    {
        Schema::table('tariffs', function (Blueprint $table) {
            $table->dropColumn([
                'application_scope',
                'payment_mode',
                'duration_value',
                'duration_unit',
                'allow_discount',
                'color',
                'settings',
            ]);
        });
    }
};
