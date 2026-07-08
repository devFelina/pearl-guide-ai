# backend/planner-service/ — not yet scaffolded

This folder only holds the planned directory structure (tracked via `.gitkeep` files) — no app has been created here yet.

## What goes here

Component 2 — Intelligent Trip Planning & Optimization Engine. Owned by Member 2 (see `docs/init.md`'s Team table).

- **Language/framework:** Python + FastAPI, port `8001` (ADR-003 in `docs/DECISIONS.md` — Python is used here because LangGraph has no production-equivalent in Node.js; keeping AI/ML in Python also prevents slow LLM/model calls from blocking Node services' CRUD paths).
- **Role:** hosts the LangGraph agentic planning core — see `docs/ARCHITECTURE.md`'s "AI / ML Layer" section for the full `draft_node → feasibility_node → finalize_node` graph design, checkpointing, and re-plan-from-checkpoint behavior.
- **Data:** owns its own `itineraries`, `destinations_kb` tables and `db/migrations/` (ADR-005 — no shared migrations folder); enables `pgvector` itself when its RAG retriever needs it.

## Planned structure (from `docs/init.md`)

```
backend/planner-service/
└── app/
    ├── api/
    ├── agent/
    │   └── nodes/
    ├── tools/
    ├── rag/
    └── db/
        └── migrations/
```

## To scaffold this

1. `python -m venv .venv` inside `backend/planner-service/`, add `requirements.txt` (FastAPI, LangGraph, Anthropic SDK, pgvector client, Google Maps client)
2. `app/agent/nodes/` — one module per LangGraph node (`draft_node`, `feasibility_node`, `finalize_node`) per `docs/ARCHITECTURE.md`
3. `app/db/migrations/` — enable `pgvector` and create `destinations_kb` here, not in a shared location
4. Routes per `docs/PROGRESS.md`: `POST /plan`, `POST /replan`, `GET /itinerary/{id}`

See `docs/PROGRESS.md` (Component 2 section) for the full task checklist.
