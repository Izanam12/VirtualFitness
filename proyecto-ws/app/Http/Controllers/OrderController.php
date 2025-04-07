<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Requests\UpdateOrderRequest;
use App\Models\ShoppingCart;
use App\Models\OrderItem;
use App\Enums\OrderStatus;
use App\Models\Product;
use Exception;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {

        $orders = Order::all();
        return response()->json($orders);
        
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreOrderRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store()
    {
        $userId = auth()->id();
        
        $cartItems = ShoppingCart::where('user_id', $userId)->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['message' => 'Carrito vacío'], 400);
        }

        $total = 0;
        $orderItems = [];

        foreach ($cartItems as $cartItem) {

            $product = Product::find($cartItem->product_id);

        if (!$product || $product->stock < $cartItem->qty) {
            return response()->json([
                'message' => "No hay suficiente stock para el producto: {$product->name}"
            ], 400);
        }

            $total += $cartItem->product->price * $cartItem->qty;

            $orderItems[] = [
                'product_id' => $cartItem->product_id,
                'qty' => $cartItem->qty,    
                'price' => $cartItem->product->price,
            ];
        }

        $order = Order::create([
            'user_id' => $userId,
            'status' => OrderStatus::PENDING,
            'total' => $total,
        ]);

        foreach ($orderItems as &$item) {
            $item['order_id'] = $order->id;
        }

        OrderItem::insert($orderItems);

        foreach ($cartItems as $cartItem) {
            $product = Product::find($cartItem->product_id);
            $product->decrement('stock', $cartItem->qty);
        }

        ShoppingCart::where('user_id', $userId)->delete();

        return response()->json(['message' => 'Pedido realizado exitosamente', 'order' => $order], 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Order  $order
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $userId = auth()->id();

    $order = Order::where('id', $id)
                  ->where('user_id', $userId)
                  ->with('items.product')
                  ->first();

    if (!$order) {
        return response()->json(['message' => 'Pedido no encontrado o no autorizado'], 403);
    }

    return response()->json([
        'message' => 'Detalles del pedido',
        'order' => $order
    ], 200);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Order  $order
     * @return \Illuminate\Http\Response
     */
    public function edit(Order $order)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateOrderRequest  $request
     * @param  \App\Models\Order  $order
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateOrderRequest $request, Order $order)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Order  $order
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        try {
            $order = Order::findOrFail($id);
            $order->delete();
            return response()->json(['response' => 'ok'], 200);
        } catch (Exception $e) {
            return response()->json(['response' => 'error'], 500);
        }
    }
}
