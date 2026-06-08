import { Head, Link, router } from '@inertiajs/react';
import {
    Activity,
    ArrowUpDown,
    Ban,
    Building2,
    CalendarDays,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Columns3,
    Download,
    Eye,
    Filter,
    Globe,
    History,
    LayoutGrid,
    Loader2,
    MoreVertical,
    Pencil,
    Play,
    Search,
    ShieldAlert,
    Sparkles,
    Star,
    TimerReset,
    Trash2,
    UserRound,
    Users,
    Wallet,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    ClubDataTable,
    ClubEmptyState,
    ClubHero,
    ClubMetricCard,
    ClubPageShell,
    ClubRealtimeBadge,
    ClubSectionCard,
    ClubStatusBadge,
    ClubToolbar,
    ClubWidgetGrid,
} from '@/components/club/ui';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Toggle } from '@/components/ui/toggle';
import { cn } from '@/lib/utils';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type UserItem = {
    id: number;
    name: string;
    nickname: string;
    phone: string | null;
    email: string | null;
    created_at: string | null;
    last_activity_at: string | null;
    session_count: number;
    is_online: boolean;
    role: string;
    membership_status: string;
    account_status: string;
    balance: number;
    bonus_balance: number;
    discount: number | null;
    currency: string;
    club_name: string;
    status: 'online' | 'offline' | 'banned' | 'active' | 'inactive';
};

type PaginationMeta = {
    current_page: number;
    from: number | null;
    last_page: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
};

