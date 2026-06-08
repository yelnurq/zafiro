<?php

namespace App\Http\Controllers;

use App\Models\ConnectionRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ConnectionRequestController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'club_name' => ['required', 'string', 'max:180'],
            'devices_count' => ['required', 'integer', 'min:1', 'max:100000'],
            'owner_name' => ['required', 'string', 'max:120'],
            'club_role' => ['required', 'string', 'in:owner,manager,admin,other'],
            'city' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:40'],
            'email' => ['required', 'email:rfc', 'max:190'],
        ]);

        ConnectionRequest::query()->create($validated + [
            'status' => 'new',
        ]);

        return back()->with('success', 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.');
    }
}
