<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request): \Inertia\Response
    {
        $club = $request->attributes->get('currentClub');

        $source = $request->query('source', 'all');

        $query = Order::where('club_id', $club->id)
            ->with([
                'customer:id,name,phone',
                'cashier:id,name,phone',
                'items:id,order_id,product_name,quantity,unit_price,subtotal',
            ])
            ->orderByDesc('created_at');

        if ($source === 'agent') {
            // Agent orders: created via PC client (balance payment, no cash shift)
            $query->whereNull('cash_shift_id')->where('payment_method', 'balance');
        } elseif ($source === 'cashier') {
            // Cashier orders: created at the register (have a cash shift)
            $query->whereNotNull('cash_shift_id');
        }

        $orders = $query->limit(300)->get()->map(function (Order $order) {
            $isAgent = is_null($order->cash_shift_id) && $order->payment_method === 'balance';

            return [
                'id'             => $order->id,
                'created_at'     => $order->created_at?->format('d.m.Y H:i'),
                'customer'       => $order->customer
                    ? ['name' => $order->customer->name, 'phone' => $order->customer->phone]
                    : null,
                'cashier'        => $order->cashier
                    ? ['name' => $order->cashier->name]
                    : null,
                'total_amount'   => (float) $order->total_amount,
                'payment_method' => $order->payment_method,
                'payment_status' => $order->payment_status,
                'status'         => $order->status,
                'source'         => $isAgent ? 'agent' : 'cashier',
                'items'          => $order->items->map(fn ($item) => [
                    'product_name' => $item->product_name,
                    'quantity'     => $item->quantity,
                    'unit_price'   => (float) $item->unit_price,
                    'subtotal'     => (float) $item->subtotal,
                ])->toArray(),
            ];
        });

        return Inertia::render('orders/index', [
            'club' => [
                'id' => $club->id,
                'name' => $club->name,
            ],
            'orders' => $orders,
            'source' => $source,
        ]);
    }
}
