<?php

namespace App\Http\Controllers;

use App\Http\Requests\Products\StoreProductRequest;
use App\Http\Requests\Products\UpdateProductRequest;
use App\Models\Club;
use App\Models\Product;
use App\Models\ProductArchive;
use App\Models\ProductCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        $products = Product::query()
            ->where('club_id', $club->id)
            ->with('categoryModel:id,name')
            ->latest('id')
            ->get()
            ->map(fn (Product $product) => $this->productPayload($product));

        $archiveItems = ProductArchive::query()
            ->where('status', 'active')
            ->latest('id')
            ->get()
            ->map(fn (ProductArchive $item) => $this->archivePayload($item));

        return Inertia::render('products/index', [
            'club' => $club->only(['id', 'name', 'slug']),
            'products' => $products,
            'archive_items' => $archiveItems,
        ]);
    }

    public function create(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        return Inertia::render('products/create', [
            'club' => $club->only(['id', 'name', 'slug']),
            'categories' => $club->productCategories()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $data = $request->validated();
        $category = $this->resolveCategory($club, (int) $data['category_id']);

        $imagePath = $request->file('image')?->store('products', 'public');

        Product::create([
            'club_id' => $club->id,
            'name' => $data['name'],
            'category_id' => $category->id,
            'category' => $category->name,
            'image_path' => $imagePath,
            'quantity' => $data['quantity'],
            'price' => $data['price'],
            'purchase_price' => $data['purchase_price'],
            'description' => $data['description'] ?? null,
        ]);

        return to_route('products.index');
    }

    public function edit(Request $request, Product $product): Response
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureProductBelongsToClub($product, $club);

        return Inertia::render('products/edit', [
            'club' => $club->only(['id', 'name', 'slug']),
            'categories' => $club->productCategories()->orderBy('name')->get(['id', 'name']),
            'product' => $this->productPayload($product),
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureProductBelongsToClub($product, $club);
        $data = $request->validated();
        $category = $this->resolveCategory($club, (int) $data['category_id']);

        $imagePath = $product->image_path;

        if ($request->hasFile('image')) {
            if ($imagePath !== null) {
                Storage::disk('public')->delete($imagePath);
            }

            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product->update([
            'name' => $data['name'],
            'category_id' => $category->id,
            'category' => $category->name,
            'image_path' => $imagePath,
            'quantity' => $data['quantity'],
            'price' => $data['price'],
            'purchase_price' => $data['purchase_price'],
            'description' => $data['description'] ?? null,
        ]);

        return to_route('products.index');
    }

    public function destroy(Request $request, Product $product): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);
        $this->ensureProductBelongsToClub($product, $club);

        if ($product->image_path !== null) {
            Storage::disk('public')->delete($product->image_path);
        }

        $product->delete();

        return to_route('products.index');
    }

    public function importArchive(Request $request, ProductArchive $archive): RedirectResponse
    {
        $club = $this->resolveWorkingClub($request);

        if ((string) $archive->status !== 'active') {
            abort(404);
        }

        $data = $request->validate([
            'quantity' => ['nullable', 'integer', 'min:0'],
        ]);

        $category = ProductCategory::query()->firstOrCreate(
            [
                'club_id' => $club->id,
                'name' => (string) $archive->category,
            ],
            [
                'name' => (string) $archive->category,
            ]
        );

        Product::query()->create([
            'club_id' => $club->id,
            'category_id' => $category->id,
            'name' => (string) $archive->name,
            'category' => (string) $archive->category,
            'image_path' => $archive->image_path,
            'quantity' => (int) ($data['quantity'] ?? 0),
            'price' => (float) $archive->price,
            'purchase_price' => (float) $archive->purchase_price,
            'description' => $archive->description,
            'bonus_type' => (string) $archive->bonus_type,
            'bonus_value' => $archive->bonus_value !== null ? (float) $archive->bonus_value : null,
        ]);

        return to_route('products.index')->with('success', 'Товар из архива добавлен в склад клуба.');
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

    private function ensureProductBelongsToClub(Product $product, Club $club): void
    {
        abort_unless($product->club_id === $club->id, 404);
    }

    /**
     * @return array<string, mixed>
     */
    private function productPayload(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'category_id' => $product->category_id,
            'category' => $product->categoryModel?->name ?? $product->category,
            'image_url' => $product->image_path !== null ? Storage::disk('public')->url($product->image_path) : null,
            'quantity' => $product->quantity,
            'price' => number_format((float) $product->price, 2, '.', ''),
            'purchase_price' => number_format((float) $product->purchase_price, 2, '.', ''),
            'description' => $product->description,
            'created_at' => optional($product->created_at)?->toISOString(),
        ];
    }

    private function resolveCategory(Club $club, int $categoryId): ProductCategory
    {
        return ProductCategory::query()
            ->where('club_id', $club->id)
            ->findOrFail($categoryId);
    }

    /**
     * @return array<string, mixed>
     */
    private function archivePayload(ProductArchive $item): array
    {
        return [
            'id' => $item->id,
            'name' => $item->name,
            'category' => $item->category,
            'image_url' => $item->image_path !== null ? Storage::disk('public')->url($item->image_path) : null,
            'price' => number_format((float) $item->price, 2, '.', ''),
            'purchase_price' => number_format((float) $item->purchase_price, 2, '.', ''),
            'description' => $item->description,
            'bonus_type' => $item->bonus_type,
            'bonus_value' => $item->bonus_value !== null ? number_format((float) $item->bonus_value, 2, '.', '') : null,
        ];
    }
}
