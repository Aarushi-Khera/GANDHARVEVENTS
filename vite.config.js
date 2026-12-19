import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync } from "node:fs";
// Multi-page build: every .html in the project root is its own page.
const input = Object.fromEntries(readdirSync(".").filter((f) => f.endsWith(".html")).map((f) => [f.replace(".html", ""), f]));
export default defineConfig({ plugins: [react()], base: "./", build: { rollupOptions: { input } } });
