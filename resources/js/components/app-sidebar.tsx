import { Link } from '@inertiajs/react';
import {
    CreditCard,
    FileText,
    Grid3X3,
    LayoutGrid,
    MessageCircle,
    Package,
    Phone,
    Receipt,
    Settings,
    ShoppingCart,
    Users,
    Newspaper,
    Shield,
    Building2,
} from 'lucide-react';
import { usePage } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { SidebarThemeToggle } from '@/components/sidebar-theme-toggle';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Карта клуба',
        href: '/club-map',
        icon: Grid3X3,
    },
    {
        title: 'Касса',
        href: '/cash-register',
        icon: ShoppingCart,
    },
    {
        title: 'Поддержка',
        href: '/support',
        icon: MessageCircle,
    },
    {
        title: 'Новости',
        href: '/news',
        icon: Newspaper,
    },
    {
        title: 'Склад',
        href: '/products',
        icon: Package,
    },
    {
        title: 'Пользователи',
        href: '/users',
        icon: Users,
    },
    {
        title: 'Лог активностей',
        href: '/activity-log',
        icon: FileText,
    },
    {
        title: 'Заказы',
        href: '/orders',
        icon: Receipt,
    },
    {
        title: 'Настройки',
        href: '/settings/club',
        icon: Settings,
    },
];

export function AppSidebar() {
    const page = usePage<{ adminPanel?: { isAdminHost?: boolean }; club?: { name?: string; slug?: string } }>();
    const isAdminHost = page.props.adminPanel?.isAdminHost === true;
    const isClubWorkspace = !isAdminHost;
    const clubName = page.props.club?.name ?? 'Club Workspace';
    const clubSlug = page.props.club?.slug ?? 'club-platform';

    const effectiveMainNavItems: NavItem[] = isAdminHost
        ? [
            {
                title: 'Главное управление',
                href: '/',
                icon: Shield,
            },
            {
                title: 'Управление клубами',
                href: '/clubs',
                icon: Building2,
            },
            {
                title: 'Оплаты',
                href: '/payments',
                icon: CreditCard,
            },
            {
                title: 'Заявки',
                href: '/leads',
                icon: Phone,
            },
            {
                title: 'Логи',
                href: '/logs',
                icon: FileText,
            },
            {
                title: 'Архив товаров',
                href: '/products-archive',
                icon: Package,
            },
        ]
        : mainNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset" className={isClubWorkspace ? 'club-sidebar' : undefined}>
            <SidebarHeader className={isClubWorkspace ? 'club-sidebar-header' : undefined}>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className={isClubWorkspace ? 'club-sidebar-brand' : undefined}>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                {isClubWorkspace && (
                    <>
                        <div className="club-sidebar-badge">
                            CLUB MODE
                        </div>
                        <div className="club-sidebar-meta">
                            <p className="club-sidebar-title">{clubName}</p>
                            <p className="club-sidebar-subtitle">{clubSlug}</p>
                        </div>
                    </>
                )}
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={effectiveMainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {isClubWorkspace && <SidebarSeparator className="club-sidebar-separator" />}
                <SidebarThemeToggle />
                <NavUser variant="sidebar" />
            </SidebarFooter>
        </Sidebar>
    );
}
