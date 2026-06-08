<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\ClubReview;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReviewController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $reviews = ClubReview::query()
            ->where('club_id', $club->id)
            ->with('user:id,name')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (ClubReview $review) => [
                'id' => $review->id,
                'rating' => (int) $review->rating,
                'text' => $review->text,
                'user' => [
                    'id' => $review->user->id,
                    'name' => $review->user->name,
                ],
                'created_at' => $review->created_at?->toISOString(),
            ]);

        $avgRating = (float) ClubReview::query()
            ->where('club_id', $club->id)
            ->avg('rating') ?? 0;

        $totalReviews = (int) ClubReview::query()
            ->where('club_id', $club->id)
            ->count();

        $ratingDistribution = [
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
                $ratingDistribution[$count->rating] = (int) $count->count;
            }
        }

        return Inertia::render('reviews/index', [
            'club' => $club->only(['id', 'name', 'slug']),
            'summary' => [
                'average_rating' => round($avgRating, 1),
                'total_reviews' => $totalReviews,
                'rating_distribution' => $ratingDistribution,
            ],
            'reviews' => $reviews,
        ]);
    }

    private function resolveWorkingClub(Request $request): Club
    {
        /** @var Club|null $currentClub */
        $currentClub = $request->attributes->get('currentClub');

        if ($currentClub !== null) {
            return Club::query()->findOrFail($currentClub->id);
        }

        return abort(403, 'Unauthorized access to club reviews');
    }
}
