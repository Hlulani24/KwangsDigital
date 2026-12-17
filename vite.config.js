import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  define: { __BUILD__: JSON.stringify(new Date().toISOString().slice(0, 16).replace("T", " ")) },
  plugins: [react()],
  preview: {
    host: "0.0.0.0",
    port: 10000,
    allowedHosts: true,
  },
});
