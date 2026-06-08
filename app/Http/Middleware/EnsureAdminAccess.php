<?php

namespace App\Http\Middleware;

use App\Models\ClubMembership;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminAccess
{
    /**
     * Allow access only to users with elevated membership roles.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        abort_if($user === null, 403);

        $allowedRoles = ['manager', 'owner', 'admin', 'super-admin', 'super_admin'];

        $hasGlobalRoleAccess = in_array((string) ($user->role ?? ''), $allowedRoles, true);

        $hasMembershipRoleAccess = $user->clubMemberships()
            ->whereIn('role', $allowedRoles)
            ->where('status', 'active')
            ->exists();

        // Bootstrap mode: allow access until elevated roles are configured in the system.
        $hasAnyElevatedMembership = ClubMembership::query()
            ->whereIn('role', $allowedRoles)
            ->where('status', 'active')
            ->exists();

        if (! $hasGlobalRoleAccess && ! $hasMembershipRoleAccess && $hasAnyElevatedMembership) {
            /** @var RedirectResponse $response */
            $response = redirect('/dashboard');

            return $response->with('error', 'У вас нет прав для общей админки.');
        }

        return $next($request);
    }
}
