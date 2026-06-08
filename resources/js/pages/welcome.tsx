import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowRight, BarChart3, CreditCard, Facebook, Gamepad2, Gift, Instagram, LayoutGrid, Linkedin, Phone, Youtube } from 'lucide-react';
import { login, register } from '@/routes';
import { useEffect, useState, type FormEvent } from 'react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth, flash } = usePage().props as {
        auth: { user?: unknown | null };
        flash?: { success?: string | null; error?: string | null };
    };
    const [menuOpen, setMenuOpen] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [leadSubmitSuccess, setLeadSubmitSuccess] = useState<string | null>(null);
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        club_name: '',
        devices_count: '1',
        owner_name: '',
        club_role: '',
        city: '',
        phone: '',
        email: '',
    });

    const openLeadForm = () => {
        setMenuOpen(false);
        setIsFormOpen(true);
    };

    const closeLeadForm = () => {
        setIsFormOpen(false);
        clearErrors();
        setLeadSubmitSuccess(null);
    };

    const submitLeadForm = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLeadSubmitSuccess(null);

        post('/lead-requests', {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setLeadSubmitSuccess('Заявка отправлена. Мы свяжемся с вами в ближайшее время.');
            },
        });
    };

    useEffect(() => {
        const revealElements = document.querySelectorAll('.z-reveal');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('z-visible');
                    }
                });
            },
            { threshold: 0.14 },
        );

        revealElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isFormOpen) {
            document.body.style.removeProperty('overflow');
            return;
        }

        document.body.style.overflow = 'hidden';
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsFormOpen(false);
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            document.body.style.removeProperty('overflow');
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isFormOpen]);

    return (
        <>
            <Head title="ZAFIRO Club Management" />

            <style>{`
                html {
                    scroll-behavior: smooth;
                }

                @media (prefers-reduced-motion: reduce) {
                    html {
                        scroll-behavior: auto;
                    }
                }

                .z-welcome {
                    --bg: #050505;
                    --panel: rgba(255, 255, 255, 0.06);
                    --panel-2: rgba(255, 255, 255, 0.03);
                    --border: rgba(255, 255, 255, 0.12);
                    --text: #f5f5f7;
                    --muted: #a8a8b3;
                    --pink: #ff006e;
                    --shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
                    --radius: 24px;
                    --container: 1200px;
                    font-family: 'Manrope', 'Segoe UI', sans-serif;
                    color: var(--text);
                    min-height: 100vh;
                    background:
                        radial-gradient(circle at top left, rgba(255, 0, 110, 0.18), transparent 22%),
                        radial-gradient(circle at 85% 12%, rgba(255, 255, 255, 0.07), transparent 16%),
                        radial-gradient(circle at 50% 100%, rgba(255, 0, 110, 0.14), transparent 28%),
                        var(--bg);
                    overflow-x: hidden;
                }

                .z-welcome * {
                    box-sizing: border-box;
                }

                .z-welcome::before {
                    content: '';
                    position: fixed;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
                    background-size: 42px 42px;
                    mask-image: radial-gradient(circle at center, black 55%, transparent 100%);
                    pointer-events: none;
                    opacity: 0.45;
                    z-index: 0;
                }

                .z-wrap {
                    position: relative;
                    z-index: 1;
                }

                .z-container {
                    width: min(var(--container), calc(100% - 32px));
                    margin: 0 auto;
                }

                .z-nav {
                    position: sticky;
                    top: 0;
                    z-index: 50;
                    backdrop-filter: blur(16px);
                    background: rgba(5, 5, 5, 0.6);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                }

                .z-nav-inner {
                    height: 84px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 18px;
                }

                .z-brand {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    font-weight: 800;
                    letter-spacing: 0.08em;
                    color: #fff;
                    text-decoration: none;
                }

                .z-brand-logo {
                    width: 168px;
                    height: 150px;
                    object-fit: contain;
                    filter: drop-shadow(0 10px 20px rgba(255, 0, 110, 0.25));
                    border-radius: 14px;
                }

                .z-brand-text small {
                    display: block;
                    color: var(--muted);
                    font-size: 11px;
                    letter-spacing: 0.22em;
                    margin-top: 2px;
                }

                .z-brand-text {
                    display: none;
                }

                .z-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 26px;
                    color: var(--muted);
                    font-size: 15px;
                }

                .z-nav-links a {
                    color: inherit;
                    text-decoration: none;
                    transition: 0.25s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                }

                .z-nav-links a:hover {
                    color: #fff;
                }

                .z-nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .z-btn {
                    border: 0;
                    outline: 0;
                    cursor: pointer;
                    border-radius: 999px;
                    padding: 14px 22px;
                    font-weight: 700;
                    text-decoration: none;
                    transition: transform 0.2s ease, box-shadow 0.25s ease;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                    gap: 8px;
                }

                .z-btn:hover {
                    transform: translateY(-2px);
                }

                .z-btn-primary {
                    background: linear-gradient(135deg, #ff006e 0%, #ff4fa0 100%);
                    box-shadow: 0 12px 28px rgba(255, 0, 110, 0.35);
                }

                .z-btn-secondary {
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                }

                .z-menu-toggle {
                    display: none;
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: #fff;
                }

                .z-hero {
                    padding: 78px 0 120px;
                }

                .z-hero-grid {
                    display: grid;
                    grid-template-columns: 1.08fr 0.92fr;
                    gap: 32px;
                    align-items: center;
                }

                .z-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 16px;
                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    font-size: 13px;
                    margin-bottom: 20px;
                }

                .z-eyebrow-dot {
                    width: 9px;
                    height: 9px;
                    background: var(--pink);
                    border-radius: 50%;
                    box-shadow: 0 0 18px rgba(255, 0, 110, 0.8);
                }

                .z-hero h1 {
                    font-size: clamp(42px, 7vw, 80px);
                    line-height: 0.98;
                    letter-spacing: -0.04em;
                    margin-bottom: 18px;
                    max-width: 760px;
                }

                .z-hero h1 span {
                    color: var(--pink);
                }

                .z-hero p {
                    color: var(--muted);
                    font-size: 18px;
                    line-height: 1.7;
                    max-width: 640px;
                }

                .z-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 28px;
                }

                .z-stats {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(120px, 1fr));
                    gap: 14px;
                    margin-top: 34px;
                    max-width: 760px;
                }

                .z-stat {
                    padding: 18px;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    box-shadow: var(--shadow);
                }

                .z-stat strong {
                    display: block;
                    font-size: 26px;
                    margin-bottom: 6px;
                }

                .z-stat span {
                    color: var(--muted);
                    font-size: 13px;
                    line-height: 1.5;
                }

                .z-visual {
                    position: relative;
                    min-height: 640px;
                }

                .z-glass {
                    position: absolute;
                    background: linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.03));
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    border-radius: var(--radius);
                    box-shadow: var(--shadow);
                    backdrop-filter: blur(18px);
                }

                .z-dashboard-card {
                    inset: 46px 0 auto 52px;
                    width: min(100%, 540px);
                    padding: 22px;
                }

                .z-topbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 18px;
                }

                .z-title {
                    font-size: 17px;
                    font-weight: 700;
                }

                .z-chip {
                    padding: 9px 12px;
                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.08);
                    font-size: 12px;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                }

                .z-mini-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px;
                    margin-bottom: 18px;
                }

                .z-mini-card {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 18px;
                    padding: 16px;
                }

                .z-mini-card span {
                    color: var(--muted);
                    font-size: 12px;
                }

                .z-mini-card strong {
                    display: block;
                    margin-top: 8px;
                    font-size: 23px;
                }

                .z-chart {
                    height: 170px;
                    border-radius: 18px;
                    background:
                        linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.015)),
                        rgba(0, 0, 0, 0.15);
                    position: relative;
                    overflow: hidden;
                    border: 1px solid rgba(255, 255, 255, 0.06);
                }

                .z-chart-lines {
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
                    background-size: 100% 34px, 52px 100%;
                    opacity: 0.55;
                }

                .z-chart svg {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                }

                .z-agent-card {
                    right: 28px;
                    top: 250px;
                    width: 320px;
                    padding: 20px;
                    -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 42%, rgba(0, 0, 0, 0.24) 58%, transparent 82%);
                    mask-image: linear-gradient(to bottom, #000 0%, #000 42%, rgba(0, 0, 0, 0.24) 78%, transparent 82%);
                }

                .z-lock-screen {
                    position: relative;
                    margin-top: 16px;
                    background: #0b0b0d;
                    border-radius: 22px;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    overflow: hidden;
                    -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 42%, rgba(0, 0, 0, 0.24) 58%, transparent 82%);
                    mask-image: linear-gradient(to bottom, #000 0%, #000 100%, rgba(0, 0, 0, 0.24) 100%, transparent 82%);
                }

                .z-lock-header {
                    height: 48px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 0 16px;
                    background: rgba(255, 255, 255, 0.03);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                }

                .z-lock-header i {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.14);
                    display: block;
                }

                .z-lock-body {
                    padding: 22px;
                }

                .z-lock-logo {
                    width: 170px;
                    margin-bottom: 18px;
                }

                .z-field {
                    margin-top: 12px;
                    height: 48px;
                    border-radius: 14px;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    display: flex;
                    align-items: center;
                    padding: 0 14px;
                    color: #8f8f98;
                    font-size: 14px;
                }

                .z-floating {
                    left: 0;
                    bottom: 24px;
                    width: 240px;
                    padding: 18px;
                    animation: z-float-card 4.5s ease-in-out infinite;
                }

                @keyframes z-float-card {
                    0%,
                    100% {
                        transform: translateY(0);
                    }

                    50% {
                        transform: translateY(-12px);
                    }
                }

                .z-section {
                    padding: 78px 0;
                }

                .z-section-title {
                    display: flex;
                    align-items: end;
                    justify-content: space-between;
                    gap: 18px;
                    margin-bottom: 26px;
                }

                .z-section-title h2 {
                    font-size: clamp(30px, 4.8vw, 54px);
                    line-height: 1;
                    letter-spacing: -0.04em;
                    max-width: 700px;
                    margin: 0;
                }

                .z-section-title p {
                    color: var(--muted);
                    max-width: 520px;
                    line-height: 1.7;
                }

                .z-cards-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 18px;
                }

                .z-feature-card {
                    position: relative;
                    padding: 24px;
                    border-radius: var(--radius);
                    background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.03));
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    min-height: 240px;
                    box-shadow: var(--shadow);
                }

                .z-feature-card h3 {
                    font-size: 21px;
                    margin: 0 0 10px;
                }

                .z-feature-card p {
                    color: var(--muted);
                    line-height: 1.7;
                    font-size: 15px;
                    margin: 0;
                }

                .z-icon-box {
                    width: 52px;
                    height: 52px;
                    border-radius: 16px;
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    display: grid;
                    place-items: center;
                    font-size: 22px;
                    margin-bottom: 18px;
                }

                .z-icon-box svg {
                    width: 24px;
                    height: 24px;
                }

                .z-showcase {
                    display: grid;
                    grid-template-columns: 1.1fr 0.9fr;
                    gap: 18px;
                    margin-top: 24px;
                }

                .z-showcase-large,
                .z-showcase-side {
                    border-radius: 30px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02));
                    box-shadow: var(--shadow);
                }

                .z-showcase-large {
                    padding: 26px;
                }

                .z-showcase-side {
                    padding: 20px;
                    display: grid;
                    gap: 18px;
                }

                .z-table-panel {
                    margin-top: 18px;
                    border-radius: 22px;
                    overflow: hidden;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                }

                .z-table-row {
                    display: grid;
                    grid-template-columns: 1.4fr 1fr 1fr 1fr;
                    gap: 10px;
                    padding: 16px 18px;
                    background: rgba(255, 255, 255, 0.03);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    align-items: center;
                }

                .z-table-row.z-header {
                    font-weight: 700;
                    background: rgba(255, 255, 255, 0.06);
                }

                .z-status {
                    justify-self: start;
                    padding: 8px 12px;
                    border-radius: 999px;
                    background: rgba(255, 0, 110, 0.14);
                    border: 1px solid rgba(255, 0, 110, 0.24);
                    font-size: 12px;
                    font-weight: 700;
                }

                .z-side-card {
                    padding: 18px;
                    border-radius: 22px;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                }

                .z-side-card strong {
                    display: block;
                    font-size: 18px;
                    margin-bottom: 8px;
                }

                .z-side-card p {
                    color: var(--muted);
                    line-height: 1.7;
                    font-size: 14px;
                    margin: 0;
                }

                .z-pricing {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 18px;
                    margin-top: 30px;
                }

                .z-price-card {
                    position: relative;
                    padding: 28px;
                    border-radius: 28px;
                    background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.025));
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: var(--shadow);
                    display: flex;
                    flex-direction: column;
                }

                .z-price-card h3 {
                    margin: 0;
                }

                .z-price-card > p {
                    margin: 12px 0 0;
                    min-height: 76px;
                }

                .z-price-card.z-popular {
                    transform: translateY(-8px);
                    border-color: rgba(255, 0, 110, 0.35);
                    box-shadow: 0 24px 64px rgba(255, 0, 110, 0.16);
                }

                .z-price-badge {
                    position: absolute;
                    right: 18px;
                    top: 18px;
                    font-size: 12px;
                    font-weight: 700;
                    padding: 8px 12px;
                    border-radius: 999px;
                    background: rgba(255, 0, 110, 0.16);
                    border: 1px solid rgba(255, 0, 110, 0.26);
                }

                .z-price {
                    display: flex;
                    align-items: flex-end;
                    gap: 8px;
                    margin: 22px 0;
                }

                .z-price strong {
                    font-size: 52px;
                    line-height: 0.9;
                }

                .z-price span {
                    color: var(--muted);
                    margin-bottom: 8px;
                }

                .z-price-list {
                    display: grid;
                    gap: 12px;
                    margin: 22px 0 28px;
                    flex: 1;
                    align-content: start;
                }

                .z-price-list div {
                    display: flex;
                    gap: 10px;
                    line-height: 1.5;
                    color: #e6e6ea;
                }

                .z-price-list div::before {
                    content: '✓';
                    color: var(--pink);
                    font-weight: 900;
                }

                .z-price-card .z-btn {
                    margin-top: auto;
                }

                .z-cta {
                    position: relative;
                    padding: 34px;
                    border-radius: 34px;
                    background: linear-gradient(135deg, rgba(255, 0, 110, 0.18), rgba(255, 255, 255, 0.06));
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    box-shadow: var(--shadow);
                    margin-top: 24px;
                }

                .z-cta-grid {
                    display: grid;
                    grid-template-columns: 1.1fr 0.9fr;
                    gap: 20px;
                    align-items: center;
                }

                .z-contact-box {
                    padding: 24px;
                    border-radius: 24px;
                    background: rgba(0, 0, 0, 0.2);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .z-contact-item {
                    padding: 16px 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    align-items: center;
                }

                .z-contact-item:last-child {
                    border-bottom: 0;
                }

                .z-modal-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 100;
                    background: rgba(3, 3, 5, 0.76);
                    backdrop-filter: blur(6px);
                    display: grid;
                    place-items: center;
                    padding: 16px;
                }

                .z-modal {
                    position: relative;
                    width: 35%;
                    max-height: min(90vh, 920px);
                    overflow: auto;
                    border-radius: 26px;
                    background: linear-gradient(180deg, #f8f8f9 0%, #efeff1 100%);
                    color: #1a1a1f;
                    padding: 32px;
                    border: 1px solid rgba(255, 255, 255, 0.85);
                    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.42);
                }

                .z-modal h3 {
                    margin: 0 0 24px;
                    font-size: 36px;
                    line-height: 0.95;
                    letter-spacing: -0.03em;
                }

                .z-modal-close {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    width: 38px;
                    height: 38px;
                    border-radius: 999px;
                    border: 1px solid rgba(0, 0, 0, 0.14);
                    background: rgba(255, 255, 255, 0.72);
                    color: #111;
                    font-size: 28px;
                    line-height: 1;
                    cursor: pointer;
                }

                .z-lead-form {
                    display: grid;
                    gap: 16px;
                }

                .z-form-row {
                    display: grid;
                    grid-template-columns: 290px 1fr;
                    gap: 18px;
                    align-items: center;
                }

                .z-form-row label {
                    font-size: 16px;
                    line-height: 1.25;
                    letter-spacing: -0.02em;
                }

                .z-form-row label span {
                    color: #ff006e;
                }

                .z-form-row input,
                .z-form-row select {
                    width: 100%;
                    height: 40px;
                    border-radius: 12px;
                    border: 1px solid rgba(17, 17, 20, 0.38);
                    background: rgba(255, 255, 255, 0.58);
                    padding: 0 16px;
                    font-size: 16px;
                    color: #111;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
                }

                .z-form-row input::placeholder {
                    color: #9c9ca5;
                }

                .z-form-row input:focus,
                .z-form-row select:focus {
                    outline: none;
                    border-color: rgba(255, 0, 110, 0.68);
                    box-shadow: 0 0 0 4px rgba(255, 0, 110, 0.16);
                    background: #fff;
                }

                .z-field-error {
                    grid-column: 2;
                    margin: 4px 0 0;
                    font-size: 12px;
                    color: #ff006e;
                    line-height: 1.4;
                }

                .z-form-success {
                    margin: 0;
                    font-size: 13px;
                    color: #10b981;
                    font-weight: 600;
                    text-align: right;
                }

                .z-form-actions .z-btn:disabled {
                    opacity: 0.65;
                    cursor: not-allowed;
                }

                .z-form-actions {
                    margin-top: 8px;
                    display: flex;
                    justify-content: flex-end;
                }

                .z-footer {
                    position: relative;
                    margin-top: 0;
                    border-top: 0;
                    overflow: hidden;
                }

                .z-footer > .z-container {
                    position: relative;
                    z-index: 1;
                }

                .z-footer-top {
                    padding: 54px 0 34px;
                    display: grid;
                    grid-template-columns: 1.2fr 1fr 1fr 1fr;
                    gap: 28px;
                }

                .z-footer-brand h4,
                .z-footer-col h4,
                .z-footer-news h4 {
                    margin: 0 0 14px;
                    font-size: 32px;
                    letter-spacing: -0.02em;
                    line-height: 1.05;
                }

                .z-footer-brand p,
                .z-footer-news p {
                    color: rgba(255, 255, 255, 0.74);
                    line-height: 1.6;
                    margin: 0;
                    font-size: 16px;
                }

                .z-footer-logos {
                    display: flex;
                    gap: 10px;
                    margin-top: 18px;
                    flex-wrap: wrap;
                }

                .z-logo-badge {
                    width: 46px;
                    height: 46px;
                    border-radius: 50%;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    background: rgba(255, 255, 255, 0.06);
                    color: rgba(255, 255, 255, 0.86);
                    display: grid;
                    place-items: center;
                    font-size: 12px;
                    font-weight: 700;
                }

                .z-footer-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: grid;
                    gap: 12px;
                }

                .z-footer-list a {
                    color: rgba(255, 255, 255, 0.82);
                    text-decoration: none;
                    font-size: 15px;
                    transition: color 0.2s ease;
                }

                .z-footer-list a:hover {
                    color: #fff;
                }

                .z-news-form {
                    display: flex;
                    margin-top: 18px;
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    background: rgba(255, 255, 255, 0.02);
                    border-radius: 0;
                    overflow: hidden;
                }

                .z-news-form input {
                    flex: 1;
                    height: 52px;
                    padding: 0 14px;
                    border: 0;
                    outline: none;
                    background: transparent;
                    color: #fff;
                    font-size: 16px;
                }

                .z-news-form button {
                    width: 62px;
                    border: 0;
                    cursor: pointer;
                    background: #d91f26;
                    color: #fff;
                    display: grid;
                    place-items: center;
                    transition: background-color 0.2s ease;
                }

                .z-news-form button:hover {
                    background: #f02a33;
                }

                .z-footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 18px 0;
                    display: flex;
                    justify-content: space-between;
                    gap: 16px;
                    align-items: center;
                    flex-wrap: wrap;
                    color: rgba(255, 255, 255, 0.56);
                    font-size: 14px;
                }

                .z-socials {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .z-socials a {
                    width: 30px;
                    height: 30px;
                    display: grid;
                    place-items: center;
                    border: 1px solid rgba(255, 255, 255, 0.16);
                    color: rgba(255, 255, 255, 0.82);
                    text-decoration: none;
                    transition: all 0.2s ease;
                }

                .z-socials a:hover {
                    color: #fff;
                    border-color: rgba(255, 255, 255, 0.34);
                    transform: translateY(-1px);
                }

                .z-reveal {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity 0.8s ease, transform 0.8s ease;
                }

                .z-reveal.z-visible {
                    opacity: 1;
                    transform: translateY(0);
                }

                @media (max-width: 1080px) {
                    .z-hero {
                        padding-bottom: 96px;
                    }

                    .z-hero-grid,
                    .z-showcase,
                    .z-cta-grid {
                        grid-template-columns: 1fr;
                    }

                    .z-cards-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }

                    .z-pricing {
                        grid-template-columns: 1fr;
                    }

                    .z-footer-top {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }

                    .z-visual {
                        min-height: 700px;
                    }

                    .z-dashboard-card {
                        inset: 20px auto auto 0;
                        width: calc(100% - 70px);
                    }

                    .z-agent-card {
                        right: 0;
                    }
                }

                @media (max-width: 820px) {
                    .z-nav-links {
                        position: absolute;
                        left: 16px;
                        right: 16px;
                        top: 92px;
                        padding: 18px;
                        border-radius: 24px;
                        background: rgba(12, 12, 14, 0.96);
                        border: 1px solid rgba(255, 255, 255, 0.08);
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 16px;
                        display: none;
                    }

                    .z-nav-links.z-open {
                        display: flex;
                    }

                    .z-nav-actions .z-btn {
                        display: none;
                    }

                    .z-menu-toggle {
                        display: inline-grid;
                        place-items: center;
                    }

                    .z-cards-grid,
                    .z-stats,
                    .z-mini-grid {
                        grid-template-columns: 1fr;
                    }

                    .z-table-row {
                        grid-template-columns: 1fr 1fr;
                    }

                    .z-form-row {
                        grid-template-columns: 1fr;
                        gap: 10px;
                    }

                    .z-form-row label {
                        font-size: 20px;
                    }

                    .z-form-row input,
                    .z-form-row select {
                        font-size: 15px;
                        height: 58px;
                    }
                }

                @media (max-width: 580px) {
                    .z-hero {
                        padding-top: 42px;
                        padding-bottom: 56px;
                    }

                    .z-dashboard-card {
                        width: 100%;
                        inset: 0;
                    }

                    .z-agent-card,
                    .z-floating {
                        position: relative;
                        top: auto;
                        right: auto;
                        left: auto;
                        bottom: auto;
                        width: 100%;
                        margin-top: 18px;
                    }

                    .z-visual {
                        min-height: auto;
                    }

                    .z-cta,
                    .z-showcase-large,
                    .z-showcase-side,
                    .z-feature-card,
                    .z-price-card {
                        padding: 22px;
                    }

                    .z-price-card > p {
                        min-height: auto;
                    }

                    .z-modal {
                        padding: 20px;
                    }

                    .z-footer-top {
                        grid-template-columns: 1fr;
                        padding: 34px 0 22px;
                    }

                    .z-modal h3 {
                        font-size: 28px;
                    }

                    .z-form-row label {
                        font-size: 18px;
                    }
                }
            `}</style>

            <div className="z-welcome">
                <div className="z-wrap">
                    <nav className="z-nav">
                        <div className="z-container z-nav-inner">
                            <a href="#top" className="z-brand">
                                <img className="z-brand-logo" src="/assets/images/Zafiro.png" alt="Zafiro logo" />
                                <div className="z-brand-text">
                                    ZAFIRO
                                    <small>CLUB MANAGEMENT</small>
                                </div>
                            </a>

                            <div className={`z-nav-links ${menuOpen ? 'z-open' : ''}`}>
                                <a href="#features" onClick={() => setMenuOpen(false)}>
                                    <LayoutGrid size={16} />
                                    Возможности
                                </a>
                                <a href="#pricing" onClick={() => setMenuOpen(false)}>
                                    <CreditCard size={16} />
                                    Тарифы
                                </a>
                                <a href="#contacts" onClick={() => setMenuOpen(false)}>
                                    <Phone size={16} />
                                    Контакты
                                </a>
                            </div>

                            <div className="z-nav-actions">
                                    <button type="button" className="z-btn z-btn-primary" onClick={openLeadForm}>
                                        Оставить заявку
                                    </button>
                                <button
                                    className="z-menu-toggle"
                                    type="button"
                                    onClick={() => setMenuOpen((prev) => !prev)}
                                >
                                    ☰
                                </button>
                            </div>
                        </div>
                    </nav>

                    <main id="top">
                        <section className="z-hero">
                            <div className="z-container z-hero-grid">
                                <div className="z-reveal">
                                    <div className="z-eyebrow">
                                        <span className="z-eyebrow-dot" />
                                        SaaS-платформа для компьютерных клубов и киберарен
                                    </div>

                                    <h1>
                                        Управляйте клубом <span>быстро</span>, красиво и без хаоса
                                    </h1>
                                    <p>
                                        ZAFIRO объединяет кассу, смены, тарифы, бронирование, клиентов, бонусы,
                                        отчеты, агента блокировки ПК и мониторинг зала в одной современной системе.
                                    </p>

                                    <div className="z-actions">
                                        <button type="button" className="z-btn z-btn-primary" onClick={openLeadForm}>
                                            <ArrowRight size={16} />
                                            Запросить демо
                                        </button>
                                        <a className="z-btn z-btn-secondary" href="#features">
                                            <LayoutGrid size={16} />
                                            Смотреть возможности
                                        </a>
                                    </div>

                                    <div className="z-stats">
                                        <div className="z-stat">
                                            <strong>24/7</strong>
                                            <span>контроль рабочих мест, сессий и статусов устройств</span>
                                        </div>
                                        <div className="z-stat">
                                            <strong>1 окно</strong>
                                            <span>все операции клуба: касса, тарифы, склад, клиенты и аналитика</span>
                                        </div>
                                        <div className="z-stat">
                                            <strong>∞</strong>
                                            <span>масштабирование сети клубов и единый стандарт управления</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="z-visual z-reveal">
                                    <div className="z-glass z-dashboard-card">
                                        <div className="z-topbar">
                                            <div className="z-title">Операционная панель клуба</div>
                                            <div className="z-chip">Онлайн</div>
                                        </div>

                                        <div className="z-mini-grid">
                                            <div className="z-mini-card">
                                                <span>Активные ПК</span>
                                                <strong>46</strong>
                                            </div>
                                            <div className="z-mini-card">
                                                <span>Открытая смена</span>
                                                <strong>Да</strong>
                                            </div>
                                            <div className="z-mini-card">
                                                <span>Выручка</span>
                                                <strong>482K</strong>
                                            </div>
                                        </div>

                                        <div className="z-chart">
                                            <div className="z-chart-lines" />
                                            <svg viewBox="0 0 600 220" fill="none" aria-hidden="true">
                                                <path
                                                    d="M0 175C56 170 75 132 128 138C182 144 192 186 241 168C286 152 312 70 360 64C401 58 433 112 473 118C519 125 548 66 600 50V220H0V175Z"
                                                    fill="rgba(255,0,110,.18)"
                                                />
                                                <path
                                                    d="M0 175C56 170 75 132 128 138C182 144 192 186 241 168C286 152 312 70 360 64C401 58 433 112 473 118C519 125 548 66 600 50"
                                                    stroke="#ff006e"
                                                    strokeWidth="5"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="z-glass z-agent-card">
                                        <div className="z-topbar">
                                            <div className="z-title">Агент блокировки ПК</div>
                                            <div className="z-chip">WPF Agent</div>
                                        </div>

                                        <div className="z-lock-screen">
                                            <div className="z-lock-header">
                                                <i />
                                                <i />
                                                <i />
                                            </div>
                                            <div className="z-lock-body">
                                                <img className="z-lock-logo" src="/images/zafiro-logo.png" alt="Zafiro logo" />
                                                <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 6 }}>
                                                    Вход в систему
                                                </div>
                                                <div style={{ color: 'var(--muted)', fontSize: 14 }}>
                                                    Телефон и пароль для запуска сессии
                                                </div>
                                                <div className="z-field">+7 (700) 000-00-00</div>
                                                <div className="z-field">••••••••••</div>
                                                <div style={{ marginTop: 16 }}>
                                                    <button type="button" className="z-btn z-btn-primary" style={{ width: '100%' }}>
                                                        Разблокировать ПК
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="z-glass z-floating">
                                        <div className="z-topbar" style={{ marginBottom: 12 }}>
                                            <div className="z-title">Бонусы и тарифы</div>
                                        </div>
                                        <div style={{ display: 'grid', gap: 10, color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
                                            <div>Смешанная оплата балансом и бонусами</div>
                                            <div>Гибкие тарифы по времени и зонам</div>
                                            <div>Авто-завершение неактивной сессии</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="z-section" id="features">
                            <div className="z-container">

                                <div className="z-cards-grid">
                                    {[
                                        {
                                            icon: Gamepad2,
                                            title: 'Управление залом',
                                            text: 'Карта клуба, статусы ПК, текущее время сессии, занятые места, VIP-зоны и быстрый запуск тарифов.',
                                        },
                                        {
                                            icon: CreditCard,
                                            title: 'Касса и смены',
                                            text: 'Открытие и закрытие смены, ограничения до открытия кассы, продажи, возвраты и контроль операций по сотрудникам.',
                                        },
                                        {
                                            icon: Gift,
                                            title: 'Баланс и бонусы',
                                            text: 'Основной и бонусный баланс, правила смешанной оплаты, ограничения по товарам и тарифам.',
                                        },
                                        {
                                            icon: BarChart3,
                                            title: 'Аналитика',
                                            text: 'Доход, популярные тарифы, загруженность зон, отчеты по продажам, активности клиентов и истории сессий.',
                                        },
                                    ].map((item) => (
                                        <article key={item.title} className="z-feature-card z-reveal">
                                            <div className="z-icon-box">
                                                <item.icon />
                                            </div>
                                            <h3>{item.title}</h3>
                                            <p>{item.text}</p>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="z-section" id="pricing">
                            <div className="z-container">
                                <div className="z-section-title z-reveal">
                                    <h2>Тарифы для старта, роста и сети клубов</h2>
                                    <p>
                                        Выберите формат внедрения под один клуб или полноценную сеть. Набор модулей
                                        адаптируется под ваш бренд и процессы.
                                    </p>
                                </div>

                                <div className="z-pricing">
                                    <article className="z-price-card z-reveal">
                                        <h3>Базовый</h3>
                                        <p>Для одного клуба с быстрым запуском, кассой, тарифами и базовым контролем.</p>
                                        <div className="z-price">
                                            <strong>5$</strong>
                                            <span>устройство/месяц</span>
                                        </div>
                                        <div className="z-price-list">
                                            <div>Карта зала и статусы ПК</div>
                                            <div>Клиенты и тарифы</div>
                                            <div>Касса и смены</div>
                                            <div>Базовая аналитика</div>
                                            <div>Бонусы и смешанная оплата</div>
                                            <div>Склад и магазин</div>
                                            <div>Расширенная аналитика</div>
                                            <div>Агент блокировки ПК</div>
                                        </div>
                                        <button
                                            type="button"
                                            className="z-btn z-btn-secondary"
                                            onClick={openLeadForm}
                                            style={{ width: '100%' }}
                                        >
                                            Запросить демо
                                        </button>
                                    </article>

                                    <article className="z-price-card z-popular z-reveal">
                                        <div className="z-price-badge">Популярный</div>
                                        <h3>Бизнес</h3>
                                        <p>Для клуба с большим потоком: бонусы, магазин, расширенная аналитика и больше контроля.</p>
                                        <div className="z-price">
                                            <strong>10$</strong>
                                            <span>устройство/месяц</span>
                                        </div>
                                        <div className="z-price-list">
                                            <div>Все функции тарифа «Базовый»</div>
                                            <div>27/7 поддержка</div>
                                            <div>Поможем выявить подозрительные действия гостей и администраторов</div>
                                        </div>
                                        <button
                                            type="button"
                                            className="z-btn z-btn-primary"
                                            onClick={openLeadForm}
                                            style={{ width: '100%' }}
                                        >
                                            Запросить демо
                                        </button>
                                    </article>

                                    <article className="z-price-card z-reveal">
                                        <h3>Премиум</h3>
                                        <p>Для мультиклуба: если у владельца 2-3 клуба и нужен единый контур управления сетью.</p>
                                        <div className="z-price">
                                            <strong>20$</strong>
                                            <span>устройство/месяц</span>
                                        </div>
                                        <div className="z-price-list">
                                            <div>Все функции тарифа «Бизнес»</div>
                                            <div>Управление 2-3 клубами из одного кабинета</div>
                                            <div>Единый логин и пароль для входа в сеть</div>
                                            <div>Единый баланс пользователей между клубами</div>
                                            <div>Сквозная аналитика по всем филиалам</div>
                                        </div>
                                        <button
                                            type="button"
                                            className="z-btn z-btn-secondary"
                                            onClick={openLeadForm}
                                            style={{ width: '100%' }}
                                        >
                                            Запросить демо
                                        </button>
                                    </article>
                                </div>
                            </div>
                        </section>

                        <section className="z-section">
                            <div className="z-container">
                                <div className="z-cta z-reveal" id="contacts">
                                    <div className="z-cta-grid">
                                        <div>
                                            <h2 style={{ fontSize: 'clamp(34px, 5vw, 58px)', lineHeight: 0.98, marginBottom: 16 }}>
                                                Сделайте клуб быстрее, современнее и прибыльнее
                                            </h2>
                                            <p style={{ color: 'rgba(255,255,255,.86)', lineHeight: 1.7, maxWidth: 640 }}>
                                                Запустите ZAFIRO CLUB MANAGEMENT как понятную платформу для
                                                администраторов, операторов и владельцев. Подходит для одиночных клубов
                                                и больших сетей.
                                            </p>
                                            <div className="z-actions" style={{ marginTop: 24 }}>
                                                <button type="button" className="z-btn z-btn-primary" onClick={openLeadForm}>
                                                    Оставить заявку
                                                </button>
                                            </div>
                                        </div>

                                        <div className="z-contact-box">
                                            {[
                                                ['Продукт', 'ZAFIRO Club Management'],
                                                ['Формат', 'Web + Agent + API'],
                                                ['Сценарии', 'Клуб / Сеть / Киберарена'],
                                                ['Поддержка', 'Индивидуальное внедрение'],
                                            ].map((item) => (
                                                <div className="z-contact-item" key={item[0]}>
                                                    <span style={{ color: 'rgba(255,255,255,.72)' }}>{item[0]}</span>
                                                    <strong>{item[1]}</strong>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </main>

                    <footer className="z-footer">
                        <div className="z-container z-footer-top">

                            <div className="z-footer-col">
                                <h4>ПРОДУКТ</h4>
                                <ul className="z-footer-list">
                                    <li><a href="#features">Бронирование</a></li>
                                    <li><a href="#features">Бездисковая система</a></li>
                                    <li><a href="#features">Отчеты и аналитика</a></li>
                                    <li><a href="#features">Интеграции</a></li>
                                    <li><a href="#pricing">Тарифы</a></li>
                                </ul>
                            </div>

                            <div className="z-footer-col">
                                <h4>RESOURCES</h4>
                                <ul className="z-footer-list">
                                    <li><a href="#">Блог</a></li>
                                    <li><a href="#">О нас</a></li>
                                    <li><a href="#">Пример из практики</a></li>
                                    <li><a href="#">Help-центр</a></li>
                                </ul>
                            </div>

                            <div className="z-footer-col">
                                <h4>LEGAL INFORMATION</h4>
                                <ul className="z-footer-list">
                                    <li><a href="#">Безопасность</a></li>
                                    <li><a href="#">Условия</a></li>
                                    <li><a href="#">Лицензия</a></li>
                                    <li><a href="#">Конфиденциальность</a></li>
                                    <li><a href="#">Политика Cookies</a></li>
                                    <li><a href="#">Возврат и обмен</a></li>
                                </ul>
                            </div>

                            <div className="z-footer-news">
                                <h4>ОСТАВАЙТЕСЬ В КУРСЕ НОВОСТЕЙ С ZAFIRO</h4>
                                <p>Мы будем держать вас в курсе всего хорошего, что происходит в мире киберспорта.</p>
                                <form className="z-news-form" onSubmit={(event) => event.preventDefault()}>
                                    <input type="email" placeholder="example@gmail.com" aria-label="Email для новостей" />
                                    <button type="submit" aria-label="Подписаться">
                                        <ArrowRight size={18} />
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="z-container z-footer-bottom">
                            <div>Copyright © 2026 All Rights Reserved</div>
                            <div className="z-socials">
                                <a href="#" aria-label="Facebook">
                                    <Facebook size={14} />
                                </a>
                                <a href="#" aria-label="LinkedIn">
                                    <Linkedin size={14} />
                                </a>
                                <a href="#" aria-label="Youtube">
                                    <Youtube size={14} />
                                </a>
                                <a href="#" aria-label="Instagram">
                                    <Instagram size={14} />
                                </a>
                            </div>
                        </div>
                    </footer>

                    {isFormOpen && (
                        <div className="z-modal-backdrop" onClick={closeLeadForm}>
                            <div
                                className="z-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="z-lead-form-title"
                                onClick={(event) => event.stopPropagation()}
                            >
                                <button type="button" className="z-modal-close" onClick={closeLeadForm} aria-label="Закрыть">
                                    ×
                                </button>

                                <h3 id="z-lead-form-title">Оставить заявку</h3>

                                <form className="z-lead-form" onSubmit={submitLeadForm}>
                                    <div className="z-form-row">
                                        <label htmlFor="clubName">Название вашего клуба/сети клубов <span>*</span></label>
                                        <input
                                            id="clubName"
                                            name="club_name"
                                            type="text"
                                            placeholder="Введите название вашего клуба"
                                            required
                                            value={data.club_name}
                                            onChange={(event) => setData('club_name', event.target.value)}
                                        />
                                        {errors.club_name && <p className="z-field-error">{errors.club_name}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="devicesCount">Общее количество ПК и консолей <span>*</span></label>
                                        <input
                                            id="devicesCount"
                                            name="devices_count"
                                            type="number"
                                            min={1}
                                            placeholder="1"
                                            required
                                            value={data.devices_count}
                                            onChange={(event) => setData('devices_count', event.target.value)}
                                        />
                                        {errors.devices_count && <p className="z-field-error">{errors.devices_count}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="ownerName">Как вас зовут? <span>*</span></label>
                                        <input
                                            id="ownerName"
                                            name="owner_name"
                                            type="text"
                                            placeholder="Дмитрий"
                                            required
                                            value={data.owner_name}
                                            onChange={(event) => setData('owner_name', event.target.value)}
                                        />
                                        {errors.owner_name && <p className="z-field-error">{errors.owner_name}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="clubRole">Роль в клубе <span>*</span></label>
                                        <select
                                            id="clubRole"
                                            name="club_role"
                                            required
                                            value={data.club_role}
                                            onChange={(event) => setData('club_role', event.target.value)}
                                        >
                                            <option value="" disabled>
                                                Выбрать из списка
                                            </option>
                                            <option value="owner">Владелец</option>
                                            <option value="manager">Руководитель</option>
                                            <option value="admin">Администратор</option>
                                            <option value="other">Другое</option>
                                        </select>
                                        {errors.club_role && <p className="z-field-error">{errors.club_role}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="city">Город <span>*</span></label>
                                        <input
                                            id="city"
                                            name="city"
                                            type="text"
                                            placeholder="Введите название города"
                                            required
                                            value={data.city}
                                            onChange={(event) => setData('city', event.target.value)}
                                        />
                                        {errors.city && <p className="z-field-error">{errors.city}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="phone">Телефон <span>*</span></label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+7 (999) 999-99-99"
                                            required
                                            value={data.phone}
                                            onChange={(event) => setData('phone', event.target.value)}
                                        />
                                        {errors.phone && <p className="z-field-error">{errors.phone}</p>}
                                    </div>

                                    <div className="z-form-row">
                                        <label htmlFor="email">Email <span>*</span></label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="sales@langame.ru"
                                            required
                                            value={data.email}
                                            onChange={(event) => setData('email', event.target.value)}
                                        />
                                        {errors.email && <p className="z-field-error">{errors.email}</p>}
                                    </div>

                                    {leadSubmitSuccess && <p className="z-form-success">{leadSubmitSuccess}</p>}
                                    {!leadSubmitSuccess && flash?.success && <p className="z-form-success">{flash.success}</p>}
                                    {flash?.error && <p className="z-field-error">{flash.error}</p>}

                                    <div className="z-form-actions">
                                        <button type="submit" className="z-btn z-btn-primary" disabled={processing}>
                                            Отправить заявку
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
