<?php
    namespace App\Http\Middleware;

    use Closure;
    use Illuminate\Http\Request;
    use Laravel\Sanctum\PersonalAccessToken;
    use Carbon\Carbon;
    
    class ExpireTokens
    {
        public function handle(Request $request, Closure $next)
        {
            $expirationTime = Carbon::now()->subMinutes(config('sanctum.expiration', 60));
    
            PersonalAccessToken::where('created_at', '<', $expirationTime)->delete();
    
            return $next($request);
        }
    }
    
?>