import { Form, Head, Link } from '@inertiajs/react';
import { FolderPlus, Package, Plus, Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Product = {
    id: number;
    name: string;
    category: string;
    image_url: string | null;
    quantity: number;
    price: string;
    purchase_price: string;
    description: string | null;
    bonus_type: 'fixed_amount' | 'percentage' | 'no_bonus';
    bonus_value: string | null;
    created_at: string | null;
};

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
};

type Props = {
    club: Club;
    products: Product[];
    archive_items: ArchiveItem[];
};

const templateGroups = [
    {
        title: 'Напитки',
        subtitle: 'Газировка, энергетики, вода и соки',
        accent: 'from-cyan-500/20 via-sky-500/15 to-blue-500/10',
        items: [
            {
                name: 'Coca-Cola 0.5',
                category: 'Напитки',
                price: '1200',
                purchase_price: '650',
                description: 'Классическая газировка для игровых сессий.',
                image_url: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Fanta 0.5',
                category: 'Напитки',
                price: '1200',
                purchase_price: '650',
                description: 'Яркий цитрусовый вкус для жарких каток.',
                image_url: 'https://images.unsplash.com/photo-1549395156-2f5e1f41f7c2?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Red Bull',
                category: 'Энергетики',
                price: '1800',
                purchase_price: '1000',
                description: 'Энергетик для долгих ночных сессий.',
                image_url: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Bonaqua 0.5',
                category: 'Напитки',
                price: '800',
                purchase_price: '350',
                description: 'Вода для восстановления между матчами.',
                image_url: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },
    {
        title: 'Фастфуд',
        subtitle: 'Сэндвичи, бургеры и донеры',
        accent: 'from-amber-500/20 via-orange-500/15 to-rose-500/10',
        items: [
            {
                name: 'Чизбургер',
                category: 'Бургеры',
                price: '2200',
                purchase_price: '1100',
                description: 'Сочный бургер для быстрого перекуса между раундами.',
                image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Сэндвич Chicken',
                category: 'Сэндвичи',
                price: '1800',
                purchase_price: '900',
                description: 'Нежный сэндвич с курицей и свежими овощами.',
                image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Донер Classic',
                category: 'Донеры',
                price: '2400',
                purchase_price: '1200',
                description: 'Сытный донер для игроков, которые любят плотный перекус.',
                image_url: 'https://images.unsplash.com/photo-1615719413546-198b25453f85?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Фри XL',
                category: 'Закуски',
                price: '900',
                purchase_price: '450',
                description: 'Хрустящий картофель фри для любого набора.',
                image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },
    {
        title: 'Шаблоны клуба',
        subtitle: 'Быстрый старт для стандартного ассортимента',
        accent: 'from-fuchsia-500/20 via-violet-500/15 to-cyan-500/10',
        items: [
            {
                name: 'Pizza Slice',
                category: 'Пицца',
                price: '1500',
                purchase_price: '750',
                description: 'Готовый шаблон для добавления в фастфуд-меню.',
                image_url: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Iced Tea',
                category: 'Напитки',
                price: '1000',
                purchase_price: '500',
                description: 'Лёгкий напиток для дневных смен.',
                image_url: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Hot Dog',
                category: 'Снэки',
                price: '1300',
                purchase_price: '650',
                description: 'Универсальный игровой клубный снэк.',
                image_url: 'https://images.unsplash.com/photo-1612392061787-3a7b7d7b0f8d?auto=format&fit=crop&w=900&q=80',
            },
            {
                name: 'Chips',
                category: 'Закуски',
                price: '700',
                purchase_price: '300',
                description: 'Быстрый и простой товар для старта ассортимента.',
                image_url: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },
] as const;

function buildQuickCreateUrl(item: { name: string; category: string; price: string; purchase_price: string; description: string; image_url: string }): string {
    const params = new URLSearchParams({
        name: item.name,
        category: item.category,
        price: item.price,
        purchase_price: item.purchase_price,
        description: item.description,
        image_url: item.image_url,
    });

    return `/products/create?${params.toString()}`;
}

export default function ProductsIndex({ club, products, archive_items }: Props) {
    const productCountByCategory = useMemo(() => {
        return products.reduce<Record<string, number>>((accumulator, product) => {
            accumulator[product.category] = (accumulator[product.category] ?? 0) + 1;
            return accumulator;
        }, {});
    }, [products]);

    const totalStock = useMemo(() => products.reduce((sum, product) => sum + product.quantity, 0), [products]);

    const featuredTemplates = useMemo(() => templateGroups.flatMap((group) => group.items), []);

    return (
        <>
            <Head title="Склад товаров" />
            <div className="relative flex h-full flex-1 flex-col gap-4 overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(99,102,241,0.14),_transparent_20%),linear-gradient(180deg,_rgba(2,6,23,0.98),_rgba(2,8,23,0.96))] p-4 text-foreground">
                <div className="overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-slate-950 via-slate-900/75 to-slate-950 px-5 py-5 shadow-[0_24px_80px_-40px_rgba(34,211,238,0.5)] backdrop-blur">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="max-w-3xl">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">Gaming club inventory</p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">Склад товаров · {club.name}</h1>
                            <p className="mt-2 text-sm text-slate-300">
                                Готовые шаблоны напитков, сэндвичей, бургеров, донеров и энергетиков с изображениями — для быстрого наполнения клуба.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Товары</p>
                                <p className="mt-1 text-xl font-semibold text-white">{products.length}</p>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Остатки</p>
                                <p className="mt-1 text-xl font-semibold text-white">{totalStock}</p>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Категории</p>
                                <p className="mt-1 text-xl font-semibold text-white">{Object.keys(productCountByCategory).length}</p>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Шаблоны</p>
                                <p className="mt-1 text-xl font-semibold text-white">{featuredTemplates.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
                    <div className="space-y-4">
                        <div className="overflow-hidden rounded-3xl border border-cyan-500/15 bg-slate-950/72 shadow-[0_24px_80px_-48px_rgba(34,211,238,0.45)] backdrop-blur">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/10 px-4 py-4">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Склад</p>
                                    <p className="mt-1 text-sm text-slate-300">Управляй текущим ассортиментом клуба</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button asChild variant="outline" className="border-cyan-400/20 bg-cyan-500/10 text-cyan-100 hover:bg-cyan-500/20">
                                        <Link href="/product-categories/create" prefetch>
                                            <FolderPlus className="size-4" />
                                            Создать категорию
                                        </Link>
                                    </Button>
                                    <Button asChild className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
                                        <Link href="/products/create" prefetch>
                                            <Plus className="size-4" />
                                            Добавить товар
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            {products.length === 0 ? (
                                <div className="flex min-h-[18rem] items-center justify-center p-8 text-sm text-slate-300">
                                    Товаров пока нет.
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[1100px] border-collapse text-sm">
                                        <thead>
                                            <tr className="border-b border-cyan-500/10 text-left text-slate-300">
                                                <th className="px-4 py-3 font-semibold">Картинка</th>
                                                <th className="px-4 py-3 font-semibold">Наименование</th>
                                                <th className="px-4 py-3 font-semibold">Категория</th>
                                                <th className="px-4 py-3 font-semibold">Количество</th>
                                                <th className="px-4 py-3 font-semibold">Цена</th>
                                                <th className="px-4 py-3 font-semibold">Цена закупа</th>
                                                <th className="px-4 py-3 font-semibold">Тип бонуса</th>
                                                <th className="px-4 py-3 font-semibold">Значение бонуса</th>
                                                <th className="px-4 py-3 font-semibold">Описание</th>
                                                <th className="px-4 py-3 font-semibold">Действия</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id} className="border-b border-white/5 align-top text-slate-100">
                                                    <td className="px-4 py-3">
                                                        {product.image_url ? (
                                                            <img
                                                                src={product.image_url}
                                                                alt={product.name}
                                                                className="h-14 w-14 rounded-xl object-cover ring-1 ring-cyan-400/15"
                                                            />
                                                        ) : (
                                                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-xs text-slate-400">
                                                                Нет
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 font-medium text-white">{product.name}</td>
                                                    <td className="px-4 py-3 text-slate-300">{product.category}</td>
                                                    <td className="px-4 py-3 text-slate-300">{product.quantity}</td>
                                                    <td className="px-4 py-3 text-cyan-200">{product.price} KZT</td>
                                                    <td className="px-4 py-3 text-slate-300">{product.purchase_price} KZT</td>
                                                    <td className="px-4 py-3 text-slate-300">
                                                        <span className="text-sm">
                                                            {product.bonus_type === 'no_bonus' && 'Не применяется'}
                                                            {product.bonus_type === 'fixed_amount' && 'Фиксированная сумма'}
                                                            {product.bonus_type === 'percentage' && 'Процент'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-300">
                                                        {product.bonus_type !== 'no_bonus' && product.bonus_value ? (
                                                            <span className="text-sm">
                                                                {product.bonus_value}
                                                                {product.bonus_type === 'percentage' ? '%' : ' KZT'}
                                                            </span>
                                                        ) : (
                                                            <span className="text-slate-500">-</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-300">
                                                        <span className="line-clamp-3">{product.description ?? '-'}</span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex gap-2">
                                                            <Button asChild size="sm" variant="outline" className="border-cyan-400/20 bg-white/5 text-cyan-100 hover:bg-cyan-500/15">
                                                                <Link href={`/products/${product.id}/edit`} prefetch>
                                                                    Изменить
                                                                </Link>
                                                            </Button>
                                                            <Form
                                                                action={`/products/${product.id}`}
                                                                method="delete"
                                                                onSubmit={(event) => {
                                                                    if (!window.confirm('Удалить товар?')) {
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


                </div>

                <div className="hidden overflow-hidden rounded-3xl border border-cyan-500/15 bg-slate-950/72 shadow-[0_24px_80px_-48px_rgba(34,211,238,0.35)] backdrop-blur">
                    <div className="flex items-center justify-between gap-3 border-b border-cyan-500/10 px-4 py-4">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Архив</p>
                            <h2 className="mt-1 text-lg font-semibold text-white">Архив готовых товаров</h2>
                            <p className="mt-1 text-sm text-slate-300">Выбери шаблон и добавь товар в свой склад.</p>
                        </div>
                        <Button asChild variant="outline" className="border-cyan-400/20 bg-cyan-500/10 text-cyan-100 hover:bg-cyan-500/20">
                            <Link href="/products-archive" prefetch>
                                Перейти в архив
                            </Link>
                        </Button>
                    </div>

                    {archive_items.length === 0 ? (
                        <div className="p-6 text-sm text-slate-300">Архив пока пуст.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1000px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-cyan-500/10 text-left text-slate-300">
                                        <th className="px-4 py-3 font-semibold">Картинка</th>
                                        <th className="px-4 py-3 font-semibold">Наименование</th>
                                        <th className="px-4 py-3 font-semibold">Категория</th>
                                        <th className="px-4 py-3 font-semibold">Цена</th>
                                        <th className="px-4 py-3 font-semibold">Цена закупа</th>
                                        <th className="px-4 py-3 font-semibold">Описание</th>
                                        <th className="px-4 py-3 font-semibold">Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {archive_items.map((item) => (
                                        <tr key={item.id} className="border-b border-white/5 align-top text-slate-100">
                                            <td className="px-4 py-3">
                                                {item.image_url ? (
                                                    <img src={item.image_url} alt={item.name} className="h-14 w-14 rounded-xl object-cover ring-1 ring-cyan-400/15" />
                                                ) : (
                                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-xs text-slate-400">Нет</div>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 font-medium text-white">{item.name}</td>
                                            <td className="px-4 py-3 text-slate-300">{item.category}</td>
                                            <td className="px-4 py-3 text-cyan-200">{item.price} KZT</td>
                                            <td className="px-4 py-3 text-slate-300">{item.purchase_price} KZT</td>
                                            <td className="px-4 py-3 text-slate-300">
                                                <span className="line-clamp-2">{item.description ?? '-'}</span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <Form action={`/products/archive/${item.id}/import`} method="post">
                                                    {({ processing }) => (
                                                        <Button type="submit" size="sm" className="bg-cyan-500 text-slate-950 hover:bg-cyan-400" disabled={processing}>
                                                            Добавить в склад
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

ProductsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Склад',
            href: '/products',
        },
    ],
};
