# UI checklist for every screen

Based on the UI/UX Pro Max guidelines (nextlevelbuilder/ui-ux-pro-max-skill, MIT) and evelian's preference for a calm, minimal UI (Jakob's law, Hick's law).

**Keep it calm**
- Few choices per screen, short copy, no stacked boxes. Sensible defaults instead of questions.
- Familiar patterns: standard checkbox, slider, buttons, bottom tab bar.

**Accessibility (must)**
- Text contrast at least 4.5:1. `ink-soft` (#707070) only on white or cream, never on `brand-secondary`.
- Every control has a visible label or `aria-label`. Decorative icons get `aria-hidden`.
- Keep focus rings. Dialogs: focus moves in, Escape closes, focus returns.
- Colour is never the only signal (selected chips also show a check mark).

**Touch**
- Tap targets at least 44 x 44 px (`min-h-11`), main buttons 48 px (`min-h-12`).
- Pressed feedback within 150 ms (`active:` opacity or tint), no layout shift.

**Visuals**
- SVG icons only, no emoji or text glyphs as icons. Official JYSK / JYSK+ logo SVGs only.
- Colours from tokens in `src/index.css`, no raw hex in components.
- 4/8 px spacing rhythm. Body text 14 to 16 px, nothing under 12 px.

**Layout**
- Respect safe areas (`env(safe-area-inset-*)`) for header, footer CTA and tab bar.
- Test at 375 px wide. Respect reduced motion.

How we check: an axe-core scan plus a 44 px tap-target scan on each screen, run with Playwright.
