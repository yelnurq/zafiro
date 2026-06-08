<?php

namespace App\Http\Middleware;

use App\Models\Club;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveCurrentClub
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $currentClub = $this->resolveFromSubdomain($request);

        if ($currentClub !== null) {
            $request->attributes->set('currentClub', $currentClub);
            app()->instance('currentClub', $currentClub);
            if ($request->hasSession()) {
                $request->session()->put('current_club_id', $currentClub->id);
            }
        }

        return $next($request);
    }

    private function resolveFromSubdomain(Request $request): ?Club
    {
        $baseDomain = config('app.base_domain');
        $adminSubdomain = (string) config('app.admin_subdomain', 'zafiroadmin');
        $host = $request->getHost();

        if (! is_string($baseDomain) || $baseDomain === '') {
            return null;
        }

        if ($host === $baseDomain || ! str_ends_with($host, '.'.$baseDomain)) {
            return null;
        }

        $subdomain = substr($host, 0, -1 * (strlen($baseDomain) + 1));

        if ($subdomain === false || $subdomain === '') {
            return null;
        }

        if ($subdomain === $adminSubdomain) {
            return null;
        }

        $club = Club::query()
            ->where('slug', $subdomain)
            ->where('status', 'active')
            ->first();

        abort_if($club === null, 404);

        return $club;
    }
}
