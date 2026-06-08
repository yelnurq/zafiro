import { Form, Head, Link } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Tariff = {
    id: number;
    zone: string | null;
    name: string;
    duration_value: number;
    duration_unit: string;
    color: string | null;
    price_per_hour: string;
    status: string;
};

type Props = {
    club: Club;
    tariffs: Tariff[];
};

export default function TariffsIndexPage({ club, tariffs }: Props) {
    return (
        <>
            <Head title="Тарифы" />

            <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                    <Heading
                        variant="small"
                        title="Тарифы"
                        description={`Список тарифов для клуба ${club.name}`}
                    />
                    <Button asChild>
                        <Link href="/settings/tariffs/create" prefetch>
                            <Plus className="h-4 w-4" />
                            Добавить тариф
                        </Link>
                    </Button>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <h2 className="mb-4 text-base font-semibold">Список тарифов</h2>
                    {tariffs.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Тарифов пока нет.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left dark:border-sidebar-border">
                                        <th className="px-3 py-2 font-semibold">ID</th>
                                        <th className="px-3 py-2 font-semibold">Название</th>
                                        <th className="px-3 py-2 font-semibold">Зона</th>
                                        <th className="px-3 py-2 font-semibold">Длительность</th>
                                        <th className="px-3 py-2 font-semibold">Цена/час</th>
                                        <th className="px-3 py-2 font-semibold">Цвет</th>
                                        <th className="px-3 py-2 font-semibold">Статус</th>
                                        <th className="px-3 py-2 font-semibold">Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tariffs.map((tariff) => (
                                        <tr
                                            key={tariff.id}
                                            className="border-b border-sidebar-border/50 dark:border-sidebar-border/60"
                                        >
                                            <td className="px-3 py-2">{tariff.id}</td>
                                            <td className="px-3 py-2 font-medium">{tariff.name}</td>
                                            <td className="px-3 py-2">{tariff.zone ?? '-'}</td>
                                            <td className="px-3 py-2">{tariff.duration_value} {tariff.duration_unit}</td>
                                            <td className="px-3 py-2">{tariff.price_per_hour} KZT</td>
                                            <td className="px-3 py-2">
                                                {tariff.color ? (
                                                    <span
                                                        className="inline-block h-4 w-4 rounded-full border"
                                                        style={{ backgroundColor: tariff.color }}
                                                    />
                                                ) : '-'}
                                            </td>
                                            <td className="px-3 py-2">{tariff.status}</td>
                                            <td className="px-3 py-2">
                                                <div className="flex gap-2">
                                                    <Button asChild size="sm" variant="outline">
                                                        <Link href={`/settings/tariffs/${tariff.id}/edit`} prefetch>
                                                            <Pencil className="h-3 w-3" />
                                                            Изменить
                                                        </Link>
                                                    </Button>
                                                    <Form
                                                        action={`/settings/tariffs/${tariff.id}`}
                                                        method="delete"
                                                        onSubmit={(event) => {
                                                            if (!window.confirm('Удалить тариф?')) event.preventDefault();
                                                        }}
                                                    >
                                                        {({ processing }) => (
                                                            <Button type="submit" size="sm" variant="destructive" disabled={processing}>
                                                                <Trash2 className="h-3 w-3" />
                                                                Удалить
                                                            </Button>
                                                        )}
                                                    </Form>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

TariffsIndexPage.layout = {
    breadcrumbs: [
        {
            title: 'Тарифы',
            href: '/settings/tariffs',
        },
    ],
};
