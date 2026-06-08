// Вспомогательная функция для группировки событий по датам
function groupActivitiesByDate(activities: ActivityItem[]) {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    function formatDate(date: Date) {
        return date.toLocaleDateString('ru-RU');
    }

    const groups: Record<string, ActivityItem[]> = {};
    activities.forEach((item) => {
        if (!item.created_at) return;
        const d = new Date(item.created_at);
        let label = formatDate(d);
        if (
            d.getFullYear() === today.getFullYear() &&
            d.getMonth() === today.getMonth() &&
            d.getDate() === today.getDate()
        ) {
            label = 'Сегодня';
        } else if (
            d.getFullYear() === yesterday.getFullYear() &&
            d.getMonth() === yesterday.getMonth() &&
            d.getDate() === yesterday.getDate()
        ) {
            label = `Вчера — ${formatDate(yesterday)}`;
        }
        if (!groups[label]) groups[label] = [];
        groups[label].push(item);
    });
    return groups;
}
import { type BreadcrumbItem } from '@/types';
import React from 'react';
import { Head, router } from '@inertiajs/react';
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
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { UserIcon, AlertTriangleIcon, ActivityIcon, Sparkles, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderItem {
    product_name: string;
    quantity: number;
    subtotal: number;
}

interface ActivityItem {
    id: string;
    type: 'order' | 'topup' | 'session';
    title: string;
    description: string;
    created_at: string | null;
    items?: OrderItem[] | null;
    total_amount?: number | null;
}

interface Props {
    filters: {
        action: 'all' | 'order' | 'topup' | 'session';
    };
    activities: ActivityItem[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Лог активностей',
        href: '/activity-log',
    },
];

const typeBadge: Record<ActivityItem['type'], string> = {
    order: 'border-cyan-400/20 bg-cyan-400/15 text-cyan-100',
    topup: 'border-emerald-400/20 bg-emerald-400/15 text-emerald-100',
    session: 'border-amber-400/20 bg-amber-400/15 text-amber-100',
};

const typeTitle: Record<ActivityItem['type'], string> = {
    order: 'Заказ',
    topup: 'Пополнение',
    session: 'Сессия',
};

const typeTone: Record<ActivityItem['type'], 'info' | 'success' | 'warning'> = {
    order: 'info',
    topup: 'success',
    session: 'warning',
};



export default function ActivityLogPage({ filters, activities }: Props) {
    const [loading, setLoading] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const [filterAction, setFilterAction] = React.useState<Props['filters']['action']>(filters.action);

    const onFilterChange = (action: Props['filters']['action']) => {
        setFilterAction(action);
        setLoading(true);
        router.get(
            '/activity-log',
            { action },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                onFinish: () => setLoading(false),
            },
        );
    };

    // Аналитика (заглушки)
    const analytics = [
        { label: 'Событий сегодня', value: activities.length, icon: ActivityIcon, tone: 'text-cyan-100' },
        { label: 'Критические', value: 0, icon: AlertTriangleIcon, tone: 'text-rose-100' },
        { label: 'Операторы', value: 0, icon: UserIcon, tone: 'text-emerald-100' },
    ];

    const filteredActivities = React.useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return activities;
        }

        return activities.filter((item) => {
            const haystack = [
                item.id,
                item.title,
                item.description,
                ...(item.items?.map((product) => product.product_name) ?? []),
            ]
                .join(' ')
                .toLowerCase();

            return haystack.includes(query);
        });
    }, [activities, search]);

    return (
        <>
            <Head title="Лог активностей" />
            <ClubPageShell>
                <ClubHero
                    eyebrow="Activity log"
                    title="Лог активностей"
                    description="Современный аудит-центр для отслеживания событий, действий и безопасности клуба."
                    badges={(
                        <ClubRealtimeBadge>
                            <Sparkles className="size-3" />
                            Realtime
                        </ClubRealtimeBadge>
                    )}
                >
                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-3">
                        {analytics.map((stat) => (
                            <ClubMetricCard
                                key={stat.label}
                                label={stat.label}
                                value={stat.value}
                                icon={<stat.icon className={cn('size-4', stat.tone)} />}
                                hint="Текущий оперативный срез"
                            />
                        ))}
                    </ClubWidgetGrid>
                </ClubHero>

                <div className="grid gap-4 md:grid-cols-[280px_minmax(0,1fr)] md:items-start">
                    <ClubFilterPanel className="md:sticky md:top-24">
                        <div>
                            <h2 className="text-lg font-semibold">Фильтры</h2>
                            <p className="mt-1 text-xs text-muted-foreground">Быстрый фильтр по категориям</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            {[
                                { key: 'all', label: 'Все' },
                                { key: 'order', label: 'Заказы' },
                                { key: 'topup', label: 'Пополнения' },
                                { key: 'session', label: 'Сессии' },
                            ].map((f) => (
                                <Button
                                    key={f.key}
                                    variant={filterAction === f.key ? 'default' : 'outline'}
                                    className="justify-start"
                                    onClick={() => onFilterChange(f.key as Props['filters']['action'])}
                                >
                                    {f.label}
                                </Button>
                            ))}
                        </div>
                        <div className="pt-2">
                            <Label htmlFor="activity-search" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Глобальный поиск</Label>
                            <div className="relative mt-1">
                                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-cyan-200/70" />
                                <Input
                                    id="activity-search"
                                    placeholder="Описание, ID, пользователь, IP, действие"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="pl-9 pr-10"
                                    disabled={loading}
                                />
                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch('')}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
                                        aria-label="Очистить поиск"
                                    >
                                        <X className="size-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </ClubFilterPanel>

                    <ClubSectionCard title="Лента событий" description="Группировка по дням и единая realtime-подача событий клуба.">
                        {loading ? (
                            <div className="flex flex-col gap-2 p-6">
                                {[...Array(6)].map((_, i) => (
                                    <Skeleton key={i} className="h-12 w-full rounded-lg" />
                                ))}
                            </div>
                        ) : filteredActivities.length === 0 ? (
                            <ClubEmptyState
                                icon={<ActivityIcon className="size-8" />}
                                title="Нет событий по текущему запросу"
                                description="Измени фильтры или очисти поиск, чтобы увидеть релевантные события клуба."
                            />
                        ) : (
                            <div className="divide-y">
                                {Object.entries(groupActivitiesByDate(filteredActivities)).map(([dateLabel, items]) => (
                                    <div key={dateLabel} className="pt-2">
                                        <div className="sticky top-0 z-10 border-b border-border/60 bg-background/90 px-3 py-2 text-xs font-semibold tracking-wide text-muted-foreground backdrop-blur">
                                            {dateLabel}
                                        </div>
                                        <div className="divide-y divide-border/50">
                                            {items.map((item) => (
                                                <div key={item.id} className="group flex flex-col gap-2 px-4 py-4 transition hover:bg-accent/30 md:flex-row md:items-start md:justify-between">
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <ClubStatusBadge tone={typeTone[item.type]}>{typeTitle[item.type]}</ClubStatusBadge>
                                                            <p className="font-medium">{item.title}</p>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                                        {item.type === 'order' && item.items && item.items.length > 0 && (
                                                            <div className="mt-2 rounded-lg bg-accent/40 p-2">
                                                                {item.items.map((oi, i) => (
                                                                    <div key={i} className="flex items-center gap-2 py-0.5 text-xs">
                                                                        <span className="flex-1 text-muted-foreground">{oi.product_name}</span>
                                                                        <span className="text-muted-foreground/80">×{oi.quantity}</span>
                                                                        <span className="w-20 text-right font-medium text-foreground">
                                                                            {new Intl.NumberFormat('ru-RU').format(oi.subtotal)} ₸
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="min-w-[120px] shrink-0 text-right text-xs text-muted-foreground">
                                                        {item.created_at ? new Date(item.created_at).toLocaleString('ru-RU') : '—'}
                                                    </div>
                                                </div>
                                            ))}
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

ActivityLogPage.layout = {
    breadcrumbs,
};
