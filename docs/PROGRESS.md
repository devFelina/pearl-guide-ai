# Progress

## Status Legend
| Symbol | Meaning |
|---|---|
| ✅ | Done |
| 🔄 | In Progress |
| ⏳ | Not Started |

---

## Component 1 — User Profiling & Personalization (Member 1)

| Task | Status |
|---|---|
| Project setup — user-service (Node.js + Fastify) | ⏳ |
| Firebase Auth integration | ⏳ |
| DB migrations — users, profiles, preferences tables | ⏳ |
| Auth routes — register, login | ⏳ |
| Profile routes — get / update | ⏳ |
| Preferences routes — travel style, interests, language | ⏳ |
| Travel history routes | ⏳ |
| Preference embedding service (pgvector) | ⏳ |
| Web — OnboardingPage.tsx | ⏳ |
| Web — ProfilePage.tsx | ⏳ |
| MVP complete | ⏳ |

---

## Component 2 — Trip Planning & Optimization (Member 2)

| Task | Status |
|---|---|
| Project setup — planner-service (Python + FastAPI) | ⏳ |
| DB migrations — itineraries, destinations_kb tables | ⏳ |
| pgvector extension enable + embedder setup | ⏳ |
| Destination knowledge base seed data (destinations_seed.json) | ⏳ |
| RAG retriever (pgvector similarity search) | ⏳ |
| LangGraph state schema (state.py) | ⏳ |
| draft_node — LLM itinerary generation | ⏳ |
| feasibility_node — Maps API verification | ⏳ |
| finalize_node — persist itinerary to DB | ⏳ |
| Graph wiring + checkpointer setup (graph.py) | ⏳ |
| POST /plan route | ⏳ |
| POST /replan route (re-plan from checkpoint) | ⏳ |
| GET /itinerary/{id} route | ⏳ |
| Web — PlanTripPage.tsx | ⏳ |
| Web — ItineraryPage.tsx | ⏳ |
| MVP complete | ⏳ |

---

## Component 3 — Real-Time Context Awareness (Member 3)

| Task | Status |
|---|---|
| Project setup — context-service (Python + FastAPI) | ⏳ |
| DB migrations — crowd_data (TimescaleDB), events tables | ⏳ |
| TimescaleDB extension enable | ⏳ |
| Weather client (OpenWeatherMap / Tomorrow.io) | ⏳ |
| Events client (tourism event DB queries) | ⏳ |
| BullMQ job definitions (jobs.py) | ⏳ |
| Scheduler worker (worker.py) | ⏳ |
| Re-plan trigger logic → enqueue job to planner-service | ⏳ |
| Crowd forecasting model (crowd_model.py) | ⏳ |
| Model training script (train.py) | ⏳ |
| Inference wrapper (predict.py) | ⏳ |
| GET /weather route | ⏳ |
| GET /crowd route | ⏳ |
| GET /events route | ⏳ |
| MVP complete | ⏳ |

---

## Component 4 — Travel Services & Recommendations (Member 4)

| Task | Status |
|---|---|
| Project setup — recommendation-service (Node.js) | ⏳ |
| DB migrations — accommodations, restaurants, reviews | ⏳ |
| pgvector RAG service for reviews + hidden gems | ⏳ |
| Accommodation routes + service | ⏳ |
| Food & restaurant routes + service | ⏳ |
| Hidden gems routes + service | ⏳ |
| Budget tracking routes + service | ⏳ |
| Currency conversion service (Exchange Rates API) | ⏳ |
| Web — RecommendationsPage.tsx | ⏳ |
| MVP complete | ⏳ |

---

## Component 5 — Safety, Navigation & Assistance (Member 4)

| Task | Status |
|---|---|
| Project setup — safety-service (Node.js) | ⏳ |
| Google Maps Platform client (maps.service.ts) | ⏳ |
| Emergency services static data (emergency-services.json) | ⏳ |
| Scam alerts static data (scam-alerts.json) | ⏳ |
| Navigation routes + controller | ⏳ |
| Emergency routes + controller | ⏳ |
| Scam alert routes + controller | ⏳ |
| Translator service (direct LLM call) | ⏳ |
| Firebase Cloud Messaging push alerts | ⏳ |
| Web — MapPage.tsx | ⏳ |
| Web — SafetyPage.tsx | ⏳ |
| MVP complete | ⏳ |

---

## Shared / Infrastructure

| Task | Status |
|---|---|
| Monorepo setup (npm workspaces) | ⏳ |
| shared/types — all type definitions | ⏳ |
| docker-compose.yml (Postgres + Redis + all services) | ⏳ |
| API Gateway setup (auth + routing) | ⏳ |
| .env.example with all required keys | ⏳ |
| Web app shell — router, layout, Zustand stores | ⏳ |

---

## Milestones

| Milestone | Target | Status |
|---|---|---|
| All services scaffolded and running locally | — | ⏳ |
| Component 1 MVP — user registration + profile | — | ⏳ |
| Component 2 MVP — basic itinerary generation | — | ⏳ |
| Component 3 MVP — weather trigger + re-plan | — | ⏳ |
| Component 4 MVP — hotel + restaurant recommendations | — | ⏳ |
| Component 5 MVP — map + emergency + translator | — | ⏳ |
| Full end-to-end demo | — | ⏳ |
