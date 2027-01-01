<?php

use App\Mail\QueuedVerifyEmail;
use App\Models\User;
use Illuminate\Auth\Events\Verified;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\URL;

test('current user response includes email verification status', function () {
    $unverified = User::factory()->unverified()->create(['quota_bytes' => 1000000000]);
    $verified = User::factory()->create(['quota_bytes' => 1000000000]);

    $this->actingAs($unverified)->getJson('/api/v1/user')
        ->assertOk()->assertJsonPath('data.email_verified_at', null);
    $this->actingAs($verified)->getJson('/api/v1/user')
        ->assertOk()->assertJsonPath('data.email_verified_at', $verified->email_verified_at->toJSON());
});

test('verification notifications can be resent for unverified users', function () {
    Notification::fake();
    $user = User::factory()->unverified()->create(['quota_bytes' => 1000000000]);

    $this->actingAs($user)->postJson('/email/verification-notification')->assertOk();

    Notification::assertSentTo($user, QueuedVerifyEmail::class);
});

test('already verified users receive a json response without a notification', function () {
    Notification::fake();
    $user = User::factory()->create(['quota_bytes' => 1000000000]);

    $this->actingAs($user)->postJson('/email/verification-notification')->assertOk();

    Notification::assertNothingSent();
});

test('email can be verified', function () {
    $user = User::factory()->unverified()->create();

    Event::fake();

    $verificationUrl = URL::temporarySignedRoute(
        'verification.verify',
        now()->addMinutes(60),
        ['id' => $user->id, 'hash' => sha1($user->email)]
    );

    $response = $this->actingAs($user)->get($verificationUrl);

    Event::assertDispatched(Verified::class);
    expect($user->fresh()->hasVerifiedEmail())->toBeTrue();
    $response->assertRedirect(config('app.frontend_url').'/dashboard?verified=1');
});

test('email is not verified with invalid hash', function () {
    $user = User::factory()->unverified()->create();

    $verificationUrl = URL::temporarySignedRoute(
        'verification.verify',
        now()->addMinutes(60),
        ['id' => $user->id, 'hash' => sha1('wrong-email')]
    );

    $this->actingAs($user)->get($verificationUrl);

    expect($user->fresh()->hasVerifiedEmail())->toBeFalse();
});
