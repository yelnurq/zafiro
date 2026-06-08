<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProductArchive;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProductArchiveController extends Controller
{
    public function index(): Response
    {
        $items = ProductArchive::query()
            ->latest('id')
            ->get()
            ->map(fn (ProductArchive $item): array => [
                'id' => $item->id,
                'name' => $item->name,
                'category' => $item->category,
                'image_url' => $item->image_path !== null ? Storage::disk('public')->url($item->image_path) : null,
                'price' => number_format((float) $item->price, 2, '.', ''),
                'purchase_price' => number_format((float) $item->purchase_price, 2, '.', ''),
                'description' => $item->description,
                'bonus_type' => (string) $item->bonus_type,
                'bonus_value' => $item->bonus_value !== null ? number_format((float) $item->bonus_value, 2, '.', '') : null,
                'status' => (string) $item->status,
                'created_at' => optional($item->created_at)?->toDateTimeString(),
            ]);

        return Inertia::render('admin/product-archive', [
            'items' => $items,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'max:5120'],
            'price' => ['required', 'numeric', 'min:0'],
            'purchase_price' => ['required', 'numeric', 'min:0'],
            'description' => ['nullable', 'string'],
            'bonus_type' => ['required', 'in:fixed_amount,percentage,no_bonus'],
            'bonus_value' => ['nullable', 'numeric', 'min:0'],
            'status' => ['nullable', 'in:active,inactive'],
        ]);

        if ($data['bonus_type'] === 'percentage' && isset($data['bonus_value']) && (float) $data['bonus_value'] > 100) {
            return back()->withErrors([
                'bonus_value' => 'Для процентного бонуса значение должно быть от 0 до 100.',
            ]);
        }

        if ($data['bonus_type'] === 'no_bonus') {
            $data['bonus_value'] = null;
        }

        $imagePath = $request->file('image')?->store('product-archive', 'public');

        ProductArchive::query()->create([
            'name' => $data['name'],
            'category' => $data['category'],
            'image_path' => $imagePath,
            'price' => $data['price'],
            'purchase_price' => $data['purchase_price'],
            'description' => $data['description'] ?? null,
            'bonus_type' => $data['bonus_type'],
            'bonus_value' => $data['bonus_value'] ?? null,
            'status' => $data['status'] ?? 'active',
        ]);

        return to_route('admin.products-archive.index')->with('success', 'Товар добавлен в архив.');
    }

    public function destroy(ProductArchive $archive): RedirectResponse
    {
        if ($archive->image_path !== null) {
            Storage::disk('public')->delete($archive->image_path);
        }

        $archive->delete();

        return to_route('admin.products-archive.index')->with('success', 'Товар удален из архива.');
    }
}
