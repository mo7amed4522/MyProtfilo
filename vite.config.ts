import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// `BASE_URL` is injected by the GitHub Pages workflow (/<repository-name>/).
export default defineConfig({
  base: process.env.BASE_URL || "/",
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: false,
  },
});
