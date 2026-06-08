<?php

namespace App\Http\Requests\Settings;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTariffRequest extends FormRequest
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
            'zone_id' => ['required', 'integer', Rule::exists('zones', 'id')],
            'application_scope' => ['nullable', Rule::in(['applications', 'cashier_only'])],
            'payment_mode' => ['nullable', Rule::in(['balance_only', 'any'])],
            'name' => ['required', 'string', 'max:255'],
            'duration_value' => ['required', 'integer', 'min:1', 'max:10000'],
            'duration_unit' => ['required', Rule::in(['minutes', 'hours', 'days'])],
            'price_per_hour' => ['required', 'numeric', 'min:0'],
            'allow_discount' => ['nullable', 'boolean'],
            'color' => ['nullable', 'string', 'max:20'],
            'usage_limit_enabled' => ['nullable', 'boolean'],
            'usage_limit_value' => ['nullable', 'integer', 'min:1', 'max:10000'],
            'usage_limit_unit' => ['nullable', Rule::in(['minutes', 'hours', 'days'])],
            'sales_limit_enabled' => ['nullable', 'boolean'],
            'sales_limit_value' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'validity_ranges' => ['nullable', 'array', 'min:1'],
            'validity_ranges.*.start_day' => ['required_with:validity_ranges', 'string', 'max:10'],
            'validity_ranges.*.start_time' => ['required_with:validity_ranges', 'date_format:H:i'],
            'validity_ranges.*.end_day' => ['required_with:validity_ranges', 'string', 'max:10'],
            'validity_ranges.*.end_time' => ['required_with:validity_ranges', 'date_format:H:i'],
            'validity_start_day' => ['nullable', 'string', 'max:10'],
            'validity_start_time' => ['nullable', 'date_format:H:i'],
            'validity_end_day' => ['nullable', 'string', 'max:10'],
            'validity_end_time' => ['nullable', 'date_format:H:i'],
            'sale_start_day' => ['nullable', 'string', 'max:10'],
            'sale_start_time' => ['nullable', 'date_format:H:i'],
            'sale_end_day' => ['nullable', 'string', 'max:10'],
            'sale_end_time' => ['nullable', 'date_format:H:i'],
            'sale_ranges' => ['nullable', 'array', 'min:1'],
            'sale_ranges.*.start_day' => ['required_with:sale_ranges', 'string', 'max:10'],
            'sale_ranges.*.start_time' => ['required_with:sale_ranges', 'date_format:H:i'],
            'sale_ranges.*.end_day' => ['required_with:sale_ranges', 'string', 'max:10'],
            'sale_ranges.*.end_time' => ['required_with:sale_ranges', 'date_format:H:i'],
        ];
    }
}
