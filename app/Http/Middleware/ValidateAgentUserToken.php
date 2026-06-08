<?php

namespace App\Http\Middleware;

use App\Models\Club;
use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

class ValidateAgentUserToken
{
    public function handle(Request $request, Closure $next): Response
    {
        /** @var Club|null $club */
        $club = $request->attributes->get('agentClub');

        if ($club === null) {
            return response()->json([
                'message' => 'Invalid agent key.',
            ], 401);
        }

        $providedToken = trim((string) $request->bearerToken());

        if ($providedToken === '') {
            $providedToken = trim((string) $request->header('X-Agent-User-Token', ''));
        }

        if ($providedToken === '') {
            return response()->json([
                'message' => 'User token is required.',
            ], 401);
        }

        [$payloadEncoded, $signature] = array_pad(explode('.', $providedToken, 2), 2, null);

        if (! is_string($payloadEncoded) || ! is_string($signature) || $payloadEncoded === '' || $signature === '') {
            return response()->json([
                'message' => 'Invalid user token.',
            ], 401);
        }

        $expectedSignature = hash_hmac('sha256', $payloadEncoded, $this->signingKey());

        if (! hash_equals($expectedSignature, $signature)) {
            return response()->json([
                'message' => 'Invalid user token signature.',
            ], 401);
        }

        $payloadRaw = $this->base64UrlDecode($payloadEncoded);

        if (! is_string($payloadRaw) || $payloadRaw === '') {
            return response()->json([
                'message' => 'Invalid user token payload.',
            ], 401);
        }

        $payload = json_decode($payloadRaw, true);

        if (! is_array($payload)) {
            return response()->json([
                'message' => 'Invalid user token payload format.',
            ], 401);
        }

        $userId = isset($payload['uid']) ? (int) $payload['uid'] : 0;
        $clubId = isset($payload['cid']) ? (int) $payload['cid'] : 0;
        $expiresAt = isset($payload['exp']) ? (int) $payload['exp'] : 0;

        if ($userId <= 0 || $clubId <= 0 || $expiresAt <= 0) {
            return response()->json([
                'message' => 'Invalid user token claims.',
            ], 401);
        }

        if ($clubId !== (int) $club->id) {
            return response()->json([
                'message' => 'User token does not match current club.',
            ], 403);
        }

        if ($expiresAt < now()->timestamp) {
            return response()->json([
                'message' => 'User token has expired.',
            ], 401);
        }

        /** @var User|null $user */
        $user = User::query()->find($userId);

        if ($user === null) {
            return response()->json([
                'message' => 'User not found.',
            ], 401);
        }

        $isMember = DB::table('club_memberships')
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->exists();

        if (! $isMember) {
            return response()->json([
                'message' => 'User is not an active member of this club.',
            ], 403);
        }

        $request->attributes->set('agentUser', $user);
        $request->setUserResolver(static fn (): User => $user);

        return $next($request);
    }

    private function signingKey(): string
    {
        $key = (string) config('app.key');

        if (str_starts_with($key, 'base64:')) {
            $decoded = base64_decode(substr($key, 7), true);

            if (is_string($decoded) && $decoded !== '') {
                return $decoded;
            }
        }

        return $key;
    }

    private function base64UrlDecode(string $value): string|false
    {
        $padding = strlen($value) % 4;

        if ($padding > 0) {
            $value .= str_repeat('=', 4 - $padding);
        }

        return base64_decode(strtr($value, '-_', '+/'), true);
    }
}
