<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        Log::info('ADMIN middleware: user', ['role' => $request->user()?->role]);
        if (Auth::check() && Auth::user()->role === UserRole::ADMIN) {
            return $next($request);
        }

        return response()->json(['error' => 'Access denied'], 403);
    }
}
