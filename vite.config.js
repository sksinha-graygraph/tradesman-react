import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seoBuild from "./scripts/seo-build.mjs";

export default defineConfig({
  plugins: [react(), seoBuild()],
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
});
