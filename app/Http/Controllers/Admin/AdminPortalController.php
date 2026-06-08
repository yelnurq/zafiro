<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Club;
use App\Models\ConnectionRequest as Lead;
use App\Models\Order;
use App\Models\PlayerClubTransaction;
use App\Models\SupportMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminPortalController extends Controller
{
    public function clubs(): Response
    {
        return Inertia::render('admin/clubs', [
            'stats' => $this->stats(),
            'clubs' => $this->clubsList(),
            'baseDomain' => (string) config('app.base_domain', 'zafiro.kz'),
        ]);
    }

    public function payments(): Response
    {
        return Inertia::render('admin/payments', [
            'stats' => $this->stats(),
            'recentPayments' => $this->recentPayments(50),
        ]);
    }

    public function logs(): Response
    {
        return Inertia::render('admin/logs', [
            'stats' => $this->stats(),
            'logTail' => $this->readLogTail(base_path('storage/logs/laravel.log'), 300),
        ]);
    }

    public function leads(): Response
    {
        return Inertia::render('admin/leads', [
            'stats' => $this->stats(),
            'leads' => $this->leadsList(),
        ]);
    }

    public function index(): Response
    {
        return Inertia::render('admin/index', [
            'stats' => $this->stats(),
            'clubs' => $this->clubsList(),
            'baseDomain' => (string) config('app.base_domain', 'zafiro.kz'),
            'recentPayments' => $this->recentPayments(12),
            'logTail' => $this->readLogTail(base_path('storage/logs/laravel.log'), 60),
        ]);
    }

    public function storeClub(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'string', 'max:80', 'alpha_dash', 'unique:clubs,slug'],
            'address' => ['nullable', 'string', 'max:255'],
        ]);

        Club::query()->create([
            'name' => trim((string) $validated['name']),
            'slug' => Str::lower(trim((string) $validated['slug'])),
            'status' => 'active',
            'settings' => [
                'agent_key' => Str::lower(Str::random(40)),
                'address' => trim((string) ($validated['address'] ?? '')),
            ],
        ]);

        return to_route('admin.portal')->with('success', 'Клуб добавлен и активирован.');
    }

    public function toggleClubStatus(Club $club): RedirectResponse
    {
        $nextStatus = $club->status === 'active' ? 'inactive' : 'active';

        $club->update([
            'status' => $nextStatus,
        ]);

        $message = $nextStatus === 'active'
            ? 'Клуб активирован.'
            : 'Клуб отключен.';

        return to_route('admin.portal')->with('success', $message);
    }

    public function regenerateAgentKey(Club $club): RedirectResponse
    {
        $settings = is_array($club->settings) ? $club->settings : [];
        $settings['agent_key'] = Str::lower(Str::random(40));

        $club->update([
            'settings' => $settings,
        ]);

        return to_route('admin.portal')->with('success', 'Agent-key успешно обновлен.');
    }

    public function updateLeadStatus(Lead $lead, Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:new,in_progress,processed,rejected'],
        ]);

        $lead->update([
            'status' => $validated['status'],
        ]);

        return to_route('admin.leads')->with('success', 'Статус заявки обновлен.');
    }

    /**
     * Read the last N lines from a log file without loading the whole file.
     *
     * @return array<int, string>
     */
    private function readLogTail(string $filePath, int $lines): array
    {
        if (! File::exists($filePath)) {
            return [];
        }

        $content = File::get($filePath);
        $rows = preg_split('/\r\n|\r|\n/', trim($content));

        if (! is_array($rows) || $rows === []) {
            return [];
        }

        return array_slice($rows, -1 * $lines);
    }

    private function stats(): array
    {
        return [
            'subdomains_total' => Club::query()->count(),
            'subdomains_active' => Club::query()->where('status', 'active')->count(),
            'payments_total' => Order::query()->count(),
            'transactions_total' => PlayerClubTransaction::query()->count(),
            'support_messages_total' => SupportMessage::query()->count(),
            'leads_total' => Lead::query()->count(),
            'leads_new' => Lead::query()->where('status', 'new')->count(),
        ];
    }

    private function clubsList()
    {
        return Club::query()
            ->orderBy('name')
            ->withCount([
                'memberships as members_total' => fn ($query) => $query->where('status', 'active'),
            ])
            ->get(['id', 'name', 'slug', 'status', 'settings', 'updated_at'])
            ->map(fn (Club $club) => [
                'id' => $club->id,
                'name' => $club->name,
                'slug' => $club->slug,
                'status' => $club->status,
                'members_total' => (int) ($club->members_total ?? 0),
                'agent_key' => (string) ((is_array($club->settings) ? $club->settings : [])['agent_key'] ?? ''),
                'updated_at' => optional($club->updated_at)?->toDateTimeString(),
            ]);
    }

    private function recentPayments(int $limit)
    {
        return Order::query()
            ->with('club:id,name,slug')
            ->latest('id')
            ->limit($limit)
            ->get(['id', 'club_id', 'total_amount', 'payment_method', 'status', 'created_at'])
            ->map(fn (Order $order) => [
                'id' => $order->id,
                'club' => $order->club?->only(['id', 'name', 'slug']),
                'total_amount' => (float) $order->total_amount,
                'payment_method' => $order->payment_method,
                'status' => $order->status,
                'created_at' => optional($order->created_at)?->toDateTimeString(),
            ]);
    }

    private function leadsList()
    {
        return Lead::query()
            ->latest('id')
            ->limit(500)
            ->get([
                'id',
                'club_name',
                'devices_count',
                'owner_name',
                'club_role',
                'city',
                'phone',
                'email',
                'status',
                'created_at',
            ])
            ->map(fn (Lead $lead) => [
                'id' => $lead->id,
                'club_name' => $lead->club_name,
                'devices_count' => (int) $lead->devices_count,
                'owner_name' => $lead->owner_name,
                'club_role' => $lead->club_role,
                'city' => $lead->city,
                'phone' => $lead->phone,
                'email' => $lead->email,
                'status' => $lead->status,
                'created_at' => optional($lead->created_at)?->toDateTimeString(),
            ]);
    }
}
