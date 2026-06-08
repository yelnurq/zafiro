<?php

namespace App\Http\Middleware;

use App\Models\ClubMembership;
use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\Club;
use App\Models\PlayerClubAccount;
use App\Models\User;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');
        /** @var User|null $user */
        $user = $request->user();

        if ($currentClub !== null && $user !== null) {
            $this->ensureCurrentClubMembership($currentClub, $user);
        }

        $baseDomain = (string) config('app.base_domain', 'zafiro.kz');
        $adminSubdomain = (string) config('app.admin_subdomain', 'zafiroadmin');
        $adminHost = $adminSubdomain.'.'.$baseDomain;

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
            ],
            'currentClub' => $currentClub?->only(['id', 'name', 'slug', 'status']),
            'adminPanel' => [
                'host' => $adminHost,
                'isAdminHost' => $request->getHost() === $adminHost,
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
        ];
    }

    private function ensureCurrentClubMembership(Club $club, User $user): void
    {
        ClubMembership::query()->firstOrCreate(
            [
                'club_id' => $club->id,
                'user_id' => $user->id,
            ],
            [
                'role' => 'player',
                'status' => 'active',
            ]
        );

        $settings = is_array($club->settings) ? $club->settings : [];
        $currency = (string) ($settings['currency'] ?? 'KZT');

        PlayerClubAccount::query()->firstOrCreate(
            [
                'club_id' => $club->id,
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
