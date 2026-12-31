<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\PasswordResetRequest;
use App\Services\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;

class PasswordResetLinkController extends Controller
{
    /**
     * Handle an incoming password reset link request.
     *
     * @throws ValidationException
     */
    public function store(PasswordResetRequest $request): JsonResponse
    {
        $request->handlePasswordResetRequest();
        return ApiResponse::success(message: 'یک لینک بازنشانی رمزعبور، به آدرش ایمیل شما ارسال شد.');
    }
}
