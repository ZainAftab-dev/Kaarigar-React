import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Send every /api request to the backend (server.js)
    proxy: { "/api": "http://127.0.0.1:5000" }
  }
});
