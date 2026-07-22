# Performance Notes

## Targets

- Lighthouse performance ≥ 90 where practical on production builds
- LCP focus: theme-paired hero assets via `next/image`, priority only on active theme critical image
- Minimal CLS: reserved aspect ratios for heroes and mockups
- Lazy-load below-fold imagery; dynamic-import heavy motion scenes
- Pause pointer/parallax when `prefers-reduced-motion` or document hidden

## Practices

- Server Components for static editorial content
- Client components limited to theme, locale, forms, interactive diagrams
- CSS tokens avoid layout thrash on theme change (color variables only)
- No unused animation libraries
- Fonts: `next/font` with subsetting for Latin; Arabic/Hebrew system fallback stack documented for expansion

## CSP / security (website)

Documented recommendations: default-src self; img-src self data; script-src self; no secrets in client bundles.
