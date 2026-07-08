# AI Tour Guide — Sri Lanka

An AI-powered travel companion for Sri Lanka that generates personalized itineraries, adapts plans in real time using live data, and assists travelers with navigation, safety, and local recommendations — driven by an agentic AI planning core.

---

## Team

| Member | Owns |
|---|---|
| Member 1 | `backend/user-service` + web profile & onboarding pages |
| Member 2 | `backend/planner-service` |
| Member 3 | `backend/context-service` |
| Member 4 | `backend/recommendation-service` + `backend/safety-service` + web UI |

---

## Components

### Component 1 — User Profiling & Personalization Engine
> Understand the traveler and generate personalized recommendations.

**Features**
- User registration & onboarding
- Travel style profiling
- Interest preference selection
- Language selection & localization
- Travel history & rebooking assistant

**MVP:** User account creation + preference collection + profile storage.

---

### Component 2 — Intelligent Trip Planning & Optimization Engine
> Generate practical and personalized itineraries using Agentic AI.

**Features**
- Trip duration & destination planner
- Multi-destination route planning
- Smart transportation assistant
- AI itinerary generator
- Hour-by-hour schedule planner
- Activity-to-destination recommendation engine
- Destination activity knowledge base

**MVP:** Generate itinerary from destination + budget + duration + interests.

---

### Component 3 — Real-Time Context Awareness Engine
> Continuously adapt plans using live external data.

**Features**
- Weather-aware trip optimization
- Rain alerts & auto-replanning
- Crowd prediction & peak-time analysis
- Events & festival recommendation system
- Annual tourism event database

**MVP:** Weather API integration + itinerary adjustment trigger.

---

### Component 4 — Travel Services & Experience Recommendation Engine
> Recommend attractions, accommodation, food, and local experiences.

**Features**
- Accommodation recommendation system
- Food & restaurant recommendation system
- Reviews & ratings integration
- Hidden gems discovery
- Budget management & tracking
- Live currency conversion

**MVP:** Hotel + restaurant recommendations with estimated costs.

---

### Component 5 — Safety, Navigation & Travel Assistance Engine
> Provide support, navigation, security, and communication assistance during travel.

**Features**
- Interactive map & navigation
- Emergency assistance layer
- Travel safety & scam alert system
- Language translator & phrasebook
- Location-based alerts

**MVP:** Map + emergency services + translator.

---

## Folder Structure

```
ai-tour-guide/
├── web/
│   ├── public/
│   └── src/
│       ├── api/
│       │   ├── client.ts
│       │   ├── user.api.ts
│       │   ├── planner.api.ts
│       │   ├── recommendation.api.ts
│       │   └── safety.api.ts
│       ├── components/
│       │   ├── common/
│       │   ├── profile/
│       │   ├── itinerary/
│       │   ├── recommendations/
│       │   └── safety/
│       ├── pages/
│       │   ├── OnboardingPage.tsx
│       │   ├── ProfilePage.tsx
│       │   ├── PlanTripPage.tsx
│       │   ├── ItineraryPage.tsx
│       │   ├── RecommendationsPage.tsx
│       │   ├── MapPage.tsx
│       │   └── SafetyPage.tsx
│       ├── store/
│       ├── hooks/
│       ├── utils/
│       ├── types/
│       ├── router.tsx
│       ├── App.tsx
│       └── main.tsx
│
├── backend/
│   ├── gateway/
│   │   └── src/
│   │       ├── plugins/
│   │       └── routes/
│   │
│   ├── user-service/              # Component 1 — Member 1
│   │   └── src/
│   │       ├── routes/
│   │       ├── controllers/
│   │       ├── services/
│   │       └── db/
│   │           └── migrations/
│   │
│   ├── planner-service/           # Component 2 — Member 2
│   │   └── app/
│   │       ├── api/
│   │       ├── agent/
│   │       │   └── nodes/
│   │       ├── tools/
│   │       ├── rag/
│   │       └── db/
│   │           └── migrations/
│   │
│   ├── context-service/           # Component 3 — Member 3
│   │   └── app/
│   │       ├── api/
│   │       ├── scheduler/
│   │       ├── ml/
│   │       ├── integrations/
│   │       └── db/
│   │           └── migrations/
│   │
│   ├── recommendation-service/    # Component 4 — Member 4
│   │   └── src/
│   │       ├── routes/
│   │       ├── controllers/
│   │       ├── services/
│   │       └── db/
│   │           └── migrations/
│   │
│   └── safety-service/            # Component 5 — Member 4
│       └── src/
│           ├── routes/
│           ├── controllers/
│           ├── services/
│           └── data/
│
├── shared/
│   └── types/
│       ├── user.types.ts
│       ├── itinerary.types.ts
│       ├── recommendation.types.ts
│       └── api-response.types.ts
│
├── docker-compose.yml
├── .env.example
├── CLAUDE.md
├── README.md
├── ARCHITECTURE.md
├── DECISIONS.md
└── PROGRESS.md
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker + Docker Compose
- PostgreSQL 16 (via Docker)
- Redis 7 (via Docker)

### Environment Setup
```bash
cp .env.example .env
# Fill in all keys in .env
```

### Run all services
```bash
docker-compose up
```

### Run individually
```bash
# Node services
cd backend/user-service && npm install && npm run dev

# Python services
cd backend/planner-service && pip install -r requirements.txt && uvicorn app.main:app --reload
```

---

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/tourguide
REDIS_URL=redis://localhost:6379
ANTHROPIC_API_KEY=
GOOGLE_MAPS_API_KEY=
OPENWEATHER_API_KEY=
EXCHANGE_RATES_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_SERVICE_ACCOUNT_KEY=
```
