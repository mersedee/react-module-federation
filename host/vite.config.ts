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
            name: "host",
            remotes: {
                remote: {
                    type: "module",
                    name: "remote",
                    entry: "http://localhost:5174/remoteEntry.js",
                },
            },
            shared: {
                react: {singleton: true},
                "react-dom": {singleton: true},
            },
        }),
    ],
    server: {port: 5173, origin: "http://localhost:5173"},
    preview: {port: 5173},
    build: {target: "chrome89"},
})