type PaginatedUsers = {
    data: UserItem[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    meta?: PaginationMeta;
};

type Filters = {
    search: string;
    status: string;
    balance: string;
    activity: string;
    role: string;
    sort: string;
    direction: 'asc' | 'desc';
    per_page: number;
};

type Summary = {
    total_users: number;
    online_users: number;
    new_today: number;
    vip_users: number;
    banned_users: number;
    active_today: number;
    inactive_30d: number;
};

type Props = {
    club: Club;
    clubs: Club[];
    users: PaginatedUsers;
    filters: Filters;
    summary: Summary;
};

type ColumnKey = 'phone' | 'email' | 'role' | 'club' | 'balance' | 'activity' | 'sessions';

type SortKey = 'registered_at' | 'last_activity' | 'balance' | 'sessions' | 'name';

type StatusFilter = 'all' | 'online' | 'offline' | 'banned' | 'active' | 'inactive';
type BalanceFilter = 'all' | 'positive' | 'vip' | 'debt';
type ActivityFilter = 'all' | 'today' | 'week' | 'inactive';

const STORAGE_KEYS = {
    compact: 'users-page:compact',
    columns: 'users-page:columns',
};

const defaultColumns: ColumnKey[] = ['phone', 'email', 'role', 'club', 'balance', 'activity', 'sessions'];
const allColumns: Array<{ key: ColumnKey; label: string }> = [
    { key: 'phone', label: 'Телефон' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Роль' },
    { key: 'club', label: 'Клуб' },
    { key: 'balance', label: 'Баланс' },
    { key: 'activity', label: 'Активность' },
    { key: 'sessions', label: 'Сессии' },
];

const statusOptions: Array<{ value: StatusFilter; label: string }> = [
    { value: 'all', label: 'Все статусы' },
    { value: 'online', label: 'Онлайн' },
    { value: 'offline', label: 'Офлайн' },
    { value: 'banned', label: 'Заблокированные' },
    { value: 'active', label: 'Активные' },
    { value: 'inactive', label: 'Неактивные' },
];

const balanceOptions: Array<{ value: BalanceFilter; label: string }> = [
    { value: 'all', label: 'Все балансы' },
    { value: 'positive', label: '> 0' },
    { value: 'vip', label: 'VIP' },
    { value: 'debt', label: 'Долг' },
];

const activityOptions: Array<{ value: ActivityFilter; label: string }> = [
    { value: 'all', label: 'Любая активность' },
    { value: 'today', label: 'Были сегодня' },
    { value: 'week', label: 'Были за неделю' },
    { value: 'inactive', label: 'Давно не заходили' },
];

const roleOptions = [
    { value: 'all', label: 'Все роли' },
    { value: 'admin', label: 'Admin' },
    { value: 'operator', label: 'Operator' },
    { value: 'player', label: 'Player' },
    { value: 'cashier', label: 'Cashier' },
];

const sortOptions: Array<{ value: SortKey; label: string }> = [
    { value: 'registered_at', label: 'Дата регистрации' },
    { value: 'last_activity', label: 'Последняя активность' },
    { value: 'balance', label: 'Баланс' },
    { value: 'sessions', label: 'Количество сессий' },
    { value: 'name', label: 'Имя' },
];

const perPageOptions = [25, 50, 100];

function useDebouncedValue<T>(value: T, delay = 250): T {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = window.setTimeout(() => setDebouncedValue(value), delay);
        return () => window.clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

function readLocalStorageBoolean(key: string, fallback: boolean): boolean {
    if (typeof window === 'undefined') {
        return fallback;
    }

    const storedValue = window.localStorage.getItem(key);

    if (storedValue === null) {
        return fallback;
    }

    return storedValue === 'true';
}

function readLocalStorageJson<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') {
        return fallback;
    }

    const storedValue = window.localStorage.getItem(key);

    if (!storedValue) {
        return fallback;
    }

    try {
        return JSON.parse(storedValue) as T;
    } catch {
        return fallback;
    }
}

function formatMoney(value: number, currency: string): string {
    return `${new Intl.NumberFormat('ru-RU', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)} ${currency}`;
}

function formatDateTime(value: string | null): string {
    if (!value) {
        return '—';
    }

    return new Intl.DateTimeFormat('ru-RU', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(value));
}

function formatDate(value: string | null): string {
    if (!value) {
        return '—';
    }

    return new Intl.DateTimeFormat('ru-RU', {
        dateStyle: 'medium',
    }).format(new Date(value));
}

function getInitials(name: string): string {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function statusLabel(status: UserItem['status']): string {
    switch (status) {
        case 'online':
            return 'Онлайн';
        case 'offline':
            return 'Офлайн';
        case 'banned':
            return 'Заблокирован';
        case 'active':
            return 'Активен';
        default:
            return 'Неактивен';
    }
}

function roleLabel(role: string): string {
    switch (role) {
        case 'admin':
            return 'Admin';
        case 'operator':
            return 'Operator';
        case 'cashier':
            return 'Cashier';
        case 'player':
            return 'Player';
        default:
            return role || '—';
    }
}

function statusTone(status: UserItem['status']): 'success' | 'info' | 'danger' | 'warning' | 'neutral' | 'realtime' {
    switch (status) {
        case 'online':
            return 'success';
        case 'offline':
            return 'info';
        case 'banned':
            return 'danger';
        case 'active':
            return 'realtime';
        default:
            return 'warning';
    }
}

function roleTone(role: string): 'info' | 'warning' | 'neutral' | 'realtime' {
    switch (role) {
        case 'admin':
            return 'info';
        case 'operator':
            return 'realtime';
        case 'cashier':
            return 'warning';
        case 'player':
            return 'neutral';
        default:
            return 'neutral';
    }
}

function getClubUrl(slug: string): string {
    const url = new URL(window.location.href);
    const hostnameParts = url.hostname.split('.');

    if (hostnameParts.length >= 3) {
        hostnameParts[0] = slug;
    } else {
        hostnameParts.unshift(slug);
    }

    url.hostname = hostnameParts.join('.');
    url.pathname = '/users';
    url.search = '';

    return url.toString();
}

function normalizePaginatedUsers(users: PaginatedUsers | UserItem[] | undefined): { data: UserItem[]; meta: PaginationMeta; links: PaginatedUsers['links'] } {
    if (Array.isArray(users)) {
        return {
            data: users,
            links: [],
            meta: {
                current_page: 1,
                from: users.length > 0 ? 1 : null,
                last_page: 1,
                links: [],
                path: '/users',
                per_page: users.length || 25,
                to: users.length || null,
                total: users.length,
            },
        };
    }

    const data = users?.data ?? [];
    const meta = users?.meta ?? {
        current_page: 1,
        from: data.length > 0 ? 1 : null,
        last_page: 1,
        links: [],
        path: '/users',
        per_page: data.length || 25,
        to: data.length || null,
        total: data.length,
    };

    return {
        data,
        meta,
        links: users?.links ?? [],
    };
}

function buildUsersQuery(params: Record<string, string | number | undefined>): Record<string, string | number> {
    return Object.fromEntries(
        Object.entries(params).filter(([, value]) => value !== undefined && value !== '' && value !== 'all'),
    ) as Record<string, string | number>;
}

export default function UsersIndex({ club, clubs, users, filters, summary }: Props) {
    const [topUpUser, setTopUpUser] = useState<UserItem | null>(null);
    const [topUpAmount, setTopUpAmount] = useState('');
    const [topUpMethod, setTopUpMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
    const [topUpProcessing, setTopUpProcessing] = useState(false);
    const [searchValue, setSearchValue] = useState(filters.search ?? '');
    const [statusValue, setStatusValue] = useState<StatusFilter>((filters.status as StatusFilter) ?? 'all');
    const [balanceValue, setBalanceValue] = useState<BalanceFilter>((filters.balance as BalanceFilter) ?? 'all');
    const [activityValue, setActivityValue] = useState<ActivityFilter>((filters.activity as ActivityFilter) ?? 'all');
    const [roleValue, setRoleValue] = useState(filters.role ?? 'all');
    const [sortValue, setSortValue] = useState<SortKey>((filters.sort as SortKey) ?? 'registered_at');
    const [directionValue, setDirectionValue] = useState<'asc' | 'desc'>(filters.direction ?? 'desc');
    const [perPageValue, setPerPageValue] = useState<number>(filters.per_page ?? 25);
    const [compact, setCompact] = useState(() => readLocalStorageBoolean(STORAGE_KEYS.compact, false));
    const [visibleColumns, setVisibleColumns] = useState<ColumnKey[]>(() => readLocalStorageJson<ColumnKey[]>(STORAGE_KEYS.columns, defaultColumns));
    const [refreshing, setRefreshing] = useState(false);
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const normalizedUsers = useMemo(() => normalizePaginatedUsers(users), [users]);

    const debouncedSearch = useDebouncedValue(searchValue, 250);
    const visibleColumnSet = useMemo(() => new Set(visibleColumns), [visibleColumns]);
    const hasActiveFilters =
        searchValue.trim() !== '' ||
        statusValue !== 'all' ||
        balanceValue !== 'all' ||
        activityValue !== 'all' ||
        roleValue !== 'all' ||
        sortValue !== 'registered_at' ||
        directionValue !== 'desc' ||
        perPageValue !== 25;

    const activeFiltersCount = [
        searchValue.trim() !== '' ? 1 : 0,
        statusValue !== 'all' ? 1 : 0,
        balanceValue !== 'all' ? 1 : 0,
        activityValue !== 'all' ? 1 : 0,
        roleValue !== 'all' ? 1 : 0,
        sortValue !== 'registered_at' ? 1 : 0,
        directionValue !== 'desc' ? 1 : 0,
        perPageValue !== 25 ? 1 : 0,
    ].reduce((sum, item) => sum + item, 0);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEYS.compact, String(compact));
    }, [compact]);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEYS.columns, JSON.stringify(visibleColumns));
    }, [visibleColumns]);

    useEffect(() => {
        setRefreshing(false);
    }, [normalizedUsers.meta.current_page, normalizedUsers.meta.total, normalizedUsers.meta.per_page]);

    useEffect(() => {
        const params = buildUsersQuery({
            search: debouncedSearch,
            status: statusValue,
            balance: balanceValue,
            activity: activityValue,
            role: roleValue,
            sort: sortValue,
            direction: directionValue,
            per_page: perPageValue,
        });

        setRefreshing(true);
        router.get('/users', params, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
            onFinish: () => setRefreshing(false),
        });
    }, [activityValue, balanceValue, debouncedSearch, directionValue, perPageValue, roleValue, sortValue, statusValue]);

    const paginatedUsers = refreshing ? Array.from({ length: Math.min(perPageValue, 8) }, (_, index) => ({ id: index })) : normalizedUsers.data;

    const handleResetFilters = () => {
        setSearchValue('');
        setStatusValue('all');
        setBalanceValue('all');
        setActivityValue('all');
        setRoleValue('all');
        setSortValue('registered_at');
        setDirectionValue('desc');
        setPerPageValue(25);
        searchInputRef.current?.focus();
    };

    const handleExport = () => {
        const params = new URLSearchParams(
            buildUsersQuery({
                search: searchValue.trim(),
                status: statusValue,
                balance: balanceValue,
                activity: activityValue,
                role: roleValue,
                sort: sortValue,
                direction: directionValue,
                per_page: perPageValue,
                export: 1,
            }) as Record<string, string>,
        );

        window.location.assign(`/users?${params.toString()}`);
    };

    const handleClubChange = (slug: string) => {
        const targetClub = clubs.find((item) => item.slug === slug);

        if (!targetClub || targetClub.slug === club.slug) {
            return;
        }

        window.location.assign(getClubUrl(targetClub.slug));
    };

    const handleToggleColumn = (column: ColumnKey) => {
        setVisibleColumns((current) =>
            current.includes(column) ? current.filter((item) => item !== column) : [...current, column],
        );
    };

    const handleTopUpSubmit = () => {
        if (!topUpUser || !topUpAmount || topUpProcessing) {
            return;
        }

        setTopUpProcessing(true);
        router.post(
            `/users/${topUpUser.id}/top-up`,
            { amount: topUpAmount, method: topUpMethod },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setTopUpUser(null);
                    setTopUpAmount('');
                    setTopUpMethod('cash');
                    setTopUpProcessing(false);
                },
                onError: () => setTopUpProcessing(false),
            },
        );
    };

    const handleStatusToggle = (user: UserItem) => {
        const nextStatus = user.status === 'banned' ? 'active' : 'inactive';

        router.patch(
            `/users/${user.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRefreshing(true);
                },
                onFinish: () => setRefreshing(false),
            },
        );
    };

    const handlePageChange = (page: number) => {
        const params = buildUsersQuery({
            search: searchValue.trim(),
            status: statusValue,
            balance: balanceValue,
            activity: activityValue,
            role: roleValue,
            sort: sortValue,
            direction: directionValue,
            per_page: perPageValue,
        });

        setRefreshing(true);
        router.get('/users', { ...params, page }, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
            onFinish: () => setRefreshing(false),
        });
    };

    const loadingRows = Array.from({ length: Math.min(perPageValue, 8) }, (_, index) => index);

    return (
        <>
            <Head title="Пользователи" />

            <Dialog open={topUpUser !== null} onOpenChange={(open) => !open && setTopUpUser(null)}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Пополнение баланса — {topUpUser?.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div className="space-y-1">
                            <Label htmlFor="topup-amount">Сумма (₸)</Label>
                            <Input
                                id="topup-amount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="0.00"
                                value={topUpAmount}
                                onChange={(event) => setTopUpAmount(event.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="topup-method">Способ оплаты</Label>
                            <Select value={topUpMethod} onValueChange={(value) => setTopUpMethod(value as 'cash' | 'card' | 'transfer')}>
                                <SelectTrigger id="topup-method" className="w-full">
                                    <SelectValue placeholder="Выберите способ" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="cash">Наличные</SelectItem>
                                    <SelectItem value="card">Карта</SelectItem>
                                    <SelectItem value="transfer">Перевод</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex gap-2 pt-2">
                            <Button
                                onClick={handleTopUpSubmit}
                                disabled={!topUpAmount || Number(topUpAmount) <= 0 || topUpProcessing}
                                className="flex-1"
                            >
                                {topUpProcessing ? 'Сохранение...' : 'Пополнить'}
                            </Button>
                            <Button variant="outline" onClick={() => setTopUpUser(null)}>
                                Отмена
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <ClubPageShell>
                <ClubHero
                    eyebrow="Users"
                    title={`Пользователи · ${club.name}`}
                    description="Современная панель управления для поиска, фильтрации и быстрых действий по пользователям клуба."
                    badges={(
                        <ClubRealtimeBadge>
                            <Sparkles className="size-3" />
                            Live filters
                        </ClubRealtimeBadge>
                    )}
                >
                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-4">
                        {[
                            { label: 'Всего', value: summary.total_users, icon: Users, tone: 'text-cyan-100' },
                            { label: 'Онлайн', value: summary.online_users, icon: Activity, tone: 'text-emerald-100' },
                            { label: 'Сегодня', value: summary.new_today, icon: CalendarDays, tone: 'text-sky-100' },
                            { label: 'VIP', value: summary.vip_users, icon: Star, tone: 'text-amber-100' },
                            { label: 'Блокированы', value: summary.banned_users, icon: ShieldAlert, tone: 'text-rose-100' },
                            { label: 'Активны сегодня', value: summary.active_today, icon: CheckCircle2, tone: 'text-cyan-100' },
                            { label: 'Давно не заходили', value: summary.inactive_30d, icon: TimerReset, tone: 'text-violet-100' },
                            { label: 'Страницы', value: `${normalizedUsers.meta.current_page}/${normalizedUsers.meta.last_page}`, icon: LayoutGrid, tone: 'text-slate-100' },
                        ].map((stat) => (
                            <ClubMetricCard
                                key={stat.label}
                                label={stat.label}
                                value={stat.value}
                                icon={<stat.icon className={cn('size-4', stat.tone)} />}
                                hint="Оперативный пользовательский срез"
                            />
                        ))}
                    </ClubWidgetGrid>
                </ClubHero>

                <ClubSectionCard title="Пользователи клуба" description="Поиск, фильтры, сортировка и быстрые действия для оператора.">
                    <ClubToolbar className="justify-between border-b border-border/50 rounded-none bg-transparent px-4 py-4 shadow-none backdrop-blur-0">
                        <div className="space-y-1">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="size-4 text-cyan-300" />
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">Пользователи клуба</p>
                                    </div>
                                <p className="text-sm text-muted-foreground">Поиск, фильтры, сортировка и быстрые действия для оператора.</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                                    <Button variant="outline" onClick={() => setCompact((value) => !value)}>
                                        <Columns3 className="size-4" />
                                        {compact ? 'Обычный вид' : 'Compact'}
                                    </Button>
                                    <Button variant="outline" onClick={handleExport}>
                                        <Download className="size-4" />
                                        Export
                                    </Button>
                                    <Button variant="outline" onClick={handleResetFilters} disabled={!hasActiveFilters}>
                                        <X className="size-4" />
                                        Reset
                                    </Button>
                        </div>
                    </ClubToolbar>

                            <div className="grid gap-3 border-b border-cyan-500/10 p-4 lg:grid-cols-2 xl:grid-cols-4">
                                <div className="space-y-1 lg:col-span-2">
                                    <Label htmlFor="users-search" className="text-xs uppercase tracking-[0.18em] text-slate-400">
                                        Глобальный поиск
                                    </Label>
                                    <div className="relative">
                                        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-cyan-200/70" />
                                        <Input
                                            id="users-search"
                                            ref={searchInputRef}
                                            value={searchValue}
                                            onChange={(event) => setSearchValue(event.target.value)}
                                            placeholder="Имя, логин, email, телефон, ID, nickname"
                                            className="border-white/10 bg-slate-950/70 pl-9 pr-10 text-slate-100 placeholder:text-slate-400"
                                        />
                                        {searchValue && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchValue('')}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-white/5 hover:text-white"
                                                aria-label="Очистить поиск"
                                            >
                                                <X className="size-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Статус</Label>
                                    <Select value={statusValue} onValueChange={(value) => setStatusValue(value as StatusFilter)}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Статус" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {statusOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Баланс</Label>
                                    <Select value={balanceValue} onValueChange={(value) => setBalanceValue(value as BalanceFilter)}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Баланс" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {balanceOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Активность</Label>
                                    <Select value={activityValue} onValueChange={(value) => setActivityValue(value as ActivityFilter)}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Активность" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {activityOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Роль</Label>
                                    <Select value={roleValue} onValueChange={(value) => setRoleValue(value)}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Роль" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {roleOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Сортировка</Label>
                                    <Select value={sortValue} onValueChange={(value) => setSortValue(value as SortKey)}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Сортировка" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {sortOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">Направление</Label>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="w-full justify-start border-white/10 bg-slate-950/70 text-slate-100 hover:bg-slate-900"
                                        onClick={() => setDirectionValue((value) => (value === 'asc' ? 'desc' : 'asc'))}
                                    >
                                        <ArrowUpDown className="size-4" />
                                        {directionValue === 'asc' ? 'По возрастанию' : 'По убыванию'}
                                    </Button>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-400">На странице</Label>
                                    <Select value={String(perPageValue)} onValueChange={(value) => setPerPageValue(Number(value))}>
                                        <SelectTrigger className="w-full border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="25" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {perPageOptions.map((option) => (
                                                <SelectItem key={option} value={String(option)}>
                                                    {option}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <ClubToolbar className="justify-between rounded-none border-b border-border/50 bg-transparent px-4 py-3 shadow-none backdrop-blur-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                    <ClubStatusBadge tone="neutral">
                                        {normalizedUsers.meta.total} записей
                                    </ClubStatusBadge>
                                    <ClubStatusBadge tone="info">
                                        {activeFiltersCount} фильтров активно
                                    </ClubStatusBadge>
                                    <ClubStatusBadge tone="neutral">
                                        {formatDateTime(normalizedUsers.data[0]?.last_activity_at ?? null)}
                                    </ClubStatusBadge>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <Select value={club.slug} onValueChange={handleClubChange}>
                                        <SelectTrigger className="min-w-[220px] border-white/10 bg-slate-950/70 text-slate-100">
                                            <SelectValue placeholder="Филиал / клуб" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {clubs.map((item) => (
                                                <SelectItem key={item.id} value={item.slug}>
                                                    {item.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline">
                                                <Filter className="size-4" />
                                                Колонки
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-56">
                                            {allColumns.map((column) => (
                                                <DropdownMenuCheckboxItem
                                                    key={column.key}
                                                    checked={visibleColumnSet.has(column.key)}
                                                    onCheckedChange={() => handleToggleColumn(column.key)}
                                                >
                                                    {column.label}
                                                </DropdownMenuCheckboxItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </ClubToolbar>

                            <ClubDataTable stickyHeader footer={!refreshing && normalizedUsers.meta.last_page > 1 ? (
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-sm text-muted-foreground">
                                        Показаны {normalizedUsers.meta.from ?? 0}-{normalizedUsers.meta.to ?? 0} из {normalizedUsers.meta.total}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            variant="outline"
                                            disabled={normalizedUsers.meta.current_page <= 1}
                                            onClick={() => handlePageChange(normalizedUsers.meta.current_page - 1)}
                                        >
                                            <ChevronLeft className="size-4" />
                                            Предыдущая
                                        </Button>
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: normalizedUsers.meta.last_page }, (_, index) => index + 1)
                                                .filter((page) => {
                                                    const current = normalizedUsers.meta.current_page;
                                                    return page === 1 || page === normalizedUsers.meta.last_page || Math.abs(page - current) <= 1;
                                                })
                                                .map((page, index, list) => {
                                                    const previousPage = list[index - 1];
                                                    const showEllipsis = previousPage !== undefined && page - previousPage > 1;

                                                    return (
                                                        <div key={page} className="flex items-center gap-1">
                                                            {showEllipsis && <span className="px-2 text-slate-500">…</span>}
                                                            <Button
                                                                variant={page === normalizedUsers.meta.current_page ? 'default' : 'outline'}
                                                                onClick={() => handlePageChange(page)}
                                                            >
                                                                {page}
                                                            </Button>
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                        <Button
                                            variant="outline"
                                            disabled={normalizedUsers.meta.current_page >= normalizedUsers.meta.last_page}
                                            onClick={() => handlePageChange(normalizedUsers.meta.current_page + 1)}
                                        >
                                            Следующая
                                            <ChevronRight className="size-4" />
                                        </Button>
                                    </div>
                                </div>
                            ) : undefined}>
                            {normalizedUsers.data.length === 0 && !refreshing ? (
                                <ClubEmptyState
                                    icon={<Users className="size-7" />}
                                    title="Пользователи не найдены"
                                    description="Измени фильтры, очисти поиск или сбрось сортировку, чтобы увидеть подходящих пользователей."
                                    action={(
                                        <div className="flex flex-wrap justify-center gap-2">
                                            <Button onClick={handleResetFilters}>Сбросить фильтры</Button>
                                            <Button variant="outline" onClick={handleExport}>
                                                <Download className="size-4" />
                                                Экспорт
                                            </Button>
                                        </div>
                                    )}
                                />
                            ) : (
                                <>
                                    <div className="hidden lg:block">
                                        <div className="max-h-[70vh] overflow-auto">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Пользователь</TableHead>
                                                        <TableHead>Статус</TableHead>
                                                        {visibleColumnSet.has('phone') && <TableHead>Телефон</TableHead>}
                                                        {visibleColumnSet.has('email') && <TableHead>Email</TableHead>}
                                                        {visibleColumnSet.has('role') && <TableHead>Роль</TableHead>}
                                                        {visibleColumnSet.has('club') && <TableHead>Клуб</TableHead>}
                                                        {visibleColumnSet.has('balance') && <TableHead>Баланс</TableHead>}
                                                        {visibleColumnSet.has('activity') && <TableHead>Активность</TableHead>}
                                                        {visibleColumnSet.has('sessions') && <TableHead>Сессии</TableHead>}
                                                        <TableHead>Бонус</TableHead>
                                                        <TableHead>Создан</TableHead>
                                                        <TableHead className="text-right">Действия</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {refreshing
                                                        ? loadingRows.map((rowIndex) => (
                                                            <TableRow key={`skeleton-${rowIndex}`}>
                                                                <TableCell><Skeleton className="h-12 w-48 rounded-xl" /></TableCell>
                                                                <TableCell><Skeleton className="h-7 w-28 rounded-full" /></TableCell>
                                                                {visibleColumnSet.has('phone') && <TableCell><Skeleton className="h-5 w-28" /></TableCell>}
                                                                {visibleColumnSet.has('email') && <TableCell><Skeleton className="h-5 w-36" /></TableCell>}
                                                                {visibleColumnSet.has('role') && <TableCell><Skeleton className="h-5 w-20" /></TableCell>}
                                                                {visibleColumnSet.has('club') && <TableCell><Skeleton className="h-5 w-24" /></TableCell>}
                                                                {visibleColumnSet.has('balance') && <TableCell><Skeleton className="h-5 w-28" /></TableCell>}
                                                                {visibleColumnSet.has('activity') && <TableCell><Skeleton className="h-5 w-36" /></TableCell>}
                                                                {visibleColumnSet.has('sessions') && <TableCell><Skeleton className="h-5 w-20" /></TableCell>}
                                                                <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                                                <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                                                <TableCell className="text-right"><Skeleton className="ml-auto h-9 w-36 rounded-lg" /></TableCell>
                                                            </TableRow>
                                                        ))
                                                        : paginatedUsers.map((user: any) => (
                                                            <TableRow key={user.id} className="align-top">
                                                                <TableCell>
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="size-11 border border-cyan-400/15 bg-slate-900">
                                                                            <AvatarFallback className={cn('text-xs font-semibold', user.status === 'banned' ? 'bg-rose-500/20 text-rose-100' : 'bg-cyan-500/15 text-cyan-100')}>
                                                                                {getInitials(user.name)}
                                                                            </AvatarFallback>
                                                                        </Avatar>
                                                                        <div className="space-y-1">
                                                                            <div className="flex flex-wrap items-center gap-2">
                                                                                <p className="font-medium text-white">{user.name}</p>
                                                                                <ClubStatusBadge tone={statusTone(user.status)}>{statusLabel(user.status)}</ClubStatusBadge>
                                                                            </div>
                                                                            <p className="text-xs text-slate-400">ID #{user.id} · {user.nickname}</p>
                                                                        </div>
                                                                    </div>
                                                                </TableCell>
                                                                <TableCell>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        <ClubStatusBadge tone={statusTone(user.status)}>{statusLabel(user.status)}</ClubStatusBadge>
                                                                        <ClubStatusBadge tone={roleTone(user.role)}>{roleLabel(user.role)}</ClubStatusBadge>
                                                                    </div>
                                                                </TableCell>
                                                                {visibleColumnSet.has('phone') && <TableCell className="text-slate-300">{user.phone ?? '—'}</TableCell>}
                                                                {visibleColumnSet.has('email') && <TableCell className="text-slate-300">{user.email ?? '—'}</TableCell>}
                                                                {visibleColumnSet.has('role') && <TableCell className="text-slate-300">{roleLabel(user.role)}</TableCell>}
                                                                {visibleColumnSet.has('club') && <TableCell className="text-slate-300">{user.club_name}</TableCell>}
                                                                {visibleColumnSet.has('balance') && <TableCell className="text-cyan-100">{formatMoney(user.balance, user.currency)}</TableCell>}
                                                                {visibleColumnSet.has('activity') && <TableCell className="text-slate-300">{formatDateTime(user.last_activity_at)}</TableCell>}
                                                                {visibleColumnSet.has('sessions') && <TableCell className="text-slate-300">{user.session_count}</TableCell>}
                                                                <TableCell className="text-slate-300">{user.discount ? `${user.discount}%` : '—'}</TableCell>
                                                                <TableCell className="text-slate-300">{formatDate(user.created_at)}</TableCell>
                                                                <TableCell className="text-right">
                                                                    <UserActions
                                                                        user={user}
                                                                        onTopUp={() => {
                                                                            setTopUpUser(user);
                                                                            setTopUpAmount('');
                                                                            setTopUpMethod('cash');
                                                                        }}
                                                                        onToggleStatus={() => handleStatusToggle(user)}
                                                                        onDelete={() => {
                                                                            if (window.confirm('Удалить пользователя?')) {
                                                                                router.delete(`/users/${user.id}`, {
                                                                                    preserveScroll: true,
                                                                                });
                                                                            }
                                                                        }}
                                                                    />
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </div>

                                    <div className="space-y-3 p-4 lg:hidden">
                                        {refreshing
                                            ? loadingRows.map((rowIndex) => (
                                                <div key={`mobile-skeleton-${rowIndex}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                                    <Skeleton className="h-5 w-36" />
                                                    <div className="mt-3 space-y-2">
                                                        <Skeleton className="h-4 w-full" />
                                                        <Skeleton className="h-4 w-3/4" />
                                                        <Skeleton className="h-10 w-full rounded-xl" />
                                                    </div>
                                                </div>
                                            ))
                                            : paginatedUsers.map((user: any) => (
                                                <div key={user.id} className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 shadow-[0_16px_40px_-28px_rgba(34,211,238,0.35)]">
                                                    <div className="flex items-start gap-3">
                                                        <Avatar className="size-12 border border-cyan-400/15 bg-slate-900">
                                                            <AvatarFallback className="bg-cyan-500/15 text-sm font-semibold text-cyan-100">
                                                                {getInitials(user.name)}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div className="min-w-0 flex-1 space-y-1">
                                                            <div className="flex items-center gap-2">
                                                                <p className="truncate font-semibold text-white">{user.name}</p>
                                                                <ClubStatusBadge tone={statusTone(user.status)}>{statusLabel(user.status)}</ClubStatusBadge>
                                                            </div>
                                                            <p className="text-xs text-slate-400">ID #{user.id} · {user.nickname}</p>
                                                            <div className="flex flex-wrap gap-2 pt-1">
                                                                <ClubStatusBadge tone={roleTone(user.role)}>{roleLabel(user.role)}</ClubStatusBadge>
                                                                {user.discount ? <Badge variant="outline" className="border-amber-400/20 bg-amber-400/10 text-amber-100">VIP {user.discount}%</Badge> : null}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                                                        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                                            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Баланс</p>
                                                            <p className="mt-1 text-cyan-100">{formatMoney(user.balance, user.currency)}</p>
                                                        </div>
                                                        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                                            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Активность</p>
                                                            <p className="mt-1">{formatDateTime(user.last_activity_at)}</p>
                                                        </div>
                                                        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                                            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Телефон</p>
                                                            <p className="mt-1">{user.phone ?? '—'}</p>
                                                        </div>
                                                        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                                            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Сессии</p>
                                                            <p className="mt-1">{user.session_count}</p>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        <Button size="sm" variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10" asChild>
                                                            <Link href={`/users/${user.id}/edit`}>
                                                                <Eye className="size-4" />
                                                                Профиль
                                                            </Link>
                                                        </Button>
                                                        <Button size="sm" variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10" onClick={() => setTopUpUser(user)}>
                                                            <Wallet className="size-4" />
                                                            Пополнить
                                                        </Button>
                                                        <Button size="sm" variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10" asChild>
                                                            <Link href={`/support/${user.id}`}>
                                                                <History className="size-4" />
                                                                История
                                                            </Link>
                                                        </Button>
                                                        <Button size="sm" variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10" asChild>
                                                            <Link href="/club-map">
                                                                <Play className="size-4" />
                                                                Сессия
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant={user.status === 'banned' ? 'secondary' : 'destructive'}
                                                            onClick={() => handleStatusToggle(user)}
                                                        >
                                                            <Ban className="size-4" />
                                                            {user.status === 'banned' ? 'Разбанить' : 'Забанить'}
                                                        </Button>
                                                        <Button size="sm" variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10" asChild>
                                                            <Link href={`/users/${user.id}/edit`}>
                                                                <Pencil className="size-4" />
                                                                Редактировать
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="ml-auto text-rose-200 hover:bg-rose-500/10 hover:text-rose-100"
                                                            onClick={() => {
                                                                if (window.confirm('Удалить пользователя?')) {
                                                                    router.delete(`/users/${user.id}`, { preserveScroll: true });
                                                                }
                                                            }}
                                                        >
                                                            <Trash2 className="size-4" />
                                                            Удалить
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </>
                            )}
                            </ClubDataTable>
                </ClubSectionCard>
            </ClubPageShell>
        </>
    );
}

