import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, FolderPlus, Package } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Category = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    category_id: number | null;
    category: string;
    image_url: string | null;
    quantity: number;
    price: string;
    purchase_price: string;
    description: string | null;
    bonus_type: 'fixed_amount' | 'percentage' | 'no_bonus';
    bonus_value: string | null;
};

type Props = {
    club: Club;
    categories: Category[];
    product: Product;
};

export default function EditProduct({ club, categories, product }: Props) {
    const [bonusType, setBonusType] = useState<string>(product.bonus_type || 'no_bonus');
    return (
        <>
            <Head title={`Изменить: ${product.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <Package className="size-5" />
                            <div>
                                <h1 className="text-lg font-semibold">Изменить товар</h1>
                                <p className="text-sm text-muted-foreground">Клуб: {club.name}</p>
                            </div>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/products" prefetch>
                                <ArrowLeft className="size-4" />
                                К складу
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <Form action={`/products/${product.id}`} method="put" className="grid gap-4 md:grid-cols-2">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Наименование</Label>
                                    <Input id="name" name="name" defaultValue={product.name} required />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <Label htmlFor="category_id">Категория</Label>
                                        <Link href="/product-categories/create" className="text-sm text-primary underline underline-offset-4">
                                            <span className="inline-flex items-center gap-1">
                                                <FolderPlus className="size-4" />
                                                Создать категорию
                                            </span>
                                        </Link>
                                    </div>
                                    <select
                                        id="category_id"
                                        name="category_id"
                                        required
                                        defaultValue={product.category_id ? String(product.category_id) : ''}
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                    >
                                        {categories.length === 0 ? (
                                            <option value="">Сначала создайте категорию</option>
                                        ) : (
                                            categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))
                                        )}
                                    </select>
                                    <InputError message={errors.category_id} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Количество</Label>
                                    <Input id="quantity" name="quantity" type="number" min="0" defaultValue={product.quantity} required />
                                    <InputError message={errors.quantity} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="price">Цена продажи</Label>
                                    <Input id="price" name="price" type="number" min="0" step="0.01" defaultValue={product.price} required />
                                    <InputError message={errors.price} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="purchase_price">Цена закупа</Label>
                                    <Input id="purchase_price" name="purchase_price" type="number" min="0" step="0.01" defaultValue={product.purchase_price} required />
                                    <InputError message={errors.purchase_price} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="image">Новая картинка</Label>
                                    <Input id="image" name="image" type="file" accept="image/*" />
                                    <InputError message={errors.image} />
                                </div>

                                {product.image_url && (
                                    <div className="grid gap-2 md:col-span-2">
                                        <Label>Текущая картинка</Label>
                                        <img src={product.image_url} alt={product.name} className="h-40 w-40 rounded-md object-cover" />
                                    </div>
                                )}

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="description">Описание</Label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={5}
                                        defaultValue={product.description ?? ''}
                                        className="border-input bg-background rounded-md border px-3 py-2 text-sm outline-none"
                                    />
                                    <InputError message={errors.description} />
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
                                            defaultValue={product.bonus_value ?? ''}
                                            placeholder={bonusType === 'percentage' ? 'Введите процент' : 'Введите сумму'}
                                        />
                                        <InputError message={errors.bonus_value} />
                                    </div>
                                )}

                                <div className="md:col-span-2">
                                    <Button type="submit" disabled={processing || categories.length === 0}>
                                        Сохранить товар
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}

EditProduct.layout = {
    breadcrumbs: [
        {
            title: 'Склад',
            href: '/products',
        },
        {
            title: 'Изменить товар',
            href: '#',
        },
    ],
};
