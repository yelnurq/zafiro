import { Link } from '@inertiajs/react';
import { Bell, ReceiptText, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { ClubRealtimeBadge } from '@/components/club/ui';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

export function ClubShellHeader({
    breadcrumbs = [],
    title,
    workspace,
    actions,
}: {
    breadcrumbs?: BreadcrumbItem[];
    title: string;
    workspace?: string;
    actions?: ReactNode;
}) {
    return (
        <header data-slot="club-shell-header" className="club-shell-header">
            <div data-slot="club-shell-header-main" className="club-shell-header-main">
                <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        {workspace ? <span data-slot="club-shell-workspace" className="club-shell-workspace">{workspace}</span> : null}
                        <ClubRealtimeBadge>Realtime</ClubRealtimeBadge>
                    </div>
                    <div className="space-y-1">
                        <h1 data-slot="club-shell-title" className="club-shell-title">{title}</h1>
                        <div data-slot="club-shell-breadcrumbs" className="club-shell-breadcrumbs">
                            <Breadcrumbs breadcrumbs={breadcrumbs} />
                        </div>
                    </div>
                </div>
                {actions ? <div data-slot="club-shell-header-actions" className="club-shell-header-actions">{actions}</div> : null}
            </div>
        </header>
    );
}

export function ClubShellQuickActions({ className }: { className?: string }) {
    return (
        <div data-slot="club-shell-quick-actions" className={cn('club-shell-quick-actions', className)}>
            <Button asChild size="sm" variant="surface">
                <Link href="/cash-register" prefetch>
                    <ReceiptText className="size-4" />
                    Касса
                </Link>
            </Button>
            <Button asChild size="sm" variant="surface" className="hidden sm:inline-flex">
                <Link href="/users" prefetch>
                    <Users className="size-4" />
                    Пользователи
                </Link>
            </Button>
        </div>
    );
}

export function ClubShellNotifications() {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <div data-slot="club-shell-notifications" className="club-shell-notifications" aria-label="Shell notifications status">
                    <Bell className="size-4" />
                    <span data-slot="club-shell-notification-dot" className="club-shell-notification-dot" />
                </div>
            </TooltipTrigger>
            <TooltipContent>
                Live-уведомления выводятся внутри модулей клуба.
            </TooltipContent>
        </Tooltip>
    );
}