function InfoRow({
    icon: Icon,
    title,
    text,
}: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    text: string;
}) {
    return (
        <div className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-100">
                <Icon className="size-4" />
            </div>
            <div className="space-y-1">
                <p className="font-medium text-white">{title}</p>
                <p className="text-xs leading-5 text-slate-400">{text}</p>
            </div>
        </div>
    );
}

function UserActions({
    user,
    onTopUp,
    onToggleStatus,
    onDelete,
}: {
    user: UserItem;
    onTopUp: () => void;
    onToggleStatus: () => void;
    onDelete: () => void;
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-white/10 bg-white/5 text-slate-100 hover:bg-white/10">
                    <MoreVertical className="size-4" />
                    Действия
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60 border-white/10 bg-slate-950/95 text-slate-100">
                <DropdownMenuItem onSelect={() => router.visit(`/users/${user.id}/edit`)}>
                    <Eye className="size-4" />
                    Открыть профиль
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={onTopUp}>
                    <Wallet className="size-4" />
                    Пополнить баланс
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => router.visit('/club-map')}>
                    <Play className="size-4" />
                    Начать сессию
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => router.visit(`/support/${user.id}`)}>
                    <History className="size-4" />
                    История пользователя
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => router.visit(`/users/${user.id}/edit`)}>
                    <Pencil className="size-4" />
                    Редактирование
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={onToggleStatus}>
                    <Ban className="size-4" />
                    {user.status === 'banned' ? 'Разбанить' : 'Забанить'}
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onSelect={onDelete}>
                    <Trash2 className="size-4" />
                    Удалить
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        {
            title: 'Пользователи',
            href: '/users',
        },
    ],
};
