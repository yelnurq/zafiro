<?php

namespace App\Http\Requests\Users;

use App\Models\Club;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePlayerRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $requiresExplicitClubSelection = Club::query()->count() > 1;

        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:255', Rule::unique('users', 'phone')],
            'email' => ['nullable', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'club_ids' => [$requiresExplicitClubSelection ? 'required' : 'nullable', 'array', 'min:1'],
            'club_ids.*' => ['required', 'integer', Rule::exists('clubs', 'id')],
            'membership_role' => ['required', 'string', 'max:50'],
            'discount' => ['nullable', 'numeric', 'min:0', 'max:100'],
        ];
    }
}
