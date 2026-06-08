import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { Plus, X, Edit2 } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type LoyaltySettings = {
    show_program_in_shell: boolean;
    promo_codes_mode: 'active' | 'hidden';
    topup_bonus_mode: 'fixed_amount' | 'percent' | 'disabled';
    topup_bonus_ranges: Array<{ min_amount: string; max_amount: string; bonus_amount: string }>;
    topup_bonus_percent: string | null;
    allow_subscription_discount: boolean;
    count_subscriptions_for_level: boolean;
};

type Props = {
    club: Club;
    loyalty: LoyaltySettings;
};

function LoyaltyRow({
    title,
    description,
    control,
    stacked = false,
}: {
    title: string;
    description?: string;
    control: ReactNode;
    stacked?: boolean;
}) {
    return (
        <div
            className={[
                'border-b border-sidebar-border/60 py-4 last:border-b-0 dark:border-sidebar-border/80',
                stacked
                    ? 'space-y-4'
                    : 'grid gap-3 md:grid-cols-[1fr_280px] md:items-start',
            ].join(' ')}
        >
            <div>
                <p className="text-sm font-medium">{title}</p>
                {description ? (
                    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                ) : null}
            </div>
            <div className={stacked ? 'w-full' : 'md:justify-self-end md:w-full'}>{control}</div>
        </div>
    );
}

