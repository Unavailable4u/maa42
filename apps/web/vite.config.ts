import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { bnReview } from './src/content/bn/review';
import { allReviewed, pendingReviews } from './src/lib/i18n-gate';

// Dev only: the MedSophia server (`npm run dev:app`) listens on :3000. Forwarding /app and /api means
// http://localhost:5173/app/ works and "Open the app" needs no env (docs/03-architecture.md §3, used by PATCH-03).
// Regex keys (leading "^") so that e.g. "/apple" is not proxied.
const appServer = 'http://localhost:3000';

// Marketing site is served from "/". The MedSophia app will live under "/app/" (see PATCH-03).
export default defineConfig(({ command, mode, isSsrBuild }) => {
  // Translation review gate (PATCH-12). A production build includes Bangla only when every file in
  // src/content/bn/review.ts is signed off. VITE_BN_PREVIEW=true makes a reviewers' build (noindex, labelled draft).
  const reviewed = allReviewed(bnReview);
  const preview = loadEnv(mode, __dirname, 'VITE_').VITE_BN_PREVIEW === 'true';
  const available = command === 'serve' || preview || reviewed;
  if (command === 'build' && !reviewed) {
    console.log(
      preview
        ? '\n[i18n] PREVIEW BUILD: includes UNREVIEWED Bangla. Do not publish it.\n'
        : `\n[i18n] Bangla is left out of this build. Waiting for review: ${pendingReviews(bnReview).join(', ')}\n`,
    );
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
    define: {
      __BN_AVAILABLE__: JSON.stringify(available),
      __BN_REVIEWED__: JSON.stringify(reviewed),
    },
    build: {
      // The prerender script reads the manifest to preload the chunk of the page it writes (scripts/prerender.mjs).
      manifest: !isSsrBuild,
      // The server build (src/entry-server.tsx) is only read by the prerender script; public/ files belong to the client build.
      copyPublicDir: !isSsrBuild,
    },
    server: {
      port: 5173,
      proxy: {
        '^/app(/|$)': { target: appServer, ws: true },
        '^/api(/|$)': { target: appServer },
      },
    },
  };
});
