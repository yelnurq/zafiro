<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\SupportMessage;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class SupportController extends Controller
{
    public function index(Request $request): Response
    {
        return $this->renderSupportPage($request, null);
    }

    public function show(Request $request, User $user): Response
    {
        return $this->renderSupportPage($request, $user);
    }

    public function storeMessage(Request $request, User $user): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureClubAccess($request, $club, $user);

        $data = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        SupportMessage::query()->create([
            'club_id' => $club->id,
            'user_id' => $user->id,
            'sender_id' => (int) $request->user()->id,
            'message' => $data['message'],
        ]);

        return to_route('support.show', ['user' => $user->id]);
    }

    private function renderSupportPage(Request $request, ?User $selectedUser): Response
    {
        $club = $this->resolveWorkingClub($request);
        $authUser = $request->user();
        abort_unless($authUser !== null, 401);

        $this->ensureClubAccess($request, $club, $selectedUser);

        $members = User::query()
            ->whereHas('clubMemberships', fn ($query) => $query
                ->where('club_id', $club->id)
                ->where('status', 'active'))
            ->orderBy('name')
            ->get(['id', 'name', 'phone']);

        $activeUser = $selectedUser;

        $memberIds = $members->pluck('id');

        $lastMessages = SupportMessage::query()
            ->where('club_id', $club->id)
            ->whereIn('user_id', $memberIds)
            ->orderByDesc('created_at')
            ->get(['id', 'user_id', 'message', 'created_at'])
            ->unique('user_id')
            ->keyBy('user_id');

        if ($activeUser === null) {
            $latestUserId = $lastMessages->keys()->first();
            $activeUser = $latestUserId !== null
                ? $members->firstWhere('id', (int) $latestUserId)
                : $members->first();
        }

        $unreadByUser = SupportMessage::query()
            ->selectRaw('user_id, COUNT(*) as unread_count')
            ->where('club_id', $club->id)
            ->whereIn('user_id', $memberIds)
            ->whereNull('read_at')
            ->where('sender_id', '!=', $authUser->id)
            ->groupBy('user_id')
            ->pluck('unread_count', 'user_id');

        if ($activeUser !== null) {
            SupportMessage::query()
                ->where('club_id', $club->id)
                ->where('user_id', $activeUser->id)
                ->whereNull('read_at')
                ->where('sender_id', '!=', $authUser->id)
                ->update(['read_at' => now()]);
        }

        $messages = collect();
        if ($activeUser !== null) {
            $messages = SupportMessage::query()
                ->where('club_id', $club->id)
                ->where('user_id', $activeUser->id)
                ->with('sender:id,name')
                ->orderBy('created_at')
                ->get()
                ->map(fn (SupportMessage $message): array => [
                    'id' => $message->id,
                    'sender_id' => $message->sender_id,
                    'sender_name' => $message->sender?->name,
                    'message' => $message->message,
                    'created_at' => $message->created_at?->toISOString(),
                    'read_at' => $message->read_at?->toISOString(),
                    'is_mine' => (int) $message->sender_id === (int) $authUser->id,
                ])
                ->values();
        }

        $users = $members
            ->map(function (User $member) use ($lastMessages, $unreadByUser, $activeUser): array {
                $lastMessage = $lastMessages->get($member->id);

                return [
                    'id' => $member->id,
                    'name' => $member->name,
                    'phone' => $member->phone,
                    'unread_count' => (int) ($unreadByUser[$member->id] ?? 0),
                    'last_message' => $lastMessage?->message,
                    'last_message_at' => $lastMessage?->created_at?->toISOString(),
                    'is_active' => $activeUser !== null && (int) $activeUser->id === (int) $member->id,
                ];
            })
            ->sortByDesc(static fn (array $user): string => (string) ($user['last_message_at'] ?? ''))
            ->values();

        return Inertia::render('support/index', [
            'club' => $club->only(['id', 'name', 'slug']),
            'users' => $users,
            'activeUser' => $activeUser === null ? null : [
                'id' => $activeUser->id,
                'name' => $activeUser->name,
                'phone' => $activeUser->phone,
            ],
            'messages' => $messages,
        ]);
    }

    private function ensureClubAccess(Request $request, Club $club, ?User $selectedUser): void
    {
        $authUser = $request->user();

        abort_unless(
            $authUser !== null && $authUser->clubs()->where('club_id', $club->id)->exists(),
            403
        );

        if ($selectedUser !== null) {
            abort_unless(
                $selectedUser->clubs()->where('club_id', $club->id)->exists(),
                404
            );
        }
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        if ($currentClub !== null) {
            return $currentClub;
        }

        return Club::query()->where('status', 'active')->orderBy('id')->firstOrFail();
    }
}
