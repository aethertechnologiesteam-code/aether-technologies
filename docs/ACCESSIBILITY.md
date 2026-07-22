# Accessibility Notes

Target: **WCAG 2.2 AA**

- Skip link to `#main-content`
- Semantic landmarks and heading order
- Keyboard-accessible nav, mega-menu, mobile sheet (Escape closes; focus trap in mobile nav)
- Visible focus rings via `--focus-ring`
- Theme and locale controls labeled for assistive tech
- Meaningful alt text; decorative images `alt=""` / `aria-hidden`
- Forms: labels, `autocomplete`, live validation announcements
- `prefers-reduced-motion` disables parallax and large transitions
- RTL reading order validated for Arabic and Hebrew chrome
- Touch targets ≥ 44×44 CSS px where practical
- No autoplaying audio; no flashing content
