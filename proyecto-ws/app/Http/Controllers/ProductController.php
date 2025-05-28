<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Cache;
use App\Enums\ProductCategory;
use Illuminate\Support\Facades\DB;



class ProductController extends Controller
{
    public function index(Request $request)
    {
        $cacheKey = 'products_index_' . md5(json_encode($request->all()));
        $cachedData = Cache::get($cacheKey);

        if ($cachedData) {
            return response()->json($cachedData);
        }

        $query = Product::query();

        if ($request->has('category') && $request->category) {
            $query->where('category', $request->category);
        }

        if ($request->has('search') && $request->search) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }
        if ($request->get('sortBy') === 'popularity') {
            $query = Product::leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
                ->select(
                    'products.id',
                    'products.name',
                    'products.image',
                    'products.price',
                    'products.category',
                    'products.description',
                    'products.stock',
                    'products.created_at',
                    'products.updated_at',
                    DB::raw('COALESCE(SUM(order_items.qty), 0) as total_sold')
                )
                ->groupBy(
                    'products.id',
                    'products.name',
                    'products.image',
                    'products.price',
                    'products.category',
                    'products.description',
                    'products.stock',
                    'products.created_at',
                    'products.updated_at'
                )
                ->orderBy('total_sold', $request->get('sortOrder', 'desc'));
        } elseif ($request->has('sortBy') && in_array($request->sortBy, ['name', 'price', 'created_at'])) {
            $query->orderBy($request->sortBy, $request->get('sortOrder', 'asc'));
        }

        $products = $query->paginate(8);

        $categories = \App\Enums\ProductCategory::values();

        $response = [
            'data' => $products,
            'categories' => $categories,
            'meta' => [
                'last_page' => $products->lastPage(),
                'current_page' => $products->currentPage(),
            ]
        ];

        Cache::put($cacheKey, $response, now()->addMinutes(5));

        return response()->json($response);
    }


    public function findById($id)
    {
        try {
            $product = Product::findOrFail($id);

            return response()->json($product);
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Producto no encontrado'
            ], 404);
        }
    }
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string',
            'description' => 'nullable|string',
            'stock' => 'required|integer|min:0'
        ]);

        $path = null;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'image' => $path,
            'name' => $request->name,
            'price' => $request->price,
            'category' => $request->category,
            'description' => $request->description,
            'stock' => $request->stock ?? 0
        ]);

        Cache::flush();

        return response()->json([
            'message' => 'Producto creado exitosamente',
            'response' => 'ok',
            'product' => $product
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'image' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
            'name' => 'sometimes|required|string|max:255',
            'price' => 'sometimes|required|numeric|min:0',
            'category' => 'sometimes|required|string',
            'description' => 'nullable|string'
        ]);

        $product = Product::findOrFail($id);

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }

            $path = $request->file('image')->store('products', 'public');
            $product->image = $path;
        }

        $product->fill($request->except('image'))->save();

        Cache::flush();

        return response()->json([
            'message' => 'Producto actualizado exitosamente',
            'product' => $product
        ]);
    }

    public function delete($id)
    {
        try {
            $product = Product::findOrFail($id);
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }

            $product->delete();
            Cache::flush();
            return response()->json(['response' => 'ok'], 200);
        } catch (Exception $e) {
            return response()->json([
                'response' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}
