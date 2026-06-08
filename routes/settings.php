<?php

use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SecurityController;
use App\Http\Controllers\Settings\ClubSettingsController;
use App\Http\Controllers\Settings\LoyaltySettingsController;
use App\Http\Controllers\Settings\TariffController;
use App\Http\Controllers\Settings\ZoneController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::redirect('settings', '/settings/club');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/security', [SecurityController::class, 'edit'])->name('security.edit');

    Route::put('settings/password', [SecurityController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('user-password.update');

    Route::inertia('settings/appearance', 'settings/appearance')->name('appearance.edit');
    Route::get('settings/club', [ClubSettingsController::class, 'edit'])->name('settings.club');
    Route::patch('settings/club', [ClubSettingsController::class, 'update'])->name('settings.club.update');
    Route::get('settings/loyalty', [LoyaltySettingsController::class, 'edit'])->name('settings.loyalty');
    Route::patch('settings/loyalty', [LoyaltySettingsController::class, 'update'])->name('settings.loyalty.update');
    Route::get('settings/zones', [ZoneController::class, 'index'])->name('settings.zones');
    Route::post('settings/zones', [ZoneController::class, 'store'])->name('settings.zones.store');
    Route::patch('settings/zones/{zone}', [ZoneController::class, 'update'])->name('settings.zones.update');
    Route::delete('settings/zones/{zone}', [ZoneController::class, 'destroy'])->name('settings.zones.destroy');
    Route::get('settings/tariffs', [TariffController::class, 'index'])->name('settings.tariffs');
    Route::get('settings/tariffs/create', [TariffController::class, 'create'])->name('settings.tariffs.create');
    Route::post('settings/tariffs', [TariffController::class, 'store'])->name('settings.tariffs.store');
    Route::get('settings/tariffs/{tariff}/edit', [TariffController::class, 'edit'])->name('settings.tariffs.edit');
    Route::put('settings/tariffs/{tariff}', [TariffController::class, 'update'])->name('settings.tariffs.update');
    Route::delete('settings/tariffs/{tariff}', [TariffController::class, 'destroy'])->name('settings.tariffs.destroy');
});
