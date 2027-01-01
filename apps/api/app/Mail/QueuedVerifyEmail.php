<?php

namespace App\Mail;

use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;

class QueuedVerifyEmail extends VerifyEmail implements ShouldQueue
{
    protected function buildMailMessage($url): MailMessage
    {
        return (new MailMessage)
            ->subject('تأیید آدرس ایمیل | فایل‌کلاد')
            ->view(['html' => 'emails.auth', 'text' => 'emails.auth-text'], [
                'heading' => 'ایمیلتان را تأیید کنید',
                'description' => 'برای ورود به فضای شخصی فایل‌کلاد و دسترسی به فایل‌هایتان، آدرس ایمیل خود را تأیید کنید.',
                'actionText' => 'تأیید ایمیل',
                'actionUrl' => $url,
                'expiry' => 'این لینک تا '.config('auth.verification.expire', 60).' دقیقه معتبر است.',
                'notice' => 'اگر در فایل‌کلاد حسابی نساخته‌اید، نیازی به انجام کاری نیست.',
            ]);
    }
}
