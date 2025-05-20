<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Mail\VerifyCodeMail;
use Illuminate\Support\Facades\Mail;

class EmailVerificationController extends Controller
{
    public function verify(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'code' => 'required|digits:6',
    ]);

    $user = User::where('email', $request->email)->first();

    if (!$user || $user->verification_code !== $request->code) {
        return response()->json(['message' => 'Código incorrecto'], 422);
    }

    if ($user->verification_code_expires_at->isPast()) {
        return response()->json(['message' => 'Código expirado'], 422);
    }

    $user->update([
        'email_verified_at' => now(),
        'verification_code' => null,
        'verification_code_expires_at' => null,
    ]);

    return response()->json(['message' => 'Correo verificado correctamente']);
}

public function resendCode(Request $request)
{
    $request->validate(['email' => 'required|email']);
    $user = User::where('email', $request->email)->firstOrFail();

    $code = rand(100000, 999999);
    $user->update([
        'verification_code' => $code,
        'verification_code_expires_at' => now()->addMinutes(10),
    ]);

    Mail::to($user->email)->send(new VerifyCodeMail($user));

    return response()->json(['message' => 'Código reenviado con éxito.']);
}


}
