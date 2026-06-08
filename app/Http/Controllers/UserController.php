<?php

namespace App\Http\Controllers;

use App\Http\Requests\Users\StorePlayerRequest;
use App\Http\Requests\Users\UpdatePlayerRequest;
use App\Models\Club;
use App\Models\ClubMapSession;
use App\Models\ClubMembership;
use App\Models\PlayerClubAccount;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Response as ResponseFactory;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Show player creation form.
     */
    public function create(Request $request): Response
    {
        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain (currentClub must be set by middleware)
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            // In development, fallback to first club user is member of
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        $user = $request->user();
        abort_unless(
            $user && $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        $clubs = collect([$currentClub->only(['id', 'name', 'slug'])]);

        return Inertia::render('users/create', [
            'clubs' => $clubs,
        ]);
    }

    /**
     * Display a listing of players.
     */
    public function index(Request $request): Response
    {
        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain (currentClub must be set by middleware)
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            // In development, fallback to first club user is member of
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        $user = $request->user();
        abort_unless(
            $user && $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        $currentClubId = $currentClub->id;

        $clubs = $request->user()
            ?->clubs()
            ->orderBy('name')
            ->get(['clubs.id', 'clubs.name', 'clubs.slug'])
            ->values() ?? collect([$currentClub->only(['id', 'name', 'slug'])]);

        $filters = [
            'search' => trim((string) $request->string('search')),
            'status' => $this->normalizeFilterValue((string) $request->string('status'), 'all'),
            'balance' => $this->normalizeFilterValue((string) $request->string('balance'), 'all'),
            'activity' => $this->normalizeFilterValue((string) $request->string('activity'), 'all'),
            'role' => $this->normalizeFilterValue((string) $request->string('role'), 'all'),
            'sort' => $this->normalizeFilterValue((string) $request->string('sort'), 'registered_at'),
            'direction' => $this->normalizeFilterValue((string) $request->string('direction'), 'desc') === 'asc' ? 'asc' : 'desc',
            'per_page' => max(10, min(100, (int) $request->integer('per_page', 25))),
        ];

        $baseQuery = $this->buildUsersIndexQuery($currentClubId);
        $filteredQuery = $this->applyUsersFilters($baseQuery, $currentClubId, $request, $filters);

        if ($request->boolean('export')) {
            return $this->exportUsersCsv($filteredQuery->clone(), $currentClub);
        }

        $summary = $this->buildUsersSummary($baseQuery->clone(), $currentClubId);

        $users = $filteredQuery
            ->paginate($filters['per_page'])
            ->withQueryString()
            ->through(fn (User $indexedUser) => $this->transformIndexedUser($indexedUser, $currentClub))
            ->toArray();

        return Inertia::render('users/index', [
            'club' => $currentClub->only(['id', 'name', 'slug']),
            'users' => $users,
            'clubs' => $clubs,
            'filters' => $filters,
            'summary' => $summary,
        ]);
    }

    /**
     * Store a newly created player in storage.
     */
    public function store(StorePlayerRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain (currentClub must be set by middleware)
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            // In development, fallback to first club user is member of
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        $user = $request->user();
        abort_unless(
            $user && $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        $clubIds = $this->resolveClubIds($data['club_ids'] ?? null, $currentClub);

        DB::transaction(function () use ($data, $clubIds): void {
            $user = User::create([
                'name' => $data['name'],
                'phone' => $data['phone'],
                'email' => $data['email'] ?? null,
                'password' => $data['password'],
            ]);

            $discount = isset($data['discount']) && $data['discount'] !== '' ? $data['discount'] : null;
            $this->syncPlayerClubs($user, $clubIds, $data['membership_role'], true, $discount);
        });

        return to_route('users.index');
    }

    /**
     * Show player edit form.
     */
    public function edit(Request $request, User $user): Response
    {
        $currentClub = $this->currentClub($request);

        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }

        $authUser = $request->user();
        abort_unless(
            $authUser && $authUser->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        abort_unless(
            $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        $clubs = collect([$currentClub->only(['id', 'name', 'slug'])]);

        $membership = $user->clubMemberships()
            ->where('club_id', $currentClub->id)
            ->first();

        $account = $user->clubAccounts()
            ->where('club_id', $currentClub->id)
            ->first();

        return Inertia::render('users/edit', [
            'clubs' => $clubs,
            'player' => array_merge(
                $user->only(['id', 'name', 'phone', 'email']),
                [
                    'membership_role' => $membership?->role ?? 'player',
                    'discount' => $account?->discount,
                ]
            ),
        ]);
    }

    /**
     * Update the specified player in storage.
     */
    public function update(UpdatePlayerRequest $request, User $user): RedirectResponse
    {
        $data = $request->validated();
        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain (currentClub must be set by middleware)
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            // In development, fallback to first club user is member of
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        $authUser = $request->user();
        abort_unless(
            $authUser && $authUser->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        // Check if the player being updated is a member of this club
        abort_unless(
            $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        $clubIds = $this->resolveClubIds($data['club_ids'] ?? null, $currentClub);
        $replaceAllMemberships = false; // Always false - only update current club membership

        DB::transaction(function () use ($data, $user, $clubIds, $replaceAllMemberships): void {
            $updatePayload = [
                'name' => $data['name'],
                'phone' => $data['phone'],
                'email' => $data['email'] ?? null,
            ];

            if (! empty($data['password'])) {
                $updatePayload['password'] = $data['password'];
            }

            $user->update($updatePayload);

            $discount = isset($data['discount']) && $data['discount'] !== '' ? $data['discount'] : null;
            $this->syncPlayerClubs($user, $clubIds, $data['membership_role'], $replaceAllMemberships, $discount);
        });

        return to_route('users.index');
    }

    /**
     * Remove the specified player from storage.
     */
    public function destroy(Request $request, User $user): RedirectResponse
    {
        if (auth()->id() === $user->id) {
            return back()->withErrors([
                'delete' => 'You cannot delete your own account.',
            ]);
        }

        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain (currentClub must be set by middleware)
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            // In development, fallback to first club user is member of
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        $authUser = $request->user();
        abort_unless(
            $authUser && $authUser->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );
        
        // Check if the user being deleted is a member of this club
        abort_unless(
            $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        $user->delete();

        return to_route('users.index');
    }

    public function updateStatus(Request $request, User $user): RedirectResponse
    {
        $currentClub = $this->currentClub($request);

        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }

            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }

        $authUser = $request->user();
        abort_unless(
            $authUser && $authUser->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        abort_unless(
            $user->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        $data = $request->validate([
            'status' => ['required', 'in:active,inactive'],
        ]);

        $membership = ClubMembership::query()
            ->where('club_id', $currentClub->id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        $account = PlayerClubAccount::query()->firstOrCreate(
            ['club_id' => $currentClub->id, 'user_id' => $user->id],
            ['balance' => 0, 'bonus_balance' => 0, 'currency' => 'KZT', 'status' => 'active']
        );

        DB::transaction(function () use ($data, $membership, $account): void {
            $membership->update(['status' => $data['status']]);
            $account->update(['status' => $data['status']]);
        });

        return back()->with('success', $data['status'] === 'active'
            ? 'Пользователь разблокирован.'
            : 'Пользователь заблокирован.');
    }

    /**
     * Sync active memberships and accounts for a player.
     */
    private function syncPlayerClubs(User $user, Collection $clubIds, string $role, bool $replaceAllMemberships = true, mixed $discount = null): void
    {
        $normalizedClubIds = $clubIds
            ->map(fn ($clubId) => (int) $clubId)
            ->unique()
            ->values();

        foreach ($normalizedClubIds as $clubId) {
            $user->clubMemberships()->updateOrCreate(
                ['club_id' => $clubId],
                [
                    'role' => $role,
                    'status' => 'active',
                ]
            );

            $accountData = [
                'status' => 'active',
                'currency' => 'KZT',
            ];

            if ($discount !== null) {
                $accountData['discount'] = $discount;
            }

            $user->clubAccounts()->updateOrCreate(
                ['club_id' => $clubId],
                $accountData
            );
        }

        if ($replaceAllMemberships) {
            $user->clubMemberships()
                ->whereNotIn('club_id', $normalizedClubIds)
                ->update(['status' => 'inactive']);

            $user->clubAccounts()
                ->whereNotIn('club_id', $normalizedClubIds)
                ->update(['status' => 'inactive']);
        }
    }

    /**
     * Resolve submitted clubs or fallback to the only available club.
     */
    private function resolveClubIds(?array $clubIds, ?Club $currentClub = null): Collection
    {
        if ($currentClub !== null) {
            return collect([$currentClub->id]);
        }

        if (! empty($clubIds)) {
            return collect($clubIds);
        }

        $singleClubId = Club::query()->value('id');

        return $singleClubId === null ? collect() : collect([$singleClubId]);
    }

    private function currentClub(Request $request): ?Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        return $currentClub;
    }

    private function buildUsersIndexQuery(int $currentClubId): Builder
    {
        $onlineThreshold = now()->subMinutes(5);

        return User::query()
            ->whereHas('clubMemberships', fn (Builder $query) => $query
                ->where('club_id', $currentClubId))
            ->with([
                'clubMemberships' => fn ($query) => $query
                    ->where('club_id', $currentClubId)
                    ->with('club:id,name,slug')
                    ->orderBy('club_id'),
                'clubAccounts' => fn ($query) => $query
                    ->where('club_id', $currentClubId)
                    ->orderBy('club_id'),
            ])
            ->withCount([
                'clubMapSessions as session_count' => fn ($query) => $query
                    ->where('club_id', $currentClubId),
            ])
            ->withMax([
                'clubMapSessions as last_activity_at' => fn ($query) => $query
                    ->where('club_id', $currentClubId),
            ], 'started_at')
            ->withExists([
                'clubMapSessions as is_online' => fn ($query) => $query
                    ->where('club_id', $currentClubId)
                    ->whereNull('ended_at')
                    ->where(function (Builder $sessionQuery) use ($onlineThreshold): void {
                        $sessionQuery->where('last_heartbeat_at', '>=', $onlineThreshold)
                            ->orWhereNull('last_heartbeat_at');
                    }),
            ])
            ->orderByDesc('id');
    }

    private function applyUsersFilters(Builder $query, int $currentClubId, Request $request, array $filters): Builder
    {
        if ($filters['search'] !== '') {
            $search = mb_strtolower($filters['search']);

            $query->where(function (Builder $searchQuery) use ($search): void {
                $searchQuery->where('users.id', (int) $search)
                    ->orWhereRaw('LOWER(users.name) LIKE ?', ["%{$search}%"])
                    ->orWhereRaw('LOWER(users.email) LIKE ?', ["%{$search}%"])
                    ->orWhereRaw('LOWER(users.phone) LIKE ?', ["%{$search}%"]);
            });
        }

        if ($filters['role'] !== 'all') {
            $query->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                ->where('club_id', $currentClubId)
                ->where('role', $filters['role']));
        }

        if ($filters['status'] === 'online') {
            $query->whereExists(function ($subquery) use ($currentClubId): void {
                $subquery->selectRaw('1')
                    ->from('club_map_sessions')
                    ->whereColumn('club_map_sessions.started_by_user_id', 'users.id')
                    ->where('club_id', $currentClubId)
                    ->whereNull('ended_at')
                    ->where(function ($sessionQuery): void {
                        $sessionQuery->where('last_heartbeat_at', '>=', now()->subMinutes(5))
                            ->orWhereNull('last_heartbeat_at');
                    });
            });
        } elseif ($filters['status'] === 'offline') {
            $query->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                ->where('club_id', $currentClubId)
                ->where('status', 'active'))
                ->whereDoesntHave('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                    ->where('club_id', $currentClubId)
                    ->whereNull('ended_at')
                    ->where(function (Builder $heartbeatQuery): void {
                        $heartbeatQuery->where('last_heartbeat_at', '>=', now()->subMinutes(5))
                            ->orWhereNull('last_heartbeat_at');
                    }));
        } elseif ($filters['status'] === 'banned') {
            $query->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                ->where('club_id', $currentClubId)
                ->where('status', 'inactive'))
                ->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                    ->where('club_id', $currentClubId)
                    ->where('status', 'inactive'));
        } elseif ($filters['status'] === 'active') {
            $query->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                ->where('club_id', $currentClubId)
                ->where('status', 'active'))
                ->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                    ->where('club_id', $currentClubId)
                    ->where('status', 'active'));
        } elseif ($filters['status'] === 'inactive') {
            $query->where(function (Builder $statusQuery) use ($currentClubId): void {
                $statusQuery->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                    ->where('club_id', $currentClubId)
                    ->where('status', 'inactive'))
                    ->orWhereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                        ->where('club_id', $currentClubId)
                        ->where('status', 'inactive'));
            });
        }

        if ($filters['balance'] === 'positive') {
            $query->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                ->where('club_id', $currentClubId)
                ->where('balance', '>', 0));
        } elseif ($filters['balance'] === 'vip') {
            $query->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                ->where('club_id', $currentClubId)
                ->where(function (Builder $accountQuery): void {
                    $accountQuery->where('discount', '>', 0)
                        ->orWhere('bonus_balance', '>', 0);
                }));
        } elseif ($filters['balance'] === 'debt') {
            $query->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                ->where('club_id', $currentClubId)
                ->where('balance', '<', 0));
        }

        if ($filters['activity'] === 'today') {
            $query->whereHas('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                ->where('club_id', $currentClubId)
                ->whereDate('started_at', now()->toDateString()));
        } elseif ($filters['activity'] === 'week') {
            $query->whereHas('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                ->where('club_id', $currentClubId)
                ->where('started_at', '>=', now()->subDays(7)));
        } elseif ($filters['activity'] === 'inactive') {
            $query->whereDoesntHave('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                ->where('club_id', $currentClubId)
                ->where('started_at', '>=', now()->subDays(30)));
        }

        $sortDirection = $filters['direction'];

        match ($filters['sort']) {
            'name' => $query->orderBy('name', $sortDirection),
            'balance' => $query->orderByRaw(
                '(SELECT COALESCE(balance, 0) FROM player_club_accounts WHERE player_club_accounts.user_id = users.id AND player_club_accounts.club_id = ? LIMIT 1) '.$sortDirection,
                [$currentClubId]
            ),
            'sessions' => $query->orderBy('session_count', $sortDirection),
            'last_activity' => $query->orderByRaw('COALESCE(last_activity_at, users.created_at) '.$sortDirection),
            default => $query->orderBy('users.created_at', $sortDirection),
        };

        return $query;
    }

    private function buildUsersSummary(Builder $baseQuery, int $currentClubId): array
    {
        $today = now()->toDateString();
        $weekAgo = now()->subDays(7);
        $thirtyDaysAgo = now()->subDays(30);

        return [
            'total_users' => $baseQuery->clone()->count(),
            'online_users' => $baseQuery->clone()->whereExists(function ($subquery) use ($currentClubId): void {
                $subquery->selectRaw('1')
                    ->from('club_map_sessions')
                    ->whereColumn('club_map_sessions.started_by_user_id', 'users.id')
                    ->where('club_id', $currentClubId)
                    ->whereNull('ended_at')
                    ->where(function ($sessionQuery): void {
                        $sessionQuery->where('last_heartbeat_at', '>=', now()->subMinutes(5))
                            ->orWhereNull('last_heartbeat_at');
                    });
            })->count(),
            'new_today' => $baseQuery->clone()->whereDate('users.created_at', $today)->count(),
            'vip_users' => $baseQuery->clone()->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                ->where('club_id', $currentClubId)
                ->where(function (Builder $vipQuery): void {
                    $vipQuery->where('discount', '>', 0)
                        ->orWhere('bonus_balance', '>', 0);
                }))->count(),
            'banned_users' => $baseQuery->clone()->whereHas('clubMemberships', fn (Builder $membershipQuery) => $membershipQuery
                ->where('club_id', $currentClubId)
                ->where('status', 'inactive'))
                ->whereHas('clubAccounts', fn (Builder $accountQuery) => $accountQuery
                    ->where('club_id', $currentClubId)
                    ->where('status', 'inactive'))
                ->count(),
            'active_today' => $baseQuery->clone()->whereHas('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                ->where('club_id', $currentClubId)
                ->where('started_at', '>=', $weekAgo)
            )->count(),
            'inactive_30d' => $baseQuery->clone()->whereDoesntHave('clubMapSessions', fn (Builder $sessionQuery) => $sessionQuery
                ->where('club_id', $currentClubId)
                ->where('started_at', '>=', $thirtyDaysAgo)
            )->count(),
        ];
    }

    private function transformIndexedUser(User $user, Club $currentClub): array
    {
        $membership = $user->clubMemberships->first();
        $account = $user->clubAccounts->first();

        $status = $this->resolveUserStatus(
            membershipStatus: (string) ($membership?->status ?? 'inactive'),
            accountStatus: (string) ($account?->status ?? 'inactive'),
            isOnline: (bool) ($user->is_online ?? false),
        );

        return [
            'id' => $user->id,
            'name' => $user->name,
            'nickname' => $user->name,
            'phone' => $user->phone,
            'email' => $user->email,
            'created_at' => $user->created_at?->toISOString(),
            'last_activity_at' => $this->toIsoString($user->last_activity_at ?? null),
            'session_count' => (int) ($user->session_count ?? 0),
            'is_online' => (bool) ($user->is_online ?? false),
            'role' => (string) ($membership?->role ?? 'player'),
            'membership_status' => (string) ($membership?->status ?? 'inactive'),
            'account_status' => (string) ($account?->status ?? 'inactive'),
            'balance' => (float) ($account?->balance ?? 0),
            'bonus_balance' => (float) ($account?->bonus_balance ?? 0),
            'discount' => $account?->discount !== null ? (float) $account->discount : null,
            'currency' => (string) ($account?->currency ?? 'KZT'),
            'club_name' => $currentClub->name,
            'status' => $status,
        ];
    }

    private function resolveUserStatus(string $membershipStatus, string $accountStatus, bool $isOnline): string
    {
        if ($membershipStatus === 'inactive' && $accountStatus === 'inactive') {
            return 'banned';
        }

        if ($membershipStatus === 'active' && $accountStatus === 'active') {
            return $isOnline ? 'online' : 'offline';
        }

        return 'inactive';
    }

    private function normalizeFilterValue(string $value, string $default): string
    {
        $value = trim($value);

        return $value !== '' ? $value : $default;
    }

    private function toIsoString(mixed $value): ?string
    {
        if ($value instanceof CarbonInterface) {
            return $value->toISOString();
        }

        if (is_string($value) && $value !== '') {
            return now()->parse($value)->toISOString();
        }

        return null;
    }

    private function exportUsersCsv(Builder $query, Club $currentClub): \Symfony\Component\HttpFoundation\StreamedResponse
    {
        $filename = sprintf('users-%s-%s.csv', $currentClub->slug, now()->format('Y-m-d_H-i'));

        return response()->streamDownload(function () use ($query, $currentClub): void {
            $handle = fopen('php://output', 'wb');

            fputcsv($handle, [
                'ID',
                'Name',
                'Nickname',
                'Phone',
                'Email',
                'Role',
                'Status',
                'Balance',
                'Bonus balance',
                'Discount',
                'Sessions',
                'Last activity',
                'Created at',
                'Club',
            ]);

            $query->chunkById(200, function ($users) use ($handle, $currentClub): void {
                foreach ($users as $user) {
                    $payload = $this->transformIndexedUser($user, $currentClub);

                    fputcsv($handle, [
                        $payload['id'],
                        $payload['name'],
                        $payload['nickname'],
                        $payload['phone'],
                        $payload['email'],
                        $payload['role'],
                        $payload['status'],
                        $payload['balance'],
                        $payload['bonus_balance'],
                        $payload['discount'],
                        $payload['session_count'],
                        $payload['last_activity_at'],
                        $payload['created_at'],
                        $payload['club_name'],
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }
}
