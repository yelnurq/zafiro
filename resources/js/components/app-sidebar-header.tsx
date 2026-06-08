import { usePage } from '@inertiajs/react';
import { ClubShellHeader, ClubShellNotifications, ClubShellQuickActions } from '@/components/club/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { NavUser } from '@/components/nav-user';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const page = usePage<{ adminPanel?: { isAdminHost?: boolean }; club?: { name?: string } }>();
    const isClubWorkspace = page.props.adminPanel?.isAdminHost !== true;
    const title = breadcrumbs[breadcrumbs.length - 1]?.title ?? page.props.club?.name ?? 'Club Platform';

    if (isClubWorkspace) {
        return (
            <div className="sticky top-0 z-30 px-4 pt-4 md:px-5">
                <div className="flex items-start gap-3">
                    <div className="pt-2">
                        <SidebarTrigger className="club-sidebar-trigger" />
                    </div>
                    <ClubShellHeader
                        breadcrumbs={breadcrumbs}
                        title={title}
                        workspace={page.props.club?.name ?? 'Club Workspace'}
                        actions={(
                            <>
                                <ClubShellQuickActions />
                                <ClubShellNotifications />
                                <NavUser variant="topbar" />
                            </>
                        )}
                    />
                </div>
            </div>
        );
    }

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>
        </header>
    );
}
