<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OrderController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

Route::middleware(['web'])->group(function () {
    Route::get('/checkout/success', [OrderController::class, 'success'])->name('checkout.success');
});

Route::get('/checkout/cancel', function () {
    return response()->json(['message' => 'Pago cancelado']);
})->name('checkout.cancel');


