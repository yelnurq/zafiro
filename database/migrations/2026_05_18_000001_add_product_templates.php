<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Добавляем стандартные шаблоны товаров в архив
        DB::table('product_archives')->insertOrIgnore([
            [
                'name' => 'Напиток - Вода (0.5л)',
                'category' => 'Напитки',
                'image_path' => null,
                'price' => 150.00,
                'purchase_price' => 50.00,
                'description' => 'Бутилированная вода 0.5л',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Напиток - Сок (1л)',
                'category' => 'Напитки',
                'image_path' => null,
                'price' => 450.00,
                'purchase_price' => 180.00,
                'description' => 'Фруктовый сок 1л',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Напиток - Энергетик (250мл)',
                'category' => 'Напитки',
                'image_path' => null,
                'price' => 350.00,
                'purchase_price' => 150.00,
                'description' => 'Энергетический напиток 250мл',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Закуска - Чипсы',
                'category' => 'Закуски',
                'image_path' => null,
                'price' => 250.00,
                'purchase_price' => 80.00,
                'description' => 'Картофельные чипсы 100г',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Закуска - Орешки',
                'category' => 'Закуски',
                'image_path' => null,
                'price' => 300.00,
                'purchase_price' => 100.00,
                'description' => 'Смесь орехов 100г',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Закуска - Попкорн',
                'category' => 'Закуски',
                'image_path' => null,
                'price' => 200.00,
                'purchase_price' => 60.00,
                'description' => 'Соленый попкорн 80г',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Десерт - Мороженое',
                'category' => 'Десерты',
                'image_path' => null,
                'price' => 400.00,
                'purchase_price' => 150.00,
                'description' => 'Мороженое сливочное 100мл',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Десерт - Печенье',
                'category' => 'Десерты',
                'image_path' => null,
                'price' => 180.00,
                'purchase_price' => 60.00,
                'description' => 'Печенье ассорти 80г',
                'bonus_type' => 'no_bonus',
                'bonus_value' => null,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }

    public function down(): void
    {
        DB::table('product_archives')
            ->whereIn('name', [
                'Напиток - Вода (0.5л)',
                'Напиток - Сок (1л)',
                'Напиток - Энергетик (250мл)',
                'Закуска - Чипсы',
                'Закуска - Орешки',
                'Закуска - Попкорн',
                'Десерт - Мороженое',
                'Десерт - Печенье',
            ])
            ->delete();
    }
};
