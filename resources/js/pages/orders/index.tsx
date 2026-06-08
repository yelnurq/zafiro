import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import {
    ClubEmptyState,
    ClubFilterPanel,
    ClubHero,
    ClubMetricCard,
    ClubPageShell,
    ClubRealtimeBadge,
    ClubSectionCard,
    ClubStatusBadge,
    ClubWidgetGrid,
} from '@/components/club/ui';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const ORDERS_POLL_INTERVAL_MS = 10000;
const ORDER_NOTICE_DURATION_MS = 7000;

function getSeenOrdersStorageKey(clubId: number, source: Props['source']): string {
    return `orders:${clubId}:${source}:seen-order-ids`;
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

    window.sessionStorage.setItem(storageKey, JSON.stringify(ids.slice(0, 300)));
}

interface OrderItem {
    product_name: string;
    quantity: number;
    unit_price: number;
    subtotal: number;
}

interface Order {
    id: number;
    created_at: string;
    customer: { name: string; phone: string } | null;
    cashier: { name: string } | null;
    total_amount: number;
    payment_method: string;
    payment_status: string | null;
    status: string;
    source: 'agent' | 'cashier';
    items: OrderItem[];
}

interface Props {
    club: { id: number; name: string };
    orders: Order[];
    source: 'all' | 'agent' | 'cashier';
}

interface OrderNotification {
    id: string;
    title: string;
    description: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Заказы',
        href: '/orders',
    },
];

const paymentMethodLabel: Record<string, string> = {
    cash: 'Наличные',
    card: 'Карта',
    balance: 'Баланс',
    mixed: 'Смешанный',
};

const statusLabel: Record<string, string> = {
    completed: 'Завершён',
    pending: 'Ожидает',
    cancelled: 'Отменён',
};

const statusClass: Record<string, string> = {
    completed: 'border-emerald-400/20 bg-emerald-400/15 text-emerald-100',
    pending: 'border-amber-400/20 bg-amber-400/15 text-amber-100',
    cancelled: 'border-rose-400/20 bg-rose-400/15 text-rose-100',
};

const statusTone: Record<string, 'success' | 'warning' | 'danger'> = {
    completed: 'success',
    pending: 'warning',
    cancelled: 'danger',
};

