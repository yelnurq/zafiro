import { Form, Head, Link } from '@inertiajs/react';
import { Activity, Building2, CreditCard, ExternalLink, FileText, Phone } from 'lucide-react';

type Club = {
    id: number;
    name: string;
    slug: string;
    status: string;
    members_total: number;
    agent_key: string;
    updated_at: string | null;
};

type Payment = {
    id: number;
    club: Pick<Club, 'id' | 'name' | 'slug'> | null;
    total_amount: number;
    payment_method: string | null;
    status: string;
    created_at: string | null;
};

type Props = {
    stats: {
        subdomains_total: number;
        subdomains_active: number;
        payments_total: number;
        transactions_total: number;
        support_messages_total: number;
        leads_total?: number;
        leads_new?: number;
    };
    clubs: Club[];
    baseDomain: string;
    recentPayments: Payment[];
    logTail: string[];
};

const statCards = (stats: Props['stats']) => [
    {
        title: 'Поддомены',
        value: `${stats.subdomains_active} / ${stats.subdomains_total}`,
        hint: 'активные / всего',
        icon: Building2,
    },
    {
        title: 'Оплаты',
        value: String(stats.payments_total),
        hint: 'создано заказов',
        icon: CreditCard,
    },
    {
        title: 'Транзакции',
        value: String(stats.transactions_total),
        hint: 'клубные операции',
        icon: Activity,
    },
    {
        title: 'Сообщения поддержки',
        value: String(stats.support_messages_total),
        hint: 'в системе',
        icon: FileText,
    },
    {
        title: 'Заявки',
        value: String(stats.leads_total ?? 0),
        hint: `новые: ${stats.leads_new ?? 0}`,
        icon: Phone,
    },
];

