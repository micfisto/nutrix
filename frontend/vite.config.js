import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: 'index.html',
                app: 'public/scripts/app.js'
            }
        }
    },
    server: {
        port: 3000
    }
});