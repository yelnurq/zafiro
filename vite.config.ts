import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        host: '0.0.0.0',
        port: Number(process.env.VITE_PORT ?? 5173),
        strictPort: true,
        hmr: {
            host: process.env.VITE_HMR_HOST ?? 'localhost',
            port: Number(process.env.VITE_HMR_PORT ?? process.env.VITE_PORT ?? 5173),
        },
        watch: {
            usePolling: process.env.VITE_USE_POLLING === 'true',
        },
    },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            refresh: true,
        }),
        inertia(),
        react({
            babel: {
                plugins: ['babel-plugin-react-compiler'],
            },
        }),
        tailwindcss(),
        ...(process.env.SKIP_WAYFINDER === 'true'
            ? []
            : [
                wayfinder({
                    formVariants: true,
                    command: process.env.WAYFINDER_COMMAND ?? 'php artisan wayfinder:generate',
                }),
            ]),
    ],
});
