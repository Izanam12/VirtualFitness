<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Enums\ProductCategory;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Productos de la categoría PROTEINA
        Product::create([
            'name' => 'Proteína Whey 100%',
            'price' => 29.99,
            'category' => ProductCategory::PROTEINA->value,
            'description' => 'Proteína de alta calidad para el desarrollo muscular.',
            'stock' => 150,
            'image' => null,
        ]);

        Product::create([
            'name' => 'Proteína Vegana',
            'price' => 34.99,
            'category' => ProductCategory::PROTEINA->value,
            'description' => 'Proteína vegana de guisante y arroz, ideal para veganos.',
            'stock' => 100,
            'image' => null,
        ]);

        // Productos de la categoría CREATINA
        Product::create([
            'name' => 'Creatina Monohidrato',
            'price' => 19.99,
            'category' => ProductCategory::CREATINA->value,
            'description' => 'Creatina monohidrato para aumentar la fuerza y rendimiento.',
            'stock' => 120,
            'image' => null,
        ]);

        Product::create([
            'name' => 'Creatina Micronizada',
            'price' => 24.99,
            'category' => ProductCategory::CREATINA->value,
            'description' => 'Creatina micronizada para una mejor absorción y eficacia.',
            'stock' => 90,
            'image' => null,
        ]);

        // Productos de la categoría VITAMINAS
        Product::create([
            'name' => 'Multivitamínico Completo',
            'price' => 14.99,
            'category' => ProductCategory::VITAMINAS->value,
            'description' => 'Un suplemento de vitaminas y minerales para el bienestar diario.',
            'stock' => 200,
            'image' => null,
        ]);

        Product::create([
            'name' => 'Vitamina C 1000mg',
            'price' => 12.99,
            'category' => ProductCategory::VITAMINAS->value,
            'description' => 'Vitamina C para fortalecer el sistema inmunológico.',
            'stock' => 300,
            'image' => null,
        ]);

        // Productos de la categoría SUPLEMENTOS
        Product::create([
            'name' => 'Suplemento Pre-entrenamiento',
            'price' => 22.99,
            'category' => ProductCategory::SUPLEMENTOS->value,
            'description' => 'Suplemento para energía y enfoque durante el entrenamiento.',
            'stock' => 110,
            'image' => null,
        ]);

        Product::create([
            'name' => 'Suplemento Post-entrenamiento',
            'price' => 26.99,
            'category' => ProductCategory::SUPLEMENTOS->value,
            'description' => 'Recuperación muscular después del entrenamiento.',
            'stock' => 80,
            'image' => null,
        ]);

        // Productos de la categoría BCAA
        Product::create([
            'name' => 'BCAA 2:1:1',
            'price' => 18.99,
            'category' => ProductCategory::BCAA->value,
            'description' => 'BCAA en proporción 2:1:1 para la recuperación muscular.',
            'stock' => 160,
            'image' => null,
        ]);

        Product::create([
            'name' => 'BCAA con Electrolytes',
            'price' => 21.99,
            'category' => ProductCategory::BCAA->value,
            'description' => 'BCAA con electrolitos para evitar la deshidratación.',
            'stock' => 140,
            'image' => null,
        ]);
    }
}
