import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, FolderPlus } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Category = {
    id: number;
    name: string;
};

type Props = {
    club: Club;
    categories: Category[];
};

export default function CreateProductCategory({ club, categories }: Props) {
    return (
        <>
            <Head title="Создать категорию" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <FolderPlus className="size-5" />
                            <div>
                                <h1 className="text-lg font-semibold">Создать категорию</h1>
                                <p className="text-sm text-muted-foreground">Клуб: {club.name}</p>
                            </div>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/products/create" prefetch>
                                <ArrowLeft className="size-4" />
                                К товару
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <Form action="/product-categories" method="post" className="grid gap-4 md:max-w-xl">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Наименование категории</Label>
                                    <Input id="name" name="name" required />
                                    <InputError message={errors.name} />
                                </div>

                                <div>
                                    <Button type="submit" disabled={processing}>
                                        Создать категорию
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="text-base font-semibold">Существующие категории</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {categories.length > 0 ? (
                            categories.map((category) => (
                                <span
                                    key={category.id}
                                    className="rounded-full border border-sidebar-border/70 px-3 py-1 text-sm dark:border-sidebar-border"
                                >
                                    {category.name}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground">Категорий пока нет.</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

CreateProductCategory.layout = {
    breadcrumbs: [
        {
            title: 'Склад',
            href: '/products',
        },
        {
            title: 'Категории',
            href: '/product-categories/create',
        },
    ],
};
