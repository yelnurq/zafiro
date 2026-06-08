<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Удалить все товары из архива
        DB::table('product_archives')->truncate();
        
        // Удалить все товары
        DB::table('products')->truncate();
    }

    public function down(): void
    {
        // Откат: просто сообщение, восстановление требует резервной копии БД
        // Миграция вниз не предусмотрена для удаления данных
    }
};
