# web/ — not yet scaffolded

This folder only holds the planned directory structure (tracked via `.gitkeep` files) — no app has been created here yet.

## What goes here

React + Vite + Tailwind CSS, with Zustand for state (ADR-004 in `docs/DECISIONS.md` — chosen over Flutter since the current target is a web-first demo, not a production mobile release).

Owned collaboratively: Member 1 builds the profile/onboarding pages, Member 4 owns the rest of the web UI plus recommendations/safety/map pages (see `docs/init.md`'s Team table).

## Planned structure (from `docs/init.md`)

```
web/
├── public/
└── src/
    ├── api/
    │   ├── client.ts
    │   ├── user.api.ts
    │   ├── planner.api.ts
    │   ├── recommendation.api.ts
    │   └── safety.api.ts
    ├── components/
    │   ├── common/
    │   ├── profile/
    │   ├── itinerary/
    │   ├── recommendations/
    │   └── safety/
    ├── pages/
    │   ├── OnboardingPage.tsx
    │   ├── ProfilePage.tsx
    │   ├── PlanTripPage.tsx
    │   ├── ItineraryPage.tsx
    │   ├── RecommendationsPage.tsx
    │   ├── MapPage.tsx
    │   └── SafetyPage.tsx
    ├── store/
    ├── hooks/
    ├── utils/
    ├── types/
    ├── router.tsx
    ├── App.tsx
    └── main.tsx
```

## To scaffold this

1. `npm create vite@latest . -- --template react-ts` (run inside `web/`)
2. Add Tailwind CSS and Zustand
3. Add `web` to the root `package.json` workspaces array once it has its own `package.json`
4. `src/api/client.ts` should call the gateway at `http://localhost:3000` (see root `.env.example` / `CORS_ORIGIN`)
5. Firebase Client SDK handles sign-in directly (Google + email/password) per the "pure Firebase passthrough" auth design documented in the root `README.md` — the ID token it produces is what gets sent as `Authorization: Bearer <token>` to the gateway.

See `docs/PROGRESS.md` for the per-page task checklist across all 5 components.
