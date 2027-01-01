<?php

use App\Mail\QueuedResetPasswordEmail;
use App\Mail\QueuedVerifyEmail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Notifications\SendQueuedNotifications;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\URL;

test('verification email is queued with a signed link and rendered in both formats', function () {
    $user = User::factory()->unverified()->create(['quota_bytes' => 1000000000]);
    Queue::fake([SendQueuedNotifications::class]);

    $this->actingAs($user)->postJson('/email/verification-notification')->assertOk();

    Queue::assertPushed(SendQueuedNotifications::class, function (SendQueuedNotifications $job) use ($user) {
        if (! $job->notification instanceof QueuedVerifyEmail) {
            return false;
        }

        $mail = $job->notification->toMail($user);
        $url = $mail->viewData['actionUrl'];
        $html = view($mail->view['html'], $mail->data())->render();
        $text = view($mail->view['text'], $mail->data())->render();

        expect(URL::hasValidSignature(Request::create($url)))->toBeTrue()
            ->and($html)->toContain('تأیید ایمیل', 'dir="rtl"', e($url))
            ->and($text)->toContain('تأیید ایمیل', $url);

        return $job->notifiables->contains($user) && $job->channels === ['mail'];
    });
});

test('password reset email is queued encrypted with a correctly encoded link', function () {
    $user = User::factory()->create(['email' => 'user+files@example.com', 'quota_bytes' => 1000000000]);
    Queue::fake([SendQueuedNotifications::class]);

    $this->postJson('/forgot-password', ['email' => $user->email])->assertOk();

    Queue::assertPushed(SendQueuedNotifications::class, function (SendQueuedNotifications $job) use ($user) {
        if (! $job->notification instanceof QueuedResetPasswordEmail) {
            return false;
        }

        $mail = $job->notification->toMail($user);
        $url = $mail->viewData['actionUrl'];
        parse_str(parse_url($url, PHP_URL_QUERY), $query);
        $html = view($mail->view['html'], $mail->data())->render();
        $text = view($mail->view['text'], $mail->data())->render();

        expect($job->shouldBeEncrypted)->toBeTrue()
            ->and($query['email'])->toBe($user->email)
            ->and($url)->toContain('/password-reset/'.$job->notification->token, '%2B')
            ->and($html)->toContain('بازیابی رمز عبور', 'dir="rtl"', e($url))
            ->and($text)->toContain('بازیابی رمز عبور', $url);

        return $job->notifiables->contains($user) && $job->channels === ['mail'];
    });
});
