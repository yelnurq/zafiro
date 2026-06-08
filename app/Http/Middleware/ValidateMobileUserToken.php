<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ValidateMobileUserToken
{
    public function handle(Request $request, Closure $next): Response
    {
        $providedToken = trim((string) $request->bearerToken());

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
        $expiresAt = isset($payload['exp']) ? (int) $payload['exp'] : 0;

        if ($userId <= 0 || $expiresAt <= 0) {
            return response()->json([
                'message' => 'Invalid user token claims.',
            ], 401);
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

        $request->attributes->set('mobileUser', $user);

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
