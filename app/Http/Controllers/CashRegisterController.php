<?php

namespace App\Http\Controllers;

use App\Models\Club;
use App\Models\CashShift;
use App\Models\Order;
use App\Models\PlayerClubAccount;
use App\Models\PlayerClubTransaction;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\User;
use App\Services\CloudPaymentsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class CashRegisterController extends Controller
{
    public function __construct(private readonly CloudPaymentsService $cloudPaymentsService)
    {
    }

    public function index(Request $request): Response
    {
        $club = $this->resolveWorkingClub($request);

        // Check if there's an open shift
        $currentShift = CashShift::where('club_id', $club->id)
            ->where('status', 'open')
            ->first();

        $products = Product::with('categoryModel:id,name')
            ->where('club_id', $club->id)
            ->orderBy('name')
            ->get()
            ->map(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'price' => (float) $p->price,
                'quantity' => $p->quantity,
                'category_id' => $p->category_id,
                'category' => $p->categoryModel?->name ?? $p->category,
                'image_url' => $p->image_path ? Storage::disk('public')->url($p->image_path) : null,
            ]);

        $categories = ProductCategory::where('club_id', $club->id)
            ->orderBy('name')
            ->get(['id', 'name']);

        $customers = User::whereHas('clubMemberships', fn ($q) =>
            $q->where('club_id', $club->id)->where('status', 'active')
        )
            ->with(['clubAccounts' => fn ($q) => $q->where('club_id', $club->id)->where('status', 'active')])
            ->orderBy('name')
            ->get()
            ->map(fn (User $u) => [
                'id' => $u->id,
                'name' => $u->name,
                'phone' => $u->phone,
                'balance' => (float) ($u->clubAccounts->first()?->balance ?? 0),
            ]);

        return Inertia::render('cash-register/index', [
            'products' => $products,
            'categories' => $categories,
            'customers' => $customers,
            'club' => $club->only(['id', 'name', 'slug']),
            'currentShift' => $currentShift ? $this->formatShift($currentShift) : null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'payment_method' => 'required|in:cash,balance,card',
            'customer_id' => 'nullable|integer|exists:users,id',
            'notes' => 'nullable|string|max:500',
        ]);

        $club = $this->resolveWorkingClub($request);

        if ($validated['payment_method'] === 'card') {
            $response = $this->createCloudCardPayment($validated, $club, $request);

            if ($response instanceof RedirectResponse) {
                return $response;
            }

            return to_route('cash-register.index');
        }

        DB::transaction(function () use ($validated, $club, $request) {
            $total = 0;
            $orderItems = [];

            // Get the current open shift
            $currentShift = CashShift::where('club_id', $club->id)
                ->where('status', 'open')
                ->first();

            foreach ($validated['items'] as $item) {
                $product = Product::where('id', $item['product_id'])
                    ->where('club_id', $club->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($product->quantity < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => "Недостаточно товара: {$product->name} (доступно: {$product->quantity})",
                    ]);
                }

                $subtotal = (float) $product->price * $item['quantity'];
                $total += $subtotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'quantity' => $item['quantity'],
                    'unit_price' => $product->price,
                    'subtotal' => $subtotal,
                ];

                $product->decrement('quantity', $item['quantity']);
            }

            $order = Order::create([
                'club_id' => $club->id,
                'user_id' => $validated['customer_id'] ?? null,
                'cash_shift_id' => $currentShift?->id,
                'total_amount' => $total,
                'payment_method' => $validated['payment_method'],
                    'payment_status' => 'paid',
                    'performed_by' => $request->user()->id,
                'notes' => $validated['notes'] ?? null,
            ]);

            foreach ($orderItems as $item) {
                $order->items()->create($item);
            }

            if ($validated['payment_method'] === 'balance' && ! empty($validated['customer_id'])) {
                $account = PlayerClubAccount::where('club_id', $club->id)
                    ->where('user_id', $validated['customer_id'])
                    ->lockForUpdate()
                    ->firstOrFail();

                $maxBonusPercent = $this->bonusPaymentMaxPercent($club);
                $maxBonusAmount = round($total * ($maxBonusPercent / 100), 2);
                $bonusDebit = min((float) $account->bonus_balance, $maxBonusAmount);
                $mainDebit = round($total - $bonusDebit, 2);

                if ((float) $account->balance < $mainDebit) {
                    throw ValidationException::withMessages([
                        'payment_method' => 'Недостаточно средств на балансе',
                    ]);
                }

                if ($mainDebit > 0) {
                    $account->decrement('balance', $mainDebit);
                }
                if ($bonusDebit > 0) {
                    $account->decrement('bonus_balance', $bonusDebit);
                }

                PlayerClubTransaction::create([
                    'account_id' => $account->id,
                    'club_id' => $club->id,
                    'user_id' => $validated['customer_id'],
                    'type' => 'purchase',
                    'direction' => 'debit',
                    'amount' => $total,
                    'performed_by' => $request->user()->id,
                    'meta' => [
                        'order_id' => $order->id,
                        'main_balance_debited' => $mainDebit,
                        'bonus_balance_debited' => $bonusDebit,
                        'bonus_payment_max_percent' => $maxBonusPercent,
                    ],
                    'reference_type' => 'order',
                    'reference_id' => $order->id,
                ]);
            }
        });

        return to_route('cash-register.index')->with('success', 'Продажа успешно проведена');
    }

    // ── Shift Management ──────────────────────────────────────────────

    public function openShift(Request $request)
    {
        $validated = $request->validate([
            'starting_amount' => 'required|numeric|min:0',
        ]);

        $club = $this->resolveWorkingClub($request);
        $user = $request->user();

        // Check if there's already an open shift
        $existingOpenShift = CashShift::where('club_id', $club->id)
            ->where('status', 'open')
            ->first();

        if ($existingOpenShift) {
            return redirect()->back();
        }

        CashShift::create([
            'club_id' => $club->id,
            'cashier_id' => $user->id,
            'starting_amount' => $validated['starting_amount'],
            'status' => 'open',
            'opened_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Смена успешно открыта');
    }

    public function closeShift(Request $request)
    {
        $validated = $request->validate([
            'notes' => 'nullable|string|max:500',
        ]);

        $club = $this->resolveWorkingClub($request);

        $shift = CashShift::where('club_id', $club->id)
            ->where('status', 'open')
            ->firstOrFail();

        // Auto-calculate closing cash:
        // starting amount + cash orders in this shift + cash top-ups during shift period
        $cashFromOrders = Order::where('cash_shift_id', $shift->id)
            ->where('payment_method', 'cash')
            ->sum('total_amount');

        $cashFromTopups = PlayerClubTransaction::where('club_id', $club->id)
            ->where('type', 'top_up')
            ->where('created_at', '>=', $shift->opened_at)
            ->whereJsonContains('meta->method', 'cash')
            ->sum('amount');

        $closingAmount = (float) $shift->starting_amount + (float) $cashFromOrders + (float) $cashFromTopups;

        $shift->update([
            'closing_amount' => $closingAmount,
            'status' => 'closed',
            'closed_at' => now(),
            'closing_notes' => $validated['notes'] ?? null,
        ]);

        return redirect('/cash-register/reports/z?print=1');
    }

    public function getCurrentShift(Request $request): \Illuminate\Http\JsonResponse
    {
        $club = $this->resolveWorkingClub($request);

        $shift = CashShift::where('club_id', $club->id)
            ->where('status', 'open')
            ->first();

        return response()->json([
            'shift' => $shift ? $this->formatShiftWithStats($shift) : null,
        ]);
    }

    public function getXReport(Request $request)
    {
        $club = $this->resolveWorkingClub($request);

        $shift = CashShift::where('club_id', $club->id)
            ->where('status', 'open')
            ->firstOrFail();

        $orders = $shift->orders()
            ->with(['items', 'customer:id,name,phone', 'cashier:id,name'])
            ->get();

        $stats = $this->calculateShiftStats($shift, $orders);

        return Inertia::render('cash-report', [
            'report_type' => 'X',
            'auto_print' => $request->boolean('print'),
            'shift' => $this->formatShift($shift),
            'orders' => $orders->map(fn (Order $o) => [
                'id' => $o->id,
                'total_amount' => (float) $o->total_amount,
                'payment_method' => $o->payment_method,
                'payment_status' => $o->payment_status,
                'created_at' => $o->created_at?->toISOString(),
            ]),
            'stats' => $stats,
        ]);
    }

    public function getZReport(Request $request)
    {
        $club = $this->resolveWorkingClub($request);

        $shift = CashShift::where('club_id', $club->id)
            ->where('status', 'closed')
            ->latest('closed_at')
            ->firstOrFail();

        $orders = $shift->orders()
            ->with(['items', 'customer:id,name,phone', 'cashier:id,name'])
            ->get();

        $stats = $this->calculateShiftStats($shift, $orders);

        if ($request->wantsJson()) {
            return response()->json([
                'report_type' => 'Z',
                'shift' => $this->formatShift($shift),
                'orders' => $orders->map(fn (Order $o) => [
                    'id' => $o->id,
                    'total_amount' => (float) $o->total_amount,
                    'payment_method' => $o->payment_method,
                    'payment_status' => $o->payment_status,
                    'created_at' => $o->created_at?->toISOString(),
                ]),
                'stats' => $stats,
            ]);
        }

        return Inertia::render('cash-report', [
            'report_type' => 'Z',
            'auto_print' => $request->boolean('print'),
            'shift' => $this->formatShift($shift),
            'orders' => $orders->map(fn (Order $o) => [
                'id' => $o->id,
                'total_amount' => (float) $o->total_amount,
                'payment_method' => $o->payment_method,
                'payment_status' => $o->payment_status,
                'created_at' => $o->created_at?->toISOString(),
            ]),
            'stats' => $stats,
        ]);
    }

    private function formatShift(CashShift $shift): array
    {
        return [
            'id' => $shift->id,
            'cashier' => $shift->cashier?->name,
            'starting_amount' => (float) $shift->starting_amount,
            'closing_amount' => (float) ($shift->closing_amount ?? 0),
            'status' => $shift->status,
            'opened_at' => $shift->opened_at?->toISOString(),
            'closed_at' => $shift->closed_at?->toISOString(),
        ];
    }

    private function formatShiftWithStats(CashShift $shift): array
    {
        $orders = $shift->orders()->get();
        $stats = $this->calculateShiftStats($shift, $orders);

        return array_merge($this->formatShift($shift), [
            'stats' => $stats,
        ]);
    }

    private function calculateShiftStats(CashShift $shift, mixed $orders): array
    {
           $cashOrders = collect($orders)->filter(fn (Order $o) => $o->payment_method === 'cash');
        $cardOrders = collect($orders)->filter(fn (Order $o) => $o->payment_method === 'card' && $o->payment_status === 'paid');
           $balanceOrders = collect($orders)->filter(fn (Order $o) => $o->payment_method === 'balance');

        $totalCash = (float) $cashOrders->sum('total_amount');
        $totalCard = (float) $cardOrders->sum('total_amount');
        $totalBalance = (float) $balanceOrders->sum('total_amount');
        $totalRevenue = $totalCash + $totalCard + $totalBalance;

        return [
            'total_orders' => collect($orders)->count(),
            'cash_orders' => $cashOrders->count(),
            'card_orders' => $cardOrders->count(),
            'balance_orders' => $balanceOrders->count(),
            'total_cash' => $totalCash,
            'total_card' => $totalCard,
            'total_balance' => $totalBalance,
            'total_revenue' => $totalRevenue,
            'expected_cash' => (float) $shift->starting_amount + $totalCash,
            'actual_cash' => (float) ($shift->closing_amount ?? 0),
            'cash_discrepancy' => (float) (($shift->closing_amount ?? 0) - ($shift->starting_amount + $totalCash)),
        ];
    }

    // ── End Shift Management ──────────────────────────────────────────

    private function createCloudCardPayment(array $validated, Club $club, Request $request): HttpResponse|RedirectResponse
    {
        $total = 0.0;
        $orderItems = [];

        DB::transaction(function () use (&$total, &$orderItems, $validated, $club, $request): void {
            // Get the current open shift
            $currentShift = CashShift::where('club_id', $club->id)
                ->where('status', 'open')
                ->first();

            foreach ($validated['items'] as $item) {
                $product = Product::query()
                    ->where('id', $item['product_id'])
                    ->where('club_id', $club->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($product->quantity < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => "Недостаточно товара: {$product->name} (доступно: {$product->quantity})",
                    ]);
                }

                $subtotal = (float) $product->price * $item['quantity'];
                $total += $subtotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'quantity' => $item['quantity'],
                    'unit_price' => $product->price,
                    'subtotal' => $subtotal,
                ];
            }

            $order = Order::query()->create([
                'club_id' => $club->id,
                'user_id' => $validated['customer_id'] ?? null,
                'cash_shift_id' => $currentShift?->id,
                'total_amount' => $total,
                'payment_method' => 'card',
                'payment_provider' => 'cloudpayments',
                'payment_status' => 'pending',
                'payment_invoice_id' => 'order-'.$club->id.'-'.Str::uuid(),
                'performed_by' => $request->user()->id,
                'status' => 'pending',
                'notes' => $validated['notes'] ?? null,
            ]);

            foreach ($orderItems as $item) {
                $order->items()->create($item);
            }

            $payment = $this->cloudPaymentsService->createPaymentLink($order, [
                'description' => 'Оплата заказа #'.$order->id,
                'account_id' => $request->user()?->id,
                'email' => $request->user()?->email,
            ]);

            $order->update([
                'payment_payload' => $payment['response'],
            ]);

            $request->attributes->set('cloudPaymentUrl', $payment['payment_url']);
        });

        $cloudPaymentUrl = (string) $request->attributes->get('cloudPaymentUrl', '');

        if ($cloudPaymentUrl === '') {
            return to_route('cash-register.index')->with('error', 'Не удалось создать платежную сессию.');
        }

        return Inertia::location($cloudPaymentUrl);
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
}
