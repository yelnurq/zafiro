import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Activity,
    ArrowRight,
    Bell,
    Clock3,
    Crown,
    Laptop,
    LayoutGrid,
    MessageSquareMore,
    Monitor,
    MonitorCheck,
    ReceiptText,
    Search,
    Sparkles,
    TrendingUp,
    TriangleAlert,
    Users,
    Wallet,
    Zap,
} from 'lucide-react';
import { dashboard } from '@/routes';
import {
    ClubDataTable,
    ClubEmptyState,
    ClubFeed,
    ClubFeedItem,
    ClubHero,
    ClubMetricCard,
    ClubPageShell,
    ClubQuickAction,
    ClubQuickActions,
    ClubRealtimeBadge,
    ClubSectionCard,
    ClubStatusBadge,
    ClubToolbar,
    ClubWidgetGrid,
} from '@/components/club/ui';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

const DASHBOARD_POLL_INTERVAL_MS = 10000;
const DASHBOARD_NOTICE_DURATION_MS = 7000;

type Role = 'owner' | 'admin' | 'cashier' | 'operator';

type Stats = {
    total_pcs: number;
    active_pcs: number;
    sessions_today: number;
    revenue_today: number;
    revenue_shift: number;
    shift_opened_at: string | null;
    total_members: number;
};

type ActiveSession = {
    id: number;
    pc_number: number | null;
    zone: string | null;
    started_at: string | null;
    player: string | null;
    is_vip?: boolean;
};

type RecentOrder = {
    id: number;
    total_amount: number;
    payment_method: string | null;
    payment_status: string | null;
    status: string | null;
    customer: string | null;
    cashier: string | null;
    created_at: string | null;
};

type RecentTopup = {
    id: number;
    amount: number;
    method: string;
    player: string | null;
    created_at: string | null;
};

type RecentSupportMessage = {
    id: number;
    user_id: number;
    user: string;
    message: string;
    created_at: string | null;
};

type ActivityLogItem = {
    id: string;
    type: 'order' | 'topup' | 'session' | string;
    title: string;
    description: string;
    created_at: string | null;
};

type DashboardNotification = {
    id: string;
    kind: 'order' | 'support';
    title: string;
    description: string;
    href: string;
};

type NotificationSoundKind = DashboardNotification['kind'];

type Analytics = {
    revenue_yesterday: number;
    revenue_growth_percent: number;
    sessions_yesterday: number;
    sessions_growth_percent: number;
    occupancy_percent: number;
    hourly_revenue: number[];
    peak_hour: {
        label: string;
        revenue: number;
    };
    payment_split: {
        cash: number;
        card: number;
        online: number;
        other: number;
    };
    average_check_today: number;
    shift: {
        previous_revenue: number;
        growth_percent: number;
        projection: {
            elapsed_minutes: number;
            progress_percent: number;
            projected_revenue: number;
        } | null;
    };
    top_products: Array<{ name: string; qty: number; revenue: number }>;
    top_services: Array<{ name: string; qty: number; revenue: number }>;
    club_load: {
        total_pcs: number;
        active_pcs: number;
        free_pcs: number;
        vip_free_spots: number;
        idle_pcs: number;
        problematic_pcs: number;
        avg_session_duration_minutes: number;
        most_active_players: Array<{ name: string; sessions: number }>;
    };
};

type Props = {
    club: { id: number; name: string; slug: string };
    viewer_role?: string;
    stats: Stats;
    analytics?: Analytics;
    active_sessions: ActiveSession[];
    recent_orders: RecentOrder[];
    recent_topups: RecentTopup[];
    recent_support_messages: RecentSupportMessage[];
    activity_log: ActivityLogItem[];
};

function getSeenOrdersStorageKey(clubId: number): string {
    return `dashboard:${clubId}:seen-order-ids`;
}

function getSeenSupportStorageKey(clubId: number): string {
    return `dashboard:${clubId}:seen-support-message-ids`;
}

function getLayoutStorageKey(clubId: number): string {
    return `dashboard:${clubId}:layout`;
}

function formatDuration(isoStart: string): string {
    const start = new Date(isoStart).getTime();
    const diffMin = Math.max(0, Math.floor((Date.now() - start) / 60000));
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;

    if (h > 0) return `${h}ч ${m}мин`;
    return `${m}мин`;
}

function durationMinutes(isoStart: string | null): number {
    if (!isoStart) return 0;
    return Math.max(0, Math.floor((Date.now() - new Date(isoStart).getTime()) / 60000));
}

function formatTime(iso: string | null): string {
    if (!iso) return '—';
    return new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function formatRevenue(amount: number): string {
    return `${new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(amount)} ₸`;
}

function truncateText(value: string, maxLength: number): string {
    if (value.length <= maxLength) {
        return value;
    }

    return `${value.slice(0, maxLength - 1).trimEnd()}…`;
}

function readStoredIds(storageKey: string): number[] | null {
    if (typeof window === 'undefined') {
        return null;
    }

    const rawValue = window.sessionStorage.getItem(storageKey);

    if (!rawValue) {
        return null;
    }

    try {
        const parsedValue = JSON.parse(rawValue);

        if (!Array.isArray(parsedValue)) {
            return null;
        }

        return parsedValue
            .map((value) => Number(value))
            .filter((value) => Number.isInteger(value) && value > 0);
    } catch {
        return null;
    }
}

function storeIds(storageKey: string, ids: number[]): void {
    if (typeof window === 'undefined') {
        return;
    }

    window.sessionStorage.setItem(storageKey, JSON.stringify(ids.slice(0, 50)));
}

function playTone(audioContext: AudioContext, frequency: number, startAt: number, duration: number, gainValue: number): void {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, startAt);

    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.exponentialRampToValueAtTime(gainValue, startAt + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.02);
}

async function playNotificationSound(audioContext: AudioContext, kind: NotificationSoundKind): Promise<void> {
    if (audioContext.state === 'suspended') {
        await audioContext.resume();
    }

    const startAt = audioContext.currentTime + 0.01;

    if (kind === 'order') {
        playTone(audioContext, 880, startAt, 0.12, 0.08);
        playTone(audioContext, 1174, startAt + 0.16, 0.18, 0.07);
        return;
    }

    playTone(audioContext, 587, startAt, 0.14, 0.06);
    playTone(audioContext, 659, startAt + 0.18, 0.14, 0.05);
}

