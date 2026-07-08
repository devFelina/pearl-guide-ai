# backend/safety-service/ — not yet scaffolded

This folder only holds the planned directory structure (tracked via `.gitkeep` files) — no app has been created here yet.

## What goes here

Component 5 — Safety, Navigation & Travel Assistance Engine. Owned by Member 4 (see `docs/init.md`'s Team table).

- **Language/framework:** Node.js, port `3003` (ADR-003 in `docs/DECISIONS.md`).
- **Role:** map/navigation (Google Maps Platform), emergency assistance, scam alerts, and translation (direct Claude API call) — see `docs/ARCHITECTURE.md`'s Services and External APIs tables.
- **Data:** this service is mostly static-data-driven (`emergency-services.json`, `scam-alerts.json` under `src/data/`) rather than owning its own Postgres tables — no `db/migrations/` in its planned tree.

## Planned structure (from `docs/init.md`)

```
backend/safety-service/
└── src/
    ├── routes/
    ├── controllers/
    ├── services/
    └── data/
```

## To scaffold this

Follow the same pattern as `backend/user-service` (Fastify + TypeScript) for the app skeleton, minus the migrations setup — see the root `README.md` and `backend/user-service/src/` for the reference layout. `src/services/maps.service.ts` wraps the Google Maps Platform client; `src/services/translator.service.ts` calls the Anthropic Claude API directly (no LangGraph — this is a simple pass-through call, unlike planner-service's agentic loop).

Tasks per `docs/PROGRESS.md` (Component 5 section): Maps client, emergency/scam static data, navigation/emergency/scam-alert routes, translator service, Firebase Cloud Messaging push alerts.
