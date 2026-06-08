import { Form, Head } from '@inertiajs/react';
import { Archive, Package } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

type ArchiveItem = {
    id: number;
    name: string;
    category: string;
    image_url: string | null;
    price: string;
    purchase_price: string;
    description: string | null;
    bonus_type: 'fixed_amount' | 'percentage' | 'no_bonus';
    bonus_value: string | null;
    status: string;
    created_at: string | null;
};

type Props = {
    items: ArchiveItem[];
};

export default function ProductArchivePage({ items }: Props) {
    const [bonusType, setBonusType] = useState('no_bonus');

    return (
        <>
            <Head title="Архив товаров" />

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex items-center gap-3">
                        <Archive className="size-5" />
                        <div>
                            <h1 className="text-lg font-semibold">Архив готовых товаров</h1>
                            <p className="text-sm text-muted-foreground">
                                Эти шаблоны доступны клубам для быстрого добавления в их склад.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-3 text-base font-semibold">Добавить товар в архив</h2>

                    <Form action="/products-archive" method="post" className="grid gap-4 md:grid-cols-2">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Наименование</Label>
                                    <Input id="name" name="name" required />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="category">Категория</Label>
                                    <Input id="category" name="category" required placeholder="Например, Напитки" />
                                    <InputError message={errors.category} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="price">Цена продажи</Label>
                                    <Input id="price" name="price" type="number" min="0" step="0.01" required />
                                    <InputError message={errors.price} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="purchase_price">Цена закупа</Label>
                                    <Input id="purchase_price" name="purchase_price" type="number" min="0" step="0.01" required />
                                    <InputError message={errors.purchase_price} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="image">Картинка</Label>
                                    <Input id="image" name="image" type="file" accept="image/*" />
                                    <InputError message={errors.image} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="status">Статус</Label>
                                    <select
                                        id="status"
                                        name="status"
                                        defaultValue="active"
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                    >
                                        <option value="active">Активен</option>
                                        <option value="inactive">Скрыт</option>
                                    </select>
                                    <InputError message={errors.status} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="bonus_type">Тип бонуса</Label>
                                    <select
                                        id="bonus_type"
                                        name="bonus_type"
                                        value={bonusType}
                                        onChange={(e) => setBonusType(e.target.value)}
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                    >
                                        <option value="no_bonus">Бонусы не применяются</option>
                                        <option value="fixed_amount">Бонус на фиксированную сумму</option>
                                        <option value="percentage">% от суммы пополнения</option>
                                    </select>
                                    <InputError message={errors.bonus_type} />
                                </div>

                                {bonusType !== 'no_bonus' && (
                                    <div className="grid gap-2">
                                        <Label htmlFor="bonus_value">
                                            {bonusType === 'percentage' ? 'Процент (%)' : 'Сумма бонуса (KZT)'}
                                        </Label>
                                        <Input
                                            id="bonus_value"
                                            name="bonus_value"
                                            type="number"
                                            min="0"
                                            step={bonusType === 'percentage' ? '0.01' : '1'}
                                            max={bonusType === 'percentage' ? '100' : undefined}
                                        />
                                        <InputError message={errors.bonus_value} />
                                    </div>
                                )}

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="description">Описание</Label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={4}
                                        className="border-input bg-background rounded-md border px-3 py-2 text-sm outline-none"
                                    />
                                    <InputError message={errors.description} />
                                </div>

                                <div className="md:col-span-2">
                                    <Button type="submit" disabled={processing}>
                                        Добавить в архив
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    {items.length === 0 ? (
                        <div className="p-6 text-sm text-muted-foreground">Архив пока пуст.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-semibold">Картинка</th>
                                        <th className="px-4 py-3 font-semibold">Наименование</th>
                                        <th className="px-4 py-3 font-semibold">Категория</th>
                                        <th className="px-4 py-3 font-semibold">Цена</th>
                                        <th className="px-4 py-3 font-semibold">Закуп</th>
                                        <th className="px-4 py-3 font-semibold">Статус</th>
                                        <th className="px-4 py-3 font-semibold">Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr key={item.id} className="border-b border-sidebar-border/50 align-top dark:border-sidebar-border/60">
                                            <td className="px-4 py-3">
                                                {item.image_url ? (
                                                    <img src={item.image_url} alt={item.name} className="h-14 w-14 rounded-md object-cover" />
                                                ) : (
                                                    <div className="flex h-14 w-14 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
                                                        Нет
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 font-medium">{item.name}</td>
                                            <td className="px-4 py-3">{item.category}</td>
                                            <td className="px-4 py-3">{item.price} KZT</td>
                                            <td className="px-4 py-3">{item.purchase_price} KZT</td>
                                            <td className="px-4 py-3">{item.status}</td>
                                            <td className="px-4 py-3">
                                                <Form
                                                    action={`/products-archive/${item.id}`}
                                                    method="delete"
                                                    onSubmit={(event) => {
                                                        if (!window.confirm('Удалить товар из архива?')) {
                                                            event.preventDefault();
                                                        }
                                                    }}
                                                >
                                                    {({ processing }) => (
                                                        <Button type="submit" size="sm" variant="destructive" disabled={processing}>
                                                            Удалить
                                                        </Button>
                                                    )}
                                                </Form>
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

ProductArchivePage.layout = {
    breadcrumbs: [
        {
            title: 'Архив товаров',
            href: '/products-archive',
        },
    ],
};
