<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('product_categories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('club_id')->constrained('clubs')->cascadeOnDelete();
            $table->string('name');
            $table->timestamps();

            $table->unique(['club_id', 'name']);
        });

        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('category_id')->nullable()->after('club_id')->constrained('product_categories')->nullOnDelete();
        });

        $products = DB::table('products')
            ->select(['id', 'club_id', 'category'])
            ->whereNotNull('category')
            ->orderBy('id')
            ->get();

        foreach ($products as $product) {
            $categoryName = trim((string) $product->category);

            if ($categoryName === '') {
                continue;
            }

            $categoryId = DB::table('product_categories')->where([
                'club_id' => $product->club_id,
                'name' => $categoryName,
            ])->value('id');

            if ($categoryId === null) {
                $categoryId = DB::table('product_categories')->insertGetId([
                    'club_id' => $product->club_id,
                    'name' => $categoryName,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::table('products')
                ->where('id', $product->id)
                ->update(['category_id' => $categoryId]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropConstrainedForeignId('category_id');
        });

        Schema::dropIfExists('product_categories');
    }
};