const paymentMethodLabel: Record<string, string> = {
    cash: 'Наличные',
    card: 'Карта',
    balance: 'Баланс',
    transfer: 'Перевод',
    cloudpayments: 'Онлайн',
    online: 'Онлайн',
};

const roleLabel: Record<Role, string> = {
    owner: 'Owner',
    admin: 'Admin',
    cashier: 'Cashier',
    operator: 'Operator',
};

function normalizeRole(role: string | undefined): Role {
    const normalized = (role ?? '').toLowerCase();

    if (normalized.includes('owner') || normalized.includes('manager')) return 'owner';
    if (normalized.includes('admin')) return 'admin';
    if (normalized.includes('cash')) return 'cashier';
    return 'operator';
}

function Sparkline({ values, className }: { values: number[]; className?: string }) {
    if (values.length === 0 || values.every((item) => item === 0)) {
        return <div className={cn('h-10 w-full rounded-md bg-muted/40', className)} />;
    }

    const maxValue = Math.max(...values, 1);
    const points = values
        .map((value, index) => {
            const x = (index / Math.max(1, values.length - 1)) * 100;
            const y = 100 - (value / maxValue) * 100;
            return `${x},${y}`;
        })
        .join(' ');

    return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cn('h-10 w-full', className)}>
            <polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" className="text-cyan-400" />
        </svg>
    );
}

