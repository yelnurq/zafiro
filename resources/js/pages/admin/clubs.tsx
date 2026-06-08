import { Form, Head } from '@inertiajs/react';

type Club = {
    id: number;
    name: string;
    slug: string;
    status: string;
    members_total: number;
    agent_key: string;
    updated_at: string | null;
};

type Props = {
    clubs: Club[];
    baseDomain: string;
};

export default function AdminClubs({ clubs, baseDomain }: Props) {
    return (
        <>
            <Head title="Управление клубами" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h1 className="text-xl font-semibold">Управление клубами</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Подключение клубов, управление статусом и agent-key.
                    </p>

                    <Form action="/clubs" method="post" className="mt-4 grid gap-3 md:grid-cols-4">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-1">
                                    <label htmlFor="club_name" className="text-sm">Название</label>
                                    <input id="club_name" name="name" required className="h-9 rounded-md border px-3 text-sm" />
                                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                </div>

                                <div className="grid gap-1">
                                    <label htmlFor="club_slug" className="text-sm">Поддомен</label>
                                    <input id="club_slug" name="slug" required className="h-9 rounded-md border px-3 text-sm" />
                                    {errors.slug && <p className="text-xs text-red-500">{errors.slug}</p>}
                                </div>

                                <div className="grid gap-1">
                                    <label htmlFor="club_address" className="text-sm">Адрес</label>
                                    <input id="club_address" name="address" className="h-9 rounded-md border px-3 text-sm" />
                                    {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                                </div>

                                <div className="flex items-end">
                                    <button type="submit" disabled={processing} className="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-60">
                                        Подключить клуб
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <div className="overflow-x-auto">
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
                                                            <button type="submit" disabled={processing} className="rounded-md border px-2 py-1 text-xs hover:bg-accent disabled:opacity-60">
                                                                {club.status === 'active' ? 'Отключить' : 'Включить'}
                                                            </button>
                                                        </>
                                                    )}
                                                </Form>
                                                <Form action={`/clubs/${club.id}/agent-key/regenerate`} method="post">
                                                    {({ processing }) => (
                                                        <button type="submit" disabled={processing} className="rounded-md border px-2 py-1 text-xs hover:bg-accent disabled:opacity-60">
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
            </div>
        </>
    );
}

AdminClubs.layout = {
    breadcrumbs: [
        {
            title: 'Управление клубами',
            href: '/clubs',
        },
    ],
};
