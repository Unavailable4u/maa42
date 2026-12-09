import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { bnReview } from './src/content/bn/review';
import { allReviewed, pendingReviews } from './src/lib/i18n-gate';

// Dev only: the website's own server (`npm run dev:server`, forms at /api/leads) listens on :3000, so /api is forwarded
// to it. The MedSophia app is a separate site with its own address (VITE_APP_URL); it is not proxied.
// Regex key (leading "^") so that e.g. "/apple" is not proxied.
const apiServer = 'http://localhost:3000';

// The website is served from "/".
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
        '^/api(/|$)': { target: apiServer },
      },
    },
  };
});
