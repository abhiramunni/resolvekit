# ResolveKit — Your 2027, Planned Before January

Six goals. Twenty small milestones. One habit a day. ResolveKit turns a New Year
resolution into a written plan before January even starts — with a month-by-month
roadmap, daily habits, monthly check-ins and a wins log, all stored only on your
device.

**Live:** https://abhiramunni.github.io/resolvekit/

## What it does

- **Countdown to 2027** — live ticking countdown to 1 January 2027, plus an
  overall progress ring driven by milestones done.
- **Six goals** — seeded with relatable 2027 goals (land a network-engineer job,
  build a ₹50,000 emergency fund, run 5 km, speak Kannada, read 12 books, cook
  20 dishes), each with monthly milestones, a progress bar and a target month.
  Add your own goals, add milestones, tap to mark done, remove any goal.
- **The 2027 roadmap** — a 13-column month spine (Dec 2026 planning + Jan–Dec
  2027). Tap any month to open its sheet and tick milestones due that month.
- **Daily habits** — 5 seeded habits on a 7-day strip with tap-to-toggle ticks,
  a live streak counter (consecutive days with at least one habit done) and a
  weekly ticks total.
- **Monthly check-in** — rate each month 1–5, write one honest line, and keep a
  history of check-ins.
- **Vision board** — your word for the year, a mantra and three focus areas,
  all editable.
- **Wins log** — every small win, dated, so a bad week has evidence against it.
- **Six plain-words guides** — how goals actually work (small steps, the
  two-day rule, monthly reviews, quitting a goal, money goals with numbers).
- **Your data stays yours** — localStorage only, no account, no cloud. Copy a
  plain-text summary of the whole 2027 plan, remove the samples, or erase
  everything with a two-tap confirm.
- **Guided start** — 4-second cinematic intro (tap to skip, quick on return)
  and a 3-step onboarding coach.

## The numbers (hand-verified, 7 Dec 2026)

- Countdown to 1 Jan 2027: **24 days** from 7 Dec 2026.
- Seeded: **6 goals, 20 milestones, 1 done (5%)**, next milestone "3 interviews · Jan".
- Habits: **5 habits, 18 ticks** in the last 7 days (Dec 2: 2, Dec 3: 3, Dec 4: 4,
  Dec 5: 5, Dec 6: 5), **5-day streak**.
- Roadmap milestone counts by month: Dec 2026: 1, Jan: 4, Feb: 1, Mar: 3, Apr: 2,
  Jun: 3, Jul: 1, Aug: 1, Sep: 1, Oct: 1, Nov: 1, Dec: 1 (May: 0).

## Tech

Single self-contained `index.html` — no backend, no signup, no build step.
Fraunces + Inter from Google Fonts; two AI-generated warm-editorial photos
(Nilgiri sunrise road, goals journal flat-lay) with slow Ken Burns drift.
State persists in `localStorage` under `resolvekit_v1`.

## Files

- `index.html` — the app (assembled with embedded photos)
- `index-publish.html` — the published file (photos as repo-root `.webp`)
- `qa-test.js` — headless jsdom QA suite
- `resolvekit-hero.webp`, `resolvekit-flatlay.webp` — photos
