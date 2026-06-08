<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\BlockRootAuthRoutes;
use App\Http\Middleware\EnsureAdminAccess;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\ResolveClubByAgentKey;
use App\Http\Middleware\ResolveCurrentClub;
use App\Http\Middleware\ValidateAgentUserToken;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->alias([
            'agent.key' => ResolveClubByAgentKey::class,
            'agent.user' => ValidateAgentUserToken::class,
            'admin.access' => EnsureAdminAccess::class,
            'current.club' => ResolveCurrentClub::class,
        ]);

        $middleware->web(append: [
            HandleAppearance::class,
            BlockRootAuthRoutes::class,
            ResolveCurrentClub::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
