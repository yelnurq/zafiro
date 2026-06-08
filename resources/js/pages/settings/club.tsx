import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Car,
    Coffee,
    Gamepad,
    Gamepad2,
    Megaphone,
    Monitor,
    Plus,
    Popcorn,
    Trophy,
    Users,
    UtensilsCrossed,
    Wifi,
    Wind,
    X,
} from 'lucide-react';

type ClubSettings = {
    id: number;
    name: string;
    slug: string;
    currency: string;
    timezone: string;
    average_price_per_hour: number;
    billing_priority: 'bonus_balance' | 'main_balance';
    allow_bonus_shop_payment: boolean;
    bonus_shop_payment_max_percent: string;
    allow_bonus_tariff_payment: boolean;
    bonus_tariff_payment_max_percent: string;
    auto_logout_after_minutes: number | null;
    agent_key: string;
    address: string;
    contact_phone: string;
    logo_url: string | null;
    gallery_images: Array<{ path: string; url: string }>;
    service_keys: string[];
};

type ServiceArchiveItem = {
    key: string;
    name: string;
    icon: string;
};

type Props = {
    club: ClubSettings;
    service_archive: ServiceArchiveItem[];
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Wifi,
    Gamepad2,
    Gamepad,
    Monitor,
    Popcorn,
    Coffee,
    Megaphone,
    Users,
    Trophy,
    Car,
    Wind,
    UtensilsCrossed,
};

