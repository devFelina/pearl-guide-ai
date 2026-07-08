# backend/recommendation-service/ — not yet scaffolded

This folder only holds the planned directory structure (tracked via `.gitkeep` files) — no app has been created here yet.

## What goes here

Component 4 — Travel Services & Experience Recommendation Engine. Owned by Member 4 (see `docs/init.md`'s Team table).

- **Language/framework:** Node.js, port `3002` (ADR-003 in `docs/DECISIONS.md` — Node handles the CRUD-heavy, non-ML services).
- **Role:** accommodation, food/restaurant, hidden gems, and budget/currency recommendations — see `docs/ARCHITECTURE.md`'s Services table.
- **Data:** owns `accommodations`, `restaurants`, `reviews` tables and its own `db/migrations/` (ADR-005); enables `pgvector` itself for the reviews/hidden-gems semantic search RAG service.

## Planned structure (from `docs/init.md`)

```
backend/recommendation-service/
└── src/
    ├── routes/
    ├── controllers/
    ├── services/
    └── db/
        └── migrations/
```

## To scaffold this

Follow the same pattern as `backend/user-service` (Fastify + TypeScript, `node-pg-migrate` in its own `db/migrations/`, registered behind the gateway at a new `/api/recommendations` proxy prefix once built) — see the root `README.md`'s "How migrations work" section and `backend/user-service/src/` for the reference layout (config/db/routes/controllers/services split).

Tasks per `docs/PROGRESS.md` (Component 4 section): accommodation routes, food & restaurant routes, hidden gems routes, budget tracking routes, currency conversion service (Exchange Rates API).
