// fichier: frontend/vite.config.js
/*import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: 5173,
        allowedHosts: [
            'localhost',
            '127.0.0.1',
            '.ngrok-free.app',
            '.ngrok-free.dev',
            'alumni-chump-reanalyze.ngrok-free.dev'
        ],
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            }
        }
    }
}) */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        allowedHosts: [
            'localhost',
            '127.0.0.1',
            'alumni-chump-reanalyze.ngrok-free.dev'  // أضف نطاقك هنا
        ],
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            }
        }
    }
})