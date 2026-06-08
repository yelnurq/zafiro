<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Club;
use Illuminate\Http\JsonResponse;

class MobileClubController extends Controller
{
    /**
     * GET /api/mobile/clubs
     * Список всех ПК клубов
     */
    public function index(): JsonResponse
    {
        $clubs = Club::query()
            ->select(['id', 'name', 'subdomain', 'address', 'status', 'updated_at'])
            ->get();

        return response()->json([
            'clubs' => $clubs,
        ]);
    }
}
