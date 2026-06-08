import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import type { User } from '@/types';

export function UserInfo({
    user,
    showEmail = false,
    variant = 'sidebar',
}: {
    user: User;
    showEmail?: boolean;
    variant?: 'sidebar' | 'topbar' | 'menu';
}) {
    const getInitials = useInitials();

    const avatarClassName = variant === 'topbar'
        ? 'h-9 w-9 rounded-xl'
        : variant === 'menu'
            ? 'h-10 w-10 rounded-xl'
            : 'h-8 w-8 rounded-xl';

    return (
        <>
            <Avatar className={`${avatarClassName} overflow-hidden`}>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-xl bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                    {getInitials(user.name)}
                </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                {showEmail && (
                    <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                    </span>
                )}
            </div>
        </>
    );
}