export default function OrdersPage({ club, orders, source }: Props) {
    const [notifications, setNotifications] = useState<OrderNotification[]>([]);
    const [lastSyncedAt, setLastSyncedAt] = useState(() => Date.now());
    const reloadInFlightRef = useRef(false);
    const knownOrderIdsRef = useRef<number[] | null>(null);
    const notificationTimeoutsRef = useRef<number[]>([]);

    const onFilterChange = (s: Props['source']) => {
        router.get(
            '/orders',
            { source: s },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const formatAmount = (n: number) =>
        new Intl.NumberFormat('ru-RU').format(n) + ' ₸';

    const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);
    const cashierOrders = orders.filter((order) => order.source === 'cashier').length;
    const agentOrders = orders.filter((order) => order.source === 'agent').length;

    useEffect(() => {
        setLastSyncedAt(Date.now());
    }, [orders]);

    useEffect(() => () => {
        notificationTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    }, []);

    useEffect(() => {
        const currentOrderIds = orders.map((order) => order.id);
        const storageKey = getSeenOrdersStorageKey(club.id, source);

        if (knownOrderIdsRef.current === null) {
            knownOrderIdsRef.current = readStoredIds(storageKey) ?? currentOrderIds;
            storeIds(storageKey, currentOrderIds);
            return;
        }

        const knownOrderIds = new Set(knownOrderIdsRef.current);

        orders
            .filter((order) => !knownOrderIds.has(order.id))
            .reverse()
            .forEach((order) => {
                const notificationId = `order-${source}-${order.id}`;

                setNotifications((current) => {
                    if (current.some((item) => item.id === notificationId)) {
                        return current;
                    }

                    return [
                        {
                            id: notificationId,
                            title: 'Новый заказ',
                            description: `${order.customer ? `${order.customer.name} · ${order.customer.phone}` : 'Без клиента'} · ${formatAmount(order.total_amount)}`,
                        },
                        ...current,
                    ].slice(0, 4);
                });

                const timeoutId = window.setTimeout(() => {
                    setNotifications((current) => current.filter((item) => item.id !== notificationId));
                    notificationTimeoutsRef.current = notificationTimeoutsRef.current.filter((item) => item !== timeoutId);
                }, ORDER_NOTICE_DURATION_MS);

                notificationTimeoutsRef.current.push(timeoutId);
            });

        knownOrderIdsRef.current = currentOrderIds;
        storeIds(storageKey, currentOrderIds);
    }, [club.id, orders, source]);

    useEffect(() => {
        knownOrderIdsRef.current = null;
    }, [source]);

    useEffect(() => {
        const reloadOrders = () => {
            if (document.visibilityState !== 'visible' || reloadInFlightRef.current) {
                return;
            }

            reloadInFlightRef.current = true;

            router.reload({
                only: ['orders'],
                onFinish: () => {
                    reloadInFlightRef.current = false;
                },
            });
        };

        const timer = window.setInterval(reloadOrders, ORDERS_POLL_INTERVAL_MS);

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                reloadOrders();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    return (
        <>
            <Head title="Заказы" />

            {notifications.length > 0 && (
                <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(92vw,24rem)] flex-col gap-3">
                    {notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className="pointer-events-auto rounded-xl border border-cyan-500/20 bg-slate-950/95 p-4 shadow-lg backdrop-blur"
                        >
                            <p className="text-sm font-semibold leading-5 text-cyan-100">{notification.title}</p>
                            <p className="mt-1 break-words text-xs leading-5 text-slate-300">{notification.description}</p>
                        </div>
                    ))}
                </div>
            )}

            <ClubPageShell>
                <ClubHero
                    eyebrow="Orders"
                    title={`Заказы · ${club.name}`}
                    description="Единая оперативная витрина заказов клуба с realtime-обновлением и фильтрацией по источнику."
                    badges={<ClubRealtimeBadge>Обновление каждые 10 сек</ClubRealtimeBadge>}
                >
                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-4">
                        <ClubMetricCard label="Всего заказов" value={orders.length} hint={`Последняя синхронизация: ${new Date(lastSyncedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`} />
                        <ClubMetricCard label="Выручка" value={formatAmount(totalRevenue)} hint="Сумма текущей выборки" />
                        <ClubMetricCard label="Касса" value={cashierOrders} hint="Заказы от операторов клуба" />
                        <ClubMetricCard label="Агент" value={agentOrders} hint="Заказы из клиентского канала" />
                    </ClubWidgetGrid>
                </ClubHero>

                <div className="grid gap-4 md:grid-cols-[280px_minmax(0,1fr)] md:items-start">
                    <ClubFilterPanel className="md:sticky md:top-24">
                        <div>
                            <h2 className="text-lg font-semibold">Источник</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Фильтр по каналу оформления заказа</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            {[
                                { key: 'all', label: 'Все' },
                                { key: 'cashier', label: 'Касса' },
                                { key: 'agent', label: 'Агент (клиент)' },
                            ].map((f) => (
                                <Button
                                    key={f.key}
                                    variant={source === f.key ? 'default' : 'outline'}
                                    className="justify-start"
                                    onClick={() => onFilterChange(f.key as Props['source'])}
                                >
                                    {f.label}
                                </Button>
                            ))}
                        </div>
                    </ClubFilterPanel>

                    <ClubSectionCard title="Поток заказов" description="Единый feed заказов с системными статусами и платежными чипами.">
                        {orders.length === 0 ? (
                            <ClubEmptyState
                                title="Заказов нет"
                                description="Измени источник или дождись новых заказов клуба, чтобы поток заполнился." 
                            />
                        ) : (
                            <div className="space-y-3 p-1 sm:p-2">
                                {orders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="rounded-2xl border border-border/60 bg-card/70 p-4 shadow-sm transition hover:border-cyan-300/30 hover:bg-accent/20"
                                    >
                                        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="text-sm font-medium text-cyan-200">#{order.id}</span>
                                                    <span className="text-sm text-muted-foreground">{order.created_at}</span>
                                                    <ClubStatusBadge tone={order.source === 'agent' ? 'info' : 'neutral'}>
                                                        {order.source === 'agent' ? 'Агент' : 'Касса'}
                                                    </ClubStatusBadge>
                                                    <ClubStatusBadge tone={statusTone[order.status] ?? 'neutral'}>
                                                        {statusLabel[order.status] ?? order.status}
                                                    </ClubStatusBadge>
                                                </div>
                                                <div className="mt-1 text-sm">
                                                    <span className="font-medium">Клиент: </span>
                                                    {order.customer
                                                        ? `${order.customer.name} · ${order.customer.phone}`
                                                        : '—'}
                                                </div>
                                                {order.cashier && order.source === 'cashier' && (
                                                    <div className="text-sm text-muted-foreground">
                                                        <span className="font-medium text-foreground">Кассир: </span>
                                                        {order.cashier.name}
                                                    </div>
                                                )}
                                                <div className="mt-2 space-y-1">
                                                    {order.items.map((item, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-center justify-between text-sm"
                                                        >
                                                            <span className="text-foreground">
                                                                {item.product_name} × {item.quantity}
                                                            </span>
                                                            <span className="text-muted-foreground">
                                                                {formatAmount(item.subtotal)}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1 md:min-w-[140px]">
                                                <span className="text-lg font-semibold">{formatAmount(order.total_amount)}</span>
                                                <ClubStatusBadge tone="neutral">
                                                    {paymentMethodLabel[order.payment_method] ?? order.payment_method}
                                                </ClubStatusBadge>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </ClubSectionCard>
                </div>
            </ClubPageShell>
        </>
    );
}

OrdersPage.layout = {
    breadcrumbs,
};