function RingGauge({
    value,
    max,
    title,
    subtitle,
    toneClass,
}: {
    value: number;
    max: number;
    title: string;
    subtitle: string;
    toneClass?: string;
}) {
    const normalizedMax = Math.max(1, max);
    const ratio = Math.max(0, Math.min(1, value / normalizedMax));
    const percent = Math.round(ratio * 100);
    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * ratio;

    return (
        <div className="rounded-xl border border-border/60 bg-muted/10 p-3">
            <div className="flex items-center gap-3">
                <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0">
                    <circle cx="40" cy="40" r={radius} stroke="currentColor" strokeWidth="8" fill="none" className="text-muted/40" />
                    <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${dash} ${circumference - dash}`}
                        transform="rotate(-90 40 40)"
                        className={cn('text-cyan-400', toneClass)}
                    />
                    <text x="40" y="44" textAnchor="middle" className="fill-current text-[14px] font-semibold text-foreground">{percent}%</text>
                </svg>
                <div>
                    <p className="text-xs text-muted-foreground">{title}</p>
                    <p className="text-sm font-semibold">{subtitle}</p>
                </div>
            </div>
        </div>
    );
}

function BarChart({ values }: { values: number[] }) {
    const max = Math.max(1, ...values);

    return (
        <div className="flex h-28 items-end gap-1 rounded-xl border border-border/60 bg-muted/10 p-3">
            {values.map((value, index) => {
                const height = Math.max(8, Math.round((value / max) * 100));
                const isPeak = value === max;

                return (
                    <div key={`${index}-${value}`} className="group relative flex flex-1 items-end justify-center">
                        <div
                            className={cn(
                                'w-full rounded-t-sm transition-all duration-300',
                                isPeak ? 'bg-emerald-400/90' : 'bg-cyan-400/70',
                            )}
                            style={{ height: `${height}%` }}
                        />
                    </div>
                );
            })}
        </div>
    );
}

function StatCard({
    title,
    value,
    subtitle,
    icon,
    growth,
    sparkline,
}: {
    title: string;
    value: string;
    subtitle: string;
    icon: React.ReactNode;
    growth?: number;
    sparkline?: number[];
}) {
    const growthClass = growth === undefined
        ? 'text-muted-foreground'
        : growth >= 0
            ? 'text-emerald-500'
            : 'text-rose-500';

    return (
        <ClubMetricCard
            label={title}
            value={value}
            icon={icon}
            hint={subtitle}
            trend={growth !== undefined ? (
                <span className={cn('text-xs font-semibold', growthClass)}>
                    {growth >= 0 ? '+' : ''}{growth.toFixed(1)}%
                </span>
            ) : undefined}
            footer={sparkline && <Sparkline values={sparkline} className="opacity-90" />}
        />
    );
}

export default function Dashboard({
    club,
    viewer_role,
    stats,
    analytics,
    active_sessions,
    recent_orders,
    recent_topups,
    recent_support_messages,
    activity_log,
}: Props) {
    const [lastSyncedAt, setLastSyncedAt] = useState(() => Date.now());
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [notifications, setNotifications] = useState<DashboardNotification[]>([]);
    const [soundReady, setSoundReady] = useState(false);
    const [globalQuery, setGlobalQuery] = useState('');
    const [sessionFilter, setSessionFilter] = useState<'all' | 'vip' | 'long'>('all');
    const [sessionSort, setSessionSort] = useState<'duration' | 'pc' | 'started'>('duration');
    const [activityFilter, setActivityFilter] = useState<'all' | 'order' | 'topup' | 'session'>('all');
    const [compact, setCompact] = useState(false);
    const [showNotificationCenter, setShowNotificationCenter] = useState(false);
    const [showLayoutManager, setShowLayoutManager] = useState(false);
    const [tick, setTick] = useState(0);
    const [widgetOrder, setWidgetOrder] = useState<string[]>(['sessions', 'finance', 'club', 'orders', 'topups', 'activity']);
    const [hiddenWidgets, setHiddenWidgets] = useState<string[]>([]);
    const reloadInFlightRef = useRef(false);
    const knownOrderIdsRef = useRef<number[] | null>(null);
    const knownSupportMessageIdsRef = useRef<number[] | null>(null);
    const notificationTimeoutsRef = useRef<number[]>([]);
    const audioContextRef = useRef<AudioContext | null>(null);
    const searchInputRef = useRef<HTMLInputElement | null>(null);

    const role = normalizeRole(viewer_role);

    useEffect(() => {
        const timer = window.setInterval(() => setTick((prev) => prev + 1), 30000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        setLastSyncedAt(Date.now());
    }, [stats, active_sessions, recent_orders, recent_topups, recent_support_messages, activity_log, analytics]);

    useEffect(() => {
        const handleShortcut = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                searchInputRef.current?.focus();
            }

            if (event.shiftKey && event.key.toLowerCase() === 'd') {
                event.preventDefault();
                setCompact((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleShortcut);
        return () => window.removeEventListener('keydown', handleShortcut);
    }, []);

    useEffect(() => {
        const storageKey = getLayoutStorageKey(club.id);
        const raw = window.localStorage.getItem(storageKey);

        if (!raw) return;

        try {
            const parsed = JSON.parse(raw) as { widgetOrder?: string[]; hiddenWidgets?: string[] };
            if (Array.isArray(parsed.widgetOrder)) {
                setWidgetOrder(parsed.widgetOrder);
            }

            if (Array.isArray(parsed.hiddenWidgets)) {
                setHiddenWidgets(parsed.hiddenWidgets);
            }
        } catch {
            window.localStorage.removeItem(storageKey);
        }
    }, [club.id]);

    useEffect(() => {
        window.localStorage.setItem(
            getLayoutStorageKey(club.id),
            JSON.stringify({ widgetOrder, hiddenWidgets }),
        );
    }, [club.id, widgetOrder, hiddenWidgets]);

    useEffect(() => () => {
        notificationTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
        if (audioContextRef.current !== null) {
            void audioContextRef.current.close();
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined' || !(window.AudioContext || (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)) {
            return;
        }

        const AudioContextConstructor = window.AudioContext
            ?? (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

        if (!AudioContextConstructor) {
            return;
        }

        const unlockAudio = () => {
            if (audioContextRef.current === null) {
                audioContextRef.current = new AudioContextConstructor();
            }

            if (audioContextRef.current.state === 'suspended') {
                void audioContextRef.current.resume();
            }

            setSoundReady(audioContextRef.current.state === 'running');
        };

        window.addEventListener('pointerdown', unlockAudio, { once: true });
        window.addEventListener('keydown', unlockAudio, { once: true });

        return () => {
            window.removeEventListener('pointerdown', unlockAudio);
            window.removeEventListener('keydown', unlockAudio);
        };
    }, []);

    const enableSound = async () => {
        if (typeof window === 'undefined') {
            return;
        }

        const AudioContextConstructor = window.AudioContext
            ?? (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

        if (!AudioContextConstructor) {
            return;
        }

        if (audioContextRef.current === null) {
            audioContextRef.current = new AudioContextConstructor();
        }

        if (audioContextRef.current.state === 'suspended') {
            await audioContextRef.current.resume();
        }

        setSoundReady(audioContextRef.current.state === 'running');

        if (audioContextRef.current.state === 'running') {
            await playNotificationSound(audioContextRef.current, 'order');
        }
    };

    const pushNotification = (notification: DashboardNotification) => {
        setNotifications((current) => {
            if (current.some((item) => item.id === notification.id)) {
                return current;
            }

            return [notification, ...current].slice(0, 8);
        });

        const timeoutId = window.setTimeout(() => {
            setNotifications((current) => current.filter((item) => item.id !== notification.id));
            notificationTimeoutsRef.current = notificationTimeoutsRef.current.filter((item) => item !== timeoutId);
        }, DASHBOARD_NOTICE_DURATION_MS);

        notificationTimeoutsRef.current.push(timeoutId);

        if (audioContextRef.current !== null) {
            void playNotificationSound(audioContextRef.current, notification.kind).catch(() => undefined);
        }

        if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') {
            return;
        }

        const browserNotification = new Notification(notification.title, {
            body: notification.description,
            tag: notification.id,
        });

        browserNotification.onclick = () => {
            window.focus();
            router.visit(notification.href, {
                preserveScroll: true,
                preserveState: true,
            });
            browserNotification.close();
        };
    };

    useEffect(() => {
        const currentOrderIds = recent_orders.map((order) => order.id);
        const currentSupportMessageIds = recent_support_messages.map((message) => message.id);
        const orderStorageKey = getSeenOrdersStorageKey(club.id);
        const supportStorageKey = getSeenSupportStorageKey(club.id);

        if (knownOrderIdsRef.current === null || knownSupportMessageIdsRef.current === null) {
            knownOrderIdsRef.current = readStoredIds(orderStorageKey) ?? currentOrderIds;
            knownSupportMessageIdsRef.current = readStoredIds(supportStorageKey) ?? currentSupportMessageIds;
            storeIds(orderStorageKey, currentOrderIds);
            storeIds(supportStorageKey, currentSupportMessageIds);
            return;
        }

        const knownOrderIds = new Set(knownOrderIdsRef.current);
        const knownSupportMessageIds = new Set(knownSupportMessageIdsRef.current);

        recent_orders
            .filter((order) => !knownOrderIds.has(order.id))
            .reverse()
            .forEach((order) => {
                pushNotification({
                    id: `order-${order.id}`,
                    kind: 'order',
                    title: 'Новый заказ',
                    description: `${order.customer ?? 'Гость'} · ${formatRevenue(order.total_amount)}`,
                    href: '/cash-register',
                });
            });

        recent_support_messages
            .filter((message) => !knownSupportMessageIds.has(message.id))
            .reverse()
            .forEach((message) => {
                pushNotification({
                    id: `support-${message.id}`,
                    kind: 'support',
                    title: `Новое сообщение от ${message.user}`,
                    description: truncateText(message.message, 120),
                    href: `/support/${message.user_id}`,
                });
            });

        knownOrderIdsRef.current = currentOrderIds;
        knownSupportMessageIdsRef.current = currentSupportMessageIds;
        storeIds(orderStorageKey, currentOrderIds);
        storeIds(supportStorageKey, currentSupportMessageIds);
    }, [club.id, recent_orders, recent_support_messages]);

    useEffect(() => {
        const reloadDashboard = () => {
            if (document.visibilityState !== 'visible' || reloadInFlightRef.current) {
                return;
            }

            reloadInFlightRef.current = true;
            setIsRefreshing(true);

            router.reload({
                only: ['stats', 'analytics', 'viewer_role', 'active_sessions', 'recent_orders', 'recent_topups', 'recent_support_messages', 'activity_log'],
                onFinish: () => {
                    reloadInFlightRef.current = false;
                    setIsRefreshing(false);
                },
            });
        };

        const timer = window.setInterval(reloadDashboard, DASHBOARD_POLL_INTERVAL_MS);

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                reloadDashboard();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    const freePercent = stats.total_pcs > 0
        ? Math.round(((stats.total_pcs - stats.active_pcs) / stats.total_pcs) * 100)
        : 0;

    const sessionHistogram = useMemo(() => {
        const series = Array.from({ length: 12 }, () => 0);

        active_sessions.forEach((session) => {
            if (!session.started_at) return;
            const minuteAgo = Math.floor((Date.now() - new Date(session.started_at).getTime()) / 60000);
            const bucket = Math.min(11, Math.max(0, Math.floor(minuteAgo / 30)));
            series[11 - bucket] += 1;
        });

        return series;
    }, [active_sessions, tick]);

    const filteredSessions = useMemo(() => {
        const query = globalQuery.trim().toLowerCase();

        return active_sessions
            .filter((session) => {
                if (sessionFilter === 'vip' && !session.is_vip) return false;
                if (sessionFilter === 'long' && durationMinutes(session.started_at) < 120) return false;

                if (!query) return true;

                const searchable = `${session.player ?? ''} ${session.zone ?? ''} ${session.pc_number ?? ''}`.toLowerCase();
                return searchable.includes(query);
            })
            .sort((a, b) => {
                if (sessionSort === 'pc') return (a.pc_number ?? 0) - (b.pc_number ?? 0);
                if (sessionSort === 'started') {
                    return new Date(a.started_at ?? 0).getTime() - new Date(b.started_at ?? 0).getTime();
                }

                return durationMinutes(b.started_at) - durationMinutes(a.started_at);
            });
    }, [active_sessions, globalQuery, sessionFilter, sessionSort, tick]);

    const filteredOrders = useMemo(() => {
        const query = globalQuery.trim().toLowerCase();

        return recent_orders.filter((order) => {
            if (!query) return true;
            const searchable = `${order.customer ?? ''} ${order.cashier ?? ''} ${order.id}`.toLowerCase();
            return searchable.includes(query);
        });
    }, [recent_orders, globalQuery]);

    const filteredTopups = useMemo(() => {
        const query = globalQuery.trim().toLowerCase();

        return recent_topups.filter((topup) => {
            if (!query) return true;
            const searchable = `${topup.player ?? ''} ${topup.method}`.toLowerCase();
            return searchable.includes(query);
        });
    }, [recent_topups, globalQuery]);

    const filteredActivity = useMemo(() => {
        const query = globalQuery.trim().toLowerCase();

        return activity_log.filter((item) => {
            if (activityFilter !== 'all' && item.type !== activityFilter) return false;
            if (!query) return true;
            return `${item.title} ${item.description}`.toLowerCase().includes(query);
        });
    }, [activity_log, activityFilter, globalQuery]);

    const topWidgets = useMemo(() => {
        if (!analytics) return [] as Array<{ label: string; value: string; hint: string }>;

        return [
            {
                label: 'Средний чек',
                value: formatRevenue(analytics.average_check_today),
                hint: 'по завершенным заказам',
            },
            {
                label: 'Пик по выручке',
                value: analytics.peak_hour.label,
                hint: formatRevenue(analytics.peak_hour.revenue),
            },
            {
                label: 'VIP свободно',
                value: String(analytics.club_load.vip_free_spots),
                hint: 'мест прямо сейчас',
            },
            {
                label: 'Idle PCs',
                value: String(analytics.club_load.idle_pcs),
                hint: 'без активности 3+ ч',
            },
        ];
    }, [analytics]);

    const roleSummary = {
        owner: 'Фокус: финансовая эффективность и загрузка клуба',
        admin: 'Фокус: операционка и контроль инцидентов',
        cashier: 'Фокус: транзакции, чеки и смена',
        operator: 'Фокус: текущие сессии и live события',
    };

    const isWidgetVisible = (widgetId: string): boolean => !hiddenWidgets.includes(widgetId);

    const toggleWidget = (widgetId: string) => {
        setHiddenWidgets((current) => (
            current.includes(widgetId)
                ? current.filter((item) => item !== widgetId)
                : [...current, widgetId]
        ));
    };

    const moveWidget = (widgetId: string, direction: -1 | 1) => {
        setWidgetOrder((current) => {
            const index = current.indexOf(widgetId);
            if (index === -1) return current;
            const nextIndex = index + direction;
            if (nextIndex < 0 || nextIndex >= current.length) return current;

            const copy = [...current];
            [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
            return copy;
        });
    };

    return (
        <>
            <Head title="Dashboard" />

            {!soundReady && (
                <div className="mx-4 mt-4 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-950 md:mx-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <p>Звук live-уведомлений отключен браузером. Нажмите, чтобы включить сигнал новых заказов и сообщений.</p>
                        <Button type="button" variant="secondary" onClick={() => void enableSound()}>
                            Включить звук
                        </Button>
                    </div>
                </div>
            )}

            {notifications.length > 0 && (
                <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(92vw,24rem)] flex-col gap-3">
                    {notifications.slice(0, 4).map((notification) => (
                        <Link
                            key={notification.id}
                            href={notification.href}
                            className="pointer-events-auto block rounded-xl border border-border/70 bg-background/95 shadow-lg backdrop-blur transition hover:border-cyan-400/60"
                            prefetch
                        >
                            <div className="flex items-start gap-3 p-4">
                                <div className={cn(
                                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                                    notification.kind === 'order'
                                        ? 'bg-emerald-500/12 text-emerald-600'
                                        : 'bg-amber-500/12 text-amber-600',
                                )}>
                                    {notification.kind === 'order' ? <ReceiptText className="h-5 w-5" /> : <MessageSquareMore className="h-5 w-5" />}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold leading-5">{notification.title}</p>
                                    <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{notification.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            <ClubPageShell className={cn(compact ? 'text-sm' : 'text-[15px]')}>
                <ClubHero
                    eyebrow="Dashboard"
                    title={club.name}
                    description={roleSummary[role]}
                    badges={(
                        <>
                            <ClubStatusBadge tone="info">{roleLabel[role]}</ClubStatusBadge>
                            <ClubRealtimeBadge>Live · {formatTime(new Date(lastSyncedAt).toISOString())}</ClubRealtimeBadge>
                        </>
                    )}
                >
                    <ClubToolbar className="mt-4 justify-between gap-3">
                        <div className="relative min-w-[220px] flex-1 md:max-w-sm">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                ref={searchInputRef}
                                value={globalQuery}
                                onChange={(event) => setGlobalQuery(event.target.value)}
                                placeholder="Глобальный поиск (Ctrl/Cmd+K)"
                                className="pl-8"
                            />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button variant="outline" onClick={() => setCompact((prev) => !prev)}>
                                <LayoutGrid className="h-4 w-4" />
                                {compact ? 'Comfort' : 'Compact'}
                            </Button>
                            <Button variant="outline" onClick={() => setShowLayoutManager((prev) => !prev)}>
                                <Sparkles className="h-4 w-4" />
                                Layout
                            </Button>
                            <Button variant="outline" onClick={() => setShowNotificationCenter((prev) => !prev)}>
                                <Bell className="h-4 w-4" />
                                Center
                                {notifications.length > 0 && <ClubStatusBadge tone="danger">{notifications.length}</ClubStatusBadge>}
                            </Button>
                        </div>
                    </ClubToolbar>

                    {showNotificationCenter && (
                        <ClubSectionCard
                            className="relative z-10 mt-4 bg-black/25"
                            title="Notification center"
                            description="Live-уведомления заказов и поддержки в едином feed-формате."
                        >
                            {notifications.length === 0 && recent_support_messages.length === 0 ? (
                                <ClubEmptyState
                                    title="Новых уведомлений нет"
                                    description="Центр уведомлений заполнится, когда появятся новые заказы или сообщения поддержки."
                                />
                            ) : (
                                <ClubFeed>
                                    {notifications.slice(0, 5).map((item) => (
                                        <ClubFeedItem key={item.id}>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium">{item.title}</p>
                                                <p className="mt-1 text-xs text-slate-300">{item.description}</p>
                                            </div>
                                            <ClubStatusBadge tone={item.kind === 'order' ? 'success' : 'warning'}>
                                                {item.kind === 'order' ? 'Order' : 'Support'}
                                            </ClubStatusBadge>
                                        </ClubFeedItem>
                                    ))}
                                    {recent_support_messages.slice(0, 2).map((message) => (
                                        <ClubFeedItem key={`support-${message.id}`}>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium">Сообщение поддержки: {message.user}</p>
                                                <p className="mt-1 text-xs text-slate-300">{truncateText(message.message, 100)}</p>
                                            </div>
                                            <ClubRealtimeBadge>Live</ClubRealtimeBadge>
                                        </ClubFeedItem>
                                    ))}
                                </ClubFeed>
                            )}
                        </ClubSectionCard>
                    )}

                    {showLayoutManager && (
                        <ClubSectionCard
                            className="relative z-10 mt-4 bg-black/25"
                            title="Dashboard customization"
                            description="Управление порядком и видимостью системных виджетов клуба."
                        >
                            <ClubQuickActions className="p-3 md:grid-cols-2">
                                {widgetOrder.map((widgetId) => (
                                    <ClubQuickAction key={widgetId}>
                                        <div className="justify-between">
                                            <div className="flex items-center gap-2">
                                                <Button size="sm" variant="ghost" onClick={() => moveWidget(widgetId, -1)}>↑</Button>
                                                <Button size="sm" variant="ghost" onClick={() => moveWidget(widgetId, 1)}>↓</Button>
                                                <span className="text-sm capitalize">{widgetId}</span>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant={isWidgetVisible(widgetId) ? 'secondary' : 'outline'}
                                                onClick={() => toggleWidget(widgetId)}
                                            >
                                                {isWidgetVisible(widgetId) ? 'Visible' : 'Hidden'}
                                            </Button>
                                        </div>
                                    </ClubQuickAction>
                                ))}
                            </ClubQuickActions>
                        </ClubSectionCard>
                    )}

                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-5">
                        <StatCard
                            title="ПК онлайн"
                            value={`${stats.active_pcs}/${stats.total_pcs}`}
                            subtitle={`${freePercent}% свободно · ${analytics?.occupancy_percent ?? 0}% занято`}
                            icon={<MonitorCheck className="h-4 w-4" />}
                            sparkline={sessionHistogram}
                        />
                        <StatCard
                            title="Сессий сегодня"
                            value={String(stats.sessions_today)}
                            subtitle={`вчера: ${analytics?.sessions_yesterday ?? 0}`}
                            icon={<Clock3 className="h-4 w-4" />}
                            growth={analytics?.sessions_growth_percent}
                            sparkline={sessionHistogram}
                        />
                        <StatCard
                            title="Выручка сегодня"
                            value={formatRevenue(stats.revenue_today)}
                            subtitle={`вчера: ${formatRevenue(analytics?.revenue_yesterday ?? 0)}`}
                            icon={<TrendingUp className="h-4 w-4" />}
                            growth={analytics?.revenue_growth_percent}
                            sparkline={analytics?.hourly_revenue ?? []}
                        />
                        <StatCard
                            title="Выручка за смену"
                            value={formatRevenue(stats.revenue_shift)}
                            subtitle={stats.shift_opened_at ? `с ${formatTime(stats.shift_opened_at)}` : 'смена не открыта'}
                            icon={<Wallet className="h-4 w-4" />}
                            growth={analytics?.shift.growth_percent}
                            sparkline={analytics?.hourly_revenue ?? []}
                        />
                        <StatCard
                            title="Участников"
                            value={String(stats.total_members)}
                            subtitle="активная база клуба"
                            icon={<Users className="h-4 w-4" />}
                            sparkline={sessionHistogram}
                        />
                    </ClubWidgetGrid>
                    {isRefreshing && (
                        <div className="mt-3 grid gap-2 sm:grid-cols-3">
                            <Skeleton className="h-2 w-full" />
                            <Skeleton className="h-2 w-full" />
                            <Skeleton className="h-2 w-full" />
                        </div>
                    )}
                </ClubHero>

                {topWidgets.length > 0 && (
                    <ClubWidgetGrid className="sm:grid-cols-2 xl:grid-cols-4">
                        {topWidgets.map((item) => (
                            <ClubMetricCard key={item.label} label={item.label} value={item.value} hint={item.hint} />
                        ))}
                    </ClubWidgetGrid>
                )}

                <ClubToolbar>
                    <Badge variant={sessionFilter === 'all' ? 'default' : 'outline'} className="cursor-pointer" onClick={() => setSessionFilter('all')}>Все сессии</Badge>
                    <Badge variant={sessionFilter === 'vip' ? 'default' : 'outline'} className="cursor-pointer" onClick={() => setSessionFilter('vip')}>VIP</Badge>
                    <Badge variant={sessionFilter === 'long' ? 'default' : 'outline'} className="cursor-pointer" onClick={() => setSessionFilter('long')}>Долгие 2ч+</Badge>
                    <Badge variant={activityFilter === 'all' ? 'secondary' : 'outline'} className="cursor-pointer" onClick={() => setActivityFilter('all')}>Все события</Badge>
                    <Badge variant={activityFilter === 'order' ? 'secondary' : 'outline'} className="cursor-pointer" onClick={() => setActivityFilter('order')}>Заказы</Badge>
                    <Badge variant={activityFilter === 'topup' ? 'secondary' : 'outline'} className="cursor-pointer" onClick={() => setActivityFilter('topup')}>Пополнения</Badge>
                    <Badge variant={activityFilter === 'session' ? 'secondary' : 'outline'} className="cursor-pointer" onClick={() => setActivityFilter('session')}>Сессии</Badge>
                </ClubToolbar>

                <div className="grid gap-4 xl:grid-cols-12">
                    {widgetOrder.includes('sessions') && isWidgetVisible('sessions') && (
                        <ClubSectionCard
                            className="xl:col-span-5"
                            title={(
                                <span className="flex items-center gap-2 text-base">
                                    <Monitor className="h-4 w-4 text-cyan-400" />
                                    Активные сессии
                                    {filteredSessions.length > 0 && <ClubStatusBadge tone="neutral">{filteredSessions.length}</ClubStatusBadge>}
                                </span>
                            )}
                            action={(
                                <div className="flex items-center gap-2">
                                    <select
                                        value={sessionSort}
                                        onChange={(event) => setSessionSort(event.target.value as 'duration' | 'pc' | 'started')}
                                        className="h-9 rounded-xl border border-border/60 bg-background px-3 text-xs"
                                    >
                                        <option value="duration">Сорт: длительность</option>
                                        <option value="pc">Сорт: ПК</option>
                                        <option value="started">Сорт: старт</option>
                                    </select>
                                    <Link href="/club-map" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" prefetch>
                                        Карта <ArrowRight className="h-3 w-3" />
                                    </Link>
                                </div>
                            )}
                        >
                            {filteredSessions.length === 0 ? (
                                <ClubEmptyState
                                    icon={<Monitor className="h-8 w-8" />}
                                    title="Сессий по текущим фильтрам нет"
                                    description="Измени фильтры или дождись новых запусков, чтобы увидеть активные игровые станции."
                                />
                            ) : (
                                <ClubFeed className="max-h-[560px] overflow-auto">
                                    {filteredSessions.map((session) => {
                                        const minutes = durationMinutes(session.started_at);
                                        const isLong = minutes >= 180;

                                        return (
                                            <ClubFeedItem key={session.id} className={cn(isLong && 'bg-amber-500/5')}>
                                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                                    <div className={cn(
                                                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                                                        session.is_vip ? 'bg-violet-500/20 text-violet-400' : 'bg-emerald-500/15 text-emerald-500',
                                                    )}>
                                                        {session.pc_number ?? '?'}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-medium">
                                                            ПК {session.pc_number ?? '—'} · {session.player ?? 'Гость'}
                                                        </p>
                                                        <p className="truncate text-xs text-muted-foreground">
                                                            {session.zone ?? 'Без зоны'}
                                                            {session.is_vip && ' · VIP'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className={cn('text-sm font-semibold', isLong ? 'text-amber-500' : 'text-cyan-400')}>
                                                        {session.started_at ? formatDuration(session.started_at) : '—'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">с {formatTime(session.started_at)}</p>
                                                </div>
                                            </ClubFeedItem>
                                        );
                                    })}
                                </ClubFeed>
                            )}
                            <div className="p-4 pt-0">
                                <ClubQuickActions className="grid-cols-3">
                                    <ClubQuickAction><Link href="/cash-register" prefetch>Касса</Link></ClubQuickAction>
                                    <ClubQuickAction><Link href="/users" prefetch>Участники</Link></ClubQuickAction>
                                    <ClubQuickAction><Link href="/club-map" prefetch>Открыть карту</Link></ClubQuickAction>
                                </ClubQuickActions>
                            </div>
                        </ClubSectionCard>
                    )}

                    {widgetOrder.includes('activity') && isWidgetVisible('activity') && (
                        <ClubSectionCard
                            className="xl:col-span-7"
                            title={(
                                <span className="flex items-center gap-2 text-base">
                                    <Activity className="h-4 w-4 text-cyan-400" />
                                    Лог активностей
                                </span>
                            )}
                            action={(
                                <Link href="/activity-log" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" prefetch>
                                    Детали <ArrowRight className="h-3 w-3" />
                                </Link>
                            )}
                        >
                            {filteredActivity.length === 0 ? (
                                <ClubEmptyState
                                    icon={<Zap className="h-8 w-8" />}
                                    title="Нет событий по выбранным фильтрам"
                                    description="Смени фильтр активности, чтобы вернуть подходящие realtime-события."
                                />
                            ) : (
                                <ClubFeed className="max-h-[560px] overflow-auto">
                                    {filteredActivity.map((item) => {
                                        const icon = item.type === 'order'
                                            ? <ReceiptText className="h-4 w-4" />
                                            : item.type === 'topup'
                                                ? <Wallet className="h-4 w-4" />
                                                : <Monitor className="h-4 w-4" />;
                                        const tone = item.type === 'order'
                                            ? 'info'
                                            : item.type === 'topup'
                                                ? 'success'
                                                : 'warning';

                                        return (
                                            <details key={item.id} className="group">
                                                <summary className="list-none">
                                                    <ClubFeedItem>
                                                        <span className="mt-0.5 text-cyan-300">{icon}</span>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate text-sm font-medium">{item.title}</p>
                                                            <p className="truncate text-xs text-muted-foreground">{formatTime(item.created_at)}</p>
                                                            <p className="mt-2 text-xs text-muted-foreground">{item.description}</p>
                                                        </div>
                                                        <ClubStatusBadge tone={tone}>{item.type}</ClubStatusBadge>
                                                    </ClubFeedItem>
                                                </summary>
                                            </details>
                                        );
                                    })}
                                </ClubFeed>
                            )}
                            <div className="p-4 pt-0">
                                <ClubQuickActions className="grid-cols-2">
                                    <ClubQuickAction><Link href="/cash-register" prefetch>К операциям</Link></ClubQuickAction>
                                    <ClubQuickAction><Link href="/support" prefetch>Support</Link></ClubQuickAction>
                                </ClubQuickActions>
                            </div>
                        </ClubSectionCard>
                    )}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    {widgetOrder.includes('orders') && isWidgetVisible('orders') && (
                        <ClubSectionCard
                            title="Последние заказы"
                            action={(
                                <Link href="/cash-register" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" prefetch>
                                    Касса <ArrowRight className="h-3 w-3" />
                                </Link>
                            )}
                        >
                            {filteredOrders.length === 0 ? (
                                <ClubEmptyState title="Заказов по фильтру нет" description="Список появится, когда в клубе пойдут новые продажи." />
                            ) : (
                                <ClubFeed>
                                    {filteredOrders.map((order) => (
                                        <ClubFeedItem key={order.id}>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium">{order.customer ?? 'Гость'}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {paymentMethodLabel[order.payment_method ?? ''] ?? order.payment_method ?? '—'} · {formatTime(order.created_at)}
                                                </p>
                                            </div>
                                            <span className="text-sm font-semibold">{formatRevenue(order.total_amount)}</span>
                                        </ClubFeedItem>
                                    ))}
                                </ClubFeed>
                            )}
                        </ClubSectionCard>
                    )}

                    {widgetOrder.includes('topups') && isWidgetVisible('topups') && (
                        <ClubSectionCard
                            title="Последние пополнения"
                            action={(
                                <Link href="/users" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" prefetch>
                                    Участники <ArrowRight className="h-3 w-3" />
                                </Link>
                            )}
                        >
                            {filteredTopups.length === 0 ? (
                                <ClubEmptyState title="Пополнений по фильтру нет" description="Финансовая лента пополнений появится после новых операций." />
                            ) : (
                                <ClubFeed>
                                    {filteredTopups.map((topup) => (
                                        <ClubFeedItem key={topup.id}>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium">{topup.player ?? 'Гость'}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {paymentMethodLabel[topup.method] ?? topup.method} · {formatTime(topup.created_at)}
                                                </p>
                                            </div>
                                            <span className="text-sm font-semibold text-emerald-500">+{formatRevenue(topup.amount)}</span>
                                        </ClubFeedItem>
                                    ))}
                                </ClubFeed>
                            )}
                        </ClubSectionCard>
                    )}
                </div>

                <div className="grid gap-4 xl:grid-cols-12">
                    {widgetOrder.includes('finance') && isWidgetVisible('finance') && analytics && (
                        <ClubSectionCard
                            className="xl:col-span-7"
                            title={(
                                <span className="flex items-center gap-2 text-base">
                                    <TrendingUp className="h-4 w-4 text-cyan-400" />
                                    Финансы и тренды
                                </span>
                            )}
                        >
                            <div className="space-y-4 p-4">
                                <ClubWidgetGrid className="sm:grid-cols-2 lg:grid-cols-4">
                                    <ClubMetricCard label="Средний чек" value={formatRevenue(analytics.average_check_today)} hint="Оперативный чек клуба" />
                                    <ClubMetricCard label="Cash / Card / Online" value={`${formatRevenue(analytics.payment_split.cash)} · ${formatRevenue(analytics.payment_split.card)} · ${formatRevenue(analytics.payment_split.online)}`} hint="Разбивка по платежам" />
                                    <ClubMetricCard label="Прогноз смены" value={analytics.shift.projection ? formatRevenue(analytics.shift.projection.projected_revenue) : 'Смена не открыта'} hint="Projected revenue" />
                                    <ClubMetricCard label="Пик часа" value={analytics.peak_hour.label} hint={formatRevenue(analytics.peak_hour.revenue)} />
                                </ClubWidgetGrid>

                                <div className="grid gap-3 lg:grid-cols-2">
                                    <div className="rounded-xl border border-border/60 p-3">
                                        <p className="mb-2 text-xs text-muted-foreground">Доход по часам</p>
                                        <BarChart values={analytics.hourly_revenue} />
                                    </div>
                                    <div className="grid gap-3">
                                        <RingGauge
                                            value={analytics.payment_split.cash}
                                            max={analytics.payment_split.cash + analytics.payment_split.card + analytics.payment_split.online + analytics.payment_split.other}
                                            title="Cash share"
                                            subtitle={formatRevenue(analytics.payment_split.cash)}
                                            toneClass="text-emerald-400"
                                        />
                                        <RingGauge
                                            value={analytics.payment_split.card}
                                            max={analytics.payment_split.cash + analytics.payment_split.card + analytics.payment_split.online + analytics.payment_split.other}
                                            title="Card share"
                                            subtitle={formatRevenue(analytics.payment_split.card)}
                                            toneClass="text-cyan-400"
                                        />
                                    </div>
                                </div>

                                <ClubDataTable stickyHeader>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Позиция</TableHead>
                                                <TableHead>Тип</TableHead>
                                                <TableHead className="text-right">Выручка</TableHead>
                                                <TableHead className="text-right">Qty</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {[...analytics.top_services.slice(0, 3).map((item) => ({ ...item, kind: 'Услуга' })), ...analytics.top_products.slice(0, 3).map((item) => ({ ...item, kind: 'Товар' }))]
                                                .slice(0, 6)
                                                .map((item) => (
                                                    <TableRow key={`${item.kind}-${item.name}`}>
                                                        <TableCell className="max-w-[220px] truncate">{item.name}</TableCell>
                                                        <TableCell>
                                                            <ClubStatusBadge tone="neutral">{item.kind}</ClubStatusBadge>
                                                        </TableCell>
                                                        <TableCell className="text-right font-medium">{formatRevenue(item.revenue)}</TableCell>
                                                        <TableCell className="text-right text-muted-foreground">{item.qty}</TableCell>
                                                    </TableRow>
                                                ))}
                                        </TableBody>
                                    </Table>
                                    {analytics.top_services.length === 0 && analytics.top_products.length === 0 && (
                                        <div className="p-4 pt-0 text-xs text-muted-foreground">Данных недостаточно</div>
                                    )}
                                </ClubDataTable>
                            </div>
                        </ClubSectionCard>
                    )}

                    {widgetOrder.includes('club') && isWidgetVisible('club') && analytics && (
                        <ClubSectionCard
                            className="xl:col-span-5"
                            title={(
                                <span className="flex items-center gap-2 text-base">
                                    <Laptop className="h-4 w-4 text-cyan-400" />
                                    Состояние клуба
                                </span>
                            )}
                        >
                            <div className="space-y-3 p-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <RingGauge
                                        value={analytics.club_load.active_pcs}
                                        max={analytics.club_load.total_pcs}
                                        title="Occupancy"
                                        subtitle={`${analytics.club_load.active_pcs}/${analytics.club_load.total_pcs} ПК`}
                                    />
                                    <RingGauge
                                        value={analytics.club_load.vip_free_spots}
                                        max={Math.max(analytics.club_load.vip_free_spots, analytics.club_load.total_pcs)}
                                        title="VIP free"
                                        subtitle={`${analytics.club_load.vip_free_spots} мест`}
                                        toneClass="text-violet-400"
                                    />
                                    <ClubMetricCard label="Problem PCs" value={analytics.club_load.problematic_pcs} hint="сессии 6ч+" tone="warning" />
                                    <ClubMetricCard label="Idle PCs" value={analytics.club_load.idle_pcs} hint="нет активности 3ч+" />
                                </div>

                                <ClubDataTable stickyHeader>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Игрок</TableHead>
                                                <TableHead className="text-right">Сессии</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {analytics.club_load.most_active_players.length === 0 && (
                                                <TableRow>
                                                    <TableCell className="text-xs text-muted-foreground" colSpan={2}>Пока нет данных за сегодня</TableCell>
                                                </TableRow>
                                            )}
                                            {analytics.club_load.most_active_players.map((player) => (
                                                <TableRow key={player.name}>
                                                    <TableCell className="max-w-[220px] truncate">{player.name}</TableCell>
                                                    <TableCell className="text-right">
                                                        <ClubStatusBadge tone="neutral">{player.sessions}</ClubStatusBadge>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </ClubDataTable>

                                <ClubMetricCard label="Средняя длительность сессии" value={`${Math.round(analytics.club_load.avg_session_duration_minutes)} мин`} hint="Оперативная клубная средняя" />
                            </div>
                        </ClubSectionCard>
                    )}
                </div>

                <ClubQuickActions className="grid-cols-2 sm:grid-cols-4">
                    {[
                        { href: '/club-map', label: 'Карта клуба', icon: Monitor },
                        { href: '/cash-register', label: 'Касса', icon: ReceiptText },
                        { href: '/users', label: 'Участники', icon: Users },
                        { href: '/activity-log', label: 'Activity log', icon: Activity },
                    ].map(({ href, label, icon: Icon }) => (
                        <ClubQuickAction key={href}>
                            <Link href={href} prefetch>
                                <Icon className="h-4 w-4 text-muted-foreground" />
                                {label}
                            </Link>
                        </ClubQuickAction>
                    ))}
                </ClubQuickActions>

                {role === 'owner' && analytics && (
                    <ClubSectionCard className="bg-gradient-to-r from-cyan-500/15 via-slate-950/80 to-slate-950/90">
                        <div className="flex items-start gap-3 p-4">
                            <Crown className="mt-0.5 h-5 w-5 text-cyan-400" />
                            <div>
                                <p className="text-sm font-semibold">Owner focus panel</p>
                                <p className="text-xs text-muted-foreground">
                                    Revenue growth: {analytics.revenue_growth_percent >= 0 ? '+' : ''}{analytics.revenue_growth_percent}% · Shift forecast: {analytics.shift.projection ? formatRevenue(analytics.shift.projection.projected_revenue) : '—'}
                                </p>
                            </div>
                        </div>
                    </ClubSectionCard>
                )}

                {role === 'cashier' && (
                    <ClubSectionCard className="bg-gradient-to-r from-emerald-500/15 via-slate-950/80 to-slate-950/90">
                        <div className="flex items-start gap-3 p-4">
                            <Wallet className="mt-0.5 h-5 w-5 text-emerald-400" />
                            <div>
                                <p className="text-sm font-semibold">Cashier focus panel</p>
                                <p className="text-xs text-muted-foreground">Ключевой фокус: последние операции, quick переход в кассу и контроль live заказов.</p>
                            </div>
                        </div>
                    </ClubSectionCard>
                )}

                {analytics?.club_load.problematic_pcs ? (
                    <div className="rounded-xl border border-amber-400/40 bg-gradient-to-r from-amber-500/20 to-slate-950/80 p-3 text-sm text-amber-100">
                        <div className="flex items-center gap-2">
                            <TriangleAlert className="h-4 w-4" />
                            Найдено проблемных ПК (долгие сессии 6ч+): {analytics.club_load.problematic_pcs}
                        </div>
                    </div>
                ) : null}
            </ClubPageShell>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
