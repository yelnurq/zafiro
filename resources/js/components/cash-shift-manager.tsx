import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

interface ShiftData {
    id: number;
    cashier: string;
    starting_amount: number;
    closing_amount: number | null;
    status: 'open' | 'closed';
    opened_at: string;
    closed_at: string | null;
}

export default function CashShiftManager({ shift: initialShift }: { shift?: ShiftData }) {
    const [loading, setLoading] = useState(false);
    const [showCloseForm, setShowCloseForm] = useState(false);

    const submitForm = (action: string, data: Record<string, string>) => {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = action;

        const token = (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '';
        const tokenInput = document.createElement('input');
        tokenInput.type = 'hidden';
        tokenInput.name = '_token';
        tokenInput.value = token;
        form.appendChild(tokenInput);

        Object.entries(data).forEach(([name, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            input.value = value;
            form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
    };

    const handleCloseShift = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        submitForm('/cash-register/shifts/close', {});
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            {initialShift ? (
                <>
                    <span className="mr-2 text-sm text-muted-foreground">
                        Смена открыта: <span className="font-medium text-foreground">{initialShift.cashier}</span>
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { window.location.href = '/cash-register/reports/x?print=1'; }}
                    >
                        X-Отчёт
                    </Button>
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setShowCloseForm(!showCloseForm)}
                    >
                        Закрыть смену
                    </Button>

                    {showCloseForm && (
                        <div className="mt-2 w-full space-y-3 rounded-lg border border-border bg-card p-4">
                            <p className="font-semibold text-foreground">Закрытие смены</p>
                            <p className="text-sm text-muted-foreground">Итоговая сумма будет рассчитана автоматически на основе продаж и пополнений за смену.</p>
                            <form onSubmit={handleCloseShift} className="flex gap-2">
                                <Button type="submit" disabled={loading} variant="destructive" size="sm">
                                    {loading ? 'Закрытие...' : 'Подтвердить закрытие'}
                                </Button>
                                <Button type="button" variant="outline" size="sm" onClick={() => setShowCloseForm(false)}>
                                    Отмена
                                </Button>
                            </form>
                        </div>
                    )}
                </>
            ) : null}
        </div>
    );
}
