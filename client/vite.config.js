import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Backend listens on 5001 in server/bin/www.
      "/products": "http://localhost:5001",
      "/cart": "http://localhost:5001",
      "/users": "http://localhost:5001",
    },
  },
});
