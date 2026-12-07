import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// Dev only: the MedSophia server (`npm run dev:app`) listens on :3000. Forwarding /app and /api means
// http://localhost:5173/app/ works and "Open the app" needs no env (docs/03-architecture.md §3, used by PATCH-03).
// Regex keys (leading "^") so that e.g. "/apple" is not proxied.
const appServer = 'http://localhost:3000';

// Marketing site is served from "/". The MedSophia app will live under "/app/" (see PATCH-03).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  server: {
    port: 5173,
    proxy: {
      '^/app(/|$)': { target: appServer, ws: true },
      '^/api(/|$)': { target: appServer },
    },
  },
});
