<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Club;
use App\Models\ClubMembership;
use App\Models\PlayerClubAccount;
use App\Models\Zone;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class MobileAuthController extends Controller
{
    /**
     * POST /api/mobile/auth/login
     * Вход по номеру телефона и паролю. Возвращает глобальный токен без привязки к клубу.
     */
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'phone' => ['required_without:login', 'string', 'max:30'],
            'login' => ['nullable', 'string', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        $phone = (string) ($data['phone'] ?? $data['login'] ?? '');

        /** @var User|null $user */
        $user = User::query()
            ->where('phone', $phone)
            ->first();

        if ($user === null || ! Hash::check($data['password'], (string) $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials.',
            ], 401);
        }
        
        $this->ensureAccountsForActiveMemberships($user);

        $token = $this->generateToken($user->id);

        return response()->json([
            'token_type'   => 'Bearer',
            'access_token' => $token['token'],
            'expires_at'   => $token['expires_at'],
            'user' => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ]);
    }

    /**
     * GET /api/mobile/auth/me
     * Профиль текущего пользователя.
     */
    public function me(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        return response()->json([
            'user' => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ]);
    }

    /**
     * GET /api/mobile/auth/clubs
     * Список ВСЕХ активных клубов. Для каждого клуба показывает членство и аккаунт пользователя если есть.
     * Если is_member = false — мобилка показывает кнопку "Зарегистрироваться в клубе".
     */
    public function clubs(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        $allClubs = Club::query()->where('status', 'active')->get();

        $memberships = ClubMembership::query()
            ->where('user_id', $user->id)
            ->whereIn('club_id', $allClubs->pluck('id'))
            ->get()
            ->keyBy('club_id');

        $accounts = PlayerClubAccount::query()
            ->where('user_id', $user->id)
            ->whereIn('club_id', $allClubs->pluck('id'))
            ->get()
            ->keyBy('club_id');

        $clubs = $allClubs->map(function (Club $club) use ($memberships, $accounts): array {
            $settings = is_array($club->settings) ? $club->settings : [];
            $averagePricePerHour = $this->averagePricePerHour($club->id);
            $serviceArchive = $this->serviceArchive();
            $serviceArchiveKeys = array_column($serviceArchive, 'key');
            $serviceKeys = isset($settings['service_keys']) && is_array($settings['service_keys'])
                ? array_values(array_filter(
                    $settings['service_keys'],
                    static fn (mixed $key): bool => is_string($key) && in_array($key, $serviceArchiveKeys, true)
                ))
                : [];
            $services = array_values(array_filter(
                $serviceArchive,
                static fn (array $service): bool => in_array($service['key'], $serviceKeys, true)
            ));
            $galleryPaths = isset($settings['gallery_paths']) && is_array($settings['gallery_paths'])
                ? array_values(array_filter($settings['gallery_paths'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
                : [];
            $galleryImages = array_map(
                static fn (string $path): string => Storage::disk('public')->url($path),
                $galleryPaths
            );

            /** @var ClubMembership|null $membership */
            $membership = $memberships->get($club->id);

            /** @var PlayerClubAccount|null $account */
            $account = $accounts->get($club->id);

            $isMember = $membership !== null && (string) $membership->status === 'active';

            return [
                'id'        => $club->id,
                'name'      => $club->name,
                'slug'      => $club->slug,
                'currency'  => (string) ($settings['currency'] ?? 'KZT'),
                'timezone'  => (string) ($settings['timezone'] ?? 'Asia/Almaty'),
                'average_price_per_hour' => $averagePricePerHour,
                'address'   => (string) ($settings['address'] ?? ''),
                'phone'     => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'contact_phone' => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'logo_url'  => isset($settings['logo_path']) && is_string($settings['logo_path'])
                    ? Storage::disk('public')->url($settings['logo_path'])
                    : null,
                'gallery_images' => $galleryImages,
                'service_keys' => $serviceKeys,
                'services' => $services,
                'is_member' => $isMember,
                'membership' => $isMember ? [
                    'role'   => (string) $membership->role,
                    'status' => (string) $membership->status,
                ] : null,
                'account' => $isMember && $account !== null ? [
                    'balance'       => (float) $account->balance,
                    'bonus_balance' => (float) $account->bonus_balance,
                    'discount'      => (float) $account->discount,
                    'currency'      => (string) $account->currency,
                    'status'        => (string) $account->status,
                ] : null,
            ];
        });

        return response()->json([
            'clubs' => $clubs->values(),
        ]);
    }

    /**
     * POST /api/mobile/clubs/{club_id}/join
     * Регистрирует пользователя в клубе: создаёт ClubMembership + PlayerClubAccount.
     */
    public function joinClub(Request $request, int $clubId): JsonResponse
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        /** @var Club|null $club */
        $club = Club::query()->where('id', $clubId)->where('status', 'active')->first();

        if ($club === null) {
            return response()->json(['message' => 'Club not found.'], 404);
        }

        $settings = is_array($club->settings) ? $club->settings : [];
        $currency = (string) ($settings['currency'] ?? 'KZT');

        DB::transaction(function () use ($club, $user, $currency): void {
            ClubMembership::query()->updateOrCreate(
                ['club_id' => $club->id, 'user_id' => $user->id],
                ['role' => 'player', 'status' => 'active']
            );

            PlayerClubAccount::query()->updateOrCreate(
                ['club_id' => $club->id, 'user_id' => $user->id],
                ['balance' => 0, 'bonus_balance' => 0, 'currency' => $currency, 'status' => 'active']
            );
        });

        /** @var PlayerClubAccount $account */
        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        return response()->json([
            'message' => 'Successfully joined the club.',
            'club' => [
                'id'   => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
            ],
            'account' => [
                'balance'       => (float) $account->balance,
                'bonus_balance' => (float) $account->bonus_balance,
                'discount'      => (float) $account->discount,
                'currency'      => (string) $account->currency,
                'status'        => (string) $account->status,
            ],
        ], 201);
    }

    /**
     * GET /api/mobile/clubs/{club_id}/account
     * Детальные данные аккаунта пользователя в конкретном клубе.
     */
    public function clubAccount(Request $request, int $clubId): JsonResponse
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        /** @var Club|null $club */
        $club = Club::query()->where('id', $clubId)->where('status', 'active')->first();

        if ($club === null) {
            return response()->json(['message' => 'Club not found.'], 404);
        }

        $isMember = DB::table('club_memberships')
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->exists();

        if (! $isMember) {
            return response()->json(['message' => 'User is not a member of this club.'], 403);
        }

        /** @var PlayerClubAccount|null $account */
        $account = PlayerClubAccount::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->first();

        if ($account === null) {
            return response()->json(['message' => 'Account not found.'], 404);
        }

        $settings = is_array($club->settings) ? $club->settings : [];
        $averagePricePerHour = $this->averagePricePerHour($club->id);
        $serviceArchive = $this->serviceArchive();
        $serviceArchiveKeys = array_column($serviceArchive, 'key');
        $serviceKeys = isset($settings['service_keys']) && is_array($settings['service_keys'])
            ? array_values(array_filter(
                $settings['service_keys'],
                static fn (mixed $key): bool => is_string($key) && in_array($key, $serviceArchiveKeys, true)
            ))
            : [];
        $services = array_values(array_filter(
            $serviceArchive,
            static fn (array $service): bool => in_array($service['key'], $serviceKeys, true)
        ));
        $galleryPaths = isset($settings['gallery_paths']) && is_array($settings['gallery_paths'])
            ? array_values(array_filter($settings['gallery_paths'], static fn (mixed $path): bool => is_string($path) && $path !== ''))
            : [];
        $galleryImages = array_map(
            static fn (string $path): string => Storage::disk('public')->url($path),
            $galleryPaths
        );

        return response()->json([
            'club' => [
                'id'       => $club->id,
                'name'     => $club->name,
                'slug'     => $club->slug,
                'currency' => (string) ($settings['currency'] ?? 'KZT'),
                'timezone' => (string) ($settings['timezone'] ?? 'Asia/Almaty'),
                'average_price_per_hour' => $averagePricePerHour,
                'address'  => (string) ($settings['address'] ?? ''),
                'phone'    => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'contact_phone' => (string) ($settings['contact_phone'] ?? $settings['phone'] ?? ''),
                'logo_url' => isset($settings['logo_path']) && is_string($settings['logo_path'])
                    ? Storage::disk('public')->url($settings['logo_path'])
                    : null,
                'gallery_images' => $galleryImages,
                'service_keys' => $serviceKeys,
                'services' => $services,
            ],
            'account' => [
                'balance'       => (float) $account->balance,
                'bonus_balance' => (float) $account->bonus_balance,
                'discount'      => (float) $account->discount,
                'currency'      => (string) $account->currency,
                'status'        => (string) $account->status,
            ],
        ]);
    }

    /**
     * Генерирует JWT-токен для пользователя (без привязки к клубу).
     * Токен действует 30 дней.
     *
     * @return array{token: string, expires_at: string}
     */
    private function generateToken(int $userId): array
    {
        $expiresAt = now()->addDays(30);

        $payload = [
            'uid' => $userId,
            'iat' => now()->timestamp,
            'exp' => $expiresAt->timestamp,
        ];

        $payloadEncoded = $this->base64UrlEncode(
            (string) json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
        );

        $signature = hash_hmac('sha256', $payloadEncoded, $this->signingKey());
        $token = $payloadEncoded.'.'.$signature;

        return [
            'token'      => $token,
            'expires_at' => $expiresAt->toISOString(),
        ];
    }

    private function ensureAccountsForActiveMemberships(User $user): void
    {
        $memberships = ClubMembership::query()
            ->select(['club_memberships.club_id', 'clubs.settings'])
            ->join('clubs', 'clubs.id', '=', 'club_memberships.club_id')
            ->where('club_memberships.user_id', $user->id)
            ->where('club_memberships.status', 'active')
            ->where('clubs.status', 'active')
            ->get();

        foreach ($memberships as $membership) {
            $settings = is_array($membership->settings) ? $membership->settings : [];
            $currency = (string) ($settings['currency'] ?? 'KZT');

            PlayerClubAccount::query()->firstOrCreate(
                [
                    'club_id' => (int) $membership->club_id,
                    'user_id' => $user->id,
                ],
                [
                    'balance' => 0,
                    'bonus_balance' => 0,
                    'currency' => $currency,
                    'status' => 'active',
                ]
            );
        }
    }

    /**
     * @return array<int, array{key: string, name: string, icon: string}>
     */
    private function serviceArchive(): array
    {
        return [
            ['key' => 'wifi', 'name' => 'Wi-Fi', 'icon' => 'Wifi'],
            ['key' => 'ps5', 'name' => 'PlayStation 5', 'icon' => 'Gamepad2'],
            ['key' => 'xbox', 'name' => 'Xbox', 'icon' => 'Gamepad'],
            ['key' => 'vr', 'name' => 'VR зона', 'icon' => 'Glasses'],
            ['key' => 'snacks', 'name' => 'Снеки', 'icon' => 'Popcorn'],
            ['key' => 'coffee', 'name' => 'Кофе-бар', 'icon' => 'Coffee'],
            ['key' => 'streaming', 'name' => 'Стриминг', 'icon' => 'Megaphone'],
            ['key' => 'bootcamp', 'name' => 'Bootcamp', 'icon' => 'Users'],
            ['key' => 'tournaments', 'name' => 'Турниры', 'icon' => 'Trophy'],
            ['key' => 'parking', 'name' => 'Парковка', 'icon' => 'Car'],
            ['key' => 'air', 'name' => 'Кондиционер', 'icon' => 'Wind'],
            ['key' => 'food', 'name' => 'Доставка еды', 'icon' => 'UtensilsCrossed'],
        ];
    }

    private function averagePricePerHour(int $clubId): float
    {
        $value = Zone::query()
            ->where('club_id', $clubId)
            ->where('status', 'active')
            ->avg('price_per_hour');

        return round((float) ($value ?? 0), 2);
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

    private function base64UrlEncode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }
}
