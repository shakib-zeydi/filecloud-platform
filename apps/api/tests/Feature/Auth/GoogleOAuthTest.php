<?php

use App\Models\User;
use Laravel\Socialite\Socialite;
use Laravel\Socialite\Two\User as GoogleUser;

test('a verified google user can sign in', function () {
    Socialite::fake('google', GoogleUser::fake(['email_verified' => true]));

    $this->get('/auth/google/callback')->assertRedirect('http://localhost:3000/dashboard');

    $user = User::where('google_id', '123456789')->firstOrFail();
    $this->assertAuthenticatedAs($user);
    expect($user->email_verified_at)->not->toBeNull();
});

test('returning google users keep their password and quota', function () {
    $user = User::factory()->create(['google_id' => '123456789', 'quota_bytes' => 2000]);
    $password = $user->password;
    Socialite::fake('google', GoogleUser::fake(['email_verified' => true]));

    $this->get('/auth/callback')->assertRedirect('http://localhost:3000/dashboard');

    $this->assertAuthenticatedAs($user);
    expect($user->fresh()->password)->toBe($password)->and($user->fresh()->quota_bytes)->toBe(2000);
});

test('google login does not take over an existing email account', function () {
    $user = User::factory()->create(['email' => 'test@example.com']);
    Socialite::fake('google', GoogleUser::fake(['email_verified' => true]));

    $this->get('/auth/callback')->assertRedirect('http://localhost:3000/?auth_error=existing_account');

    $this->assertGuest();
    expect($user->fresh()->google_id)->toBeNull();
});

test('google login requires a verified email', function () {
    Socialite::fake('google', GoogleUser::fake(['email_verified' => false]));

    $this->get('/auth/callback')->assertRedirect('http://localhost:3000/?auth_error=unverified');

    $this->assertGuest();
    $this->assertDatabaseCount('users', 0);
});