export default function ClubSettingsPage({ club, service_archive }: Props) {
    const [allowBonusShopPayment, setAllowBonusShopPayment] = useState(club.allow_bonus_shop_payment);
    const [allowBonusTariffPayment, setAllowBonusTariffPayment] = useState(club.allow_bonus_tariff_payment);
    const [selectedServiceKeys, setSelectedServiceKeys] = useState<string[]>(club.service_keys ?? []);

    const copyAgentKey = async () => {
        if (!club.agent_key) {
            return;
        }

        await navigator.clipboard.writeText(club.agent_key);
    };

    const addService = (key: string) => {
        setSelectedServiceKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
    };

    const removeService = (key: string) => {
        setSelectedServiceKeys((prev) => prev.filter((serviceKey) => serviceKey !== key));
    };

    const selectedServices = service_archive.filter((item) => selectedServiceKeys.includes(item.key));

    return (
        <>
            <Head title="Настройка клуба" />

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Настройка клуба"
                    description="Основные параметры текущего клуба"
                />

                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <Form action="/settings/club" method="post" className="grid gap-5 md:grid-cols-2">
                        {({ processing, errors }) => (
                            <>
                                <input type="hidden" name="_method" value="patch" />
                                {selectedServiceKeys.map((key) => (
                                    <input key={key} type="hidden" name="services[]" value={key} />
                                ))}

                                <div className="grid gap-2">
                                    <Label htmlFor="name">Название клуба</Label>
                                    <Input id="name" name="name" defaultValue={club.name} required />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="currency">Валюта</Label>
                                    <select
                                        id="currency"
                                        name="currency"
                                        defaultValue={club.currency || 'KZT'}
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                        required
                                    >
                                        <option value="KZT">KZT</option>
                                        <option value="USD">USD</option>
                                        <option value="EUR">EUR</option>
                                        <option value="RUB">RUB</option>
                                    </select>
                                    <InputError message={errors.currency} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="timezone">Часовой пояс клуба</Label>
                                    <select
                                        id="timezone"
                                        name="timezone"
                                        defaultValue={club.timezone || 'Asia/Almaty'}
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                        required
                                    >
                                        <option value="Asia/Almaty">Asia/Almaty (UTC+5)</option>
                                        <option value="Asia/Aqtau">Asia/Aqtau (UTC+5)</option>
                                        <option value="Asia/Aqtobe">Asia/Aqtobe (UTC+5)</option>
                                        <option value="Asia/Atyrau">Asia/Atyrau (UTC+5)</option>
                                        <option value="Asia/Oral">Asia/Oral (UTC+5)</option>
                                        <option value="Asia/Qostanay">Asia/Qostanay (UTC+5)</option>
                                        <option value="Asia/Qyzylorda">Asia/Qyzylorda (UTC+5)</option>
                                        <option value="UTC">UTC</option>
                                    </select>
                                    <InputError message={errors.timezone} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="billing_priority">Приоритет для биллинга</Label>
                                    <select
                                        id="billing_priority"
                                        name="billing_priority"
                                        defaultValue={club.billing_priority || 'bonus_balance'}
                                        className="border-input bg-background h-9 rounded-md border px-3 py-1 text-sm"
                                        required
                                    >
                                        <option value="bonus_balance">Бонусный баланс</option>
                                        <option value="main_balance">Основной баланс</option>
                                    </select>
                                    <InputError message={errors.billing_priority} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <div className="rounded-md border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                                        <input type="hidden" name="allow_bonus_shop_payment" value="0" />
                                        <label className="flex items-start justify-between gap-4" htmlFor="allow_bonus_shop_payment">
                                            <div>
                                                <p className="text-sm font-medium">Разрешить оплату бонусами в магазине</p>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    Если выключено, товары можно оплачивать только основным балансом.
                                                </p>
                                            </div>
                                            <Checkbox
                                                id="allow_bonus_shop_payment"
                                                name="allow_bonus_shop_payment"
                                                value="1"
                                                checked={allowBonusShopPayment}
                                                onCheckedChange={(checked) => setAllowBonusShopPayment(checked === true)}
                                            />
                                        </label>
                                        <InputError className="mt-2" message={errors.allow_bonus_shop_payment} />
                                    </div>
                                </div>

                                {allowBonusShopPayment ? (
                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="bonus_shop_payment_max_percent">Сколько процентов от покупки можно оплатить бонусами?</Label>
                                        <Input
                                            id="bonus_shop_payment_max_percent"
                                            name="bonus_shop_payment_max_percent"
                                            type="number"
                                            min="0"
                                            max="100"
                                            step="0.01"
                                            defaultValue={club.bonus_shop_payment_max_percent || '100'}
                                        />
                                        <InputError message={errors.bonus_shop_payment_max_percent} />
                                    </div>
                                ) : (
                                    <input type="hidden" name="bonus_shop_payment_max_percent" value={club.bonus_shop_payment_max_percent || '100'} />
                                )}

                                <div className="grid gap-2 md:col-span-2">
                                    <div className="rounded-md border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                                        <input type="hidden" name="allow_bonus_tariff_payment" value="0" />
                                        <label className="flex items-start justify-between gap-4" htmlFor="allow_bonus_tariff_payment">
                                            <div>
                                                <p className="text-sm font-medium">Разрешить покупать тариф бонусами</p>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    Если выключено, абонементы оплачиваются только основным балансом.
                                                </p>
                                            </div>
                                            <Checkbox
                                                id="allow_bonus_tariff_payment"
                                                name="allow_bonus_tariff_payment"
                                                value="1"
                                                checked={allowBonusTariffPayment}
                                                onCheckedChange={(checked) => setAllowBonusTariffPayment(checked === true)}
                                            />
                                        </label>
                                        <InputError className="mt-2" message={errors.allow_bonus_tariff_payment} />
                                    </div>
                                </div>

                                {allowBonusTariffPayment ? (
                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="bonus_tariff_payment_max_percent">Сколько процентов от покупки тарифа можно оплатить бонусами?</Label>
                                        <Input
                                            id="bonus_tariff_payment_max_percent"
                                            name="bonus_tariff_payment_max_percent"
                                            type="number"
                                            min="0"
                                            max="100"
                                            step="0.01"
                                            defaultValue={club.bonus_tariff_payment_max_percent || '100'}
                                        />
                                        <InputError message={errors.bonus_tariff_payment_max_percent} />
                                    </div>
                                ) : (
                                    <input type="hidden" name="bonus_tariff_payment_max_percent" value={club.bonus_tariff_payment_max_percent || '100'} />
                                )}

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="auto_logout_after_minutes">Автоматически выходить из аккаунта при отсутствии активной сессии через: (минут)</Label>
                                    <Input
                                        id="auto_logout_after_minutes"
                                        name="auto_logout_after_minutes"
                                        type="number"
                                        min="0"
                                        max="10080"
                                        step="1"
                                        defaultValue={club.auto_logout_after_minutes ?? ''}
                                        placeholder="Не выходить"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        0 — выходить сразу, оставьте пустым чтобы не выходить автоматически.
                                    </p>
                                    <InputError message={errors.auto_logout_after_minutes} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <Label htmlFor="agent_key">Agent Key клуба</Label>
                                        <Button type="button" variant="outline" size="sm" onClick={copyAgentKey}>
                                            Копировать
                                        </Button>
                                    </div>
                                    <Input
                                        id="agent_key"
                                        value={club.agent_key}
                                        readOnly
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Этот ключ нельзя изменить в панели. Его можно только скопировать для установки WPF-агента.
                                    </p>
                                    <InputError message={errors.agent_key} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="address">Адрес</Label>
                                    <Input
                                        id="address"
                                        defaultValue={club.address}
                                        readOnly
                                        disabled
                                        className="cursor-not-allowed opacity-70"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Адрес задается администратором и не редактируется в этом разделе.
                                    </p>
                                </div>

                                <div className="md:col-span-2">
                                    <h3 className="text-base font-semibold">Данные клуба</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Телефон для связи, галерея клуба и подключенные услуги.
                                    </p>
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="contact_phone">Номер телефона для связи</Label>
                                    <Input
                                        id="contact_phone"
                                        name="contact_phone"
                                        defaultValue={club.contact_phone}
                                        placeholder="Например: +7 777 123 45 67"
                                    />
                                    <InputError message={errors.contact_phone} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="average_price_per_hour">Средняя цена за час</Label>
                                    <Input
                                        id="average_price_per_hour"
                                        value={`${club.average_price_per_hour.toFixed(2)} KZT`}
                                        readOnly
                                        disabled
                                        className="cursor-not-allowed opacity-70"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Рассчитывается автоматически по активным зонам клуба.
                                    </p>
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="logo">Логотип</Label>
                                    {club.logo_url && (
                                        <div className="mb-2 flex items-center gap-4 rounded-md border border-sidebar-border/70 p-3 dark:border-sidebar-border">
                                            <img
                                                src={club.logo_url}
                                                alt="Логотип клуба"
                                                className="h-12 w-12 rounded-md object-cover"
                                            />
                                            <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                                                <input type="checkbox" name="remove_logo" value="1" />
                                                Удалить текущий логотип
                                            </label>
                                        </div>
                                    )}
                                    <Input id="logo" name="logo" type="file" accept="image/*" />
                                    <InputError message={errors.logo} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="gallery_images">Картинки клуба</Label>
                                    {club.gallery_images.length > 0 && (
                                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                            {club.gallery_images.map((image) => (
                                                <div key={image.path} className="rounded-md border border-sidebar-border/70 p-2 dark:border-sidebar-border">
                                                    <img
                                                        src={image.url}
                                                        alt="Картинка клуба"
                                                        className="mb-2 h-28 w-full rounded object-cover"
                                                    />
                                                    <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                                                        <input type="checkbox" name="remove_gallery_images[]" value={image.path} />
                                                        Удалить
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <Input id="gallery_images" name="gallery_images[]" type="file" accept="image/*" multiple />
                                    <p className="text-xs text-muted-foreground">
                                        Можно загружать сразу несколько изображений.
                                    </p>
                                    <InputError message={errors.gallery_images} />
                                </div>

                                <div className="grid gap-3 md:col-span-2">
                                    <Label>Услуги клуба</Label>
                                    {selectedServices.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">Пока услуги не добавлены.</p>
                                    ) : (
                                        <div className="flex flex-wrap gap-2">
                                            {selectedServices.map((service) => {
                                                const Icon = iconMap[service.icon] ?? Monitor;

                                                return (
                                                    <div
                                                        key={service.key}
                                                        className="inline-flex items-center gap-2 rounded-full border border-sidebar-border/70 px-3 py-1.5 text-sm dark:border-sidebar-border"
                                                    >
                                                        <Icon className="h-4 w-4" />
                                                        <span>{service.name}</span>
                                                        <button
                                                            type="button"
                                                            className="text-muted-foreground hover:text-foreground"
                                                            onClick={() => removeService(service.key)}
                                                            aria-label={`Удалить услугу ${service.name}`}
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                <div className="grid gap-3 md:col-span-2">
                                    <Label>Архив услуг</Label>
                                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                        {service_archive.map((service) => {
                                            const Icon = iconMap[service.icon] ?? Monitor;
                                            const isSelected = selectedServiceKeys.includes(service.key);

                                            return (
                                                <div
                                                    key={service.key}
                                                    className="flex items-center justify-between rounded-md border border-sidebar-border/70 px-3 py-2 dark:border-sidebar-border"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <Icon className="h-4 w-4" />
                                                        <span className="text-sm">{service.name}</span>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant={isSelected ? 'secondary' : 'outline'}
                                                        onClick={() => addService(service.key)}
                                                        disabled={isSelected}
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <Button type="submit" disabled={processing}>
                                        Сохранить настройки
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

ClubSettingsPage.layout = {
    breadcrumbs: [
        {
            title: 'Настройка клуба',
            href: '/settings/club',
        },
    ],
};
