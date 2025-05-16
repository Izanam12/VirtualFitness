<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ShoppingCart;
use App\Models\Product;

class ShoppingCartController extends Controller
{

    public function index()
    {
        $userId = auth()->id();
        $cartItems = ShoppingCart::where('user_id', $userId)->with('product')->get();

        return response()->json($cartItems);
    }

    public function store(Request $request, $id)
    {
        $request->validate([
            'qty' => 'nullable|integer|min:1',
        ]);

        $quantity = $request->input('qty', 1);

        $userId = auth()->id();

        if (!$userId) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $product = Product::find($id);
        if (!$product) {
            return response()->json(['message' => 'Producto no encontrado'], 404);
        }

        $cartItem = ShoppingCart::where('user_id', $userId)
            ->where('product_id', $id)
            ->first();

        if ($cartItem) {
            $cartItem->increment('qty', $quantity);
        } else {
            ShoppingCart::create([
                'user_id' => $userId,
                'product_id' => $id,
                'qty' => $quantity,
            ]);
        }

        return response()->json(['message' => 'Producto agregado al carrito'], 201);
    }



    public function update(Request $request, $id)
    {
        $request->validate([
            'qty' => 'required|integer|min:1',
        ]);

        $cartItem = ShoppingCart::where('id', $id)->where('user_id', auth()->id())->first();

        if (!$cartItem) {
            return response()->json(['message' => 'Producto no encontrado en el carrito'], 404);
        }

        $cartItem->update(['qty' => $request->qty]);

        return response()->json(['message' => 'Cantidad actualizada']);
    }

    public function destroy($id)
    {
        $cartItem = ShoppingCart::where('id', $id)->where('user_id', auth()->id())->first();

        if (!$cartItem) {
            return response()->json(['message' => 'Producto no encontrado en el carrito'], 404);
        }

        $cartItem->delete();

        return response()->json(['message' => 'Producto eliminado del carrito']);
    }

    public function clear()
    {
        ShoppingCart::where('user_id', auth()->id())->delete();

        return response()->json(['message' => 'Carrito vaciado']);
    }
}