export default function LoyaltySettingsPage({ club, loyalty }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        show_program_in_shell: loyalty.show_program_in_shell,
        promo_codes_mode: loyalty.promo_codes_mode,
        topup_bonus_mode: loyalty.topup_bonus_mode,
        topup_bonus_ranges: Array.isArray(loyalty.topup_bonus_ranges) ? loyalty.topup_bonus_ranges : [],
        topup_bonus_percent: loyalty.topup_bonus_percent || '',
        allow_subscription_discount: loyalty.allow_subscription_discount,
        count_subscriptions_for_level: loyalty.count_subscriptions_for_level,
    });

    const addBonusRange = () => {
        setData('topup_bonus_ranges', [
            ...data.topup_bonus_ranges,
            { min_amount: '', max_amount: '', bonus_amount: '' },
        ]);
    };

    const removeBonusRange = (index: number) => {
        setData(
            'topup_bonus_ranges',
            data.topup_bonus_ranges.filter((_, i) => i !== index)
        );
    };

    const updateBonusRange = (index: number, field: string, value: string) => {
        const updated = [...data.topup_bonus_ranges];
        updated[index] = { ...updated[index], [field]: value };
        setData('topup_bonus_ranges', updated);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        patch('/settings/loyalty', {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Система лоялности" />

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Система лоялности"
                    description={`Настройки программы лояльности для клуба ${club.name}`}
                />

                <form onSubmit={handleSubmit} className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <LoyaltyRow
                        title="Программа лояльности в Shell"
                        description="Показывать клиенту уровни и скидки"
                        control={(
                            <div className="flex justify-start md:justify-end">
                                <Checkbox
                                    checked={data.show_program_in_shell}
                                    onCheckedChange={(checked) => setData('show_program_in_shell', checked === true)}
                                />
                            </div>
                        )}
                    />

                    <LoyaltyRow
                        title="Промокоды в Shell"
                        description="Разрешить отображение и применение промокодов"
                        control={(
                            <Select
                                value={data.promo_codes_mode}
                                onValueChange={(value: 'active' | 'hidden') => setData('promo_codes_mode', value)}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Выберите режим" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="active">Промокоды активны</SelectItem>
                                    <SelectItem value="hidden">Промокоды скрыты</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />

                    <LoyaltyRow
                        title="Бонусы за пополнение"
                        description="Настройки бонусов доступны в разделе Зоны и тарифы"
                        stacked
                        control={(
                            <div className="w-full max-w-5xl space-y-4">
                                <Select
                                    value={data.topup_bonus_mode}
                                    onValueChange={(value: 'fixed_amount' | 'percent' | 'disabled') => setData('topup_bonus_mode', value)}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Выберите режим" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fixed_amount">Бонус на фиксированную сумму</SelectItem>
                                        <SelectItem value="percent">% от суммы пополнения</SelectItem>
                                        <SelectItem value="disabled">Бонусы не применяются</SelectItem>
                                    </SelectContent>
                                </Select>
                                {data.topup_bonus_mode === 'fixed_amount' && (
                                    <div className="space-y-3">
                                        <div className="overflow-x-auto rounded-lg border border-sidebar-border/60 dark:border-sidebar-border/80">
                                            <table className="w-full text-sm">
                                                <thead>
                                                    <tr className="border-b border-sidebar-border/60 bg-muted dark:border-sidebar-border/80">
                                                        <th className="px-4 py-3 text-left font-medium">Минимальная сумма пополнения (KZT)</th>
                                                        <th className="px-4 py-3 text-left font-medium">*Максимальная сумма пополнения (KZT)</th>
                                                        <th className="px-4 py-3 text-left font-medium">**Сумма бонуса 🎁</th>
                                                        <th className="px-4 py-3 text-right font-medium">Действия</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {data.topup_bonus_ranges.map((range, index) => (
                                                        <tr key={index} className="border-b border-sidebar-border/60 dark:border-sidebar-border/80 last:border-b-0">
                                                            <td className="px-4 py-3">
                                                                <Input
                                                                    type="number"
                                                                    min="0"
                                                                    step="1"
                                                                    placeholder="Минимум"
                                                                    value={range.min_amount}
                                                                    onChange={(e) => updateBonusRange(index, 'min_amount', e.target.value)}
                                                                    className="w-full"
                                                                />
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <Input
                                                                    type="number"
                                                                    min="0"
                                                                    step="1"
                                                                    placeholder="Максимум"
                                                                    value={range.max_amount}
                                                                    onChange={(e) => updateBonusRange(index, 'max_amount', e.target.value)}
                                                                    className="w-full"
                                                                />
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <Input
                                                                    type="number"
                                                                    min="0"
                                                                    step="1"
                                                                    placeholder="Сумма бонуса"
                                                                    value={range.bonus_amount}
                                                                    onChange={(e) => updateBonusRange(index, 'bonus_amount', e.target.value)}
                                                                    className="w-full"
                                                                />
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <div className="flex justify-end gap-2">
                                                                    <Button
                                                                        type="button"
                                                                        variant="outline"
                                                                        size="sm"
                                                                        onClick={() => removeBonusRange(index)}
                                                                        className="px-2"
                                                                    >
                                                                        <X className="size-4" />
                                                                    </Button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={addBonusRange}
                                            className="w-full"
                                        >
                                            <Plus className="size-4 mr-2" />
                                            Добавить диапазон
                                        </Button>
                                    </div>
                                )}
                                {data.topup_bonus_mode === 'percent' && (
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        placeholder="Процент (%)"
                                        value={data.topup_bonus_percent}
                                        onChange={(e) => setData('topup_bonus_percent', e.target.value)}
                                        className="w-full"
                                    />
                                )}
                                <p className="text-xs text-muted-foreground">
                                    Настройка размеров бонусов: <Link href="/settings/zones" className="underline">Зоны</Link> и <Link href="/settings/tariffs" className="underline">Тарифы</Link>
                                </p>
                            </div>
                        )}
                    />

                    <LoyaltyRow
                        title="Применять скидку к абонементам"
                        description="Сможет ли клиент купить абонемент с персональной скидкой"
                        control={(
                            <div className="flex justify-start md:justify-end">
                                <Checkbox
                                    checked={data.allow_subscription_discount}
                                    onCheckedChange={(checked) => setData('allow_subscription_discount', checked === true)}
                                />
                            </div>
                        )}
                    />

                    <InputError className="mt-3" message={errors.show_program_in_shell || errors.promo_codes_mode || errors.topup_bonus_mode || errors.topup_bonus_ranges || errors.topup_bonus_percent || errors.allow_subscription_discount || errors.count_subscriptions_for_level} />

                    <div className="mt-6 flex justify-end gap-3">
                        <Button type="button" variant="outline" asChild>
                            <Link href="/settings/club" prefetch>
                                Отмена
                            </Link>
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Сохранить
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

LoyaltySettingsPage.layout = {
    breadcrumbs: [
        {
            title: 'Система лоялности',
            href: '/settings/loyalty',
        },
    ],
};
