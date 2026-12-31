<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Socialite;

class GoogleOAuthController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback(): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (Exception $exception) {
            report($exception);
            return redirect(rtrim(config('app.frontend_url'), '/') . '/?auth_error=google');
        }

        if (!$googleUser->getId() || !$googleUser->getEmail() || ($googleUser->user['email_verified'] ?? false) !== true) {
            return redirect(rtrim(config('app.frontend_url'), '/') . '/?auth_error=unverified');
        }

        $user = User::where('google_id', $googleUser->getId())->first();

        if (!$user) {
            if (User::withTrashed()->where('email', $googleUser->getEmail())->orWhere('google_id', $googleUser->getId())->exists()) {
                return redirect(rtrim(config('app.frontend_url'), '/') . '/?auth_error=existing_account');
            }

            $user = User::create([
                'name' => $googleUser->getName() ?: $googleUser->getEmail(),
                'email' => $googleUser->getEmail(),
                'email_verified_at' => now(),
                'password' => Str::password(),
                'google_id' => $googleUser->getId(),
                'quota_bytes' => 1000 ** 3, // 1 GB
            ]);
        } elseif (!$user->hasVerifiedEmail() && strcasecmp($user->email, $googleUser->getEmail()) === 0) {
            $user->markEmailAsVerified();
        }

        Auth::login($user);

        return redirect(rtrim(config('app.frontend_url'), '/') . '/dashboard');
    }
}
