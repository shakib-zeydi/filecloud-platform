<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class EmailVerificationNotificationController extends Controller
{
    /**
     * Send a new email verification notification.
     */
    public function store(Request $request): JsonResponse|RedirectResponse
    {
        if ($request->user()->hasVerifiedEmail()) {
            if ($request->expectsJson()) {
                return ApiResponse::success(message: 'ایمیل شما قبلاً تایید شده است.');
            }

            return redirect()->intended('/dashboard');
        }

        $request->user()->sendEmailVerificationNotification();

        return ApiResponse::success(message: 'لینک تایید ایمیل، به آدرس ایمیل شما ارسال شد.');
    }
}
