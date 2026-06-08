<?php

use App\Http\Controllers\Api\AgentAuthController;
use App\Http\Controllers\Api\PublicClubSettingsController;
use App\Http\Controllers\Api\CloudPaymentsWebhookController;
use App\Http\Controllers\ClubMapController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MobileAuthController;
use App\Http\Controllers\Api\MobileClubController;

Route::post('payments/cloudpayments/webhook/{event}', [CloudPaymentsWebhookController::class, 'handle'])
    ->name('api.payments.cloudpayments.webhook');

Route::middleware('current.club')->group(function () {
    Route::get('settings/club', [PublicClubSettingsController::class, 'show'])
        ->name('api.settings.club');
});

Route::middleware('agent.key')->group(function () {
    Route::get('agent/club-settings', [AgentAuthController::class, 'clubSettings'])
        ->name('api.agent.club-settings');

    Route::get('agent/news', [AgentAuthController::class, 'news'])
        ->name('api.agent.news');

    Route::post('agent/auth/login', [AgentAuthController::class, 'login'])
        ->name('api.agent.auth.login');

    Route::post('agent/auth/register', [AgentAuthController::class, 'register'])
        ->name('api.agent.auth.register');

    Route::middleware('agent.user')->group(function () {
        Route::get('agent/auth/me', [AgentAuthController::class, 'me'])
            ->name('api.agent.auth.me');

        Route::get('agent/balance', [AgentAuthController::class, 'balance'])
            ->name('api.agent.balance');

        Route::get('agent/tariffs', [AgentAuthController::class, 'tariffs'])
            ->name('api.agent.tariffs');

        Route::post('agent/tariffs/purchase', [AgentAuthController::class, 'purchaseTariff'])
            ->name('api.agent.tariffs.purchase');

        Route::get('agent/tariffs/purchases/pending', [AgentAuthController::class, 'pendingTariffPurchases'])
            ->name('api.agent.tariffs.purchases.pending');

        Route::post('agent/tariffs/purchases/activate', [AgentAuthController::class, 'activateTariffPurchase'])
            ->name('api.agent.tariffs.purchases.activate');

        Route::get('agent/sessions/active', [AgentAuthController::class, 'activeUserSessions'])
            ->name('api.agent.sessions.active');

        Route::get('agent/transactions/history', [AgentAuthController::class, 'transactionHistory'])
            ->name('api.agent.transactions.history');

        Route::get('agent/support/summary', [AgentAuthController::class, 'supportSummary'])
            ->name('api.agent.support.summary');

        Route::get('agent/support/messages', [AgentAuthController::class, 'supportMessages'])
            ->name('api.agent.support.messages');

        Route::post('agent/support/messages', [AgentAuthController::class, 'sendSupportMessage'])
            ->name('api.agent.support.messages.send');

        Route::get('agent/shop/products', [AgentAuthController::class, 'shopProducts'])
            ->name('api.agent.shop.products');

        Route::post('agent/shop/purchase', [AgentAuthController::class, 'purchaseShop'])
            ->name('api.agent.shop.purchase');
    });

    Route::post('club-map/identify', [ClubMapController::class, 'identifyAgent'])
        ->name('api.club-map.identify');

    Route::get('agent/club-map/spots', [ClubMapController::class, 'agentSpots'])
        ->name('api.agent.club-map.spots');

    Route::get('agent/club-map/spots/{spot}/active-session', [ClubMapController::class, 'agentSpotActiveSession'])
        ->name('api.agent.club-map.spots.active-session');

    Route::post('club-map/spots/{spot}/heartbeat', [ClubMapController::class, 'heartbeat'])
        ->name('api.club-map.spots.heartbeat');
});

Route::post('mobile/auth/login', [MobileAuthController::class, 'login'])->name('api.mobile.auth.login');
Route::get('mobile/clubs', [MobileClubController::class, 'index'])->name('api.mobile.clubs.index');
