import { Head } from '@inertiajs/react';
import { Braces } from 'lucide-react';

type ApiItem = {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    path: string;
    name: string;
    description: string;
    auth: 'auth' | 'auth+verified' | 'public' | 'agent-key' | 'agent-key+user-token';
};

type ApiSection = {
    title: string;
    items: ApiItem[];
};

const sections: ApiSection[] = [
    {
        title: 'Общие страницы',
        items: [
            {
                method: 'GET',
                path: '/',
                name: 'home',
                description: 'Стартовая страница приложения.',
                auth: 'public',
            },
            {
                method: 'GET',
                path: '/dashboard',
                name: 'dashboard',
                description: 'Главный рабочий экран после входа.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/api-docs',
                name: 'api-docs',
                description: 'Эта страница с документацией по API.',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Пользователи',
        items: [
            {
                method: 'GET',
                path: '/users',
                name: 'users.index',
                description: 'Список пользователей текущего клуба.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/users/create',
                name: 'users.create',
                description: 'Форма создания пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/users',
                name: 'users.store',
                description: 'Создать нового пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'PUT',
                path: '/users/{user}',
                name: 'users.update',
                description: 'Обновить данные пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'DELETE',
                path: '/users/{user}',
                name: 'users.destroy',
                description: 'Удалить пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/users/{user}/top-up',
                name: 'users.top-up',
                description: 'Пополнить баланс пользователя.',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Касса',
        items: [
            {
                method: 'GET',
                path: '/cash-register',
                name: 'cash-register.index',
                description: 'Открыть интерфейс кассы.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/cash-register/orders',
                name: 'cash-register.store',
                description: 'Создать заказ в кассе.',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Карта клуба',
        items: [
            {
                method: 'GET',
                path: '/api/agent/club-settings',
                name: 'api.agent.club-settings',
                description: 'Данные настроек текущего клуба для агента: name, currency, billing_priority, agent_key, address, logo_url.',
                auth: 'agent-key',
            },
            {
                method: 'GET',
                path: '/api/agent/news',
                name: 'api.agent.news',
                description: 'Вывод новостей клуба для агента (только чтение): title, content, image_url, created_at.',
                auth: 'agent-key',
            },
            {
                method: 'GET',
                path: '/api/agent/club-map/spots',
                name: 'api.agent.club-map.spots',
                description: 'Список мест club_map_spots для агента: id, Number/pc_number, Hostname/hostname, ip_address, mac_address, zone_name (или Name). Если зоны нет, zone_name=null.',
                auth: 'agent-key',
            },
            {
                method: 'POST',
                path: '/api/agent/auth/login',
                name: 'api.agent.auth.login',
                description: 'Логин пользователя в агенте (email/phone + password). Требует ключ агента клуба (Bearer agent_key или X-Agent-Key) и возвращает user access_token.',
                auth: 'agent-key',
            },
            {
                method: 'GET',
                path: '/api/agent/auth/me',
                name: 'api.agent.auth.me',
                description: 'Проверка текущей сессии пользователя агента. Рекомендуемый формат: X-Agent-Key=agent_key и Authorization: Bearer {user_access_token}. Возвращает профиль пользователя и клуб.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',                path: '/api/agent/balance',
                name: 'api.agent.balance',
                description: 'Получить баланс текущего пользователя в клубе: основной баланс, бонусный баланс, валюта, статус аккаунта.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/tariffs',
                name: 'api.agent.tariffs',
                description: 'Получить список активных тарифов клуба для агента. Поле price - фиксированная стоимость тарифа.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'POST',
                path: '/api/agent/tariffs/purchase',
                name: 'api.agent.tariffs.purchase',
                description: 'Купить тариф через агента. Тело: tariff_id, spot_id(опц.). Списывает баланс и создает неактивированную покупку (pending).',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/tariffs/purchases/pending',
                name: 'api.agent.tariffs.purchases.pending',
                description: 'Список купленных, но еще не активированных тарифов текущего пользователя.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'POST',
                path: '/api/agent/tariffs/purchases/activate',
                name: 'api.agent.tariffs.purchases.activate',
                description: 'Активировать ранее купленный тариф. Тело: purchase_id, spot_id. Зона ПК должна совпадать с зоной тарифа, после активации тариф стартует в сессии ПК.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/sessions/active',
                name: 'api.agent.sessions.active',
                description: 'Активные сессии текущего пользователя. Возвращает spot (номер ПК, hostname), активный тариф с expires_at и started_at сессии.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/transactions/history',
                name: 'api.agent.transactions.history',
                description: 'История транзакций пользователя и агрегаты. Каждая запись содержит type (deposit, tariff_purchase, tariff_activate, shop_purchase), amount, currency, status, created_at. Для магазина дополнительно приходит meta.products с товарами.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/support/summary',
                name: 'api.agent.support.summary',
                description: 'Сводка по чату поддержки пользователя: количество непрочитанных сообщений и последнее сообщение.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/support/messages',
                name: 'api.agent.support.messages',
                description: 'Получить сообщения чата поддержки текущего пользователя. Входящие сообщения автоматически отмечаются как прочитанные.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'POST',
                path: '/api/agent/support/messages',
                name: 'api.agent.support.messages.send',
                description: 'Отправить сообщение в чат поддержки от текущего пользователя. Тело: message.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',
                path: '/api/agent/shop/products',
                name: 'api.agent.shop.products',
                description: 'Список товаров магазина клуба для агента: название, цена, остаток, категория, изображение.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'POST',
                path: '/api/agent/shop/purchase',
                name: 'api.agent.shop.purchase',
                description: 'Покупка товаров через агента с оплатой с баланса пользователя. Тело: items[{product_id, quantity}], опционально spot_id и notes.',
                auth: 'agent-key+user-token',
            },
            {
                method: 'GET',                path: '/api/club-map/spots',
                name: 'api.club-map.spots',
                description: 'JSON для авторизованных: список ПК с текущим статусом, hostname, ip_address, mac_address.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/api/club-map/identify',
                name: 'api.club-map.identify',
                description: 'Идентификация агента по club agent_key. При первом запуске автоматически создает spot по hostname/ip/mac и возвращает assigned_spot.',
                auth: 'agent-key',
            },
            {
                method: 'GET',
                path: '/club-map',
                name: 'club-map.index',
                description: 'Получить схему клуба и состояние мест.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/club-map/spots',
                name: 'club-map.spots.store',
                description: 'Добавить новое место на карту.',
                auth: 'auth+verified',
            },
            {
                method: 'PATCH',
                path: '/club-map/spots/{spot}',
                name: 'club-map.spots.update',
                description: 'Изменить параметры места на карте.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/api/club-map/spots/{spot}/heartbeat',
                name: 'api.club-map.spots.heartbeat',
                description: 'Heartbeat от клиента ПК: подтверждает активную сессию и статус "занят". Требует club agent_key в Bearer token или X-Agent-Key. Поддерживает поля hostname, ip_address, mac_address.',
                auth: 'agent-key',
            },
            {
                method: 'DELETE',
                path: '/club-map/spots/{spot}',
                name: 'club-map.spots.destroy',
                description: 'Удалить место с карты.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/club-map/actions',
                name: 'club-map.actions',
                description: 'Выполнить действие над устройством (вкл/выкл/перезапуск).',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Склад и категории',
        items: [
            {
                method: 'GET',
                path: '/products',
                name: 'products.index',
                description: 'Список товаров клуба.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/products/create',
                name: 'products.create',
                description: 'Форма добавления товара.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/products',
                name: 'products.store',
                description: 'Создать товар.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/products/{product}/edit',
                name: 'products.edit',
                description: 'Форма редактирования товара.',
                auth: 'auth+verified',
            },
            {
                method: 'PUT',
                path: '/products/{product}',
                name: 'products.update',
                description: 'Обновить товар.',
                auth: 'auth+verified',
            },
            {
                method: 'DELETE',
                path: '/products/{product}',
                name: 'products.destroy',
                description: 'Удалить товар.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/product-categories/create',
                name: 'product-categories.create',
                description: 'Форма добавления категории товара.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/product-categories',
                name: 'product-categories.store',
                description: 'Создать категорию товара.',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Новости',
        items: [
            {
                method: 'GET',
                path: '/news',
                name: 'news.index',
                description: 'Список новостей клуба.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/news/create',
                name: 'news.create',
                description: 'Форма создания новости.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/news',
                name: 'news.store',
                description: 'Создать новость.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/news/{news}/edit',
                name: 'news.edit',
                description: 'Форма редактирования новости.',
                auth: 'auth+verified',
            },
            {
                method: 'PUT',
                path: '/news/{news}',
                name: 'news.update',
                description: 'Обновить новость.',
                auth: 'auth+verified',
            },
            {
                method: 'DELETE',
                path: '/news/{news}',
                name: 'news.destroy',
                description: 'Удалить новость.',
                auth: 'auth+verified',
            },
        ],
    },
    {
        title: 'Настройки',
        items: [
            {
                method: 'GET',
                path: '/settings/profile',
                name: 'profile.edit',
                description: 'Страница профиля пользователя.',
                auth: 'auth',
            },
            {
                method: 'PATCH',
                path: '/settings/profile',
                name: 'profile.update',
                description: 'Обновить профиль пользователя.',
                auth: 'auth',
            },
            {
                method: 'DELETE',
                path: '/settings/profile',
                name: 'profile.destroy',
                description: 'Удалить учетную запись пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/security',
                name: 'security.edit',
                description: 'Страница безопасности.',
                auth: 'auth+verified',
            },
            {
                method: 'PUT',
                path: '/settings/password',
                name: 'user-password.update',
                description: 'Изменить пароль пользователя.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/appearance',
                name: 'appearance.edit',
                description: 'Настройки внешнего вида интерфейса.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/club',
                name: 'settings.club',
                description: 'Настройки клуба (название, валюта, приоритет биллинга, логотип).',
                auth: 'auth+verified',
            },
            {
                method: 'PATCH',
                path: '/settings/club',
                name: 'settings.club.update',
                description: 'Сохранить изменения настроек клуба.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/loyalty',
                name: 'settings.loyalty',
                description: 'Страница настроек программы лояльности.',
                auth: 'auth+verified',
            },
            {
                method: 'PATCH',
                path: '/settings/loyalty',
                name: 'settings.loyalty.update',
                description: 'Сохранить настройки лояльности.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/zones',
                name: 'settings.zones',
                description: 'Список и управление зонами клуба.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/settings/zones',
                name: 'settings.zones.store',
                description: 'Создать новую зону.',
                auth: 'auth+verified',
            },
            {
                method: 'PATCH',
                path: '/settings/zones/{zone}',
                name: 'settings.zones.update',
                description: 'Обновить параметры зоны.',
                auth: 'auth+verified',
            },
            {
                method: 'DELETE',
                path: '/settings/zones/{zone}',
                name: 'settings.zones.destroy',
                description: 'Удалить зону.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/tariffs',
                name: 'settings.tariffs',
                description: 'Список тарифов.',
                auth: 'auth+verified',
            },
            {
                method: 'GET',
                path: '/settings/tariffs/create',
                name: 'settings.tariffs.create',
                description: 'Форма создания тарифа.',
                auth: 'auth+verified',
            },
            {
                method: 'POST',
                path: '/settings/tariffs',
                name: 'settings.tariffs.store',
                description: 'Сохранить новый тариф.',
                auth: 'auth+verified',
            },
        ],
    },
];

const methodStyle: Record<ApiItem['method'], string> = {
    GET: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    POST: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    PATCH: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    DELETE: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

const authStyle: Record<ApiItem['auth'], string> = {
    public: 'bg-muted text-muted-foreground',
    auth: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    'auth+verified': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    'agent-key': 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    'agent-key+user-token': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
};

const authLabel: Record<ApiItem['auth'], string> = {
    public: 'Public',
    auth: 'Auth',
    'auth+verified': 'Auth + Verified',
    'agent-key': 'Agent Key',
    'agent-key+user-token': 'Agent Key + User Token',
};

export default function ApiDocsPage() {
    return (
        <>
            <Head title="API документация" />

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="flex items-center gap-3">
                        <Braces className="size-5" />
                        <div>
                            <h1 className="text-lg font-semibold">API документация</h1>
                            <p className="text-sm text-muted-foreground">Все текущие маршруты приложения с пояснениями</p>
                        </div>
                    </div>
                </div>

                {sections.map((section) => (
                    <div key={section.title} className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                        <h2 className="mb-4 text-base font-semibold">{section.title}</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[980px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left dark:border-sidebar-border">
                                        <th className="px-3 py-2 font-semibold">Метод</th>
                                        <th className="px-3 py-2 font-semibold">Endpoint</th>
                                        <th className="px-3 py-2 font-semibold">Имя маршрута</th>
                                        <th className="px-3 py-2 font-semibold">Доступ</th>
                                        <th className="px-3 py-2 font-semibold">Описание</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {section.items.map((item) => (
                                        <tr
                                            key={`${section.title}-${item.method}-${item.path}`}
                                            className="border-b border-sidebar-border/50 align-top dark:border-sidebar-border/60"
                                        >
                                            <td className="px-3 py-2">
                                                <span className={`inline-flex rounded px-2 py-1 text-xs font-semibold ${methodStyle[item.method]}`}>
                                                    {item.method}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 font-mono text-xs">{item.path}</td>
                                            <td className="px-3 py-2 font-mono text-xs">{item.name}</td>
                                            <td className="px-3 py-2">
                                                <span className={`inline-flex rounded px-2 py-1 text-xs font-semibold ${authStyle[item.auth]}`}>
                                                    {authLabel[item.auth]}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 text-muted-foreground">{item.description}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

ApiDocsPage.layout = {
    breadcrumbs: [
        {
            title: 'API',
            href: '/api-docs',
        },
    ],
};
