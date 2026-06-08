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
        if (! Schema::hasTable('products')) {
            return;
        }

        Schema::table('products', function (Blueprint $table) {
            if (! Schema::hasColumn('products', 'bonus_type')) {
                $table->enum('bonus_type', ['fixed_amount', 'percentage', 'no_bonus'])->default('no_bonus')->after('description');
            }

            if (! Schema::hasColumn('products', 'bonus_value')) {
                $table->decimal('bonus_value', 10, 2)->nullable()->after('bonus_type');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (! Schema::hasTable('products')) {
            return;
        }

        Schema::table('products', function (Blueprint $table) {
            $columns = [];

            if (Schema::hasColumn('products', 'bonus_type')) {
                $columns[] = 'bonus_type';
            }

            if (Schema::hasColumn('products', 'bonus_value')) {
                $columns[] = 'bonus_value';
            }

            if ($columns !== []) {
                $table->dropColumn($columns);
            }
        });
    }
};
