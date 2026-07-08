# Architecture

## Overview

Polyglot microservice architecture. Node.js handles CRUD-heavy services. Python owns the AI/ML layer. A single PostgreSQL instance (with PostGIS, pgvector, TimescaleDB extensions) serves as the unified data store. Redis backs the job queue and cache.

---

## System Diagram

```
React + Vite (web/)
        │
        ▼
API Gateway — Node.js / Fastify (backend/gateway/)
        │
 ┌──────┼──────────────────────────┐
 │      │                          │
 ▼      ▼                          ▼
user-   recommendation-         safety-
service service                 service
(Node)  (Node)                  (Node)
 │      │                          │
 └──────┴──────────────────────────┘
                 │
                 ▼
         planner-service ◄─── context-service
           (Python /            (Python / ML)
           LangGraph)               │
                │               Redis + BullMQ
                │               (scheduled polls,
                │                re-plan triggers)
                ▼
   ┌────────────────────────────┐
   │         PostgreSQL          │
   │  PostGIS + pgvector         │
   │  + TimescaleDB              │
   └────────────────────────────┘
                +
             Redis
```

---

## Services

| Service | Language | Port | Role |
|---|---|---|---|
| `gateway` | Node.js / Fastify | 3000 | Auth, rate limiting, routing |
| `user-service` | Node.js | 3001 | User accounts, profiles, preferences |
| `planner-service` | Python / FastAPI | 8001 | LangGraph agent, itinerary generation |
| `context-service` | Python / FastAPI | 8002 | ML forecasting, weather polling, re-plan triggers |
| `recommendation-service` | Node.js | 3002 | Accommodation, food, hidden gems, budget |
| `safety-service` | Node.js | 3003 | Maps, emergency, scam alerts, translation |

---

## Data Layer

| Store | Purpose | Extension / Tool |
|---|---|---|
| PostgreSQL | Primary datastore for all services | — |
| PostGIS | Geospatial queries — nearby search, routing, distance | Postgres extension |
| pgvector | Embeddings for destination KB and review semantic search | Postgres extension |
| TimescaleDB | Time-series crowd and weather history | Postgres extension |
| Redis | Cache + BullMQ job queue for scheduled re-plan triggers | — |

All services share one PostgreSQL instance. Each service owns its own tables and runs its own migrations under `db/migrations/`.

---

## AI / ML Layer

### Component 2 — LangGraph Agent (planner-service)

The planning loop is a stateful directed graph with three nodes:

```
[draft_node] → [feasibility_node] → [finalize_node]
      ▲                │
      └── retry ───────┘ (if infeasible)
```

- `draft_node` — LLM (Claude API) drafts a candidate itinerary from user profile + RAG-retrieved destination data
- `feasibility_node` — calls Google Maps Distance Matrix + Places API to verify travel times and opening hours; never trusts LLM memory for these facts
- `finalize_node` — persists the confirmed itinerary to PostgreSQL

State is checkpointed after each node. On a re-plan trigger from `context-service`, the graph resumes from the checkpoint rather than replanning from scratch.

### Component 3 — ML Forecasting (context-service)

- **Crowd prediction:** Prophet or XGBoost model trained on historical tourism footfall data, stored in TimescaleDB
- **Weather monitoring:** BullMQ job polls OpenWeatherMap on a schedule per active itinerary destination
- **Trigger logic:** If a weather or crowd threshold is breached, the worker enqueues a re-plan job pointing to the affected itinerary ID → `planner-service` picks it up and reruns the feasibility-aware graph

---

## External APIs

| API | Used by |
|---|---|
| Google Maps Platform (Places, Directions, Distance Matrix) | `planner-service`, `safety-service` |
| OpenWeatherMap / Tomorrow.io | `context-service` |
| Exchange Rates API | `recommendation-service` |
| Firebase Auth | `gateway`, `user-service` |
| Firebase Cloud Messaging | `safety-service` |
| Anthropic Claude API | `planner-service`, `safety-service` (translation) |

---

## Communication

- **Web → Gateway:** REST over HTTPS
- **Gateway → Node services:** REST (internal network)
- **Gateway → Python services:** REST (internal network)
- **context-service → planner-service:** Redis job queue (BullMQ) for async re-plan triggers
- **All services → PostgreSQL:** Direct connection via `DATABASE_URL`
- **All services → Redis:** Direct connection via `REDIS_URL`
