<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class BlockRootAuthRoutes
{
    /**
     * Block auth/app entry routes on the marketing root domain.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $baseDomain = (string) config('app.base_domain', 'zafiro.kz');
        $host = $request->getHost();

        $isRootHost = $host === $baseDomain || $host === 'www.'.$baseDomain;

        if (! $isRootHost) {
            return $next($request);
        }

        $path = trim($request->path(), '/');
        $blockedPaths = ['dashboard', 'login', 'register'];

        $isBlocked = in_array($path, $blockedPaths, true)
            || str_starts_with($path, 'dashboard/')
            || str_starts_with($path, 'login/')
            || str_starts_with($path, 'register/');

        if ($isBlocked) {
            abort(404);
        }

        return $next($request);
    }
}
