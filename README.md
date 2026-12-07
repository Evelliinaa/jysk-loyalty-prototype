# JYSK Loyalty – clickable prototype

A concept prototype of a JYSK loyalty programme app. All data (login, SMS codes, points, wallet) is mocked.

## Run it locally

```bash
npm install
npm run dev
```

## Loyalty rules

- 8 stamps fill a level; there are 3 levels.
- Kr per stamp: Level 1 = 300 kr, Level 2 = 600 kr, Level 3 = 1000 kr.
- Stamp 1 is earned by finishing onboarding, stamp 2 by the quiz game.

Rules live in `src/data/membership.ts`; design tokens in `src/index.css`.

## Build steps

1. App frame, bottom menu, design tokens, Membership card with stamps ← current
2. Onboarding and login (SMS code mocked)
3. Home, JYSK Atelier, gamification
4. Reels and Shop the Look
5. Profile and settings
6. Polish, accessibility and publishing

Pushing to `main` deploys to GitHub Pages (the repository must be public on a free GitHub plan).
