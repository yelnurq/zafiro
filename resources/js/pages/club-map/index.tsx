import { Head, router } from '@inertiajs/react';
import { MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { History, Plus, Power, PowerOff, RotateCw, Trash2 } from 'lucide-react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

type Spot = {
    id: number;
    number: number;
    pc_number?: number;
    x: number;
    y: number;
    status: 'free' | 'occupied';
    hostname?: string | null;
    Hostname?: string | null;
    ip_address?: string | null;
    mac_address?: string | null;
    zone_id?: number | null;
    zone_name?: string | null;
    zoneName?: string | null;
    zone?: string | null;
};

type Props = {
    club: {
        id: number;
        name: string;
        slug: string;
    };
    spots: Spot[];
    session_history: SessionHistoryItem[];
    zones: Zone[];
};

type Zone = {
    id: number;
    name: string;
};

type SessionHistoryItem = {
    id: number;
    spot_id: number | null;
    spot_number: number | null;
    action: 'power_on' | 'restart' | 'shutdown';
    performed_by: string | null;
    created_at: string | null;
};

type DragState = {
    id: number;
    offsetX: number;
    offsetY: number;
} | null;

const GRID_SIZE = 50;
const SPOT_WIDTH = GRID_SIZE;
const SPOT_HEIGHT = GRID_SIZE;

export default function ClubMapPage({ club, spots, session_history, zones }: Props) {
    const [items, setItems] = useState<Spot[]>(spots);
    const [dragState, setDragState] = useState<DragState>(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedSpotIds, setSelectedSpotIds] = useState<number[]>([]);
    const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);
    const [editNumber, setEditNumber] = useState<string>('');
    const [editZoneId, setEditZoneId] = useState<string>('');
    const mapRef = useRef<HTMLDivElement | null>(null);

    const occupiedCount = useMemo(
        () => items.filter((item) => item.status === 'occupied').length,
        [items],
    );

    useEffect(() => {
        setItems(spots);
    }, [spots]);

    useEffect(() => {
        const validIds = new Set(spots.map((spot) => spot.id));
        setSelectedSpotIds((prev) => prev.filter((id) => validIds.has(id)));
    }, [spots]);

    useEffect(() => {
        const timer = window.setInterval(() => {
            if (isEditMode || dragState !== null) {
                return;
            }

            reloadSpots();
        }, 10000);

        return () => {
            window.clearInterval(timer);
        };
    }, [isEditMode, dragState]);

    const reloadSpots = () => {
        router.reload({
            only: ['spots', 'session_history'],
        });
    };

    const actionLabel: Record<SessionHistoryItem['action'], string> = {
        power_on: 'Включение',
        restart: 'Перезагрузка',
        shutdown: 'Выключение',
    };

    const filteredHistory = useMemo(
        () => session_history.filter((item) => item.spot_id !== null && selectedSpotIds.includes(item.spot_id)),
        [session_history, selectedSpotIds],
    );

    const selectedSpot = useMemo(() => {
        const selectedSpotId = selectedSpotIds[selectedSpotIds.length - 1];

        if (!selectedSpotId) {
            return null;
        }

        return items.find((item) => item.id === selectedSpotId) ?? null;
    }, [items, selectedSpotIds]);

    const selectedSpotHistory = useMemo(() => {
        if (!selectedSpot) {
            return [];
        }

        return session_history
            .filter((item) => item.spot_id === selectedSpot.id)
            .slice(0, 8);
    }, [selectedSpot, session_history]);

    const selectedSpotZoneLabel = useMemo(() => {
        if (!selectedSpot) {
            return 'Без зоны';
        }

        return selectedSpot.zoneName ?? selectedSpot.zone_name ?? selectedSpot.zone ?? 'Без зоны';
    }, [selectedSpot]);

    const addSpot = () => {
        router.post('/club-map/spots', {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reloadSpots();
            },
        });
    };

    const runPowerAction = (action: 'power_on' | 'restart' | 'shutdown') => {
        if (selectedSpotIds.length === 0) {
            return;
        }

        router.post('/club-map/actions', {
            spot_ids: selectedSpotIds,
            action,
        }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reloadSpots();
            },
        });
    };

    const persistSpot = (id: number, payload: Partial<Pick<Spot, 'x' | 'y' | 'status' | 'number' | 'zone_id'>>) => {
        router.patch(`/club-map/spots/${id}`, payload, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reloadSpots();
            },
        });
    };

    useEffect(() => {
        if (!selectedSpot) {
            setEditNumber('');
            setEditZoneId('');
            return;
        }

        setEditNumber(String(selectedSpot.number));
        setEditZoneId(selectedSpot.zone_id != null ? String(selectedSpot.zone_id) : '');
    }, [selectedSpot]);

    const snapToGrid = (value: number) => Math.round(value / GRID_SIZE) * GRID_SIZE;

    const handleMouseDown = (event: MouseEvent<HTMLButtonElement>, spot: Spot) => {
        if (!mapRef.current || !isEditMode) {
            return;
        }

        const mapRect = mapRef.current.getBoundingClientRect();
        const offsetX = event.clientX - mapRect.left - spot.x;
        const offsetY = event.clientY - mapRect.top - spot.y;

        setDragState({ id: spot.id, offsetX, offsetY });
    };

    const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        if (!dragState || !mapRef.current || !isEditMode) {
            return;
        }

        const mapRect = mapRef.current.getBoundingClientRect();
        const maxX = Math.max(0, Math.floor(mapRect.width - SPOT_WIDTH));
        const maxY = Math.max(0, Math.floor(mapRect.height - SPOT_HEIGHT));

        const rawX = Math.floor(event.clientX - mapRect.left - dragState.offsetX);
        const rawY = Math.floor(event.clientY - mapRect.top - dragState.offsetY);
        const nextX = Math.min(maxX, Math.max(0, snapToGrid(rawX)));
        const nextY = Math.min(maxY, Math.max(0, snapToGrid(rawY)));

        setItems((prev) =>
            prev.map((item) => (item.id === dragState.id ? { ...item, x: nextX, y: nextY } : item)),
        );
    };

    const handleMouseUp = () => {
        if (!dragState) {
            return;
        }

        const item = items.find((spot) => spot.id === dragState.id);
        if (item) {
            persistSpot(item.id, { x: item.x, y: item.y });
        }

        setDragState(null);
    };

    const toggleStatus = (spot: Spot) => {
        const nextStatus = spot.status === 'free' ? 'occupied' : 'free';
        setItems((prev) => prev.map((item) => (item.id === spot.id ? { ...item, status: nextStatus } : item)));
        persistSpot(spot.id, { status: nextStatus });
    };

    const removeSpot = (spot: Spot) => {
        if (!window.confirm(`Удалить место ${spot.number}?`)) {
            return;
        }

        router.delete(`/club-map/spots/${spot.id}`, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reloadSpots();
            },
        });
    };

    const isSpotSelected = (spotId: number) => selectedSpotIds.includes(spotId);

    const handleSpotClick = (event: MouseEvent<HTMLButtonElement>, spotId: number) => {
        setSelectedSpotIds((prev) => {
            return prev.includes(spotId)
                ? prev.filter((id) => id !== spotId)
                : [...prev, spotId];
        });
    };

    const saveSelectedSpotSettings = () => {
        if (!selectedSpot || !isEditMode) {
            return;
        }

        const parsedNumber = Number.parseInt(editNumber, 10);
        if (!Number.isFinite(parsedNumber) || parsedNumber < 1) {
            window.alert('Номер ПК должен быть положительным числом.');
            return;
        }

        const nextZoneId = editZoneId === '' ? null : Number.parseInt(editZoneId, 10);

        setItems((prev) => prev.map((item) => (
            item.id === selectedSpot.id
                ? {
                    ...item,
                    number: parsedNumber,
                    pc_number: parsedNumber,
                    zone_id: nextZoneId,
                    zone_name: zones.find((zone) => zone.id === nextZoneId)?.name ?? null,
                    zoneName: zones.find((zone) => zone.id === nextZoneId)?.name ?? 'Без зоны',
                    zone: zones.find((zone) => zone.id === nextZoneId)?.name ?? 'Без зоны',
                }
                : item
        )));

        persistSpot(selectedSpot.id, {
            number: parsedNumber,
            zone_id: nextZoneId,
        });
    };

    const controlButtonClass = 'h-8 w-8 !cursor-pointer text-muted-foreground transition-all hover:bg-background hover:text-foreground hover:shadow-sm';

    return (
        <>
            <Head title="Карта клуба" />

            <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>История сессии выбранных ПК</DialogTitle>
                    </DialogHeader>

                    {filteredHistory.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Для выбранных ПК пока нет записей.</p>
                    ) : (
                        <div className="max-h-[420px] overflow-y-auto rounded-md border border-sidebar-border/70 dark:border-sidebar-border">
                            <table className="w-full border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 bg-muted/40 text-left dark:border-sidebar-border">
                                        <th className="px-3 py-2 font-medium">ПК</th>
                                        <th className="px-3 py-2 font-medium">Действие</th>
                                        <th className="px-3 py-2 font-medium">Кто</th>
                                        <th className="px-3 py-2 font-medium">Когда</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredHistory.map((item) => (
                                        <tr key={item.id} className="border-b border-sidebar-border/60 dark:border-sidebar-border">
                                            <td className="px-3 py-2">{item.spot_number ?? '-'}</td>
                                            <td className="px-3 py-2">{actionLabel[item.action]}</td>
                                            <td className="px-3 py-2">{item.performed_by ?? '-'}</td>
                                            <td className="px-3 py-2">
                                                {item.created_at ? new Date(item.created_at).toLocaleString('ru-RU') : '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between rounded-xl border border-sidebar-border/70 px-4 py-3 dark:border-sidebar-border">
                    {selectedSpotIds.length > 0 ? (
                        <TooltipProvider>
                            <div className="cursor-pointer flex items-center gap-1 rounded-md border border-sidebar-border/70 bg-muted px-1.5 py-1 dark:border-sidebar-border">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className={controlButtonClass}
                                            onClick={() => runPowerAction('power_on')}
                                        >
                                            <Power className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Включение ПК</TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className={controlButtonClass}
                                            onClick={() => runPowerAction('restart')}
                                        >
                                            <RotateCw className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Перезагрузка ПК</TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className={controlButtonClass}
                                            onClick={() => runPowerAction('shutdown')}
                                        >
                                            <PowerOff className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Выключение ПК</TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className={controlButtonClass}
                                            onClick={() => setIsHistoryDialogOpen(true)}
                                        >
                                            <History className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Открыть историю сессии</TooltipContent>
                                </Tooltip>
                            </div>
                        </TooltipProvider>
                    ) : (
                        <div className="flex items-center gap-3">
                            <h1 className="text-base font-semibold">Карта клуба</h1>
                            <div className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                                {club.name}
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant={isEditMode ? 'default' : 'outline'}
                            className="h-8 px-3"
                            onClick={() => {
                                setIsEditMode((prev) => !prev);
                                setDragState(null);
                            }}
                        >
                            {isEditMode ? 'Завершить редактирование' : 'Редактировать карту'}
                        </Button>
                        <div className="rounded-md border border-sidebar-border/70 bg-muted px-3 py-1 text-sm dark:border-sidebar-border">
                            Занято {occupiedCount}/{items.length}
                        </div>
                        <Button
                            type="button"
                            onClick={addSpot}
                            className="h-8 px-3"
                        >
                            <Plus className="mr-1 h-4 w-4" />
                            Добавить место
                        </Button>
                    </div>
                </div>

                <div className="flex min-h-[75vh] flex-1 flex-col gap-4 lg:flex-row">
                    <div
                        ref={mapRef}
                        className="relative min-h-[75vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 bg-background dark:border-sidebar-border"
                        style={isEditMode ? {
                            backgroundImage: 'linear-gradient(to right, rgb(148 163 184 / 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.18) 1px, transparent 1px)',
                            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                        } : undefined}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onMouseDown={(event) => {
                            if (!isEditMode && event.target === event.currentTarget) {
                                setSelectedSpotIds([]);
                            }
                        }}
                    >
                        {!isEditMode && (
                            <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                        )}

                        {isEditMode && (
                            <div className="pointer-events-none absolute right-3 top-3 rounded-md border border-sidebar-border/70 bg-background/95 px-2 py-1 text-xs text-muted-foreground dark:border-sidebar-border">
                                Drag and drop привязан к сетке {GRID_SIZE}x{GRID_SIZE}
                            </div>
                        )}

                        {items.map((spot) => (
                            <div
                                key={spot.id}
                                className="group absolute h-[50px] w-[50px]"
                                style={{ left: spot.x, top: spot.y }}
                            >
                                <button
                                    type="button"
                                    className={`absolute left-1/2 top-1 h-7 w-12 -translate-x-1/2 rounded-md border text-xs font-medium shadow-sm transition-all duration-150 ${
                                        spot.status === 'occupied'
                                            ? 'border-primary/60 bg-primary/15 text-primary'
                                            : 'border-slate-300 bg-gradient-to-b from-white to-slate-100 text-slate-900 dark:border-sidebar-border dark:from-card dark:to-card dark:text-foreground'
                                    } ${
                                        isSpotSelected(spot.id)
                                            ? 'border-fuchsia-400 ring-2 ring-fuchsia-500/80 ring-offset-1 ring-offset-background shadow-[0_0_14px_rgba(217,70,239,0.35)] dark:ring-offset-card'
                                            : ''
                                    }`}
                                    onMouseDown={(event) => handleMouseDown(event, spot)}
                                    onClick={(event) => handleSpotClick(event, spot.id)}
                                    onDoubleClick={() => toggleStatus(spot)}
                                    title="Двойной клик: занять/освободить. Перетаскивайте мышкой."
                                    style={{ cursor: isEditMode ? 'grab' : 'pointer' }}
                                >
                                    {spot.number}
                                </button>

                                <div className="pointer-events-none absolute left-1/2 top-9 h-[3px] w-4 -translate-x-1/2 rounded-full bg-slate-300 dark:bg-sidebar-border" />

                                {isEditMode && (
                                    <button
                                        type="button"
                                        className="absolute -right-2 -top-2 hidden h-5 w-5 items-center justify-center rounded-full border border-sidebar-border/70 bg-background text-muted-foreground shadow-sm group-hover:flex dark:border-sidebar-border"
                                        onClick={() => removeSpot(spot)}
                                        title="Удалить место"
                                    >
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <aside className="w-full rounded-xl border border-sidebar-border/70 bg-card p-4 dark:border-sidebar-border lg:w-[320px] lg:shrink-0">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Информация о ПК</h2>

                        {selectedSpot ? (
                            <div className="mt-4 space-y-4">
                                <div className="rounded-lg border border-sidebar-border/70 bg-background/50 p-3 dark:border-sidebar-border">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm text-muted-foreground">Место</p>
                                        <p className="text-lg font-semibold">#{selectedSpot.number}</p>
                                    </div>
                                    <div className="mt-2 flex items-center justify-between">
                                        <p className="text-sm text-muted-foreground">Статус</p>
                                        <span className={`rounded px-2 py-0.5 text-xs font-medium ${
                                            selectedSpot.status === 'occupied'
                                                ? 'bg-primary/15 text-primary'
                                                : 'bg-muted text-muted-foreground'
                                        }`}>
                                            {selectedSpot.status === 'occupied' ? 'Занят' : 'Свободен'}
                                        </span>
                                    </div>
                                </div>

                                {isEditMode && (
                                    <div className="rounded-lg border border-sidebar-border/70 bg-background/50 p-3 dark:border-sidebar-border">
                                        <p className="text-sm font-medium">Редактирование ПК</p>

                                        <div className="mt-3 space-y-3">
                                            <label className="block text-xs text-muted-foreground">
                                                Номер ПК
                                                <input
                                                    type="number"
                                                    min={1}
                                                    value={editNumber}
                                                    onChange={(event) => setEditNumber(event.target.value)}
                                                    className="mt-1 h-9 w-full rounded-md border border-sidebar-border/70 bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 dark:border-sidebar-border"
                                                />
                                            </label>

                                            <label className="block text-xs text-muted-foreground">
                                                Зона
                                                <select
                                                    value={editZoneId}
                                                    onChange={(event) => setEditZoneId(event.target.value)}
                                                    className="mt-1 h-9 w-full rounded-md border border-sidebar-border/70 bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 dark:border-sidebar-border"
                                                >
                                                    <option value="">Без зоны</option>
                                                    {zones.map((zone) => (
                                                        <option key={zone.id} value={zone.id}>
                                                            {zone.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </label>

                                            <Button type="button" size="sm" className="w-full" onClick={saveSelectedSpotSettings}>
                                                Сохранить параметры ПК
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-muted-foreground">Зона</span>
                                        <span className="truncate text-right font-medium">{selectedSpotZoneLabel}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-muted-foreground">Hostname</span>
                                        <span className="truncate text-right font-medium">{selectedSpot.hostname ?? selectedSpot.Hostname ?? 'не задан'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-muted-foreground">IP</span>
                                        <span className="truncate text-right font-medium">{selectedSpot.ip_address ?? 'не задан'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-muted-foreground">MAC</span>
                                        <span className="truncate text-right font-medium">{selectedSpot.mac_address ?? 'не задан'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-muted-foreground">Координаты</span>
                                        <span className="font-medium">X: {selectedSpot.x}, Y: {selectedSpot.y}</span>
                                    </div>
                                </div>

                                <div className="rounded-lg border border-sidebar-border/70 p-3 dark:border-sidebar-border">
                                    <p className="text-sm font-medium">Последние действия</p>
                                    {selectedSpotHistory.length === 0 ? (
                                        <p className="mt-2 text-xs text-muted-foreground">Для этого ПК еще нет истории.</p>
                                    ) : (
                                        <div className="mt-2 space-y-2">
                                            {selectedSpotHistory.map((item) => (
                                                <div key={item.id} className="rounded-md bg-muted/50 px-2 py-1 text-xs">
                                                    <p className="font-medium">{actionLabel[item.action]}</p>
                                                    <p className="text-muted-foreground">
                                                        {item.created_at ? new Date(item.created_at).toLocaleString('ru-RU') : '-'}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <p className="mt-4 text-sm text-muted-foreground">Выбери ПК на карте, чтобы увидеть подробную информацию.</p>
                        )}
                    </aside>
                </div>
            </div>
        </>
    );
}

ClubMapPage.layout = {
    breadcrumbs: [
        {
            title: 'Карта клуба',
            href: '/club-map',
        },
    ],
};
