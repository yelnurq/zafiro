<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\Club;
use App\Models\ClubMembership;
use App\Models\PlayerClubAccount;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        Validator::make($input, [
            ...$this->profileRules(),
            'password' => $this->passwordRules(),
        ])->validate();

        return DB::transaction(function () use ($input): User {
            $user = User::create([
                'name' => $input['name'],
                'phone' => $input['phone'],
                'email' => $input['email'] ?? null,
                'password' => $input['password'],
            ]);

            $currentClub = app(Request::class)->attributes->get('currentClub');

            if ($currentClub instanceof Club) {
                $settings = is_array($currentClub->settings) ? $currentClub->settings : [];
                $currency = (string) ($settings['currency'] ?? 'KZT');

                ClubMembership::query()->firstOrCreate(
                    [
                        'club_id' => $currentClub->id,
                        'user_id' => $user->id,
                    ],
                    [
                        'role' => 'player',
                        'status' => 'active',
                    ]
                );

                PlayerClubAccount::query()->firstOrCreate(
                    [
                        'club_id' => $currentClub->id,
                        'user_id' => $user->id,
                    ],
                    [
                        'balance' => 0,
                        'bonus_balance' => 0,
                        'currency' => $currency,
                        'status' => 'active',
                    ]
                );
            }

            return $user;
        });
    }
}
