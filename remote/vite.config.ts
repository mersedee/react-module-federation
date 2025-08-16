import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {federation} from "@module-federation/vite";
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        federation({
            name: "remote",
            filename: "remoteEntry.js",
            exposes: {
                "./Button": "./src/components/Button.tsx",
            },
            shared: {
                react: {singleton: true},
                "react-dom": {singleton: true},
            },
        }),
    ],
    server: {port: 5174, origin: "http://localhost:5174"},
    preview: {port: 5174},
    build: {target: "chrome89"},
})
