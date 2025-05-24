<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PendingOrder;
use App\Models\Product;
use App\Models\ShoppingCart;
use App\Enums\OrderStatus;

use App\Mail\OrderConfirmedMail;
use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Checkout\Session as StripeSession;

use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\VerifyCodeMail;
use App\Mail\OrderReadyMail;
use App\Mail\LowStockAlert;
use App\Models\User;


class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('user')->orderBy('created_at', 'desc')->get();
        return response()->json($orders);
    }


    public function indexByUser()
    {
        $userId = auth()->id();
        $orders = Order::with('items')
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }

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

            if (!$product) {
                return response()->json(['message' => 'Producto no encontrado.'], 400);
            }

            if ($product->stock < $cartItem->qty) {
                return response()->json([
                    'message' => "No hay suficiente stock para el producto: {$product->name}"
                ], 400);
            }

            $total += $product->price * $cartItem->qty;

            $orderItems[] = [
                'product_id' => $cartItem->product_id,
                'qty' => $cartItem->qty,
                'price' => $product->price,
            ];
        }

        $order = Order::create([
            'user_id' => $userId,
            'status' => OrderStatus::PENDING,
            'total' => $total,
        ]);

        foreach ($orderItems as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'qty' => $item['qty'],
                'price' => $item['price'],
            ]);
        }

        foreach ($cartItems as $cartItem) {
            $product = Product::find($cartItem->product_id);

            if (!$product) continue;

            $product->decrement('stock', $cartItem->qty);
            $product->refresh();

            if ($product->stock < 5) {
                $adminsAndCoaches = User::whereIn('role', ['admin', 'coach'])->get();

                foreach ($adminsAndCoaches as $user) {
                    Mail::to($user->email)->send(new LowStockAlert($product));
                }
            }
        }

        ShoppingCart::where('user_id', $userId)->delete();

        return response()->json(['message' => 'Pedido realizado exitosamente', 'order' => $order], 201);
    }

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

    public function showAdmin($id)
    {
        $order = Order::with('items.product', 'user')->find($id);

        if (!$order) {
            return response()->json(['message' => 'Pedido no encontrado'], 404);
        }

        return response()->json([
            'message' => 'Detalles del pedido',
            'order' => $order
        ], 200);
    }

    public function destroy($id)
    {
        try {
            $order = Order::findOrFail($id);
            $order->delete();
            return response()->json(['response' => 'ok'], 200);
        } catch (\Exception $e) {
            return response()->json(['response' => 'error'], 500);
        }
    }

    public function checkout(Request $request)
    {
        $user = auth()->user();

        if (is_null($user->email_verified_at)) {
            try {
                Mail::to($user->email)->send(new VerifyCodeMail($user));
                Log::info("Correo de verificación enviado a {$user->email}");
            } catch (\Exception $e) {
                Log::error("Fallo al enviar correo a {$user->email}: " . $e->getMessage());
            }

            return response()->json([
                'redirect' => 'http://localhost:3000/verify-email',
                'message' => 'Debes verificar tu correo antes de continuar.'
            ], 403);
        }

        Stripe::setApiKey(env('STRIPE_SECRET'));

        $userId = $user->id;

        $cartData = array_map(function ($item) {
            return [
                'id' => $item['id'] ?? $item['product_id'],
                'quantity' => $item['quantity'] ?? $item['qty'] ?? 1,
            ];
        }, $request->items);

        $cartData = json_decode(json_encode($cartData), true);

        if (empty($cartData)) {
            return response()->json(['message' => 'El carrito está vacío'], 400);
        }

        $pendingOrder = PendingOrder::create([
            'user_id' => $userId,
            'cart' => $cartData,
        ]);

        $lineItems = collect($request->items)->map(function ($item) {
            return [
                'price_data' => [
                    'currency' => 'eur',
                    'product_data' => [
                        'name' => $item['name'],
                    ],
                    'unit_amount' => intval(floatval($item['price']) * 100),
                ],
                'quantity' => $item['quantity'],
            ];
        });

        $session = StripeSession::create([
            'payment_method_types' => ['card'],
            'line_items' => $lineItems->toArray(),
            'mode' => 'payment',
            'success_url' => route('checkout.success') . '?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => route('checkout.cancel'),
            'customer_email' => $user->email,
            'metadata' => [
                'pending_order_id' => $pendingOrder->id,
            ],
        ]);

        return response()->json(['url' => $session->url]);
    }


    public function success(Request $request)
    {
        Stripe::setApiKey(env('STRIPE_SECRET'));

        $sessionId = $request->get('session_id');
        $session = StripeSession::retrieve($sessionId);
        $pendingOrderId = $session->metadata->pending_order_id ?? null;

        $pendingOrder = PendingOrder::find($pendingOrderId);

        if (!$pendingOrder) {
            return response()->json(['error' => 'No se pudo recuperar el carrito.'], 400);
        }

        $userId = $pendingOrder->user_id;
        $cartItems = is_string($pendingOrder->cart)
            ? json_decode($pendingOrder->cart, true)
            : $pendingOrder->cart;

        $total = $session->amount_total / 100;

        $order = Order::create([
            'user_id' => $userId,
            'total' => $total,
            'status' => OrderStatus::PROCESSING,
            'payment_status' => 'paid',
            'payment_id' => $session->payment_intent,

        ]);

        foreach ($cartItems as $item) {
            $product = Product::find($item['id']);
            if (!$product) {
                continue;
            }
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $product->id,
                'qty' => $item['quantity'],
                'price' => $product->price,
            ]);
            $product->decrement('stock', $item['quantity']);
            $product->refresh();
            if ($product->stock < 5) {
                $adminsAndCoaches = User::whereIn('role', ['admin', 'coach'])->get();

                foreach ($adminsAndCoaches as $user) {
                    Mail::to($user->email)->send(new LowStockAlert($product));
                }
            }
        }

        ShoppingCart::where('user_id', $userId)->delete();
        $pendingOrder->delete();

        $order->load(['user', 'items.product']);

        try {
            $user = $order->user;
            Mail::to($user->email)->send(new OrderConfirmedMail($order));
            Log::info("Correo de confirmación enviado a {$user->email}");
        } catch (\Exception $e) {
            Log::error("Fallo al enviar correo a {$user->email}: " . $e->getMessage());
        }
        return redirect('http://localhost:3000/success')
            ->withCookie(cookie('order_id', $order->id, 60));
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => [new \Illuminate\Validation\Rules\Enum(OrderStatus::class)],
        ]);

        $order = Order::with('user', 'items.product')->find($id);

        if (!$order) {
            return response()->json(['message' => 'Pedido no encontrado'], 404);
        }

        $order->status = $request->status;
        $order->save();

        if ($request->status === OrderStatus::READY->value) {
            try {
                Mail::to($order->user->email)->send(new OrderReadyMail($order));
            } catch (\Exception $e) {
                Log::error("No se pudo enviar el correo de pedido listo: " . $e->getMessage());
            }
        }

        return response()->json(['success' => true, 'message' => 'Estado actualizado']);
    }
}
