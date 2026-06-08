import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type ClubTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'realtime';

const toneToBadgeVariant = {
    neutral: 'neutral',
    info: 'info',
    success: 'success',
    warning: 'warning',
    danger: 'danger',
    realtime: 'realtime',
} as const;

export function ClubPageShell({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-page-shell" className={cn('club-page-shell', className)} {...props} />;
}

export function ClubHero({
    className,
    eyebrow,
    title,
    description,
    badges,
    actions,
    children,
    ...props
}: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    eyebrow?: string;
    title: ReactNode;
    description?: ReactNode;
    badges?: ReactNode;
    actions?: ReactNode;
}) {
    return (
        <section data-slot="club-hero" className={cn('club-hero', className)} {...props}>
            <div data-slot="club-hero-content" className="club-hero-content">
                <div className="space-y-3">
                    {(eyebrow || badges) && (
                        <div className="flex flex-wrap items-center gap-2">
                            {eyebrow ? <span data-slot="club-eyebrow" className="club-eyebrow">{eyebrow}</span> : null}
                            {badges}
                        </div>
                    )}
                    <div className="space-y-2">
                        <h1 data-slot="club-hero-title" className="club-hero-title">{title}</h1>
                        {description ? <p data-slot="club-hero-description" className="club-hero-description">{description}</p> : null}
                    </div>
                </div>
                {actions ? <div data-slot="club-hero-actions" className="club-hero-actions">{actions}</div> : null}
            </div>
            {children}
        </section>
    );
}

export function ClubToolbar({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-toolbar" className={cn('club-toolbar', className)} {...props} />;
}

export function ClubWidgetGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-widget-grid" className={cn('club-widget-grid', className)} {...props} />;
}

export function ClubFilterPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <aside data-slot="club-filter-panel" className={cn('club-filter-panel', className)} {...props} />;
}

export function ClubFeed({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-feed" className={cn('club-feed', className)} {...props} />;
}

export function ClubFeedItem({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-feed-item" className={cn('club-feed-item', className)} {...props} />;
}

export function ClubQuickActions({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-quick-actions" className={cn('club-quick-actions', className)} {...props} />;
}

export function ClubQuickAction({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div data-slot="club-quick-action" className={cn('club-quick-action', className)} {...props} />;
}

export function ClubMetricCard({
    className,
    label,
    value,
    hint,
    icon,
    trend,
    footer,
    tone = 'neutral',
    ...props
}: HTMLAttributes<HTMLDivElement> & {
    label: ReactNode;
    value: ReactNode;
    hint?: ReactNode;
    icon?: ReactNode;
    trend?: ReactNode;
    footer?: ReactNode;
    tone?: ClubTone;
}) {
    return (
        <Card data-slot="club-metric-card" data-tone={tone} className={cn('club-metric-card', className)} {...props}>
            <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-3">
                    <p data-slot="club-metric-label" className="club-metric-label">{label}</p>
                    {icon ? <span data-slot="club-metric-icon" className="club-metric-icon">{icon}</span> : null}
                </div>
                <div data-slot="club-metric-value" className="club-metric-value">{value}</div>
                {(hint || trend) ? (
                    <div className="flex items-center justify-between gap-2">
                        {hint ? <p data-slot="club-metric-hint" className="club-metric-hint">{hint}</p> : <span />}
                        {trend ? <div data-slot="club-metric-trend">{trend}</div> : null}
                    </div>
                ) : null}
                {footer ? <div data-slot="club-metric-footer">{footer}</div> : null}
            </CardContent>
        </Card>
    );
}

export function ClubSectionCard({
    className,
    title,
    description,
    action,
    children,
    ...props
}: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    title?: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
}) {
    return (
        <Card data-slot="club-section-card" className={cn('club-section-card', className)} {...props}>
            {(title || description || action) && (
                <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                    <div className="space-y-1">
                        {title ? <CardTitle>{title}</CardTitle> : null}
                        {description ? <CardDescription>{description}</CardDescription> : null}
                    </div>
                    {action ? <div className="shrink-0">{action}</div> : null}
                </CardHeader>
            )}
            <CardContent className="p-0">{children}</CardContent>
        </Card>
    );
}

export function ClubDataTable({
    className,
    toolbar,
    footer,
    stickyHeader = false,
    children,
    ...props
}: HTMLAttributes<HTMLDivElement> & {
    toolbar?: ReactNode;
    footer?: ReactNode;
    stickyHeader?: boolean;
}) {
    return (
        <div data-slot="club-data-table" data-sticky-header={stickyHeader ? 'true' : 'false'} className={cn('club-data-table', className)} {...props}>
            {toolbar ? <div data-slot="club-data-table-toolbar" className="club-data-table-toolbar">{toolbar}</div> : null}
            <div data-slot="club-data-table-scroller" className="club-data-table-scroller">{children}</div>
            {footer ? <div data-slot="club-data-table-footer" className="club-data-table-footer">{footer}</div> : null}
        </div>
    );
}

export function ClubStatusBadge({
    tone = 'neutral',
    className,
    children,
    ...props
}: ComponentProps<typeof Badge> & {
    tone?: ClubTone;
}) {
    return (
        <Badge
            data-slot="club-status-badge"
            variant={toneToBadgeVariant[tone]}
            className={cn('club-status-badge', className)}
            {...props}
        >
            {children}
        </Badge>
    );
}

export function ClubRealtimeBadge({ className, children = 'Live', ...props }: Omit<ComponentProps<typeof ClubStatusBadge>, 'tone'>) {
    return (
        <ClubStatusBadge data-slot="club-realtime-badge" tone="realtime" className={cn('club-realtime-badge', className)} {...props}>
            {children}
        </ClubStatusBadge>
    );
}

export function ClubEmptyState({
    className,
    icon,
    title,
    description,
    action,
    ...props
}: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
}) {
    return (
        <div data-slot="club-empty-state" className={cn('club-empty-state', className)} {...props}>
            {icon ? <div data-slot="club-empty-state-icon" className="club-empty-state-icon">{icon}</div> : null}
            <div className="space-y-2">
                <p data-slot="club-empty-state-title" className="club-empty-state-title">{title}</p>
                {description ? <p data-slot="club-empty-state-description" className="club-empty-state-description">{description}</p> : null}
            </div>
            {action ? <div data-slot="club-empty-state-action">{action}</div> : null}
        </div>
    );
}

export function ClubActionButton({ className, ...props }: ComponentProps<typeof Button>) {
    return <Button variant="surface" data-slot="club-action-button" className={cn('club-action-button', className)} {...props} />;
}

export type { ClubTone };