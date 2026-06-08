import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

const clubNavGroups = [
    {
        label: 'Control',
        hrefs: ['/', '/dashboard', '/club-map', '/cash-register'],
    },
    {
        label: 'Operations',
        hrefs: ['/support', '/news', '/products', '/users', '/orders', '/activity-log'],
    },
    {
        label: 'Configuration',
        hrefs: ['/settings/club'],
    },
] as const;

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage<{ adminPanel?: { isAdminHost?: boolean } }>();
    const { isCurrentUrl } = useCurrentUrl();
    const [openSection, setOpenSection] = useState<string | null>(null);
    const isClubWorkspace = page.props.adminPanel?.isAdminHost !== true;

    const groupedItems = useMemo(() => {
        if (!isClubWorkspace) {
            return [{ label: 'Platform', items }];
        }

        return clubNavGroups
            .map((group) => ({
                label: group.label,
                items: items.filter((item) => group.hrefs.includes(item.href as string)),
            }))
            .filter((group) => group.items.length > 0);
    }, [isClubWorkspace, items]);

    return (
        <div className="club-nav-groups">
            {groupedItems.map((group) => (
                <SidebarGroup key={group.label} className="px-2 py-0">
                    <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                    <SidebarMenu>
                        {group.items.map((item) => {
                            const hasChildren = Boolean(item.items && item.items.length > 0);
                            const isSectionOpen = openSection === item.title;
                            const isItemActive =
                                isCurrentUrl(item.href)
                                || item.items?.some((subItem) => isCurrentUrl(subItem.href));

                            return (
                                <SidebarMenuItem key={item.title}>
                                    {hasChildren ? (
                                        <SidebarMenuButton
                                            isActive={isItemActive}
                                            tooltip={{ children: item.title }}
                                            onClick={() => {
                                                setOpenSection((current) =>
                                                    current === item.title ? null : item.title,
                                                );
                                            }}
                                        >
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
                                            <ChevronRight
                                                className={`ml-auto size-4 transition-transform ${isSectionOpen ? 'rotate-90' : ''}`}
                                            />
                                        </SidebarMenuButton>
                                    ) : (
                                        <SidebarMenuButton asChild isActive={isItemActive} tooltip={{ children: item.title }}>
                                            <Link href={item.href} prefetch>
                                                {item.icon && <item.icon />}
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    )}

                                    {hasChildren && isSectionOpen && (
                                        <SidebarMenuSub>
                                            {item.items?.map((subItem) => (
                                                <SidebarMenuSubItem key={subItem.title}>
                                                    <SidebarMenuSubButton asChild isActive={isCurrentUrl(subItem.href)}>
                                                        <Link href={subItem.href} prefetch>
                                                            <span>{subItem.title}</span>
                                                        </Link>
                                                    </SidebarMenuSubButton>
                                                </SidebarMenuSubItem>
                                            ))}
                                        </SidebarMenuSub>
                                    )}
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </div>
    );
}
