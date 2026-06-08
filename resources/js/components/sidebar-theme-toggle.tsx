import { Monitor, Moon, Sun } from 'lucide-react';
import { useAppearance, type Appearance } from '@/hooks/use-appearance';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const appearanceOptions: Array<{
    value: Appearance;
    label: string;
    icon: typeof Sun;
}> = [
    { value: 'light', label: 'Светлая', icon: Sun },
    { value: 'dark', label: 'Тёмная', icon: Moon },
    { value: 'system', label: 'Системная', icon: Monitor },
];

export function SidebarThemeToggle() {
    const { state, isMobile } = useSidebar();
    const { appearance, updateAppearance } = useAppearance();

    if (state === 'collapsed' && !isMobile) {
        const activeOption = appearanceOptions.find((option) => option.value === appearance) ?? appearanceOptions[2];
        const ActiveIcon = activeOption.icon;

        return (
            <SidebarMenu>
                <SidebarMenuItem>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <SidebarMenuButton
                                tooltip="Тема"
                                className="text-sidebar-foreground/80"
                            >
                                <ActiveIcon className="size-4" />
                                <span>Тема</span>
                            </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" side="right" className="min-w-44 rounded-lg">
                            <DropdownMenuRadioGroup value={appearance} onValueChange={(value) => updateAppearance(value as Appearance)}>
                                {appearanceOptions.map(({ value, label, icon: Icon }) => (
                                    <DropdownMenuRadioItem key={value} value={value}>
                                        <Icon className="size-4" />
                                        {label}
                                    </DropdownMenuRadioItem>
                                ))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarMenuItem>
            </SidebarMenu>
        );
    }

    return (
        <div className="px-2 pb-2">
            <div className="mb-2 px-2 text-xs font-medium text-sidebar-foreground/60">
                Тема
            </div>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-sidebar-accent/60 p-1">
                {appearanceOptions.map(({ value, label, icon: Icon }) => (
                    <button
                        key={value}
                        type="button"
                        onClick={() => updateAppearance(value)}
                        className={cn(
                            'flex items-center justify-center rounded-md px-2 py-2 text-sidebar-foreground/70 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                            appearance === value && 'bg-background text-foreground shadow-sm',
                        )}
                        title={label}
                        aria-label={label}
                    >
                        <Icon className="size-4" />
                    </button>
                ))}
            </div>
        </div>
    );
}