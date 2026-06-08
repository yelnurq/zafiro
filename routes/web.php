<?php

use App\Http\Controllers\Admin\AdminPortalController;
use App\Http\Controllers\Admin\ProductArchiveController;
use App\Http\Controllers\ActivityLogController;
use App\Http\Controllers\BalanceController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CashRegisterController;
use App\Http\Controllers\ClubMapController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ConnectionRequestController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProductCategoryController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\SupportController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::get('/', function (\Illuminate\Http\Request $request) {
    if ($request->attributes->get('currentClub') !== null) {
        return auth()->check()
            ? to_route('dashboard')
            : to_route('login');
    }

    return inertia('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::post('/lead-requests', [ConnectionRequestController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('lead-requests.store');

$baseDomain = (string) config('app.base_domain', 'zafiro.kz');
$adminSubdomain = (string) config('app.admin_subdomain', 'zafiroadmin');

foreach ([$baseDomain, 'www.'.$baseDomain] as $rootHost) {
    Route::domain($rootHost)->group(function () {
        Route::any('/dashboard', fn () => abort(404));
        Route::any('/login', fn () => abort(404));
        Route::any('/register', fn () => abort(404));
    });
}

Route::domain($adminSubdomain.'.'.$baseDomain)
    ->middleware(['auth', 'verified', 'admin.access'])
    ->group(function () {
        Route::get('/', [AdminPortalController::class, 'index'])->name('admin.portal');
        Route::get('/clubs', [AdminPortalController::class, 'clubs'])->name('admin.clubs');
        Route::get('/payments', [AdminPortalController::class, 'payments'])->name('admin.payments');
        Route::get('/logs', [AdminPortalController::class, 'logs'])->name('admin.logs');
        Route::get('/leads', [AdminPortalController::class, 'leads'])->name('admin.leads');
        Route::get('/products-archive', [ProductArchiveController::class, 'index'])->name('admin.products-archive.index');
        Route::post('/products-archive', [ProductArchiveController::class, 'store'])->name('admin.products-archive.store');
        Route::delete('/products-archive/{archive}', [ProductArchiveController::class, 'destroy'])
            ->whereNumber('archive')
            ->name('admin.products-archive.destroy');
        Route::post('/clubs', [AdminPortalController::class, 'storeClub'])->name('admin.clubs.store');
        Route::patch('/leads/{lead}/status', [AdminPortalController::class, 'updateLeadStatus'])->name('admin.leads.status');
        Route::patch('/clubs/{club}/status', [AdminPortalController::class, 'toggleClubStatus'])->name('admin.clubs.status');
        Route::post('/clubs/{club}/agent-key/regenerate', [AdminPortalController::class, 'regenerateAgentKey'])->name('admin.clubs.agent-key.regenerate');
    });

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('activity-log', [ActivityLogController::class, 'index'])->name('activity-log.index');
    Route::get('orders', [OrderController::class, 'index'])->name('orders.index');
    Route::inertia('api-docs', 'api-docs')->name('api-docs');
    Route::get('api/club-map/spots', [ClubMapController::class, 'apiSpots'])->name('api.club-map.spots');
    Route::get('users', [UserController::class, 'index'])->name('users.index');
    Route::get('users/create', [UserController::class, 'create'])->name('users.create');
    Route::post('users', [UserController::class, 'store'])->name('users.store');
    Route::get('users/{user}/edit', [UserController::class, 'edit'])->name('users.edit');
    Route::put('users/{user}', [UserController::class, 'update'])->name('users.update');
    Route::patch('users/{user}/status', [UserController::class, 'updateStatus'])->name('users.status');
    Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
    Route::post('users/{user}/top-up', [BalanceController::class, 'topUp'])->name('users.top-up');
    Route::get('cash-register', [CashRegisterController::class, 'index'])->name('cash-register.index');
    Route::post('cash-register/orders', [CashRegisterController::class, 'store'])->name('cash-register.store');
    Route::post('cash-register/shifts/open', [CashRegisterController::class, 'openShift'])->name('cash-register.shifts.open');
    Route::post('cash-register/shifts/close', [CashRegisterController::class, 'closeShift'])->name('cash-register.shifts.close');
    Route::get('cash-register/shifts/current', [CashRegisterController::class, 'getCurrentShift'])->name('cash-register.shifts.current');
    Route::get('cash-register/reports/x', [CashRegisterController::class, 'getXReport'])->name('cash-register.reports.x');
    Route::get('cash-register/reports/z', [CashRegisterController::class, 'getZReport'])->name('cash-register.reports.z');
    Route::get('club-map', [ClubMapController::class, 'index'])->name('club-map.index');
    Route::post('club-map/spots', [ClubMapController::class, 'store'])->name('club-map.spots.store');
    Route::patch('club-map/spots/{spot}', [ClubMapController::class, 'update'])->name('club-map.spots.update');
    Route::delete('club-map/spots/{spot}', [ClubMapController::class, 'destroy'])->name('club-map.spots.destroy');
    Route::post('club-map/actions', [ClubMapController::class, 'action'])->name('club-map.actions');
    Route::get('products', [ProductController::class, 'index'])->name('products.index');
    Route::get('products/create', [ProductController::class, 'create'])->name('products.create');
    Route::post('products', [ProductController::class, 'store'])->name('products.store');
    Route::get('product-categories/create', [ProductCategoryController::class, 'create'])->name('product-categories.create');
    Route::post('product-categories', [ProductCategoryController::class, 'store'])->name('product-categories.store');
    Route::get('products/{product}/edit', [ProductController::class, 'edit'])->name('products.edit');
    Route::put('products/{product}', [ProductController::class, 'update'])->name('products.update');
    Route::delete('products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
    Route::post('products/archive/{archive}/import', [ProductController::class, 'importArchive'])
        ->whereNumber('archive')
        ->name('products.archive.import');
    Route::get('news', [NewsController::class, 'index'])->name('news.index');
    Route::get('news/create', [NewsController::class, 'create'])->name('news.create');
    Route::post('news', [NewsController::class, 'store'])->name('news.store');
    Route::get('news/{news}/edit', [NewsController::class, 'edit'])->name('news.edit');
    Route::put('news/{news}', [NewsController::class, 'update'])->name('news.update');
    Route::delete('news/{news}', [NewsController::class, 'destroy'])->name('news.destroy');
    Route::get('support', [SupportController::class, 'index'])->name('support.index');
    Route::get('support/{user}', [SupportController::class, 'show'])->name('support.show');
    Route::get('reviews', [ReviewController::class, 'index'])->name('reviews.index');
    Route::post('support/{user}/messages', [SupportController::class, 'storeMessage'])->name('support.messages.store');
});

require __DIR__.'/settings.php';
