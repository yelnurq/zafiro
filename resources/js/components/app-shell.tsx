import { usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import type { AppVariant } from '@/types';

type Props = {
    children: ReactNode;
    variant?: AppVariant;
};

export function AppShell({ children, variant = 'sidebar' }: Props) {
    const page = usePage<{ sidebarOpen?: boolean; adminPanel?: { isAdminHost?: boolean } }>();
    const isOpen = page.props.sidebarOpen;
    const workspace = page.props.adminPanel?.isAdminHost === true ? 'admin' : 'club';

    useEffect(() => {
        if (workspace !== 'club' || typeof document === 'undefined') {
            return;
        }

        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
    }, [workspace]);

    if (variant === 'header') {
        return (
            <div data-workspace={workspace} className="flex min-h-screen w-full flex-col">{children}</div>
        );
    }

    return <SidebarProvider data-workspace={workspace} defaultOpen={isOpen}>{children}</SidebarProvider>;
}
