<?php
namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use App\Enums\OrderStatus;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderDeliveredMail;

class AdminVerificationController extends Controller
{
    public function show($id)
    {
        $order = Order::with('items.product', 'user')->find($id);

        if (!$order) {
            return response()->json(['message' => 'Pedido no encontrado'], 404);
        }

        return response()->json([
            'id' => $order->id,
            'cliente' => $order->user->name,
            'email' => $order->user->email,
            'estado' => $order->status,
            'productos' => $order->items->map(fn($item) => [
                'producto' => $item->product->name,
                'cantidad' => $item->qty,
                'precio_unitario' => $item->price,
                'total' => $item->price * $item->qty,
            ]),
            'total' => $order->total,
        ]);
    }

    public function confirm(Request $request, $id)
    {   
        $codigo = $request->input('codigo');

    if ($codigo !== env('CODIGO_SECRETO')) {
        return response()->json(['success' => false, 'message' => 'Código incorrecto'], 403);
    }
        $order = Order::find($id);

        if (!$order) {
            return response()->json(['message' => 'Pedido no encontrado'], 404);
        }

        $order->status = OrderStatus::DELIVERED->value;
        $order->save();
        Mail::to($order->user->email)->send(new OrderDeliveredMail($order));
        return response()->json([
            'message' => 'Pedido marcado como recogido',
            'success' => true,
            'estado_actual' => $order->status,
        ]);
    }
}