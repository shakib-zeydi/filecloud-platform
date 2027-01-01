<?php

namespace App\Mail;

use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Contracts\Queue\ShouldBeEncrypted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;

class QueuedResetPasswordEmail extends ResetPassword implements ShouldBeEncrypted, ShouldQueue
{
    protected function buildMailMessage($url): MailMessage
    {
        return (new MailMessage)
            ->subject('بازیابی رمز عبور | فایل‌کلاد')
            ->view(['html' => 'emails.auth', 'text' => 'emails.auth-text'], [
                'heading' => 'بازیابی رمز عبور',
                'description' => 'درخواست بازیابی رمز عبور حساب فایل‌کلاد شما را دریافت کردیم. برای انتخاب رمز عبور جدید، روی دکمه زیر بزنید.',
                'actionText' => 'انتخاب رمز عبور جدید',
                'actionUrl' => $url,
                'expiry' => 'این لینک تا '.config('auth.passwords.'.config('auth.defaults.passwords').'.expire').' دقیقه معتبر است.',
                'notice' => 'اگر درخواست بازیابی رمز عبور نداده‌اید، نیازی به انجام کاری نیست و رمز عبور شما تغییر نمی‌کند.',
            ]);
    }
}
