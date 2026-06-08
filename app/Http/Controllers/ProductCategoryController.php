<?php

namespace App\Http\Controllers;

use App\Http\Requests\Products\StoreProductCategoryRequest;
use App\Models\Club;
use App\Models\ProductCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ProductCategoryController extends Controller
{
    public function create(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);
        $categories = $club->productCategories()->orderBy('name')->get(['id', 'name']);

        return Inertia::render('products/categories/create', [
            'club' => $club->only(['id', 'name', 'slug']),
            'categories' => $categories,
        ]);
    }

    /**
     * @throws ValidationException
     */
    public function store(StoreProductCategoryRequest $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $data = $request->validated();

        $exists = ProductCategory::query()
            ->where('club_id', $club->id)
            ->whereRaw('LOWER(name) = ?', [mb_strtolower($data['name'])])
            ->exists();

        if ($exists) {
            throw ValidationException::withMessages([
                'name' => 'Такая категория уже существует в этом клубе.',
            ]);
        }

        ProductCategory::create([
            'club_id' => $club->id,
            'name' => $data['name'],
        ]);

        return to_route('products.create');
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
