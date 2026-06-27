import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Configuracao do Vite.
// - Plugin React (JSX/Fast Refresh).
// - Alias "@" apontando para /src (mesmos paths do tsconfig).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    open: true, // abre o navegador automaticamente no `npm run dev`
  },
});
