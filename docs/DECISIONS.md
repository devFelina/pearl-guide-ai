# Architecture Decision Records

---

## ADR-001 — LangGraph over plain LangChain or CrewAI

**Status:** Accepted

**Context:**
The trip planning engine needs to draft an itinerary, verify it against live data (maps, opening hours, weather), and retry if the result is infeasible. This is an inherently cyclic loop, not a linear chain.

**Decision:**
Use LangGraph for the agentic planning core.

**Reasoning:**
- LangGraph represents agent logic as a directed graph with typed state, explicit nodes, and conditional edges — cycles are native, which maps directly to the draft → check → retry loop
- Plain LangChain chains are linear; they have no native way to loop back on failure without significant custom code
- CrewAI's role-based abstraction adds token overhead and is a poor fit when the workflow needs fine-grained conditional branching and explicit state management
- LangGraph's checkpointer allows the context-service to resume a planning session from a saved state on a re-plan trigger, without re-running the full graph from scratch

---

## ADR-002 — PostgreSQL + extensions over separate databases

**Status:** Accepted

**Context:**
The system has three distinct data needs: geospatial queries (nearby search, routing), vector search (semantic recommendation), and time-series (crowd and weather history). These could be served by dedicated systems (e.g. PostGIS → separate, Pinecone for vectors, InfluxDB for time-series).

**Decision:**
Use a single PostgreSQL instance with PostGIS, pgvector, and TimescaleDB extensions.

**Reasoning:**
- At Sri Lanka regional scale (well under 10M vectors, time-series in millions of rows), dedicated systems offer no performance advantage and significantly increase operational complexity
- Keeping everything on one Postgres instance means one backup strategy, one connection pool, and one migration system
- pgvector is production-ready for this scale and avoids standing up a separate vector database
- TimescaleDB is a Postgres extension — same host, no additional service

---

## ADR-003 — Python microservices for AI/ML, Node.js for everything else

**Status:** Accepted

**Context:**
The team considered using Node.js for all backend services to keep the stack uniform.

**Decision:**
Python for `planner-service` and `context-service`. Node.js for all other backend services.

**Reasoning:**
- LangGraph, scikit-learn, Prophet, XGBoost, and HuggingFace have no production-equivalent in Node.js
- Keeping AI/ML in Python prevents slow LLM or model inference calls from blocking CRUD request paths in Node services
- The two layers communicate over HTTP on the internal network — no complexity overhead at this scale
- Node.js services handle the majority of request volume (auth, profiles, recommendations, safety lookups) where its async I/O strengths are most relevant

---

## ADR-004 — React + Vite over Flutter

**Status:** Accepted

**Context:**
Flutter was the original client candidate given prior team experience with it. The project was re-evaluated for a web-first approach.

**Decision:**
Use React + Vite with Tailwind CSS.

**Reasoning:**
- The research prototype and presentation targets a web demo, not a production mobile release
- React + Vite has faster cold-start dev experience and easier integration with Google Maps JS SDK
- Zustand is used for global state — lightweight and avoids Redux boilerplate for a team of four
- Mobile-specific features (push alerts, geolocation) are available via browser APIs for the current scope

---

## ADR-005 — Each service owns its own DB migrations

**Status:** Accepted

**Context:**
A shared top-level migrations folder was considered so all schema changes could be tracked in one place.

**Decision:**
Each service maintains its own `db/migrations/` folder.

**Reasoning:**
- With four members working concurrently, a shared migrations folder would be a constant merge conflict source
- Service-level ownership means each member can iterate on their schema independently without touching other services
- PostgreSQL extensions (PostGIS, pgvector, TimescaleDB) are enabled via their own migration files in the services that require them

---

## ADR-006 — API Gateway as single entry point

**Status:** Accepted

**Context:**
The web client could call each service directly.

**Decision:**
All client requests go through a single Node.js/Fastify API gateway.

**Reasoning:**
- Firebase JWT verification and rate limiting are handled once in the gateway rather than duplicated across all services
- The web client has a single base URL regardless of how many services exist internally
- CORS policy is enforced in one place
- Services on the internal network are never exposed directly to the public internet
