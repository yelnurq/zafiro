<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CloudPaymentEvent;
use App\Models\Order;
use App\Models\Product;
use App\Services\CloudPaymentsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CloudPaymentsWebhookController extends Controller
{
    public function __construct(private readonly CloudPaymentsService $cloudPaymentsService)
    {
    }

    public function handle(Request $request, string $event): JsonResponse
    {
        $event = strtolower($event);

        if (! in_array($event, ['check', 'pay', 'fail'], true)) {
            return response()->json(['code' => 13, 'message' => 'Unsupported event']);
        }

        $rawBody = $request->getContent();
        $signature = $request->header('Content-HMAC')
            ?? $request->header('X-Content-Hmac')
            ?? $request->header('X-Content-HMAC');

        if (! $this->cloudPaymentsService->verifyWebhookSignature($rawBody, $signature)) {
            return response()->json(['code' => 13, 'message' => 'Invalid signature']);
        }

        $invoiceId = (string) $request->input('InvoiceId', '');
        $transactionId = (string) $request->input('TransactionId', '');

        if ($invoiceId === '') {
            return response()->json(['code' => 13, 'message' => 'InvoiceId is required']);
        }

        $order = Order::query()->where('payment_invoice_id', $invoiceId)->first();

        if ($order === null) {
            return response()->json(['code' => 13, 'message' => 'Order not found']);
        }

        try {
            CloudPaymentEvent::query()->create([
                'event' => $event,
                'invoice_id' => $invoiceId,
                'transaction_id' => $transactionId !== '' ? $transactionId : null,
                'order_id' => $order->id,
                'processed' => false,
                'payload' => $request->all(),
            ]);
        } catch (\Throwable) {
            // Duplicate webhook event: continue idempotently.
        }

        if ($event === 'check') {
            return response()->json(['code' => 0]);
        }

        if ($event === 'fail') {
            $order->update([
                'status' => 'failed',
                'payment_status' => 'failed',
                'provider_payment_id' => $transactionId !== '' ? $transactionId : $order->provider_payment_id,
                'payment_payload' => $request->all(),
            ]);

            CloudPaymentEvent::query()
                ->where('event', $event)
                ->where('invoice_id', $invoiceId)
                ->where('transaction_id', $transactionId !== '' ? $transactionId : null)
                ->update(['processed' => true]);

            return response()->json(['code' => 0]);
        }

        if ($order->payment_status === 'paid' || $order->status === 'completed') {
            return response()->json(['code' => 0]);
        }

        try {
            DB::transaction(function () use ($order, $request, $transactionId): void {
                $order->load('items');

                foreach ($order->items as $item) {
                    $product = Product::query()
                        ->where('id', $item->product_id)
                        ->where('club_id', $order->club_id)
                        ->lockForUpdate()
                        ->first();

                    if ($product === null || $product->quantity < $item->quantity) {
                        throw new \RuntimeException('Insufficient product stock for order #'.$order->id);
                    }
                }

                foreach ($order->items as $item) {
                    Product::query()
                        ->where('id', $item->product_id)
                        ->where('club_id', $order->club_id)
                        ->decrement('quantity', $item->quantity);
                }

                $order->update([
                    'status' => 'completed',
                    'payment_status' => 'paid',
                    'provider_payment_id' => $transactionId !== '' ? $transactionId : null,
                    'payment_payload' => $request->all(),
                    'paid_at' => now(),
                ]);
            });
        } catch (\Throwable $exception) {
            $order->update([
                'payment_status' => 'failed',
                'status' => 'failed',
                'payment_payload' => [
                    'error' => $exception->getMessage(),
                    'webhook' => $request->all(),
                ],
            ]);

            return response()->json(['code' => 13, 'message' => 'Order processing failed']);
        }

        CloudPaymentEvent::query()
            ->where('event', $event)
            ->where('invoice_id', $invoiceId)
            ->where('transaction_id', $transactionId !== '' ? $transactionId : null)
            ->update(['processed' => true]);

        return response()->json(['code' => 0]);
    }
}
