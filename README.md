# Aether Technologies — Corporate Website

Global corporate site for **Aether Technologies** and flagship product concept **Nova AI OS**.

> Product status: Nova AI OS is presented as a **concept platform / product vision**. This site does **not** claim a shipped, certified, or commercially available operating system.

## Requirements

- Node.js 20+
- npm 10+

## Install

```bash
cd AetherTechnologiesSite
npm install
```

## Run (development)

```bash
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en).

## Build & start (production)

```bash
npm run build
npm start
```

## Test / lint / verify

```bash
npm run typecheck
npm run lint
npm run test
npm run verify:i18n
npm run verify   # typecheck + lint + i18n + test + build
```

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin for metadata / sitemap |
| `NEXT_PUBLIC_AUTH_ENABLED` | `false` until an identity provider is wired |
| `NEXT_PUBLIC_FORMS_ENABLED` | `false` until a form backend is wired |

## Image organization

Normalized brand assets live under:

```
public/brand/aether/   # corporate marks, lockups, waves
public/brand/nova/     # product icon, desktop concepts, waves
```

Theme pairing is strict: light assets in light mode, dark assets in dark mode. Paths are centralized in `lib/assets/registry.ts`.

### Replacing visual assets

| Role | Path |
|------|------|
| Aether mark (light) | `public/brand/aether/aether-mark-on-light.png` |
| Aether mark (dark) | `public/brand/aether/aether-mark-on-dark.png` |
| Aether lockup (light) | `public/brand/aether/aether-lockup-light.png` |
| Aether lockup (dark) | `public/brand/aether/aether-lockup-dark.png` |
| Aether wave (light) | `public/brand/aether/aether-wave-background-light.png` |
| Aether wave (dark) | `public/brand/aether/aether-wave-background-dark.png` |
| Nova icon (light/dark) | `public/brand/nova/nova-icon-{light,dark}.png` |
| Nova desktop concepts | `public/brand/nova/nova-desktop-*.png` |

After replacing files, update `lib/assets/registry.ts` only if filenames change.

## Locales

**Active / selectable (fully functional):** `en`, `ar`, `he`, `fr` (RTL for Arabic & Hebrew).

Only these locales appear in the language selector and are routed. Incomplete locales are never exposed in the UI.

**Planned (scaffolding only, not selectable):** `es`, `de`, `it`, `pt-BR`, `tr`, `ja`, `ko`, `zh-CN` — listed in `plannedLocales` until professional translations are complete.

### Adding a locale to the selector

1. Complete professional translations in `messages/{code}.json` (full key parity with `en`)
2. Move the code from `plannedLocales` into `locales` in `lib/i18n/config.ts`
3. Update middleware matcher
4. Run `npm run verify:i18n`
5. Only then expose it in the language selector

## Connecting forms

Forms validate client-side and call `lib/forms/service.ts`. Until `NEXT_PUBLIC_FORMS_ENABLED=true` and a provider adapter is implemented, submissions show an honest “backend not configured” state.

## Connecting auth

See `docs/AUTH_INTEGRATION.md`.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · next-intl · next-themes · Framer Motion · Canvas 2D hero waves · React Hook Form · Zod · Vitest

## Brand hierarchy

**Aether Technologies** is the parent company. **Nova AI OS** is the flagship product concept. The global header always uses the Aether mark.
