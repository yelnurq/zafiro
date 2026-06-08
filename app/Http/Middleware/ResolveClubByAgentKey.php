<?php

namespace App\Http\Middleware;

use App\Models\Club;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveClubByAgentKey
{
    public function handle(Request $request, Closure $next): Response
    {
        $providedKey = trim((string) $request->header('X-Agent-Key', ''));

        if ($providedKey === '') {
            $providedKey = trim((string) $request->bearerToken());
        }

        if ($providedKey === '') {
            return response()->json([
                'message' => 'Agent key is required.',
            ], 401);
        }

        $club = Club::query()
            ->where('status', 'active')
            ->whereRaw("JSON_UNQUOTE(JSON_EXTRACT(`settings`, '$.agent_key')) = ?", [$providedKey])
            ->first();

        if ($club === null) {
            return response()->json([
                'message' => 'Invalid agent key.',
            ], 401);
        }

        $request->attributes->set('agentClub', $club);

        return $next($request);
    }
}
