# backend/context-service/ — not yet scaffolded

This folder only holds the planned directory structure (tracked via `.gitkeep` files) — no app has been created here yet.

## What goes here

Component 3 — Real-Time Context Awareness Engine. Owned by Member 3 (see `docs/init.md`'s Team table).

- **Language/framework:** Python + FastAPI, port `8002` (ADR-003 in `docs/DECISIONS.md` — same reasoning as planner-service: scikit-learn/Prophet/XGBoost have no Node equivalent).
- **Role:** polls weather (OpenWeatherMap/Tomorrow.io) per active itinerary destination via BullMQ jobs, runs crowd-forecasting models (Prophet/XGBoost) trained on TimescaleDB history, and enqueues a re-plan job to `planner-service` when a threshold is breached — see `docs/ARCHITECTURE.md`'s "AI / ML Layer" section.
- **Data:** owns `crowd_data` (TimescaleDB hypertable) and `events` tables plus its own `db/migrations/` (ADR-005); enables the `timescaledb` extension itself.

## Planned structure (from `docs/init.md`)

```
backend/context-service/
└── app/
    ├── api/
    ├── scheduler/
    ├── ml/
    ├── integrations/
    └── db/
        └── migrations/
```

## To scaffold this

1. `python -m venv .venv` inside `backend/context-service/`, add `requirements.txt` (FastAPI, BullMQ-compatible Redis client, Prophet/XGBoost, weather client)
2. `app/db/migrations/` — enable `timescaledb` here and create the `crowd_data` hypertable + `events` table
3. `app/scheduler/worker.py` — BullMQ job consumer; enqueues re-plan jobs consumed by `planner-service`
4. `app/ml/crowd_model.py`, `train.py`, `predict.py` per `docs/PROGRESS.md`
5. Routes: `GET /weather`, `GET /crowd`, `GET /events`

See `docs/PROGRESS.md` (Component 3 section) for the full task checklist.
