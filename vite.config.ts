import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // Deploy sets BASE_PATH (e.g. "/aayi-event-management") so assets, lazy route
  // chunks and the router resolve under that subfolder; local dev stays at "/".
  base: process.env.BASE_PATH ? process.env.BASE_PATH.replace(/\/*$/, "/") : "/",
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
