# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # next dev — local dev server
npm run build   # next build — static export to ./out
npm run preview # npx serve out — serve the exported static site
npm run lint    # eslint .
```

The build is a **static export**: `output: 'export'` + `images.unoptimized: true` + `trailingSlash: true` in `next.config.ts`. Output is plain HTML in `./out` (`/sistemler/tornado/` → `out/sistemler/tornado/index.html`), deployable to any static host. There is no Node server and no `next start` — do not switch `output` to `'standalone'`/`'server'` or add route handlers, rewrites, middleware, or anything that needs a request-time server.

`next dev` uses `distDir: '.next-dev'` so a running dev server can never corrupt `.next` and break `npm run build` (this happened repeatedly; builds are now safe to run alongside `npm run dev`). Both dirs are eslint-ignored.

No test framework is configured. `next.config.ts` sets `eslint.ignoreDuringBuilds: true`, so `npm run build` will NOT fail on lint errors — run `npm run lint` explicitly. TypeScript errors DO fail the build (`ignoreBuildErrors: false`).

## Architecture

Single-page German marketing site for "Amanos System GmbH" (aluminum outdoor/architectural systems: bioclimatic pergolas, verandas, solar carports, sliding glazing). Next.js 15 App Router, React 19, Tailwind v4.

### Rendering model
The whole site is one client component. `app/page.tsx` renders only `<AmanosApp />`, and `app/layout.tsx` provides fonts (Sintony + Fira Code via `next/font/google`) and metadata. Almost every component is `'use client'` — there is no server data fetching, API routes, or backend. The Gemini capability declared in `metadata.json` is NOT used anywhere in the code (the `@google/genai` dependency and `GEMINI_API_KEY` in `.env.example` are unused).

### Component composition
`components/AmanosApp.tsx` is the orchestrator and holds all cross-section state:
- `preselectedQuoteSystem` — feeds `ConsultationSection`'s form

Sections render in order: `Header`, `HeroSlider`, `SectorStrip`, `OutdoorSection`, `ArchitecturalSection`, `AboutSection`, `ReferencesSection`, `ConsultationSection`, `Footer`, plus `WhatsAppButton` and `CookieConsent`. The only cross-section state left is `preselectedQuoteSystem`, passed to `ConsultationSection`. Every system link (header dropdown, hero CTA, section cards, footer) is a real `<Link href="/sistemler/<id>">` — there is no detail modal any more.

### Data layer & i18n
Site text lives in `lib/locales/{de,en,tr}.ts`; `de` is the canonical shape and `export type Dict` is derived from it, so `en`/`tr` fail to compile if a key is missing. `lib/i18n.tsx` provides `I18nProvider` + `useI18n()` (German default, choice persisted to `localStorage`, sets `<html lang>`).

`lib/amanos-data.ts` holds only structure — ids, categories, images — and `localizeSystems()`, `localizeHeroSlides()`, `localizeReferences()`, `localizeSectors()` resolve text from the active dict at render time. Always render through those helpers; the module-level text fields are German defaults only.

Product range (render order): outdoor `tornado, amber, zircon, lapis, toros`; architectural `artos, bromo, ida, nepal, hekla, logan`. `toros`/`bromo`/`ida` carry placeholder copy and empty `specs` — fill from the manufacturer. Adding a system means: `SYSTEM_IDS` + an array entry in `amanos-data.ts`, and a `systems.<id>` block in all three locale files.

Company facts live in `lib/company.ts`; values wrapped in `[...]` are placeholders and must be replaced before going live.

### Legal surface
`/gizlilik-politikasi` (Datenschutz) and `/cerez-politikasi` (Cookies) are real routes: `app/*/page.tsx` renders `components/LegalPageShell.tsx` from `t.legalPages`. The Impressum stays a modal in `Footer.tsx`. `components/CookieConsent.tsx` shows the banner (key `amanos-cookie-consent`, mirrored to `<html data-consent>`); the footer's "Cookie settings" button calls its exported `reopenCookieConsent()`. Only strictly necessary storage is used (consent + language), so accept/decline changes no behaviour today — gate any future tracking on the stored decision.

Images are static imports from `src/assets/images/*.jpg` (typed `StaticImageData`), re-imported per system. `components/SafeImage.tsx` wraps `next/image` and falls back to a styled placeholder on load error or missing `src`.

### System pages
`app/sistemler/[id]/page.tsx` is the only dynamic route: `generateStaticParams` enumerates `SYSTEM_IDS` with `dynamicParams: false`, and unknown ids hit `notFound()`. It renders `components/SystemPage.tsx`, which wraps its own `I18nProvider` (language choice is shared via `localStorage`), builds full-width hero + body copy + `highlights` + spec table + related cards, and reuses the site `Footer`. Page chrome strings live in `t.systemPage`; per-system copy still comes from `t.systems.<id>`. The quote CTA is a `mailto:` to `COMPANY.email` because the home page consultation section is still hidden.

### Section anchors
Anchor scroll targets are mixed Turkish and German IDs. `handleRequestQuote` scrolls to `#iletisim` (consultation). Section IDs: `#outdoor`, `#mimari` (architectural), `#hakkimizda` (about), `#iletisim` (consultation), `#top`.

`ConsultationSection` is rendered with `style={{ display: 'none' }}` — every quote CTA currently scrolls to a hidden section.

### Styling
Tailwind v4, config-less: theme tokens live in `app/globals.css` under `@theme` as `--color-light-*` (Material-style palette; primary red is `--color-light-secondary` / `#B51A22`). Fonts exposed as `--font-display/headline/title/body/label` (Sintony) and `--font-mono` (Fira Code). `lib/utils.ts` exports the standard `cn()` (clsx + tailwind-merge). Use the existing semantic color tokens rather than raw hex.

Animation uses `motion/react` (Framer Motion), gated on `useReducedMotion()`; see `HeroSlider.tsx` for the pattern.

## Current working-tree state (uncommitted)

`Header.tsx` and `Footer.tsx` render `public/amanos-logo-white.png` (red mark and tagline kept, "AMANOS" wordmark recoloured white for the dark header).

`DISABLE_HMR=true` disables file watching (AI Studio hook in `next.config.ts`) — after edits, restart `next dev` without that variable or changes never appear.
