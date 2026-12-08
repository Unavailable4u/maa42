# Brand assets
- `logo-original.png` — the owner's official logo (raster, beige background).
- `logo-mark.svg` — **clean vector trace** of the official logo (teal `#0C6E79`, coral `#F36C58`, transparent background). Use this everywhere.
- `exports/` — PNGs (32/192/512/1024 transparent) and `pwa-maskable-512.png` (logo on ivory, safe-zone padded).
- Wordmark: mark + “Maa**42**” set in **Plus Jakarta Sans ExtraBold** (“42” in coral). Lockups (wordmark converted to outlines, so no font is needed; the mark paths are embedded unchanged):
  - `logo-lockup.svg` — dark-teal wordmark, for **light** backgrounds.
  - `logo-lockup-light.svg` — white wordmark, for **dark** backgrounds.
  - In the site use `<Logo variant="dark" | "light" />` (`apps/web/src/components/ui/Logo.tsx`).
- ⚠️ The app's `apps/medsophia/public/logo.svg` is a poor approximation of the real logo; replace it with `logo-mark.svg` (PATCH-06).
- The logo teal/coral differ slightly from the app's UI tokens (`#136B73` / `#F06853`); the website tokens use the logo colours.
