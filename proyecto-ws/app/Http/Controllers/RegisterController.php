<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use App\Enums\UserRole;
use App\Mail\VerifyCodeMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use App\Mail\WelcomeUserMail;

class RegisterController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'surname' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('users', 'public');
        }

        $code = rand(100000, 999999);
        Log::info("Código generado para {$request->email}: $code");

        $user = User::create([
            'name' => $request->name,
            'surname' => $request->surname,
            'email' => $request->email,
            'role' => UserRole::CLIENT->value,
            'password' => Hash::make($request->password),
            'image' => $imagePath,
            'verification_code' => $code,
            'verification_code_expires_at' => now()->addMinutes(10),
        ]);
        Mail::to($user->email)->send(new WelcomeUserMail($user));
        $token = $user->createToken('auth_token')->plainTextToken;
        Cache::forget('users_index');
        return response()->json([
            'message' => 'Usuario registrado correctamente',
            'needs_verification' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'surname' => $user->surname,
                'email' => $user->email,
                'role' => $user->role,
                'image' => $user->image ? asset('storage/' . $user->image) : null,
            ],
            'token' => $token,
        ], 201);
    }
}
