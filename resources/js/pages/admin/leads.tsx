import { Form, Head } from '@inertiajs/react';

type Lead = {
    id: number;
    club_name: string;
    devices_count: number;
    owner_name: string;
    club_role: string;
    city: string;
    phone: string;
    email: string;
    status: 'new' | 'in_progress' | 'processed' | 'rejected';
    created_at: string | null;
};

type Props = {
    leads: Lead[];
};

const statuses: Array<Lead['status']> = ['new', 'in_progress', 'processed', 'rejected'];

export default function AdminLeads({ leads }: Props) {
    return (
        <>
            <Head title="Заявки" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h1 className="text-xl font-semibold">Заявки на подключение</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Все входящие заявки с главной страницы zafiro.kz.
                    </p>

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="px-2 py-2 font-medium">ID</th>
                                    <th className="px-2 py-2 font-medium">Клуб</th>
                                    <th className="px-2 py-2 font-medium">ПК/консоли</th>
                                    <th className="px-2 py-2 font-medium">Контакт</th>
                                    <th className="px-2 py-2 font-medium">Город</th>
                                    <th className="px-2 py-2 font-medium">Статус</th>
                                    <th className="px-2 py-2 font-medium">Дата</th>
                                    <th className="px-2 py-2 font-medium">Действие</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leads.map((lead) => (
                                    <tr key={lead.id} className="border-b last:border-0 align-top">
                                        <td className="px-2 py-2">#{lead.id}</td>
                                        <td className="px-2 py-2">
                                            <div className="font-medium">{lead.club_name}</div>
                                            <div className="text-xs text-muted-foreground">{lead.club_role}</div>
                                        </td>
                                        <td className="px-2 py-2">{lead.devices_count}</td>
                                        <td className="px-2 py-2">
                                            <div>{lead.owner_name}</div>
                                            <div className="text-xs text-muted-foreground">{lead.phone}</div>
                                            <div className="text-xs text-muted-foreground">{lead.email}</div>
                                        </td>
                                        <td className="px-2 py-2">{lead.city}</td>
                                        <td className="px-2 py-2">{lead.status}</td>
                                        <td className="px-2 py-2">{lead.created_at ?? '-'}</td>
                                        <td className="px-2 py-2">
                                            <Form action={`/leads/${lead.id}/status`} method="post" className="flex gap-2">
                                                {({ processing }) => (
                                                    <>
                                                        <input type="hidden" name="_method" value="patch" />
                                                        <select
                                                            name="status"
                                                            defaultValue={lead.status}
                                                            className="h-8 rounded-md border px-2 text-xs"
                                                            disabled={processing}
                                                        >
                                                            {statuses.map((status) => (
                                                                <option key={status} value={status}>
                                                                    {status}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <button
                                                            type="submit"
                                                            disabled={processing}
                                                            className="rounded-md border px-2 py-1 text-xs hover:bg-accent disabled:opacity-60"
                                                        >
                                                            Сохранить
                                                        </button>
                                                    </>
                                                )}
                                            </Form>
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

AdminLeads.layout = {
    breadcrumbs: [
        {
            title: 'Заявки',
            href: '/leads',
        },
    ],
};