export default function AdminIndex({ stats, clubs, baseDomain, recentPayments, logTail }: Props) {
    return (
        <>
            <Head title="Admin" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-semibold">Общая админка</h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Единая панель для управления поддоменами, оплатами и наблюдения за системными логами.
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Link
                                href="/settings/club"
                                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm hover:bg-accent"
                            >
                                Настройки клуба
                                <ExternalLink className="size-4" />
                            </Link>
                            <Link
                                href="/cash-register"
                                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm hover:bg-accent"
                            >
                                Касса
                                <ExternalLink className="size-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h2 className="text-lg font-medium">Подключение нового клуба</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Создает клуб, сразу активирует поддомен и генерирует уникальный agent-key.
                    </p>

                    <Form action="/clubs" method="post" className="mt-4 grid gap-3 md:grid-cols-4">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-1">
                                    <label htmlFor="club_name" className="text-sm">Название</label>
                                    <input
                                        id="club_name"
                                        name="name"
                                        required
                                        className="h-9 rounded-md border px-3 text-sm"
                                        placeholder="Например, Zafiro East"
                                    />
                                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                </div>

                                <div className="grid gap-1">
                                    <label htmlFor="club_slug" className="text-sm">Поддомен</label>
                                    <input
                                        id="club_slug"
                                        name="slug"
                                        required
                                        className="h-9 rounded-md border px-3 text-sm"
                                        placeholder="zafiro-east"
                                    />
                                    {errors.slug && <p className="text-xs text-red-500">{errors.slug}</p>}
                                </div>

                                <div className="grid gap-1">
                                    <label htmlFor="club_address" className="text-sm">Адрес</label>
                                    <input
                                        id="club_address"
                                        name="address"
                                        className="h-9 rounded-md border px-3 text-sm"
                                        placeholder="г. Алматы, ..."
                                    />
                                    {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                                </div>

                                <div className="flex items-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-60"
                                    >
                                        Подключить клуб
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                <div className="grid auto-rows-min gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards(stats).map((item) => (
                        <div
                            key={item.title}
                            className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">{item.title}</p>
                                <item.icon className="size-4 text-muted-foreground" />
                            </div>
                            <p className="mt-3 text-2xl font-semibold">{item.value}</p>
                            <p className="text-xs text-muted-foreground">{item.hint}</p>
                        </div>
                    ))}
                </div>

                <div className="grid gap-4 xl:grid-cols-2">
                    <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <h2 className="text-lg font-medium">Поддомены клубов</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Управление доступностью поддоменов клубов.
                        </p>

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-2 py-2 font-medium">Клуб</th>
                                        <th className="px-2 py-2 font-medium">Поддомен</th>
                                        <th className="px-2 py-2 font-medium">Статус</th>
                                        <th className="px-2 py-2 font-medium">Участники</th>
                                        <th className="px-2 py-2 font-medium">Agent-key</th>
                                        <th className="px-2 py-2 font-medium">Обновлено</th>
                                        <th className="px-2 py-2 font-medium">Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {clubs.map((club) => (
                                        <tr key={club.id} className="border-b last:border-0">
                                            <td className="px-2 py-2">{club.name}</td>
                                            <td className="px-2 py-2">{club.slug}.{baseDomain}</td>
                                            <td className="px-2 py-2">{club.status}</td>
                                            <td className="px-2 py-2">{club.members_total}</td>
                                            <td className="px-2 py-2">
                                                <code className="rounded bg-accent px-1 py-0.5 text-xs">
                                                    {club.agent_key ? `${club.agent_key.slice(0, 8)}...` : '-'}
                                                </code>
                                            </td>
                                            <td className="px-2 py-2">{club.updated_at ?? '-'}</td>
                                            <td className="px-2 py-2">
                                                <div className="flex flex-wrap gap-2">
                                                    <Form action={`/clubs/${club.id}/status`} method="post">
                                                        {({ processing }) => (
                                                            <>
                                                                <input type="hidden" name="_method" value="patch" />
                                                                <button
                                                                    type="submit"
                                                                    disabled={processing}
                                                                    className="rounded-md border px-2 py-1 text-xs hover:bg-accent disabled:opacity-60"
                                                                >
                                                                    {club.status === 'active' ? 'Отключить' : 'Включить'}
                                                                </button>
                                                            </>
                                                        )}
                                                    </Form>

                                                    <Form action={`/clubs/${club.id}/agent-key/regenerate`} method="post">
                                                        {({ processing }) => (
                                                            <button
                                                                type="submit"
                                                                disabled={processing}
                                                                className="rounded-md border px-2 py-1 text-xs hover:bg-accent disabled:opacity-60"
                                                            >
                                                                Новый key
                                                            </button>
                                                        )}
                                                    </Form>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <h2 className="text-lg font-medium">Последние оплаты</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Сводка по последним заказам и способам оплаты.
                        </p>

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="px-2 py-2 font-medium">ID</th>
                                        <th className="px-2 py-2 font-medium">Клуб</th>
                                        <th className="px-2 py-2 font-medium">Сумма</th>
                                        <th className="px-2 py-2 font-medium">Метод</th>
                                        <th className="px-2 py-2 font-medium">Статус</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentPayments.map((payment) => (
                                        <tr key={payment.id} className="border-b last:border-0">
                                            <td className="px-2 py-2">#{payment.id}</td>
                                            <td className="px-2 py-2">{payment.club?.name ?? '-'}</td>
                                            <td className="px-2 py-2">{payment.total_amount.toFixed(2)}</td>
                                            <td className="px-2 py-2">{payment.payment_method ?? '-'}</td>
                                            <td className="px-2 py-2">{payment.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>

                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h2 className="text-lg font-medium">Системные логи (tail)</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Последние строки storage/logs/laravel.log для быстрой диагностики.
                    </p>
                    <pre className="mt-4 max-h-96 overflow-auto rounded-md bg-black p-3 text-xs text-green-300">
                        {logTail.length > 0 ? logTail.join('\n') : 'Лог пока пуст.'}
                    </pre>
                </section>
            </div>
        </>
    );
}

AdminIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/',
        },
    ],
};
