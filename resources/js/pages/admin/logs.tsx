import { Head } from '@inertiajs/react';

type Props = {
    logTail: string[];
};

export default function AdminLogs({ logTail }: Props) {
    return (
        <>
            <Head title="Логи" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <section className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <h1 className="text-xl font-semibold">Системные логи</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Хвост файла storage/logs/laravel.log.</p>

                    <pre className="mt-4 max-h-[70vh] overflow-auto rounded-md bg-black p-3 text-xs text-green-300">
                        {logTail.length > 0 ? logTail.join('\n') : 'Лог пока пуст.'}
                    </pre>
                </section>
            </div>
        </>
    );
}

AdminLogs.layout = {
    breadcrumbs: [
        {
            title: 'Логи',
            href: '/logs',
        },
    ],
};
