# AI Tour Guide — Sri Lanka

An AI-powered travel companion for Sri Lanka that generates personalized itineraries, adapts plans in real time using live data, and assists travelers with navigation, safety, and local recommendations — driven by an agentic AI planning core.

Full product/component breakdown: `docs/init.md`. Architecture: `docs/ARCHITECTURE.md`. Why key technical decisions were made: `docs/DECISIONS.md`. Per-component task tracking: `docs/PROGRESS.md`.

## Current implementation status

Only the **API gateway** (`backend/gateway`) and **user-service auth endpoints** (`backend/user-service`) are real, working code right now. Every other service (`web`, `backend/planner-service`, `backend/context-service`, `backend/recommendation-service`, `backend/safety-service`) exists only as an empty, documented folder structure matching `docs/init.md` — each has its own `SETUP.md` describing what belongs there and pointing at the relevant ADRs and `docs/PROGRESS.md` checklist rows. Build those out following the pattern in `backend/user-service` when you're ready to start your component.

## Prerequisites

- Node.js 20+
- Docker + Docker Compose
- (Python 3.11+ only needed once `planner-service`/`context-service` are scaffolded)

## Firebase project setup

The whole team shares one Firebase project for this app — do this once per project (not per machine); every teammate then just downloads their own copy of the service account key in step 3.

