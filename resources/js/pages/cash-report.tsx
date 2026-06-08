import React, { useEffect } from 'react';
import {
    ClubDataTable,
    ClubEmptyState,
    ClubHero,
    ClubMetricCard,
    ClubPageShell,
    ClubSectionCard,
    ClubStatusBadge,
    ClubToolbar,
    ClubWidgetGrid,
} from '@/components/club/ui';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft } from 'lucide-react';
import { Head } from '@inertiajs/react';
import { router } from '@inertiajs/react';

interface ReportProps {
    report_type: 'X' | 'Z';
    auto_print?: boolean;
    shift: any;
    orders: any[];
    stats: any;
}

export default function CashReport({
    report_type,
    auto_print = false,
    shift,
    orders,
    stats,
}: ReportProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('ru-KZ', {
            style: 'currency',
            currency: 'KZT',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const formatDateTime = (dateStr: string) => {
        return new Date(dateStr).toLocaleString('ru-KZ');
    };

    useEffect(() => {
        if (auto_print) {
            // Small delay to let the page render fully before printing
            const timer = setTimeout(() => window.print(), 500);
            return () => clearTimeout(timer);
        }
    }, [auto_print]);

    const discrepancyTone = stats.cash_discrepancy === 0 ? 'success' : 'danger';

    return (
        <>
            <Head title={`${report_type}-Отчет`} />
            <ClubPageShell className="min-h-screen">
                <ClubHero
                    eyebrow="Cash report"
                    title={`${report_type}-отчет · Смена #${shift.id}`}
                    description="Унифицированный кассовый отчет смены с системными KPI и табличным журналом заказов."
                    actions={(
                        <ClubToolbar className="no-print border-none bg-transparent p-0 shadow-none backdrop-blur-0">
                            <Button variant="outline" onClick={() => router.get('/cash-register')}>
                                <ArrowLeft className="w-4 h-4" />
                                Назад
                            </Button>
                            <Button variant="outline" onClick={() => window.print()}>
                                Печать
                            </Button>
                        </ClubToolbar>
                    )}
                >
                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-6">
                        <ClubMetricCard label="Начальная сумма" value={formatCurrency(stats.expected_cash - stats.total_cash)} hint="Баланс старта смены" />
                        <ClubMetricCard label="Продажи наличными" value={formatCurrency(stats.total_cash)} hint="Cash sales" tone="success" />
                        <ClubMetricCard label="Ожидаемо в кассе" value={formatCurrency(stats.expected_cash)} hint="Expected cash" />
                        <ClubMetricCard label="Фактически в кассе" value={formatCurrency(stats.actual_cash)} hint="Actual cash" />
                        <ClubMetricCard label="Расхождение" value={formatCurrency(Math.abs(stats.cash_discrepancy))} hint="Cash discrepancy" tone={discrepancyTone} />
                        <ClubMetricCard label="Всего выручка" value={formatCurrency(stats.total_revenue)} hint="Total revenue" />
                    </ClubWidgetGrid>
                </ClubHero>

                <div className="mx-auto w-full max-w-6xl space-y-4">
                    <ClubSectionCard title="Информация о смене" description="Ключевые параметры операционной смены кассира.">
                        <div className="grid gap-4 p-4 md:grid-cols-3">
                            <ClubMetricCard label="Кассир" value={shift.cashier} hint="Ответственный оператор" />
                            <ClubMetricCard label="Время открытия" value={formatDateTime(shift.opened_at)} hint="Shift opened at" />
                            <ClubMetricCard label="Время закрытия" value={shift.closed_at ? formatDateTime(shift.closed_at) : 'Смена открыта'} hint="Shift closed at" />
                        </div>
                    </ClubSectionCard>

                    <ClubSectionCard title="Финансовый отчет" description="Сводка по каналам оплаты и заказам за смену.">
                        <ClubWidgetGrid className="p-4 sm:grid-cols-2 xl:grid-cols-4">
                            <ClubMetricCard label="По карте" value={formatCurrency(stats.total_card)} hint="Card payments" />
                            <ClubMetricCard label="По балансу" value={formatCurrency(stats.total_balance)} hint="Balance payments" />
                            <ClubMetricCard label="Заказов" value={stats.total_orders} hint="Total orders" />
                            <ClubMetricCard label="Наличных заказов" value={stats.cash_orders} hint="Cash orders only" />
                        </ClubWidgetGrid>
                    </ClubSectionCard>

                    <ClubSectionCard
                        title={`Заказы смены (${orders.length})`}
                        description="Единый табличный журнал операций за выбранную смену."
                        action={<ClubStatusBadge tone={discrepancyTone}>{report_type}-report</ClubStatusBadge>}
                    >
                        {orders.length > 0 ? (
                            <ClubDataTable stickyHeader>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>№ Заказа</TableHead>
                                            <TableHead className="text-right">Сумма</TableHead>
                                            <TableHead>Способ оплаты</TableHead>
                                            <TableHead>Время</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {orders.map((order) => (
                                            <TableRow key={order.id}>
                                                <TableCell>#{order.id}</TableCell>
                                                <TableCell className="text-right font-semibold">{formatCurrency(order.total_amount)}</TableCell>
                                                <TableCell>
                                                    <ClubStatusBadge tone={order.payment_method === 'cash' ? 'success' : order.payment_method === 'card' ? 'info' : 'neutral'}>
                                                        {order.payment_method === 'cash' ? 'Наличные' : order.payment_method === 'card' ? 'Карта' : 'Баланс'}
                                                    </ClubStatusBadge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">{formatDateTime(order.created_at)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </ClubDataTable>
                        ) : (
                            <ClubEmptyState title="Нет заказов в этой смене" description="Таблица заполнится, когда в рамках смены будут проведены операции." />
                        )}
                    </ClubSectionCard>

                    {/* Print Styles */}
                    <style>{`
                        @media print {
                            body {
                                background: white;
                            }
                            .no-print {
                                display: none;
                            }
                            [data-slot='club-page-shell'] {
                                max-width: 100%;
                            }
                        }
                    `}</style>
                </div>
            </ClubPageShell>
        </>
    );
}
