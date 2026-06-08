import { Head, Link, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Zone = {
    id: number;
    name: string;
    status: string;
};

type Props = {
    club: Club;
    zones: Zone[];
};

type TimeRange = {
    start_day: string;
    start_time: string;
    end_day: string;
    end_time: string;
};

export default function TariffsSettingsPage({ club, zones }: Props) {
    const dayOptions = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const colorOptions = [
        '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4',
        '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e',
        '#fca5a5', '#fed7aa', '#fde68a', '#d9f99d', '#86efac', '#99f6e4', '#a5f3fc', '#93c5fd',
    ];

    const { data, setData, post, processing, errors, reset } = useForm({
        zone_id: zones[0]?.id ? String(zones[0].id) : '',
        name: '',
        duration_value: '1',
        duration_unit: 'hours',
        price_per_hour: '',
        allow_discount: false,
        color: '#ef4444',
        usage_limit_enabled: false,
        usage_limit_value: '',
        usage_limit_unit: 'hours',
        sales_limit_enabled: false,
        sales_limit_value: '',
        validity_ranges: [
            {
                start_day: 'Пн',
                start_time: '00:00',
                end_day: 'Вс',
                end_time: '23:59',
            },
        ] as TimeRange[],
        sale_ranges: [
            {
                start_day: 'Пн',
                start_time: '00:00',
                end_day: 'Вс',
                end_time: '23:59',
            },
        ] as TimeRange[],
        validity_start_day: 'Пн',
        validity_start_time: '00:00',
        validity_end_day: 'Вс',
        validity_end_time: '23:59',
        sale_start_day: 'Пн',
        sale_start_time: '00:00',
        sale_end_day: 'Вс',
        sale_end_time: '23:59',
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/settings/tariffs', {
            preserveScroll: true,
            onSuccess: () => {
                const firstZone = zones[0]?.id ? String(zones[0].id) : '';
                reset(
                    'name',
                    'price_per_hour',
                    'usage_limit_value',
                    'sales_limit_value',
                );
                setData('zone_id', firstZone);
                setData('duration_value', '1');
                setData('duration_unit', 'hours');
                setData('allow_discount', false);
                setData('color', '#ef4444');
                setData('usage_limit_enabled', false);
                setData('usage_limit_unit', 'hours');
                setData('sales_limit_enabled', false);
                setData('validity_ranges', [
                    {
                        start_day: 'Пн',
                        start_time: '00:00',
                        end_day: 'Вс',
                        end_time: '23:59',
                    },
                ]);
                setData('sale_ranges', [
                    {
                        start_day: 'Пн',
                        start_time: '00:00',
                        end_day: 'Вс',
                        end_time: '23:59',
                    },
                ]);
                setData('validity_start_day', 'Пн');
                setData('validity_start_time', '00:00');
                setData('validity_end_day', 'Вс');
                setData('validity_end_time', '23:59');
                setData('sale_start_day', 'Пн');
                setData('sale_start_time', '00:00');
                setData('sale_end_day', 'Вс');
                setData('sale_end_time', '23:59');
            },
        });
    };

    const updateValidityRanges = (nextRanges: TimeRange[]) => {
        setData('validity_ranges', nextRanges);

        const firstRange = nextRanges[0];

        if (firstRange) {
            setData('validity_start_day', firstRange.start_day);
            setData('validity_start_time', firstRange.start_time);
            setData('validity_end_day', firstRange.end_day);
            setData('validity_end_time', firstRange.end_time);
        }
    };

    const addValidityRange = () => {
        const ranges = data.validity_ranges as TimeRange[];
        const lastRange = ranges[ranges.length - 1];

        updateValidityRanges([
            ...ranges,
            {
                start_day: lastRange?.start_day ?? 'Пн',
                start_time: lastRange?.start_time ?? '00:00',
                end_day: lastRange?.end_day ?? 'Вс',
                end_time: lastRange?.end_time ?? '23:59',
            },
        ]);
    };

    const removeValidityRange = (index: number) => {
        const ranges = data.validity_ranges as TimeRange[];

        if (ranges.length <= 1) {
            return;
        }

        updateValidityRanges(ranges.filter((_, rangeIndex) => rangeIndex !== index));
    };

    const updateValidityRangeField = (
        index: number,
        field: keyof TimeRange,
        value: string,
    ) => {
        const ranges = data.validity_ranges as TimeRange[];
        const nextRanges = [...ranges];
        nextRanges[index] = {
            ...nextRanges[index],
            [field]: value,
        };

        updateValidityRanges(nextRanges);
    };

    const updateSaleRanges = (nextRanges: TimeRange[]) => {
        setData('sale_ranges', nextRanges);

        const firstRange = nextRanges[0];

        if (firstRange) {
            setData('sale_start_day', firstRange.start_day);
            setData('sale_start_time', firstRange.start_time);
            setData('sale_end_day', firstRange.end_day);
            setData('sale_end_time', firstRange.end_time);
        }
    };

    const addSaleRange = () => {
        const ranges = data.sale_ranges as TimeRange[];
        const lastRange = ranges[ranges.length - 1];

        updateSaleRanges([
            ...ranges,
            {
                start_day: lastRange?.start_day ?? 'Пн',
                start_time: lastRange?.start_time ?? '00:00',
                end_day: lastRange?.end_day ?? 'Вс',
                end_time: lastRange?.end_time ?? '23:59',
            },
        ]);
    };

    const removeSaleRange = (index: number) => {
        const ranges = data.sale_ranges as TimeRange[];

        if (ranges.length <= 1) {
            return;
        }

        updateSaleRanges(ranges.filter((_, rangeIndex) => rangeIndex !== index));
    };

    const updateSaleRangeField = (
        index: number,
        field: keyof TimeRange,
        value: string,
    ) => {
        const ranges = data.sale_ranges as TimeRange[];
        const nextRanges = [...ranges];
        nextRanges[index] = {
            ...nextRanges[index],
            [field]: value,
        };

        updateSaleRanges(nextRanges);
    };

    return (
        <>
            <Head title="Тарифы" />

            <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                    <Heading
                        variant="small"
                        title="Добавить тариф"
                        description={`Создание тарифа для клуба ${club.name}`}
                    />
                    <Button asChild variant="outline">
                        <Link href="/settings/tariffs" prefetch>
                            К списку тарифов
                        </Link>
                    </Button>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    {zones.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Сначала добавьте хотя бы одну зону во вкладке "Зоны", чтобы создавать тарифы.
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="rounded-lg border border-sidebar-border/60 dark:border-sidebar-border">
                                <div className="border-b border-sidebar-border/60 px-4 py-3 text-base font-semibold dark:border-sidebar-border">
                                    Основная информация
                                </div>
                                <div className="grid gap-4 p-4 md:grid-cols-2">
                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="name">Название</Label>
                                        <Input
                                            id="name"
                                            placeholder="Например: Утренний VIP"
                                            value={data.name}
                                            onChange={(event) => setData('name', event.target.value)}
                                            required
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="duration_value">Длительность</Label>
                                        <div className="grid grid-cols-[1fr_160px] gap-2">
                                            <Input
                                                id="duration_value"
                                                type="number"
                                                min="1"
                                                value={data.duration_value}
                                                onChange={(event) => setData('duration_value', event.target.value)}
                                            />
                                            <select
                                                value={data.duration_unit}
                                                onChange={(event) => setData('duration_unit', event.target.value as 'minutes' | 'hours' | 'days')}
                                                className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                            >
                                                <option value="minutes">минут</option>
                                                <option value="hours">часов</option>
                                                <option value="days">дней</option>
                                            </select>
                                        </div>
                                        <InputError message={errors.duration_value || errors.duration_unit} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="price_per_hour">Стоимость</Label>
                                        <div className="grid grid-cols-[1fr_80px] gap-2">
                                            <Input
                                                id="price_per_hour"
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={data.price_per_hour}
                                                onChange={(event) => setData('price_per_hour', event.target.value)}
                                                required
                                            />
                                            <Input value="KZT" readOnly />
                                        </div>
                                        <InputError message={errors.price_per_hour} />
                                    </div>

                                    <div className="flex items-center justify-between rounded-md border border-sidebar-border/60 p-3 dark:border-sidebar-border">
                                        <div>
                                            <p className="text-sm font-medium">Применять скидку</p>
                                            <p className="text-xs text-muted-foreground">Разрешить персональные скидки</p>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={Boolean(data.allow_discount)}
                                            onChange={(event) => setData('allow_discount', event.target.checked)}
                                            className="h-4 w-4"
                                        />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label>Цвет</Label>
                                        <input type="hidden" name="color" value={data.color} />
                                        <div className="flex flex-wrap gap-2">
                                            {colorOptions.map((color) => (
                                                <button
                                                    type="button"
                                                    key={color}
                                                    onClick={() => setData('color', color)}
                                                    className={`h-6 w-6 rounded-full border ${data.color === color ? 'border-foreground ring-2 ring-offset-2' : 'border-transparent'}`}
                                                    style={{ backgroundColor: color }}
                                                    aria-label={`color-${color}`}
                                                />
                                            ))}
                                        </div>
                                        <InputError message={errors.color} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-lg border border-sidebar-border/60 dark:border-sidebar-border">
                                <div className="border-b border-sidebar-border/60 px-4 py-3 text-base font-semibold dark:border-sidebar-border">
                                    Настройка параметров действия
                                </div>
                                <div className="grid gap-4 p-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="zone_id">Зоны</Label>
                                        <select
                                            id="zone_id"
                                            value={data.zone_id}
                                            onChange={(event) => setData('zone_id', event.target.value)}
                                            className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                            required
                                        >
                                            {zones.map((zone) => (
                                                <option key={zone.id} value={zone.id}>
                                                    {zone.name}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.zone_id} />
                                    </div>

                                    <div className="grid gap-2">
                                        <div className="flex items-center justify-between">
                                            <Label>Ограничить использование</Label>
                                            <input
                                                type="checkbox"
                                                checked={Boolean(data.usage_limit_enabled)}
                                                onChange={(event) => setData('usage_limit_enabled', event.target.checked)}
                                                className="h-4 w-4"
                                            />
                                        </div>
                                        <p className="rounded-md border border-sidebar-border/60 bg-muted/40 px-2 py-1.5 text-sm text-foreground/90 dark:border-sidebar-border">
                                            Пример: 24 часа значит тариф можно использовать только 24 часа после активации.
                                        </p>
                                        <div className="grid grid-cols-[1fr_140px] gap-2">
                                            <Input
                                                type="number"
                                                min="1"
                                                value={data.usage_limit_value}
                                                onChange={(event) => setData('usage_limit_value', event.target.value)}
                                                disabled={!data.usage_limit_enabled}
                                                placeholder="Значение"
                                            />
                                            <select
                                                value={data.usage_limit_unit}
                                                onChange={(event) => setData('usage_limit_unit', event.target.value as 'minutes' | 'hours' | 'days')}
                                                disabled={!data.usage_limit_enabled}
                                                className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                            >
                                                <option value="minutes">минут</option>
                                                <option value="hours">часов</option>
                                                <option value="days">дней</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <div className="flex items-center justify-between">
                                            <Label>Ограничить кол-во</Label>
                                            <input
                                                type="checkbox"
                                                checked={Boolean(data.sales_limit_enabled)}
                                                onChange={(event) => setData('sales_limit_enabled', event.target.checked)}
                                                className="h-4 w-4"
                                            />
                                        </div>
                                        <Input
                                            type="number"
                                            min="1"
                                            value={data.sales_limit_value}
                                            onChange={(event) => setData('sales_limit_value', event.target.value)}
                                            disabled={!data.sales_limit_enabled}
                                            placeholder="Доступно к продаже"
                                        />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label>Период действия</Label>
                                        <div className="space-y-2">
                                            {(data.validity_ranges as TimeRange[]).map((range, index) => (
                                                <div
                                                    key={`validity-range-${index}`}
                                                    className="grid gap-2 md:grid-cols-[120px_130px_30px_120px_130px_40px_40px]"
                                                >
                                                    <select
                                                        value={range.start_day}
                                                        onChange={(event) => updateValidityRangeField(index, 'start_day', event.target.value)}
                                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                                    >
                                                        {dayOptions.map((day) => (
                                                            <option key={day} value={day}>{day}</option>
                                                        ))}
                                                    </select>
                                                    <Input
                                                        type="time"
                                                        value={range.start_time}
                                                        onChange={(event) => updateValidityRangeField(index, 'start_time', event.target.value)}
                                                    />
                                                    <div className="self-center text-center">-</div>
                                                    <select
                                                        value={range.end_day}
                                                        onChange={(event) => updateValidityRangeField(index, 'end_day', event.target.value)}
                                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                                    >
                                                        {dayOptions.map((day) => (
                                                            <option key={day} value={day}>{day}</option>
                                                        ))}
                                                    </select>
                                                    <Input
                                                        type="time"
                                                        value={range.end_time}
                                                        onChange={(event) => updateValidityRangeField(index, 'end_time', event.target.value)}
                                                    />
                                                    <Button type="button" variant="outline" size="icon" onClick={addValidityRange}>
                                                        <Plus className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() => removeValidityRange(index)}
                                                        disabled={(data.validity_ranges as TimeRange[]).length <= 1}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                        <InputError message={errors.validity_ranges} />
                                    </div>

                                    <div className="grid gap-2 md:col-span-2">
                                        <Label>Период продажи</Label>
                                        <div className="space-y-2">
                                            {(data.sale_ranges as TimeRange[]).map((range, index) => (
                                                <div
                                                    key={`sale-range-${index}`}
                                                    className="grid gap-2 md:grid-cols-[120px_130px_30px_120px_130px_40px_40px]"
                                                >
                                                    <select
                                                        value={range.start_day}
                                                        onChange={(event) => updateSaleRangeField(index, 'start_day', event.target.value)}
                                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                                    >
                                                        {dayOptions.map((day) => (
                                                            <option key={day} value={day}>{day}</option>
                                                        ))}
                                                    </select>
                                                    <Input
                                                        type="time"
                                                        value={range.start_time}
                                                        onChange={(event) => updateSaleRangeField(index, 'start_time', event.target.value)}
                                                    />
                                                    <div className="self-center text-center">-</div>
                                                    <select
                                                        value={range.end_day}
                                                        onChange={(event) => updateSaleRangeField(index, 'end_day', event.target.value)}
                                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                                    >
                                                        {dayOptions.map((day) => (
                                                            <option key={day} value={day}>{day}</option>
                                                        ))}
                                                    </select>
                                                    <Input
                                                        type="time"
                                                        value={range.end_time}
                                                        onChange={(event) => updateSaleRangeField(index, 'end_time', event.target.value)}
                                                    />
                                                    <Button type="button" variant="outline" size="icon" onClick={addSaleRange}>
                                                        <Plus className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() => removeSaleRange(index)}
                                                        disabled={(data.sale_ranges as TimeRange[]).length <= 1}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                        <InputError message={errors.sale_ranges} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <Button type="submit" disabled={processing}>
                                    Сохранить тариф
                                </Button>
                            </div>
                        </form>
                    )}
                </div>

            </div>
        </>
    );
}

TariffsSettingsPage.layout = {
    breadcrumbs: [
        {
            title: 'Тарифы',
            href: '/settings/tariffs',
        },
        {
            title: 'Добавить тариф',
            href: '/settings/tariffs/create',
        },
    ],
};