1. **Create the project** — [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → give it a name (e.g. `pearl-guide-ai`) → follow the wizard (Google Analytics is optional, not needed here).
2. **Enable sign-in providers** — in the console, go to **Build → Authentication → Sign-in method** and enable:
   - **Email/Password** — toggle it on (no further config needed)
   - **Google** — toggle it on, pick a support email when prompted
   
   Both are needed since the design supports Google sign-in *and* plain email/password (see "Auth design" below) — the backend treats either the same way.
3. **Get the service account key** (this is what the backend needs) — **Project settings** (gear icon) → **Service accounts** tab → **Generate new private key** → confirm. This downloads a JSON file.
   - Save it as `secrets/firebase-service-account.json` in this repo (see `secrets/README.md`) — **never commit this file**, it's already gitignored.
4. **Get the project ID** — same **Project settings** page, **General** tab → copy the **Project ID** (not the "Project name" or "Project number") → set it as `FIREBASE_PROJECT_ID` in `.env`.
5. *(Only needed once `web/` is scaffolded)* — **General** tab → **Your apps** → add a **Web app** → copy the generated `firebaseConfig` object (`apiKey`, `authDomain`, etc.). That's what the Firebase Client SDK in the web app uses to sign users in directly; the backend doesn't need it.

## Setup on a new machine

```bash
git clone <repo-url>
cd pearl-guide-ai

make env       # copies .env.example -> .env — fill in the values it asks for
make install   # npm install across all workspaces + builds shared/types
```

Before starting anything, drop your Firebase service account key at `secrets/firebase-service-account.json` and fill in `FIREBASE_PROJECT_ID` in `.env` — see "Firebase project setup" above (or `secrets/README.md` for just the file-placement steps) if you don't have these yet.

### Run everything in Docker

```bash
make up      # builds + starts postgres, redis, gateway, user-service
make migrate # runs user-service's Postgres migrations
```

### Run services natively (faster iteration)

```bash
make dev     # starts postgres+redis in Docker, then runs gateway + user-service natively with hot reload
make migrate # (in another shell) run migrations against that Postgres
```

`make dev` waits for Postgres/Redis to report healthy before starting both services, and a single Ctrl+C stops both. If you'd rather run each service in its own terminal instead, use `make infra-up` followed by `make dev-gateway` / `make dev-user` in separate shells.

Native dev reads `DATABASE_URL`/`USER_SERVICE_URL`/etc. from `.env` as `localhost` URLs; the Docker Compose stack overrides those to container hostnames internally — see the comments in `.env.example` and `docker-compose.yml` if something can't connect.

Stop everything with `make down` (Docker stack) or Ctrl-C (native processes). `make logs` tails the Docker stack; `make db-shell` opens a `psql` shell into the Dockerized Postgres.

### API docs

Both services expose interactive Swagger UI once running:

- Gateway: http://localhost:3000/docs
- user-service: http://localhost:3001/docs (only reachable directly in native/dev mode — in the Docker stack it's internal-only, per ADR-006)

The gateway's docs cover its own health checks; the actual `/auth/register` / `/auth/me` request/response schemas are documented on user-service's `/docs` and reached in practice through the gateway's `/api/users/*` proxy.

## How migrations work

Each service owns its own migrations under its own `db/migrations/` folder — there is no shared/global migrations directory (ADR-005 in `docs/DECISIONS.md`), so four people can evolve schemas independently without merge conflicts.

`backend/user-service` uses [`node-pg-migrate`](https://github.com/salsita/node-pg-migrate) with plain JS migration files (no ORM) — this keeps schema changes as explicit SQL-ish steps and won't fight the PostGIS/pgvector/TimescaleDB column types other services will add later.

```bash
make migrate                       # run all pending user-service migrations
make migrate-create name=add-thing # scaffold a new migration file
```

If a service needs a Postgres extension (PostGIS, pgvector, TimescaleDB), enable it from that service's own migration with `CREATE EXTENSION IF NOT EXISTS ...` — don't add it to a shared init script. The Postgres image (`timescale/timescaledb-ha:pg16`) already bundles all three extensions as installed binaries; enabling one is just a migration away, not an image change.

When a new backend service is scaffolded, give it its own `db/migrations/` folder and its own migration runner script following `backend/user-service/package.json`'s `migrate:up` / `migrate:down` / `migrate:create` scripts as the template.

## Auth design

Firebase Auth is the identity provider (ADR-006). The web app signs users in directly via the **Firebase Client SDK** — both Google sign-in and email/password — which issues and silently refreshes ID tokens client-side. The backend never handles a password or a refresh token:

- **Gateway** verifies the Firebase ID token (`firebase-admin`'s `verifyIdToken`) on every proxied request, then strips any client-supplied `x-user-*`/`x-gateway-secret` headers and injects freshly-derived ones (`x-user-id`, `x-user-email`, `x-user-provider`, `x-gateway-secret`) before forwarding to the internal service. This centralizes JWT verification in one place, per ADR-006.
- **user-service** trusts those injected headers rather than re-verifying the Firebase token itself, but only if `x-gateway-secret` matches `GATEWAY_INTERNAL_SECRET` — this stops a request from spoofing an identity if this service's port were ever reachable directly instead of only through the gateway. It exposes `POST /auth/register` (idempotent — creates or touches the caller's profile row, works for either sign-in provider) and `GET /auth/me` (returns the caller's profile, 404 if not registered yet).
- There is no backend login/session/refresh endpoint — Firebase already owns that lifecycle.

**Known tradeoff:** if `GATEWAY_INTERNAL_SECRET` leaked, or `user-service`'s port were published outside the internal network, this header-trust scheme would be bypassable. Mitigated today by never publishing `user-service`'s port in front of untrusted traffic; the natural upgrade path once more internal services exist is mTLS or independent re-verification per service.

## Makefile reference

| Target | What it does |
|---|---|
| `help` | List all targets (default) |
| `env` | Copy `.env.example` → `.env` if it doesn't exist yet |
| `install` | `npm install` across workspaces + build `shared/types` |
| `infra-up` | Start only Postgres + Redis in Docker (`docker-compose.infra.yml`, no app builds), wait for healthy |
| `infra-down` / `infra-logs` | Stop / tail logs for the infra-only stack |
| `dev` | `infra-up`, then run gateway + user-service natively with hot reload (one Ctrl+C stops both) |
| `up` | Build and start the full Docker stack (postgres, redis, gateway, user-service) |
| `down` | Stop the full Docker stack |
| `migrate` | Run user-service's pending migrations |
| `migrate-create name=...` | Scaffold a new user-service migration |
| `dev-gateway` / `dev-user` | Run only that one service natively with hot reload |
| `logs` | Tail logs from the full Docker stack |
| `db-shell` | Open a `psql` shell into the Dockerized Postgres (infra-only stack) |
| `clean` | Stop both Docker stacks (removing volumes) and remove `node_modules`/`dist` |

## Team

| Member | Owns |
|---|---|
| Member 1 | `backend/user-service` + web profile & onboarding pages |
| Member 2 | `backend/planner-service` |
| Member 3 | `backend/context-service` |
| Member 4 | `backend/recommendation-service` + `backend/safety-service` + web UI |

See `docs/init.md` for the full component breakdown and `docs/PROGRESS.md` for current status of every task.
