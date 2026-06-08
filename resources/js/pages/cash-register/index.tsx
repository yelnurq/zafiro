import { Head } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Banknote, CreditCard, Minus, Package, Plus, Search, ShoppingCart, Wallet, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import CashShiftManager from '@/components/cash-shift-manager';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

type Category = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
    quantity: number;
    category_id: number | null;
    category: string;
    image_url: string | null;
};

type Customer = {
    id: number;
    name: string;
    phone: string;
    balance: number;
};

type CartItem = {
    product_id: number;
    name: string;
    price: number;
    quantity: number;
    max_quantity: number;
};

type Props = {
    products: Product[];
    categories: Category[];
    customers: Customer[];
    club: { id: number; name: string; slug: string };
    currentShift: {
        id: number;
        cashier: string;
        starting_amount: number;
        closing_amount: number | null;
        status: 'open' | 'closed';
        opened_at: string;
        closed_at: string | null;
    } | null;
};

export default function CashRegisterIndex({ products, categories, customers, club, currentShift }: Props) {
    // ── mode ──
    const [mode, setMode] = useState<'sale' | 'topup'>('sale');

    // ── sale state ──
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [productSearch, setProductSearch] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [customerSearch, setCustomerSearch] = useState('');
    const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'balance' | 'card'>('cash');
    const [processing, setProcessing] = useState(false);
    const [lastSuccess, setLastSuccess] = useState(false);

    // ── top-up state ──
    const [topupCustomer, setTopupCustomer] = useState<Customer | null>(null);
    const [topupCustomerSearch, setTopupCustomerSearch] = useState('');
    const [topupShowDropdown, setTopupShowDropdown] = useState(false);
    const [topupAmount, setTopupAmount] = useState('');
    const [topupMethod, setTopupMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
    const [topupProcessing, setTopupProcessing] = useState(false);
    const [topupSuccess, setTopupSuccess] = useState(false);
    const [isOpenShiftModalOpen, setIsOpenShiftModalOpen] = useState(false);
    const [openShiftAmount, setOpenShiftAmount] = useState('');
    const [openShiftProcessing, setOpenShiftProcessing] = useState(false);

    // ── computed ──
    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const matchesCategory = selectedCategory === null || p.category_id === selectedCategory;
            const matchesSearch =
                productSearch === '' || p.name.toLowerCase().includes(productSearch.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [products, selectedCategory, productSearch]);

    const filteredCustomers = useMemo(() => {
        if (!customerSearch) return customers;
        const q = customerSearch.toLowerCase();
        return customers.filter(
            (c) => c.name.toLowerCase().includes(q) || (c.phone && c.phone.includes(customerSearch)),
        );
    }, [customers, customerSearch]);

    const filteredTopupCustomers = useMemo(() => {
        if (!topupCustomerSearch) return customers;
        const q = topupCustomerSearch.toLowerCase();
        return customers.filter(
            (c) => c.name.toLowerCase().includes(q) || (c.phone && c.phone.includes(topupCustomerSearch)),
        );
    }, [customers, topupCustomerSearch]);

    const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
    const stockTotal = useMemo(() => products.reduce((sum, product) => sum + product.quantity, 0), [products]);
    const lowStockCount = useMemo(() => products.filter((product) => product.quantity <= 3).length, [products]);
    const saleModeActive = mode === 'sale';

    const insufficientBalance =
        paymentMethod === 'balance' && selectedCustomer !== null && selectedCustomer.balance < total;

    // ── sale handlers ──
    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.product_id === product.id);
            if (existing) {
                if (existing.quantity >= existing.max_quantity) return prev;
                return prev.map((i) =>
                    i.product_id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
                );
            }
            return [
                ...prev,
                {
                    product_id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    max_quantity: product.quantity,
                },
            ];
        });
    };

    const changeQty = (productId: number, delta: number) => {
        setCart((prev) =>
            prev.map((i) => {
                if (i.product_id !== productId) return i;
                const newQty = i.quantity + delta;
                if (newQty <= 0 || newQty > i.max_quantity) return i;
                return { ...i, quantity: newQty };
            }),
        );
    };

    const removeFromCart = (productId: number) => {
        setCart((prev) => prev.filter((i) => i.product_id !== productId));
    };

    const handleSubmit = () => {
        if (cart.length === 0 || processing) return;
        if (paymentMethod === 'balance' && !selectedCustomer) return;
        setProcessing(true);
        setLastSuccess(false);
        router.post(
            '/cash-register/orders',
            {
                items: cart.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
                payment_method: paymentMethod,
                customer_id: selectedCustomer?.id ?? null,
            },
            {
                onSuccess: () => {
                    setCart([]);
                    setSelectedCustomer(null);
                    setPaymentMethod('cash');
                    setProcessing(false);
                    setLastSuccess(true);
                    setTimeout(() => setLastSuccess(false), 3000);
                },
                onError: () => setProcessing(false),
            },
        );
    };

    // ── top-up handler ──
    const handleTopup = () => {
        if (!topupCustomer || !topupAmount || Number(topupAmount) <= 0 || topupProcessing) return;
        setTopupProcessing(true);
        setTopupSuccess(false);
        router.post(
            `/users/${topupCustomer.id}/top-up`,
            { amount: topupAmount, method: topupMethod },
            {
                onSuccess: () => {
                    setTopupCustomer(null);
                    setTopupCustomerSearch('');
                    setTopupShowDropdown(false);
                    setTopupAmount('');
                    setTopupProcessing(false);
                    setTopupSuccess(true);
                    setTimeout(() => setTopupSuccess(false), 4000);

                    router.reload({ only: ['customers'] });
                },
                onError: () => setTopupProcessing(false),
            },
        );
    };

    const handleOpenShift = () => {
        if (!openShiftAmount || Number(openShiftAmount) < 0 || openShiftProcessing) return;

        setOpenShiftProcessing(true);
        router.post(
            '/cash-register/shifts/open',
            { starting_amount: openShiftAmount },
            {
                onSuccess: () => {
                    setIsOpenShiftModalOpen(false);
                    setOpenShiftAmount('');
                },
                onFinish: () => setOpenShiftProcessing(false),
            },
        );
    };

    return (
        <>
            <Head title="Касса" />
            <div className="relative flex h-full overflow-hidden flex-col bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(99,102,241,0.14),_transparent_24%),linear-gradient(180deg,_rgba(2,6,23,0.98),_rgba(2,8,23,0.96))] text-foreground">
                {/* Shift Manager */}
                <div className="shrink-0 border-b border-cyan-500/15 bg-slate-950/70 p-4 backdrop-blur">
                    <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-4">
                        <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-slate-950 via-slate-900/75 to-slate-950 px-5 py-4 shadow-[0_24px_80px_-40px_rgba(34,211,238,0.55)]">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">Gaming club cashier</p>
                                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">{club.name} · Касса</h1>
                                    <p className="mt-1 max-w-2xl text-sm text-slate-300">
                                        Продажи, пополнение баланса и смена кассира в одном экране. Акцент на скорость, контраст и игровой клубный стиль.
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
                                        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Товары</p>
                                        <p className="mt-1 text-lg font-semibold text-white">{products.length}</p>
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
                                        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Остатки</p>
                                        <p className="mt-1 text-lg font-semibold text-white">{stockTotal}</p>
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
                                        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Клиенты</p>
                                        <p className="mt-1 text-lg font-semibold text-white">{customers.length}</p>
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
                                        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Низкий запас</p>
                                        <p className="mt-1 text-lg font-semibold text-white">{lowStockCount}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-cyan-500/15 bg-card/70 px-4 py-4 shadow-lg shadow-cyan-950/10 backdrop-blur">
                            <CashShiftManager shift={currentShift ?? undefined} />
                        </div>
                    </div>
                </div>

                {!currentShift ? (
                    <div className="flex flex-1 items-center justify-center p-6">
                        <div className="w-full max-w-2xl rounded-3xl border border-cyan-500/20 bg-slate-950/70 p-8 text-center shadow-[0_40px_120px_-55px_rgba(34,211,238,0.55)] backdrop-blur">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-200">
                                <Wallet className="h-7 w-7" />
                            </div>
                            <h2 className="text-3xl font-semibold tracking-tight text-white">Смена не открыта</h2>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
                                Откройте смену, чтобы запустить кассу, принимать заказы и пополнять баланс игроков.
                            </p>
                            <Button
                                variant="outline"
                                className="mt-6 border-cyan-400/30 bg-cyan-500/10 px-6 text-cyan-100 hover:bg-cyan-500/20"
                                onClick={() => setIsOpenShiftModalOpen(true)}
                            >
                                Открыть смену
                            </Button>
                            <p className="mt-4 text-xs text-slate-400">
                                Укажите стартовую сумму наличности, после чего касса будет готова к работе.
                            </p>
                        </div>

                        <Dialog open={isOpenShiftModalOpen} onOpenChange={setIsOpenShiftModalOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Начальная сумма при открытии смены</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="open-shift-amount">Сумма</Label>
                                        <Input
                                            id="open-shift-amount"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            placeholder="0.00"
                                            value={openShiftAmount}
                                            onChange={(e) => setOpenShiftAmount(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => setIsOpenShiftModalOpen(false)}
                                        >
                                            Отмена
                                        </Button>
                                        <Button
                                            type="button"
                                            onClick={handleOpenShift}
                                            disabled={!openShiftAmount || openShiftProcessing}
                                        >
                                            {openShiftProcessing ? 'Открытие...' : 'Открыть смену'}
                                        </Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                ) : (
                    <div className="mx-auto grid h-full w-full max-w-[1680px] gap-4 p-4 xl:grid-cols-[220px_minmax(0,1fr)_380px]">
                        {/* Categories sidebar */}
                        <aside className="flex flex-col overflow-hidden rounded-3xl border border-cyan-500/15 bg-slate-950/75 shadow-[0_24px_80px_-48px_rgba(34,211,238,0.45)] backdrop-blur">
                            <div className="border-b border-cyan-500/10 px-4 py-4">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Категории</p>
                                <p className="mt-1 text-sm text-slate-300">Быстрый фильтр ассортимента</p>
                            </div>
                            <div className="flex-1 overflow-y-auto p-3">
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className={`mb-2 flex w-full items-center justify-between rounded-2xl border px-3 py-2.5 text-left text-sm font-medium transition-all ${
                                        selectedCategory === null
                                            ? 'border-cyan-400/30 bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.2)]'
                                            : 'border-white/5 bg-white/5 text-slate-200 hover:border-cyan-400/20 hover:bg-cyan-500/10'
                                    }`}
                                >
                                    <span>Все товары</span>
                                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">{products.length}</span>
                                </button>
                                {categories.map((cat) => {
                                    const count = products.filter((product) => product.category_id === cat.id).length;

                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`mb-2 flex w-full items-center justify-between rounded-2xl border px-3 py-2.5 text-left text-sm transition-all ${
                                                selectedCategory === cat.id
                                                    ? 'border-cyan-400/30 bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.2)]'
                                                    : 'border-white/5 bg-white/5 text-slate-200 hover:border-cyan-400/20 hover:bg-cyan-500/10'
                                            }`}
                                        >
                                            <span className="font-medium">{cat.name}</span>
                                            <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">{count}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </aside>

                        {/* Products grid */}
                        <section className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-cyan-500/15 bg-slate-950/55 shadow-[0_24px_80px_-48px_rgba(59,130,246,0.35)] backdrop-blur">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/10 px-4 py-4">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Каталог</p>
                                    <p className="mt-1 text-sm text-slate-300">Нажмите на товар, чтобы добавить в чек</p>
                                </div>
                                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-1">
                                    <button
                                        type="button"
                                        onClick={() => setMode('sale')}
                                        className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                                            saleModeActive
                                                ? 'bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]'
                                                : 'text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                        Продажа
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setMode('topup')}
                                        className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                                            !saleModeActive
                                                ? 'bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]'
                                                : 'text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        <Wallet className="h-4 w-4" />
                                        Пополнение
                                    </button>
                                </div>
                            </div>

                            <div className="border-b border-cyan-500/10 p-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200/60" />
                                    <Input
                                        placeholder="Поиск товаров..."
                                        value={productSearch}
                                        onChange={(e) => setProductSearch(e.target.value)}
                                        className="h-12 border-cyan-400/15 bg-white/5 pl-10 text-foreground placeholder:text-slate-400 focus-visible:ring-cyan-400/30"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4">
                                {filteredProducts.length === 0 ? (
                                    <div className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-dashed border-cyan-400/20 bg-white/5 text-center text-slate-300">
                                        <Package className="mb-3 h-10 w-10 text-cyan-200/40" />
                                        <p className="text-base font-medium text-white">Товары не найдены</p>
                                        <p className="mt-1 text-sm text-slate-400">Попробуйте другой поиск или категорию</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                                        {filteredProducts.map((product) => {
                                            const inCart = cart.find((i) => i.product_id === product.id);
                                            const outOfStock = product.quantity === 0;
                                            return (
                                                <button
                                                    key={product.id}
                                                    onClick={() => !outOfStock && addToCart(product)}
                                                    disabled={outOfStock}
                                                    className={`group overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-28px_rgba(34,211,238,0.65)] ${
                                                        outOfStock
                                                            ? 'cursor-not-allowed border-white/5 bg-white/5 opacity-45'
                                                            : inCart
                                                              ? 'border-cyan-400/35 bg-cyan-500/10 ring-1 ring-cyan-400/35'
                                                              : 'border-white/10 bg-white/5'
                                                    }`}
                                                >
                                                    <div className="relative aspect-square overflow-hidden bg-slate-900">
                                                        {product.image_url ? (
                                                            <img
                                                                src={product.image_url}
                                                                alt={product.name}
                                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.16),_transparent_60%)]">
                                                                <Package className="h-11 w-11 text-cyan-200/30" />
                                                            </div>
                                                        )}
                                                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent" />
                                                        {inCart && (
                                                            <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-500/20 text-xs font-bold text-cyan-100 backdrop-blur">
                                                                {inCart.quantity}
                                                            </span>
                                                        )}
                                                        {outOfStock && (
                                                            <span className="absolute bottom-2 left-2 rounded-full border border-rose-400/20 bg-rose-500/20 px-2 py-1 text-[11px] font-semibold text-rose-100 backdrop-blur">
                                                                Нет в наличии
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="space-y-1.5 p-3">
                                                        <p className="line-clamp-2 text-sm font-medium leading-tight text-white">
                                                            {product.name}
                                                        </p>
                                                        <div className="flex items-center justify-between gap-2">
                                                            <p className="text-base font-semibold text-cyan-200">
                                                                {product.price.toLocaleString('ru-RU')} ₸
                                                            </p>
                                                            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                                                                Остаток {product.quantity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Right panel */}
                        <aside className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-cyan-500/15 bg-slate-950/78 shadow-[0_24px_80px_-48px_rgba(34,211,238,0.55)] backdrop-blur">
                            <div className="flex border-b border-cyan-500/10 bg-white/5 p-1">
                                <button
                                    type="button"
                                    onClick={() => setMode('sale')}
                                    className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium transition-all ${
                                        saleModeActive
                                            ? 'bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]'
                                            : 'text-slate-300 hover:text-white'
                                    }`}
                                >
                                    <ShoppingCart className="h-4 w-4" />
                                    Продажа
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMode('topup')}
                                    className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium transition-all ${
                                        !saleModeActive
                                            ? 'bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]'
                                            : 'text-slate-300 hover:text-white'
                                    }`}
                                >
                                    <Wallet className="h-4 w-4" />
                                    Пополнение
                                </button>
                            </div>

                    {/* ══ TOP-UP PANEL ══ */}
                    {mode === 'topup' && (
                        <div className="flex flex-1 flex-col overflow-y-auto p-4">
                            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                Клиент
                            </p>

                            {topupCustomer ? (
                                <div className="mb-4 flex items-center justify-between rounded-lg bg-muted px-3 py-2.5">
                                    <div>
                                        <p className="text-sm font-medium">{topupCustomer.name}</p>
                                        {topupCustomer.phone && (
                                            <p className="text-xs text-muted-foreground">{topupCustomer.phone}</p>
                                        )}
                                        <p className="mt-0.5 text-xs font-semibold text-primary">
                                            Баланс: {topupCustomer.balance.toLocaleString('ru-RU')} ₸
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setTopupCustomer(null)}
                                        className="ml-2 text-muted-foreground hover:text-foreground"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            ) : (
                                <div className="relative mb-4">
                                    <Input
                                        placeholder="Поиск клиента..."
                                        value={topupCustomerSearch}
                                        onChange={(e) => {
                                            setTopupCustomerSearch(e.target.value);
                                            setTopupShowDropdown(true);
                                        }}
                                        onFocus={() => setTopupShowDropdown(true)}
                                        onBlur={() => setTimeout(() => setTopupShowDropdown(false), 150)}
                                    />
                                    {topupShowDropdown && topupCustomerSearch && (
                                        <div className="absolute z-10 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border bg-card shadow-lg">
                                            {filteredTopupCustomers.length === 0 ? (
                                                <p className="p-3 text-sm text-muted-foreground">Не найдено</p>
                                            ) : (
                                                filteredTopupCustomers.slice(0, 10).map((c) => (
                                                    <button
                                                        key={c.id}
                                                        onMouseDown={() => {
                                                            setTopupCustomer(c);
                                                            setTopupCustomerSearch('');
                                                            setTopupShowDropdown(false);
                                                        }}
                                                        className="w-full px-3 py-2 text-left text-sm hover:bg-muted"
                                                    >
                                                        <span className="font-medium">{c.name}</span>
                                                        {c.phone && (
                                                            <span className="ml-2 text-xs text-muted-foreground">
                                                                {c.phone}
                                                            </span>
                                                        )}
                                                        <span className="block text-xs text-muted-foreground">
                                                            {c.balance.toLocaleString('ru-RU')} ₸
                                                        </span>
                                                    </button>
                                                ))
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Amount */}
                            <div className="space-y-1.5">
                                <Label htmlFor="topup-amount">Сумма пополнения (₸)</Label>
                                <Input
                                    id="topup-amount"
                                    type="number"
                                    min="0.01"
                                    step="1"
                                    placeholder="0"
                                    value={topupAmount}
                                    onChange={(e) => setTopupAmount(e.target.value)}
                                />
                                <div className="flex gap-1.5 pt-0.5">
                                    {[1000, 2000, 5000, 10000].map((amt) => (
                                        <button
                                            key={amt}
                                            onClick={() => setTopupAmount(String(amt))}
                                            className={`flex-1 rounded-md border py-1 text-xs transition-colors hover:bg-muted ${
                                                topupAmount === String(amt)
                                                    ? 'border-primary bg-primary/10 font-medium text-primary'
                                                    : 'border-input'
                                            }`}
                                        >
                                            {amt >= 1000 ? `${amt / 1000}к` : amt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Payment method */}
                            <div className="mt-4 space-y-1.5">
                                <Label>Способ оплаты</Label>
                                <div className="grid grid-cols-3 gap-1.5">
                                    {(
                                        [
                                            { value: 'cash', label: 'Наличные', icon: Banknote },
                                            { value: 'card', label: 'Карта', icon: CreditCard },
                                            { value: 'transfer', label: 'Перевод', icon: Wallet },
                                        ] as const
                                    ).map(({ value, label, icon: Icon }) => (
                                        <button
                                            key={value}
                                            onClick={() => setTopupMethod(value)}
                                            className={`flex flex-col items-center gap-1 rounded-lg border py-2.5 text-xs font-medium transition-colors ${
                                                topupMethod === value
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-input hover:bg-muted'
                                            }`}
                                        >
                                            <Icon className="h-4 w-4" />
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto space-y-3 pt-6">
                                {topupSuccess && (
                                    <div className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
                                        ✓ Баланс успешно пополнен
                                    </div>
                                )}
                                <Button
                                    className="w-full"
                                    size="lg"
                                    onClick={handleTopup}
                                    disabled={
                                        !topupCustomer ||
                                        !topupAmount ||
                                        Number(topupAmount) <= 0 ||
                                        topupProcessing
                                    }
                                >
                                    {topupProcessing
                                        ? 'Обработка...'
                                        : topupAmount && Number(topupAmount) > 0
                                          ? `Пополнить ${Number(topupAmount).toLocaleString('ru-RU')} ₸`
                                          : 'Пополнить'}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* ══ SALE PANEL ══ */}
                    {mode === 'sale' && (
                        <>
                            {/* Customer selector */}
                            <div className="border-b p-4">
                                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                    Клиент
                                </p>
                                {selectedCustomer ? (
                                    <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                                        <div>
                                            <p className="text-sm font-medium">{selectedCustomer.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                Баланс: {selectedCustomer.balance.toLocaleString('ru-RU')} ₸
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setSelectedCustomer(null)}
                                            className="ml-2 text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="relative">
                                        <Input
                                            placeholder="Поиск клиента..."
                                            value={customerSearch}
                                            onChange={(e) => {
                                                setCustomerSearch(e.target.value);
                                                setShowCustomerDropdown(true);
                                            }}
                                            onFocus={() => setShowCustomerDropdown(true)}
                                            onBlur={() => setTimeout(() => setShowCustomerDropdown(false), 150)}
                                        />
                                        {showCustomerDropdown && customerSearch && (
                                            <div className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border bg-card shadow-lg">
                                                {filteredCustomers.length === 0 ? (
                                                    <p className="p-3 text-sm text-muted-foreground">Не найдено</p>
                                                ) : (
                                                    filteredCustomers.slice(0, 10).map((c) => (
                                                        <button
                                                            key={c.id}
                                                            onMouseDown={() => {
                                                                setSelectedCustomer(c);
                                                                setCustomerSearch('');
                                                                setShowCustomerDropdown(false);
                                                            }}
                                                            className="w-full px-3 py-2 text-left text-sm hover:bg-muted"
                                                        >
                                                            <span className="font-medium">{c.name}</span>
                                                            {c.phone && (
                                                                <span className="ml-2 text-xs text-muted-foreground">
                                                                    {c.phone}
                                                                </span>
                                                            )}
                                                            <span className="ml-auto block text-xs text-muted-foreground">
                                                                {c.balance.toLocaleString('ru-RU')} ₸
                                                            </span>
                                                        </button>
                                                    ))
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Cart items */}
                            <div className="flex-1 overflow-y-auto p-4">
                                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                    Товары{' '}
                                    {cart.length > 0 && <span className="text-primary">({cart.length})</span>}
                                </p>

                                {cart.length === 0 ? (
                                    <div className="flex h-32 flex-col items-center justify-center text-muted-foreground">
                                        <ShoppingCart className="mb-2 h-8 w-8 opacity-40" />
                                        <p className="text-sm">Выберите товары</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {cart.map((item) => (
                                            <div key={item.product_id} className="flex items-start gap-2">
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-medium">{item.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {item.price.toLocaleString('ru-RU')} ₸
                                                    </p>
                                                </div>
                                                <div className="flex shrink-0 items-center gap-1">
                                                    <button
                                                        onClick={() =>
                                                            item.quantity === 1
                                                                ? removeFromCart(item.product_id)
                                                                : changeQty(item.product_id, -1)
                                                        }
                                                        className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs hover:bg-muted/80"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <span className="w-6 text-center text-sm">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => changeQty(item.product_id, 1)}
                                                        disabled={item.quantity >= item.max_quantity}
                                                        className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs hover:bg-muted/80 disabled:opacity-40"
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>
                                                <p className="shrink-0 text-sm font-semibold">
                                                    {(item.price * item.quantity).toLocaleString('ru-RU')} ₸
                                                </p>
                                                <button
                                                    onClick={() => removeFromCart(item.product_id)}
                                                    className="text-muted-foreground hover:text-destructive"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Payment + Total */}
                            <div className="space-y-3 border-t p-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-medium">Итого:</span>
                                    <span className="text-xl font-bold">
                                        {total.toLocaleString('ru-RU')} ₸
                                    </span>
                                </div>

                                <div>
                                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                        Способ оплаты
                                    </p>
                                    <div className="grid grid-cols-3 gap-2">
                                        <button
                                            onClick={() => setPaymentMethod('cash')}
                                            className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                                                paymentMethod === 'cash'
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-input hover:bg-muted'
                                            }`}
                                        >
                                            <Banknote className="h-4 w-4" />
                                            Наличные
                                        </button>
                                        <button
                                            onClick={() => setPaymentMethod('card')}
                                            className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                                                paymentMethod === 'card'
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-input hover:bg-muted'
                                            }`}
                                        >
                                            <CreditCard className="h-4 w-4" />
                                            Карта
                                        </button>
                                        <button
                                            onClick={() => setPaymentMethod('balance')}
                                            className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                                                paymentMethod === 'balance'
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-input hover:bg-muted'
                                            }`}
                                        >
                                            <Wallet className="h-4 w-4" />
                                            Баланс
                                        </button>
                                    </div>
                                    {paymentMethod === 'balance' && !selectedCustomer && (
                                        <p className="mt-1 text-xs text-destructive">Выберите клиента</p>
                                    )}
                                    {insufficientBalance && (
                                        <p className="mt-1 text-xs text-destructive">
                                            Недостаточно средств (баланс:{' '}
                                            {selectedCustomer!.balance.toLocaleString('ru-RU')} ₸)
                                        </p>
                                    )}
                                </div>

                                {lastSuccess && (
                                    <div className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
                                        ✓ Продажа успешно проведена
                                    </div>
                                )}

                                <Button
                                    className="w-full"
                                    size="lg"
                                    onClick={handleSubmit}
                                    disabled={
                                        cart.length === 0 ||
                                        processing ||
                                        (paymentMethod === 'balance' &&
                                            (!selectedCustomer || insufficientBalance))
                                    }
                                >
                                    {processing ? 'Обработка...' : 'Провести'}
                                </Button>

                                {cart.length > 0 && (
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        onClick={() => setCart([])}
                                        disabled={processing}
                                    >
                                        Очистить корзину
                                    </Button>
                                )}
                            </div>
                        </>
                    )}
                        </aside>
                    </div>
                )}
            </div>
        </>
    );
}

CashRegisterIndex.layout = {
    breadcrumbs: [{ title: 'Касса', href: '/cash-register' }],
};
