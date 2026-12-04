import {
    defineConfig
} from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/css/globals.css',
                'resources/css/styleguide.css',
                'resources/css/pages/login.css',
                'resources/css/pages/guardian/bills.css',
                'resources/css/pages/guardian/dashboard.css',
                'resources/css/pages/guardian/payment-detail.css',
                'resources/css/pages/guardian/payment.css',
                'resources/js/app.js',
                'resources/js/pages/admin/billing-data.js',
                'resources/js/pages/admin/manual-payment.js',
                'resources/js/pages/admin/payment-report.js',
                'resources/js/pages/admin/student-data.js',
                'resources/js/pages/admin/verifikasi-pembayaran-admin.js',
                'resources/js/pages/guardian/payment.js',
                'resources/js/pages/student/payment-all-confirm.js',
                'resources/js/pages/student/payment.js',
                'resources/js/pages/superadmin/manage-admin.js',
            ],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        cors: true,
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
