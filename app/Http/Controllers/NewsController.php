<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\News;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    /**
     * Display a listing of news.
     */
    public function index(Request $request): Response
    {
        $currentClub = $this->currentClub($request);
        
        // In production, require subdomain
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        // Check if user is a member of this club
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        $news = News::query()
            ->where('club_id', $currentClub->id)
            ->orderByDesc('created_at')
            ->get(['id', 'title', 'content', 'image_path', 'created_at', 'updated_at'])
            ->map(fn (News $item): array => [
                'id' => $item->id,
                'title' => $item->title,
                'content' => $item->content,
                'image_path' => $item->image_path,
                'created_at' => $item->created_at?->toISOString(),
                'updated_at' => $item->updated_at?->toISOString(),
            ]);

        return Inertia::render('news/index', [
            'club' => $currentClub->only(['id', 'name', 'slug']),
            'news' => $news,
        ]);
    }

    /**
     * Show the form for creating a new news.
     */
    public function create(Request $request): Response
    {
        $currentClub = $this->currentClub($request);
        
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        return Inertia::render('news/create', [
            'club' => $currentClub->only(['id', 'name', 'slug']),
        ]);
    }

    /**
     * Store a newly created news in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $currentClub = $this->currentClub($request);
        
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('news', 'public');
        }

        News::create([
            'club_id' => $currentClub->id,
            'title' => $data['title'],
            'content' => $data['content'],
            'image_path' => $imagePath,
        ]);

        return to_route('news.index');
    }

    /**
     * Show the form for editing the specified news.
     */
    public function edit(Request $request, News $news): Response
    {
        $currentClub = $this->currentClub($request);
        
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        abort_unless($news->club_id === $currentClub->id, 403);

        return Inertia::render('news/edit', [
            'club' => $currentClub->only(['id', 'name', 'slug']),
            'news' => [
                'id' => $news->id,
                'title' => $news->title,
                'content' => $news->content,
                'image_path' => $news->image_path,
            ],
        ]);
    }

    /**
     * Update the specified news in storage.
     */
    public function update(Request $request, News $news): RedirectResponse
    {
        $currentClub = $this->currentClub($request);
        
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        abort_unless($news->club_id === $currentClub->id, 403);

        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        $imagePath = $news->image_path;
        if ($request->hasFile('image')) {
            if ($imagePath !== null) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = $request->file('image')->store('news', 'public');
        }

        $news->update([
            'title' => $data['title'],
            'content' => $data['content'],
            'image_path' => $imagePath,
        ]);

        return to_route('news.index');
    }

    /**
     * Remove the specified news from storage.
     */
    public function destroy(Request $request, News $news): RedirectResponse
    {
        $currentClub = $this->currentClub($request);
        
        if ($currentClub === null) {
            if (app()->isProduction()) {
                abort(404);
            }
            $currentClub = $request->user()?->clubs()->first();
            abort_if($currentClub === null, 404);
        }
        
        abort_unless(
            $request->user() && $request->user()->clubs()->where('club_id', $currentClub->id)->exists(),
            403
        );

        abort_unless($news->club_id === $currentClub->id, 403);

        if ($news->image_path !== null) {
            Storage::disk('public')->delete($news->image_path);
        }

        $news->delete();

        return to_route('news.index');
    }

    private function currentClub(Request $request): ?Club
    {
        /** @var Club|null $currentClub */
        return $request->attributes->get('currentClub');
    }
}
