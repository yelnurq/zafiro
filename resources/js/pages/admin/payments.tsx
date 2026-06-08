import { Head } from '@inertiajs/react';

type Payment = {
    id: number;
    club: { id: number; name: string; slug: string } | null;
    total_amount: number;
    payment_method: string | null;
    status: string;
    created_at: string | null;
};

type Props = {
    recentPayments: Payment[];
};

export default function AdminPayments({ recentPayments }: Props) {
    return (
        <>
            <Head title="Оплаты" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h1 className="text-xl font-semibold">Оплаты</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Последние платежи по всем клубам.</p>

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="px-2 py-2 font-medium">ID</th>
                                    <th className="px-2 py-2 font-medium">Клуб</th>
                                    <th className="px-2 py-2 font-medium">Сумма</th>
                                    <th className="px-2 py-2 font-medium">Метод</th>
                                    <th className="px-2 py-2 font-medium">Статус</th>
                                    <th className="px-2 py-2 font-medium">Дата</th>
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
                                        <td className="px-2 py-2">{payment.created_at ?? '-'}</td>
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

AdminPayments.layout = {
    breadcrumbs: [
        {
            title: 'Оплаты',
            href: '/payments',
        },
    ],
};
