<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreClubReviewRequest;
use App\Models\Club;
use App\Models\ClubReview;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MobileReviewController extends Controller
{
    /**
     * GET /api/mobile/clubs/{club_id}/reviews
     * Список отзывов о клубе (последние 50).
     */
    public function index(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $reviews = ClubReview::query()
            ->where('club_id', $club->id)
            ->with('user:id,name')
            ->orderByDesc('created_at')
            ->limit(50)
            ->get()
            ->map(static fn (ClubReview $review): array => [
                'id' => $review->id,
                'rating' => (int) $review->rating,
                'text' => $review->text,
                'user' => [
                    'id' => $review->user->id,
                    'name' => $review->user->name,
                ],
                'created_at' => $review->created_at?->toISOString(),
            ])
            ->values();

        $avgRating = (float) ClubReview::query()
            ->where('club_id', $club->id)
            ->avg('rating') ?? 0;

        $totalReviews = (int) ClubReview::query()
            ->where('club_id', $club->id)
            ->count();

        return response()->json([
            'club' => ['id' => $club->id, 'name' => $club->name, 'slug' => $club->slug],
            'summary' => [
                'average_rating' => round($avgRating, 1),
                'total_reviews' => $totalReviews,
                'rating_distribution' => $this->ratingDistribution($club),
            ],
            'items' => $reviews,
            'data' => [
                'items' => $reviews,
            ],
        ]);
    }

    /**
     * POST /api/mobile/clubs/{club_id}/reviews
     * Добавить отзыв о клубе.
     *
     * Body:
     *   rating: int (1-5)
     *   text?: string
     */
    public function store(StoreClubReviewRequest $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);
        $data = $request->validated();

        $review = ClubReview::query()->updateOrCreate(
            [
                'club_id' => $club->id,
                'user_id' => $user->id,
            ],
            [
                'rating' => $data['rating'],
                'text' => $data['text'] ?? null,
            ]
        );

        return response()->json([
            'club' => ['id' => $club->id, 'name' => $club->name, 'slug' => $club->slug],
            'review' => [
                'id' => $review->id,
                'rating' => (int) $review->rating,
                'text' => $review->text,
                'created_at' => $review->created_at?->toISOString(),
                'updated_at' => $review->updated_at?->toISOString(),
            ],
        ], 201);
    }

    // -------------------------------------------------------------------------
    // Private helpers
    // -------------------------------------------------------------------------

    private function resolveClubForMember(Request $request, int $clubId): Club|JsonResponse
    {
        $user = $this->resolveMobileUser($request);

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

        return $club;
    }

    private function resolveMobileUser(Request $request): User
    {
        /** @var User $user */
        $user = $request->attributes->get('mobileUser');

        return $user;
    }

    private function ratingDistribution(Club $club): array
    {
        $distribution = [
            5 => 0,
            4 => 0,
            3 => 0,
            2 => 0,
            1 => 0,
        ];

        $counts = ClubReview::query()
            ->where('club_id', $club->id)
            ->selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->get();

        foreach ($counts as $count) {
            if ($count->rating >= 1 && $count->rating <= 5) {
                $distribution[$count->rating] = (int) $count->count;
            }
        }

        return $distribution;
    }
}
