<?php

namespace App\Http\Requests\Settings;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ClubSettingsUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'currency' => ['required', 'string', Rule::in(['KZT', 'USD', 'EUR', 'RUB'])],
            'billing_priority' => ['required', 'string', Rule::in(['bonus_balance', 'main_balance'])],
            'allow_bonus_shop_payment' => ['required', 'boolean'],
            'bonus_shop_payment_max_percent' => ['required', 'numeric', 'min:0', 'max:100'],
            'allow_bonus_tariff_payment' => ['required', 'boolean'],
            'bonus_tariff_payment_max_percent' => ['required', 'numeric', 'min:0', 'max:100'],
            'auto_logout_after_minutes' => ['nullable', 'integer', 'min:0', 'max:10080'],
            'timezone' => ['required', 'timezone'],
            'logo' => ['nullable', 'image', 'max:5120'],
            'remove_logo' => ['nullable', 'boolean'],
            'contact_phone' => ['nullable', 'string', 'max:30'],
            'gallery_images' => ['nullable', 'array'],
            'gallery_images.*' => ['image', 'max:5120'],
            'remove_gallery_images' => ['nullable', 'array'],
            'remove_gallery_images.*' => ['string', 'max:255'],
            'services' => ['nullable', 'array'],
            'services.*' => ['string', 'max:100'],
        ];
    }
}
