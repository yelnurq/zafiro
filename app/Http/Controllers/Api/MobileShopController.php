<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Club;
use App\Models\Order;
use App\Models\PlayerClubAccount;
use App\Models\PlayerClubTransaction;
use App\Models\Product;
use App\Models\TariffPurchase;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class MobileShopController extends Controller
{
    /**
     * GET /api/mobile/clubs/{club_id}/shop/products
     * Список товаров клуба для мобильного приложения.
     */
    public function products(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $products = Product::query()
            ->where('club_id', $club->id)
            ->where('quantity', '>', 0)
            ->orderBy('category')
            ->orderBy('name')
            ->get()
            ->map(static fn (Product $product): array => [
                'id'          => $product->id,
                'name'        => $product->name,
                'category'    => $product->category,
                'description' => $product->description,
                'quantity'    => (int) $product->quantity,
                'price'       => (float) $product->price,
                'bonus_type'  => $product->bonus_type,
                'bonus_value' => $product->bonus_value !== null ? (float) $product->bonus_value : null,
                'image_url'   => $product->image_path
                    ? Storage::disk('public')->url($product->image_path)
                    : null,
            ])
            ->values();

        return response()->json([
            'club'  => ['id' => $club->id, 'name' => $club->name, 'slug' => $club->slug],
            'items' => $products,
        ]);
    }

    /**
     * POST /api/mobile/clubs/{club_id}/shop/purchase
     * Покупка товаров с баланса аккаунта клуба.
     *
     * Body:
     *   items: [{ product_id: int, quantity: int }]
     *   notes?: string
     */
    public function purchase(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);

        $data = $request->validate([
            'items'                => ['required', 'array', 'min:1'],
            'items.*.product_id'   => ['required', 'integer'],
            'items.*.quantity'     => ['required', 'integer', 'min:1'],
            'notes'                => ['nullable', 'string', 'max:500'],
        ]);

        $result = DB::transaction(function () use ($club, $user, $data): array {
            /** @var PlayerClubAccount|null $account */
            $account = PlayerClubAccount::query()
                ->where('club_id', $club->id)
                ->where('user_id', $user->id)
                ->lockForUpdate()
                ->first();

            if ($account === null) {
                return ['error' => ['message' => 'Account not found.', 'status' => 404]];
            }

            if ((string) $account->status !== 'active') {
                return ['error' => ['message' => 'Account is not active.', 'status' => 403]];
            }

            $total      = 0.0;
            $orderItems = [];

            foreach ($data['items'] as $item) {
                /** @var Product|null $product */
                $product = Product::query()
                    ->where('club_id', $club->id)
                    ->where('id', (int) $item['product_id'])
                    ->lockForUpdate()
                    ->first();

                if ($product === null) {
                    return [
                        'error' => [
                            'message'    => 'Product not found.',
                            'status'     => 404,
                            'product_id' => (int) $item['product_id'],
                        ],
                    ];
                }

                if ((int) $product->quantity < (int) $item['quantity']) {
                    return [
                        'error' => [
                            'message'    => 'Insufficient stock.',
                            'status'     => 422,
                            'product_id' => $product->id,
                            'available'  => (int) $product->quantity,
                            'requested'  => (int) $item['quantity'],
                        ],
                    ];
                }

                $unitPrice = (float) $product->price;
                $quantity  = (int) $item['quantity'];
                $subtotal  = round($unitPrice * $quantity, 2);
                $total     = round($total + $subtotal, 2);

                $orderItems[] = [
                    'product_id'   => $product->id,
                    'product_name' => $product->name,
                    'quantity'     => $quantity,
                    'unit_price'   => $unitPrice,
                    'subtotal'     => $subtotal,
                    'bonus_type'   => $product->bonus_type,
                    'bonus_value'  => $product->bonus_value,
                ];

                $product->decrement('quantity', $quantity);
            }

            // Bonus can partially cover the purchase (up to configured max percent)
            $maxBonusPercent = $this->bonusPaymentMaxPercent($club);
            $maxBonusAmount  = round($total * ($maxBonusPercent / 100), 2);
            $bonusDebit      = min((float) $account->bonus_balance, $maxBonusAmount);
            $mainDebit       = round($total - $bonusDebit, 2);

            if ((float) $account->balance < $mainDebit) {
                return [
                    'error' => [
                        'message'   => 'Insufficient balance.',
                        'status'    => 422,
                        'required'  => $mainDebit,
                        'available' => (float) $account->balance,
                    ],
                ];
            }

            $order = Order::query()->create([
                'club_id'        => $club->id,
                'user_id'        => $user->id,
                'total_amount'   => $total,
                'payment_method' => 'balance',
                'performed_by'   => $user->id,
                'status'         => 'completed',
                'notes'          => $data['notes'] ?? null,
            ]);

            foreach ($orderItems as $orderItem) {
                $order->items()->create([
                    'product_id'   => $orderItem['product_id'],
                    'product_name' => $orderItem['product_name'],
                    'quantity'     => $orderItem['quantity'],
                    'unit_price'   => $orderItem['unit_price'],
                    'subtotal'     => $orderItem['subtotal'],
                ]);
            }

            if ($mainDebit > 0) {
                $account->decrement('balance', $mainDebit);
            }
            if ($bonusDebit > 0) {
                $account->decrement('bonus_balance', $bonusDebit);
            }
            $account->refresh();

            // Award bonus points if any items have a bonus
            $bonusEarned = 0.0;
            foreach ($orderItems as $orderItem) {
                $bonusEarned += $this->calcItemBonus($orderItem);
            }
            if ($bonusEarned > 0) {
                $account->increment('bonus_balance', $bonusEarned);
                $account->refresh();
            }

            PlayerClubTransaction::query()->create([
                'account_id'     => $account->id,
                'club_id'        => $club->id,
                'user_id'        => $user->id,
                'type'           => 'purchase',
                'direction'      => 'debit',
                'amount'         => $total,
                'performed_by'   => $user->id,
                'meta'           => [
                    'order_id'                  => $order->id,
                    'source'                    => 'mobile_shop',
                    'main_balance_debited'       => $mainDebit,
                    'bonus_balance_debited'      => $bonusDebit,
                    'bonus_balance_earned'       => $bonusEarned,
                    'bonus_payment_max_percent'  => $maxBonusPercent,
                    'items' => array_map(static fn (array $line): array => [
                        'product_id' => $line['product_id'],
                        'quantity'   => $line['quantity'],
                        'unit_price' => $line['unit_price'],
                        'subtotal'   => $line['subtotal'],
                    ], $orderItems),
                ],
                'reference_type' => 'order',
                'reference_id'   => $order->id,
            ]);

            return [
                'club' => ['id' => $club->id, 'name' => $club->name, 'slug' => $club->slug],
                'order' => [
                    'id'                   => $order->id,
                    'total_amount'         => (float) $order->total_amount,
                    'main_balance_debited' => $mainDebit,
                    'bonus_balance_debited'=> $bonusDebit,
                    'bonus_balance_earned' => $bonusEarned,
                    'payment_method'       => $order->payment_method,
                    'status'               => $order->status,
                    'items' => array_map(static fn (array $line): array => [
                        'product_id'   => $line['product_id'],
                        'product_name' => $line['product_name'],
                        'quantity'     => $line['quantity'],
                        'unit_price'   => $line['unit_price'],
                        'subtotal'     => $line['subtotal'],
                    ], $orderItems),
                ],
                'account' => [
                    'balance'       => (float) $account->balance,
                    'bonus_balance' => (float) $account->bonus_balance,
                    'currency'      => (string) $account->currency,
                    'status'        => (string) $account->status,
                ],
            ];
        });

        if (isset($result['error']) && is_array($result['error'])) {
            return response()->json($result['error'], (int) ($result['error']['status'] ?? 422));
        }

        return response()->json($result, 201);
    }

    /**
     * GET /api/mobile/clubs/{club_id}/transactions/history
     * Unified transaction history for mobile app.
     */
    public function transactionHistory(Request $request, int $clubId): JsonResponse
    {
        $club = $this->resolveClubForMember($request, $clubId);
        if ($club instanceof JsonResponse) {
            return $club;
        }

        $user = $this->resolveMobileUser($request);

        $topupsTotal = (float) PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->sum('amount');

        $tariffPurchasesTotal = (float) TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->sum('price');

        $tariffActivationsTotal = (float) TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNotNull('activated_at')
            ->sum('price');

        $topupItems = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'top_up')
            ->where('direction', 'credit')
            ->orderByDesc('created_at')
            ->get()
            ->map(static fn (PlayerClubTransaction $transaction): array => [
                'type' => 'deposit',
                'id' => $transaction->id,
                'amount' => (float) $transaction->amount,
                'currency' => 'KZT',
                'status' => 'completed',
                'created_at' => $transaction->created_at?->toISOString(),
                'meta' => [
                    'method' => $transaction->meta['method'] ?? null,
                    'notes' => $transaction->meta['notes'] ?? null,
                ],
            ]);

        $tariffPurchaseItems = TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->with('tariff:id,name')
            ->orderByDesc('purchased_at')
            ->get()
            ->map(static fn (TariffPurchase $purchase): array => [
                'type' => 'tariff_purchase',
                'id' => $purchase->id,
                'purchase_id' => $purchase->id,
                'tariff_id' => $purchase->tariff_id,
                'tariff_title' => $purchase->tariff?->name,
                'amount' => (float) $purchase->price,
                'currency' => 'KZT',
                'description' => 'Покупка тарифа ' . ($purchase->tariff?->name ?? ''),
                'main_balance_debited' => (float) ($purchase->meta['main_balance_debited'] ?? $purchase->price),
                'bonus_balance_debited' => (float) ($purchase->meta['bonus_balance_debited'] ?? 0),
                'status' => (string) $purchase->status,
                'created_at' => $purchase->purchased_at?->toISOString(),
                'meta' => [
                    'tariff_id' => $purchase->tariff_id,
                    'tariff_title' => $purchase->tariff?->name,
                ],
            ]);

        $tariffActivationItems = TariffPurchase::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->whereNotNull('activated_at')
            ->with('tariff:id,name')
            ->orderByDesc('activated_at')
            ->get()
            ->map(static fn (TariffPurchase $purchase): array => [
                'type' => 'tariff_activate',
                'id' => $purchase->id,
                'purchase_id' => $purchase->id,
                'session_id' => $purchase->session_id,
                'tariff_id' => $purchase->tariff_id,
                'tariff_title' => $purchase->tariff?->name,
                'amount' => (float) $purchase->price,
                'currency' => 'KZT',
                'status' => 'activated',
                'created_at' => $purchase->activated_at?->toISOString(),
                'expires_at' => $purchase->session_expires_at?->toISOString() ?? $purchase->expires_at?->toISOString(),
                'meta' => [
                    'tariff_id' => $purchase->tariff_id,
                    'tariff_title' => $purchase->tariff?->name,
                    'session_id' => $purchase->session_id,
                    'expires_at' => $purchase->session_expires_at?->toISOString() ?? $purchase->expires_at?->toISOString(),
                ],
            ]);

        $shopTransactions = PlayerClubTransaction::query()
            ->where('club_id', $club->id)
            ->where('user_id', $user->id)
            ->where('type', 'purchase')
            ->where('direction', 'debit')
            ->where('reference_type', 'order')
            ->orderByDesc('created_at')
            ->get();

        $orderIds = $shopTransactions
            ->pluck('reference_id')
            ->filter(static fn ($orderId): bool => $orderId !== null)
            ->map(static fn ($orderId): int => (int) $orderId)
            ->unique()
            ->values();

        $ordersById = Order::query()
            ->whereIn('id', $orderIds)
            ->with('items:id,order_id,product_name,quantity,unit_price')
            ->get()
            ->keyBy('id');

        $shopPurchaseItems = $shopTransactions->map(function (PlayerClubTransaction $transaction) use ($ordersById): array {
            $meta = is_array($transaction->meta) ? $transaction->meta : [];
            $products = [];

            if (isset($meta['items']) && is_array($meta['items'])) {
                $products = array_map(static fn (array $item): array => [
                    'name' => (string) ($item['product_name'] ?? $item['name'] ?? ''),
                    'qty' => (int) ($item['quantity'] ?? $item['qty'] ?? 0),
                    'price' => (float) ($item['unit_price'] ?? $item['price'] ?? 0),
                ], $meta['items']);
            } elseif ($transaction->reference_id !== null) {
                /** @var Order|null $order */
                $order = $ordersById->get((int) $transaction->reference_id);

                if ($order !== null) {
                    $products = $order->items
                        ->map(static fn ($item): array => [
                            'name' => (string) $item->product_name,
                            'qty' => (int) $item->quantity,
                            'price' => (float) $item->unit_price,
                        ])
                        ->values()
                        ->all();
                }
            }

            return [
                'type' => 'shop_purchase',
                'id' => $transaction->id,
                'amount' => (float) $transaction->amount,
                'currency' => 'KZT',
                'description' => 'Куплено в магазине',
                'main_balance_debited' => (float) ($meta['main_balance_debited'] ?? $transaction->amount),
                'bonus_balance_debited' => (float) ($meta['bonus_balance_debited'] ?? 0),
                'status' => 'completed',
                'created_at' => $transaction->created_at?->toISOString(),
                'meta' => [
                    'order_id' => $transaction->reference_id === null ? null : (int) $transaction->reference_id,
                    'products' => array_values(array_filter($products, static fn (array $item): bool => $item['name'] !== '')),
                ],
            ];
        });

        $items = collect()
            ->concat($topupItems)
            ->concat($tariffPurchaseItems)
            ->concat($tariffActivationItems)
            ->concat($shopPurchaseItems)
            ->sortByDesc('created_at')
            ->values();

        return response()->json([
            'club' => ['id' => $club->id, 'name' => $club->name, 'slug' => $club->slug],
            'summary' => [
                'topups_total' => $topupsTotal,
                'tariff_purchases_total' => $tariffPurchasesTotal,
                'tariff_activations_total' => $tariffActivationsTotal,
                'currency' => 'KZT',
            ],
            'items' => $items,
            'data' => [
                'items' => $items,
            ],
        ]);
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

    private function bonusPaymentMaxPercent(Club $club): float
    {
        $settings = is_array($club->settings) ? $club->settings : [];

        if (! (bool) ($settings['allow_bonus_shop_payment'] ?? true)) {
            return 0.0;
        }

        $loyalty = isset($settings['loyalty']) && is_array($settings['loyalty'])
            ? $settings['loyalty']
            : [];

        $value = (float) ($settings['bonus_shop_payment_max_percent']
            ?? $settings['bonus_payment_max_percent']
            ?? $loyalty['bonus_payment_max_percent']
            ?? 100.0);

        return max(0.0, min(100.0, $value));
    }

    /** Calculate bonus points earned for a single order item. */
    private function calcItemBonus(array $item): float
    {
        if (empty($item['bonus_type']) || $item['bonus_value'] === null) {
            return 0.0;
        }

        $bonusValue = (float) $item['bonus_value'];

        if ($item['bonus_type'] === 'fixed') {
            return round($bonusValue * (int) $item['quantity'], 2);
        }

        if ($item['bonus_type'] === 'percent') {
            return round($item['subtotal'] * ($bonusValue / 100), 2);
        }

        return 0.0;
    }
}
