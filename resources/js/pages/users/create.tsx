import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, UserPlus } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    handlePhoneFocus,
    handlePhoneInput,
    handlePhoneKeyDown,
    handlePhonePaste,
} from '@/lib/phone';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type Props = {
    clubs: Club[];
};

const membershipRoles = ['player', 'vip', 'cashier', 'manager'];

export default function CreateUser({ clubs }: Props) {
    const hasClubs = clubs.length > 0;
    const singleClub = clubs.length === 1 ? clubs[0] : null;

    return (
        <>
            <Head title="Создать пользователя" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <UserPlus className="size-5" />
                            <h1 className="text-lg font-semibold">Создать пользователя</h1>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/users" prefetch>
                                <ArrowLeft className="size-4" />
                                К списку
                            </Link>
                        </Button>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Назначь игрока сразу в один или несколько клубов. Для каждого клуба будет создан отдельный аккаунт баланса.
                    </p>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    {!hasClubs && (
                        <p className="mb-4 text-sm text-red-600 dark:text-red-400">
                            Нет доступных клубов. Сначала добавьте хотя бы один клуб.
                        </p>
                    )}

                    <Form action="/users" method="post" className="grid gap-4 md:grid-cols-2">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Имя</Label>
                                    <Input id="name" name="name" required placeholder="Имя игрока" />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Телефон</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        inputMode="numeric"
                                        defaultValue="+7"
                                        onFocus={handlePhoneFocus}
                                        onInput={handlePhoneInput}
                                        onKeyDown={handlePhoneKeyDown}
                                        onPaste={handlePhonePaste}
                                    />
                                    <InputError message={errors.phone} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email (необязательно)</Label>
                                    <Input id="email" name="email" type="email" placeholder="email@example.com" />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="membership_role">Роль в клубах</Label>
                                    <select
                                        id="membership_role"
                                        name="membership_role"
                                        defaultValue="player"
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                    >
                                        {membershipRoles.map((role) => (
                                            <option key={role} value={role}>
                                                {role}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.membership_role} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="discount">Скидка (%)</Label>
                                    <Input
                                        id="discount"
                                        name="discount"
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        placeholder="0"
                                    />
                                    <InputError message={errors.discount} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password">Пароль</Label>
                                    <Input id="password" name="password" type="password" required minLength={8} />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password_confirmation">Подтверждение пароля</Label>
                                    <Input
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        type="password"
                                        required
                                        minLength={8}
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <p className="mb-2 text-sm font-medium">Клубы</p>
                                    {singleClub ? (
                                        <div className="rounded-md border border-sidebar-border/70 p-3 text-sm dark:border-sidebar-border">
                                            Пользователь будет автоматически привязан к клубу: <span className="font-medium">{singleClub.name}</span>
                                            <input type="hidden" name="club_ids[]" value={String(singleClub.id)} />
                                        </div>
                                    ) : (
                                        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                                            {clubs.map((club) => (
                                                <label
                                                    key={club.id}
                                                    className="flex items-center gap-2 rounded-md border border-sidebar-border/70 p-2 text-sm dark:border-sidebar-border"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        name="club_ids[]"
                                                        value={String(club.id)}
                                                        defaultChecked
                                                        className="h-4 w-4"
                                                    />
                                                    <span>{club.name}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                    <InputError message={errors.club_ids ?? errors['club_ids.0']} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <Button type="submit" disabled={processing || !hasClubs}>
                                        Создать игрока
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

CreateUser.layout = {
    breadcrumbs: [
        {
            title: 'Пользователи',
            href: '/users',
        },
        {
            title: 'Создать пользователя',
            href: '/users/create',
        },
    ],
};
