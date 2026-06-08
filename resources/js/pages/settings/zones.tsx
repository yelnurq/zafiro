import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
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
    price_per_hour: string;
    monitor: string | null;
    mouse: string | null;
    keyboard: string | null;
    processor: string | null;
    video_card: string | null;
    ram: string | null;
    chair: string | null;
    headphones: string | null;
    status: string;
    created_at: string | null;
};

type Props = {
    club: Club;
    zones: Zone[];
};

export default function ZonesSettingsPage({ club, zones }: Props) {
    const [editingZone, setEditingZone] = useState<Zone | null>(null);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        name: '',
        price_per_hour: '',
        monitor: '',
        mouse: '',
        keyboard: '',
        processor: '',
        video_card: '',
        ram: '',
        chair: '',
        headphones: '',
    });

    const {
        data: editData,
        setData: setEditData,
        patch,
        processing: editProcessing,
        errors: editErrors,
        reset: resetEdit,
    } = useForm({
        name: '',
        price_per_hour: '',
        monitor: '',
        mouse: '',
        keyboard: '',
        processor: '',
        video_card: '',
        ram: '',
        chair: '',
        headphones: '',
        status: 'active',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/settings/zones', {
            preserveScroll: true,
            onSuccess: () => {
                reset('name', 'price_per_hour', 'monitor', 'mouse', 'keyboard', 'processor', 'video_card', 'ram', 'chair', 'headphones');
            },
        });
    };

    const openEditDialog = (zone: Zone) => {
        setEditingZone(zone);
        setEditData('name', zone.name);
        setEditData('price_per_hour', zone.price_per_hour);
        setEditData('monitor', zone.monitor ?? '');
        setEditData('mouse', zone.mouse ?? '');
        setEditData('keyboard', zone.keyboard ?? '');
        setEditData('processor', zone.processor ?? '');
        setEditData('video_card', zone.video_card ?? '');
        setEditData('ram', zone.ram ?? '');
        setEditData('chair', zone.chair ?? '');
        setEditData('headphones', zone.headphones ?? '');
        setEditData('status', zone.status);
    };

    const closeEditDialog = () => {
        setEditingZone(null);
        resetEdit();
    };

    const handleEditSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (editingZone === null) {
            return;
        }

        patch(`/settings/zones/${editingZone.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                closeEditDialog();
            },
        });
    };

    const handleDeleteZone = (zone: Zone) => {
        if (!window.confirm(`Удалить зону "${zone.name}"?`)) {
            return;
        }

        router.delete(`/settings/zones/${zone.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Зоны" />

            <Dialog open={editingZone !== null} onOpenChange={(open) => !open && closeEditDialog()}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Редактировать зону</DialogTitle>
                        <DialogDescription>
                            Измените название и статус выбранной зоны.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleEditSubmit} className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="edit-name">Название зоны</Label>
                            <Input
                                id="edit-name"
                                value={editData.name}
                                onChange={(event) => setEditData('name', event.target.value)}
                                required
                            />
                            <InputError message={editErrors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="edit-price-per-hour">Цена за час</Label>
                            <Input
                                id="edit-price-per-hour"
                                type="number"
                                min="0"
                                step="0.01"
                                value={editData.price_per_hour}
                                onChange={(event) => setEditData('price_per_hour', event.target.value)}
                                required
                            />
                            <InputError message={editErrors.price_per_hour} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="edit-status">Статус</Label>
                            <select
                                id="edit-status"
                                value={editData.status}
                                onChange={(event) => setEditData('status', event.target.value as 'active' | 'inactive')}
                                className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                            >
                                <option value="active">active</option>
                                <option value="inactive">inactive</option>
                            </select>
                            <InputError message={editErrors.status} />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-monitor">Монитор</Label>
                                <Input id="edit-monitor" value={editData.monitor} onChange={(event) => setEditData('monitor', event.target.value)} />
                                <InputError message={editErrors.monitor} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-mouse">Мышка</Label>
                                <Input id="edit-mouse" value={editData.mouse} onChange={(event) => setEditData('mouse', event.target.value)} />
                                <InputError message={editErrors.mouse} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-keyboard">Клавиатура</Label>
                                <Input id="edit-keyboard" value={editData.keyboard} onChange={(event) => setEditData('keyboard', event.target.value)} />
                                <InputError message={editErrors.keyboard} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-processor">Процессор</Label>
                                <Input id="edit-processor" value={editData.processor} onChange={(event) => setEditData('processor', event.target.value)} />
                                <InputError message={editErrors.processor} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-video-card">Видеокарта</Label>
                                <Input id="edit-video-card" value={editData.video_card} onChange={(event) => setEditData('video_card', event.target.value)} />
                                <InputError message={editErrors.video_card} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-ram">Оперативка</Label>
                                <Input id="edit-ram" value={editData.ram} onChange={(event) => setEditData('ram', event.target.value)} />
                                <InputError message={editErrors.ram} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-chair">Кресло</Label>
                                <Input id="edit-chair" value={editData.chair} onChange={(event) => setEditData('chair', event.target.value)} />
                                <InputError message={editErrors.chair} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-headphones">Наушники</Label>
                                <Input id="edit-headphones" value={editData.headphones} onChange={(event) => setEditData('headphones', event.target.value)} />
                                <InputError message={editErrors.headphones} />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={closeEditDialog}>
                                Отмена
                            </Button>
                            <Button type="submit" disabled={editProcessing}>
                                Сохранить
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Зоны"
                    description={`Управление зонами клуба ${club.name}`}
                />

                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <form onSubmit={handleSubmit} className="grid gap-4">
                        <div className="grid gap-2 md:grid-cols-2 md:grid">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Название зоны</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="Например: VIP зал"
                                    value={data.name}
                                    onChange={(event) => setData('name', event.target.value)}
                                    required
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="price-per-hour">Цена за час</Label>
                                <Input
                                    id="price-per-hour"
                                    name="price_per_hour"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="Например: 1500"
                                    value={data.price_per_hour}
                                    onChange={(event) => setData('price_per_hour', event.target.value)}
                                    required
                                />
                                <InputError message={errors.price_per_hour} />
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <div className="grid gap-2">
                                <Label htmlFor="monitor">Монитор</Label>
                                <Input id="monitor" name="monitor" value={data.monitor} onChange={(event) => setData('monitor', event.target.value)} />
                                <InputError message={errors.monitor} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="mouse">Мышка</Label>
                                <Input id="mouse" name="mouse" value={data.mouse} onChange={(event) => setData('mouse', event.target.value)} />
                                <InputError message={errors.mouse} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="keyboard">Клавиатура</Label>
                                <Input id="keyboard" name="keyboard" value={data.keyboard} onChange={(event) => setData('keyboard', event.target.value)} />
                                <InputError message={errors.keyboard} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="processor">Процессор</Label>
                                <Input id="processor" name="processor" value={data.processor} onChange={(event) => setData('processor', event.target.value)} />
                                <InputError message={errors.processor} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="video-card">Видеокарта</Label>
                                <Input id="video-card" name="video_card" value={data.video_card} onChange={(event) => setData('video_card', event.target.value)} />
                                <InputError message={errors.video_card} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="ram">Оперативка</Label>
                                <Input id="ram" name="ram" value={data.ram} onChange={(event) => setData('ram', event.target.value)} />
                                <InputError message={errors.ram} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="chair">Кресло</Label>
                                <Input id="chair" name="chair" value={data.chair} onChange={(event) => setData('chair', event.target.value)} />
                                <InputError message={errors.chair} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="headphones">Наушники</Label>
                                <Input id="headphones" name="headphones" value={data.headphones} onChange={(event) => setData('headphones', event.target.value)} />
                                <InputError message={errors.headphones} />
                            </div>
                        </div>

                        <div>
                            <Button type="submit" disabled={processing}>
                                Добавить зону
                            </Button>
                        </div>
                    </form>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <h2 className="mb-4 text-base font-semibold">Список зон</h2>
                    {zones.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Зон пока нет.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1180px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left dark:border-sidebar-border">
                                        <th className="px-3 py-2 font-semibold">ID</th>
                                        <th className="px-3 py-2 font-semibold">Название</th>
                                        <th className="px-3 py-2 font-semibold">Цена за час</th>
                                        <th className="px-3 py-2 font-semibold">Монитор</th>
                                        <th className="px-3 py-2 font-semibold">Мышка</th>
                                        <th className="px-3 py-2 font-semibold">Клавиатура</th>
                                        <th className="px-3 py-2 font-semibold">Процессор</th>
                                        <th className="px-3 py-2 font-semibold">Видеокарта</th>
                                        <th className="px-3 py-2 font-semibold">Оперативка</th>
                                        <th className="px-3 py-2 font-semibold">Кресло</th>
                                        <th className="px-3 py-2 font-semibold">Наушники</th>
                                        <th className="px-3 py-2 font-semibold">Статус</th>
                                        <th className="px-3 py-2 font-semibold">Создана</th>
                                        <th className="px-3 py-2 font-semibold">Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {zones.map((zone) => (
                                        <tr
                                            key={zone.id}
                                            className="border-b border-sidebar-border/50 dark:border-sidebar-border/60"
                                        >
                                            <td className="px-3 py-2">{zone.id}</td>
                                            <td className="px-3 py-2 font-medium">{zone.name}</td>
                                            <td className="px-3 py-2">{zone.price_per_hour} KZT</td>
                                            <td className="px-3 py-2">{zone.monitor || '-'}</td>
                                            <td className="px-3 py-2">{zone.mouse || '-'}</td>
                                            <td className="px-3 py-2">{zone.keyboard || '-'}</td>
                                            <td className="px-3 py-2">{zone.processor || '-'}</td>
                                            <td className="px-3 py-2">{zone.video_card || '-'}</td>
                                            <td className="px-3 py-2">{zone.ram || '-'}</td>
                                            <td className="px-3 py-2">{zone.chair || '-'}</td>
                                            <td className="px-3 py-2">{zone.headphones || '-'}</td>
                                            <td className="px-3 py-2">{zone.status}</td>
                                            <td className="px-3 py-2">
                                                {zone.created_at
                                                    ? new Date(zone.created_at).toLocaleDateString('ru-RU')
                                                    : '-'}
                                            </td>
                                            <td className="px-3 py-2">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => openEditDialog(zone)}
                                                    >
                                                        Редактировать
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => handleDeleteZone(zone)}
                                                    >
                                                        Удалить
                                                    </Button>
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

ZonesSettingsPage.layout = {
    breadcrumbs: [
        {
            title: 'Зоны',
            href: '/settings/zones',
        },
    ],
};
