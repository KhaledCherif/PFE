import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    esbuild: {
        loader: { ".js": "jsx" },
        include: /src\/.*\.js$/,
    },
    resolve: {
        extensions: [".mjs", ".js", ".jsx", ".ts", ".tsx", ".json"],
        alias: {
            "@": "/src",
        },
    },
});
