import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8002,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 8002,
    host: true,
    allowedHosts: true,
  },
});
