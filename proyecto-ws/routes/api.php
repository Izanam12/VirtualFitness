<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UsersController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ShoppingCartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\EmailVerificationController;
use App\Enums\ProductCategory;
use App\Enums\OrderStatus;
use App\Http\Controllers\AdminVerificationController;
use App\Http\Controllers\CoachController;
use App\Http\Controllers\ForgotPasswordController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/users', [UsersController::class, 'index']);
    Route::get('/users/role/{role}', [UsersController::class, 'indexByRole']);
    Route::post('/users/new', [UsersController::class, 'create']);
    Route::post('users/update/{id}', [UsersController::class, 'update']);
    Route::delete('users/delete/{id}', [UsersController::class, 'delete']);

    Route::post('/products/new', [ProductController::class, 'store']);
    Route::put('/products/update/{id}',[ProductController::class, 'update']);
    Route::delete('/products/delete/{id}',[ProductController::class, 'delete']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/admin/orders/{id}', [OrderController::class, 'showAdmin']);
    Route::patch('/admin/orders/{id}/status', [OrderController::class, 'updateStatus']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/booking/{id}', [BookingController::class, 'update']);
    Route::post('/bookings/{id}/status', [BookingController::class, 'updateStatus']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    Route::post('/bookings/{id}/addNote', [BookingController::class, 'addNote']);
    Route::post('/delegate/{id}', [BookingController::class, 'delegate']);

    Route::post('/coaches/{id}/holidays', [CoachController::class, 'addHoliday']);
});

Route::post("/login",[LoginController::class, 'login']);

Route::get('/products', [ProductController::class, 'index']);
Route::get('/product/{id}', [ProductController::class, 'findById']);

Route::get('/coaches/full', [CoachController::class, 'index']);
Route::get('/coaches/{id}', [CoachController::class, 'show']);
Route::get('/coaches/{id}/available-hours', [CoachController::class, 'availableHours']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [LoginController::class, 'logout']);
    Route::get('/user', [UserController::class, 'index']);
    Route::post('/user/update', [UserController::class, 'update']);

    Route::get('/cart', [ShoppingCartController::class, 'index']);
    Route::post('/cart/add/{id}', [ShoppingCartController::class, 'store']);
    Route::put('/cart/{id}', [ShoppingCartController::class, 'update']);
    Route::delete('/cart/remove/{id}', [ShoppingCartController::class, 'destroy']);
    Route::delete('/cart/clear', [ShoppingCartController::class, 'clear']);

    Route::post('/order/create', [OrderController::class, 'store']);
    Route::get('/order/get/{id}', [OrderController::class, 'show']);
    Route::get('/orders/user', [OrderController::class, 'indexByUser']);

    Route::get('/userBookings', [BookingController::class, 'getUserBookings']);
    Route::post('/bookings/new', [BookingController::class, 'store']);

    Route::post('/checkout', [OrderController::class, 'checkout']);
    Route::post('/bookings/cancel/{id}', [BookingController::class, 'cancel']);
});

Route::middleware(['auth:sanctum', 'coach'])->group(function () {
    Route::get('/bookings/coach', [BookingController::class, 'getCoachBookings']);
    Route::post('/bookings/{id}/addNote', [BookingController::class, 'addNote']);

    Route::get('/users', [UsersController::class, 'index']);
    Route::get('/users/role/{role}', [UsersController::class, 'indexByRole']);

    Route::post('/products/new', [ProductController::class, 'store']);
    Route::put('/products/update/{id}',[ProductController::class, 'update']);
    Route::delete('/products/delete/{id}',[ProductController::class, 'delete']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/admin/orders/{id}', [OrderController::class, 'showAdmin']);
    Route::patch('/admin/orders/{id}/status', [OrderController::class, 'updateStatus']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/booking/{id}', [BookingController::class, 'update']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    Route::post('/bookings/{id}/status', [BookingController::class, 'updateStatus']);
});


Route::post("/register", [RegisterController::class, 'register']);
Route::post('/verify-email', [EmailVerificationController::class, 'verify']);
Route::post('/resend-code', [EmailVerificationController::class, 'resendCode']);

Route::get('/product-categories', function () {
    return response()->json([
        'categories' => ProductCategory::values(),
    ]);
});

Route::middleware('auth:sanctum')->get('/order-status', function () {
    return response()->json([
        'statuses' => OrderStatus::values(),
    ]);
});

Route::get('/admin/verificar/{id}', [AdminVerificationController::class, 'show']);
Route::get('/admin/verificar/{id}', [AdminVerificationController::class, 'show']);
Route::post('/admin/verificar/{id}', [AdminVerificationController::class, 'confirm']);
Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLink']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
