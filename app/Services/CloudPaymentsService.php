<?php

namespace App\Services;

use App\Models\Order;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class CloudPaymentsService
{
    public function createPaymentLink(Order $order, array $options = []): array
    {
        $publicId = (string) config('services.cloudpayments.public_id');
        $apiSecret = (string) config('services.cloudpayments.api_secret');

        if ($publicId === '' || $apiSecret === '') {
            throw new RuntimeException('CloudPayments credentials are not configured.');
        }

        $currency = (string) ($options['currency'] ?? config('services.cloudpayments.currency', 'KZT'));
        $description = (string) ($options['description'] ?? ('Order #'.$order->id));
        $accountId = $options['account_id'] ?? ($order->user_id ? (string) $order->user_id : null);
        $email = $options['email'] ?? null;

        $payload = array_filter([
            'Amount' => (float) $order->total_amount,
            'Currency' => $currency,
            'InvoiceId' => $order->payment_invoice_id,
            'Description' => $description,
            'AccountId' => $accountId,
            'Email' => $email,
            'CultureName' => 'ru-RU',
        ], static fn ($value) => $value !== null && $value !== '');

        $response = Http::withBasicAuth($publicId, $apiSecret)
            ->timeout(15)
            ->post('https://api.cloudpayments.ru/orders/create', $payload);

        if (! $response->successful()) {
            throw new RuntimeException('CloudPayments API request failed: '.$response->status());
        }

        $body = $response->json();

        if (! is_array($body) || ! (($body['Success'] ?? false) === true)) {
            $message = is_array($body) ? (string) ($body['Message'] ?? 'Unknown CloudPayments error') : 'Invalid CloudPayments response';
            throw new RuntimeException($message);
        }

        $model = $body['Model'] ?? [];
        $paymentUrl = null;

        if (is_array($model)) {
            $paymentUrl = $model['Url'] ?? $model['url'] ?? $model['PaymentUrl'] ?? $model['paymentUrl'] ?? null;
        } elseif (is_string($model)) {
            $paymentUrl = $model;
        }

        if (! is_string($paymentUrl) || $paymentUrl === '') {
            throw new RuntimeException('CloudPayments did not return payment URL.');
        }

        return [
            'payment_url' => $paymentUrl,
            'response' => $body,
        ];
    }

    public function verifyWebhookSignature(string $rawBody, ?string $signature): bool
    {
        $apiSecret = (string) config('services.cloudpayments.api_secret');

        if ($apiSecret === '' || $signature === null || $signature === '') {
            return false;
        }

        $expected = base64_encode(hash_hmac('sha256', $rawBody, $apiSecret, true));

        return hash_equals($expected, $signature);
    }
}
