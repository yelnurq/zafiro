import { Head, Link, useForm } from '@inertiajs/react';
import { Send, UserRound } from 'lucide-react';
import {
    ClubEmptyState,
    ClubFeed,
    ClubFeedItem,
    ClubHero,
    ClubMetricCard,
    ClubPageShell,
    ClubRealtimeBadge,
    ClubSectionCard,
    ClubStatusBadge,
    ClubToolbar,
    ClubWidgetGrid,
} from '@/components/club/ui';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type ChatUser = {
    id: number;
    name: string;
    phone: string | null;
    unread_count: number;
    last_message: string | null;
    last_message_at: string | null;
    is_active: boolean;
};

type ActiveUser = {
    id: number;
    name: string;
    phone: string | null;
};

type ChatMessage = {
    id: number;
    sender_id: number;
    sender_name: string | null;
    message: string;
    created_at: string | null;
    read_at: string | null;
    is_mine: boolean;
};

type Props = {
    club: Club;
    users: ChatUser[];
    activeUser: ActiveUser | null;
    messages: ChatMessage[];
};

export default function SupportIndex({ club, users, activeUser, messages }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        message: '',
    });
    const unreadTotal = users.reduce((sum, user) => sum + user.unread_count, 0);

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!activeUser || data.message.trim().length === 0) {
            return;
        }

        post(`/support/${activeUser.id}/messages`, {
            preserveScroll: true,
            onSuccess: () => reset('message'),
        });
    };

    return (
        <>
            <Head title="Поддержка" />

            <ClubPageShell>
                <ClubHero
                    eyebrow="Support"
                    title={`Поддержка · ${club.name}`}
                    description="Единый операторский чат с пользователями клуба в общей visual system оболочке."
                    badges={<ClubRealtimeBadge>Live chat</ClubRealtimeBadge>}
                >
                    <ClubWidgetGrid className="mt-4 sm:grid-cols-2 xl:grid-cols-4">
                        <ClubMetricCard label="Диалоги" value={users.length} hint="Активные и исторические чаты" />
                        <ClubMetricCard label="Непрочитано" value={unreadTotal} hint="Текущий операторский backlog" tone={unreadTotal > 0 ? 'warning' : 'neutral'} />
                        <ClubMetricCard label="Активный пользователь" value={activeUser?.name ?? 'Не выбран'} hint={activeUser?.phone ?? 'Выберите диалог справа'} />
                        <ClubMetricCard label="Сообщения в окне" value={messages.length} hint="Текущий открытый тред" />
                    </ClubWidgetGrid>
                </ClubHero>

                <div className="grid flex-1 gap-4 md:grid-cols-[320px_minmax(0,1fr)]">
                    <ClubSectionCard title="Пользователи" description="Все обращения и диалоги клуба.">
                        {users.length === 0 ? (
                            <ClubEmptyState title="Нет пользователей для чата" description="Когда игроки начнут писать в поддержку, список появится здесь." />
                        ) : (
                            <ClubFeed className="max-h-[65vh] overflow-y-auto">
                                {users.map((user) => (
                                    <Link key={user.id} href={`/support/${user.id}`} className="block">
                                        <ClubFeedItem className={user.is_active ? 'bg-accent/35' : ''}>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-medium">{user.name}</p>
                                                        <p className="truncate text-xs text-muted-foreground">{user.phone ?? 'Без телефона'}</p>
                                                    </div>
                                                    {user.unread_count > 0 ? (
                                                        <ClubStatusBadge tone="danger">{user.unread_count}</ClubStatusBadge>
                                                    ) : null}
                                                </div>
                                                <p className="mt-1 truncate text-xs text-muted-foreground">{user.last_message ?? 'Нет сообщений'}</p>
                                            </div>
                                        </ClubFeedItem>
                                    </Link>
                                ))}
                            </ClubFeed>
                        )}
                    </ClubSectionCard>

                    <ClubSectionCard
                        className="flex min-h-[65vh] flex-col"
                        title={activeUser ? (
                            <span className="flex items-center gap-2">
                                <UserRound className="h-4 w-4" />
                                {activeUser.name}
                            </span>
                        ) : 'Диалог'}
                        description={activeUser?.phone ?? 'Выберите пользователя для начала диалога'}
                        action={activeUser ? <ClubStatusBadge tone="realtime">Active</ClubStatusBadge> : undefined}
                    >
                        {activeUser === null ? (
                            <ClubEmptyState title="Выберите пользователя" description="Открой активный диалог слева, чтобы увидеть историю и отправить ответ." />
                        ) : (
                            <>
                                <ClubFeed className="flex-1 overflow-y-auto p-4">
                                    {messages.length === 0 ? (
                                        <ClubEmptyState className="min-h-[14rem]" title="Сообщений пока нет" description="Отправь первое сообщение, чтобы начать диалог." />
                                    ) : (
                                        messages.map((message) => (
                                            <div key={message.id} className={`flex ${message.is_mine ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${message.is_mine ? 'bg-primary text-primary-foreground' : 'border border-border/60 bg-accent/20'}`}>
                                                    {!message.is_mine && (
                                                        <p className="mb-1 text-xs opacity-80">{message.sender_name ?? 'Пользователь'}</p>
                                                    )}
                                                    <p className="whitespace-pre-wrap break-words">{message.message}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </ClubFeed>

                                <form onSubmit={submit} className="border-t border-border/60 p-4">
                                    <ClubToolbar className="items-end border-none bg-transparent p-0 shadow-none backdrop-blur-0">
                                        <div className="min-w-0 flex-1 space-y-2">
                                            <Textarea
                                                value={data.message}
                                                onChange={(event) => setData('message', event.currentTarget.value)}
                                                placeholder="Введите сообщение пользователю"
                                                className="min-h-24"
                                            />
                                            {errors.message && (
                                                <p className="text-xs text-destructive">{errors.message}</p>
                                            )}
                                        </div>
                                        <Button type="submit" disabled={processing || data.message.trim().length === 0}>
                                            <Send className="h-4 w-4" />
                                            Отправить
                                        </Button>
                                    </ClubToolbar>
                                </form>
                            </>
                        )}
                    </ClubSectionCard>
                </div>
            </ClubPageShell>
        </>
    );
}

SupportIndex.layout = {
    breadcrumbs: [
        {
            title: 'Поддержка',
            href: '/support',
        },
    ],
};
