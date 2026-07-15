POSTGRES_USER ?= tourguide
POSTGRES_DB ?= tourguide

.PHONY: help env install infra-up infra-down infra-logs dev up down migrate migrate-create dev-gateway dev-user dev-web logs db-shell clean

help:
	@echo "Available targets:"
	@echo "  env             Copy .env.example to .env (only if .env doesn't exist yet)"
	@echo "  install         Install workspace deps, build shared/types, and install app/web deps"
	@echo "  infra-up        Start only Postgres + Redis in Docker (docker-compose.infra.yml, no app builds — for running services natively)"
	@echo "  infra-down      Stop the infra-only stack"
	@echo "  infra-logs      Tail logs from the infra-only stack"
	@echo "  dev             Start infra (Docker) then run gateway + user-service + the web UI natively with hot reload, one Ctrl+C stops all"
	@echo "  up              Start the full stack in Docker (postgres, redis, gateway, user-service)"
	@echo "  down            Stop the full Docker stack"
	@echo "  migrate         Run user-service migrations (up)"
	@echo "  migrate-create  Create a new user-service migration, e.g. make migrate-create name=add-x"
	@echo "  dev-gateway     Run only the gateway locally with hot reload"
	@echo "  dev-user        Run only user-service locally with hot reload"
	@echo "  dev-web         Run only the web UI locally with hot reload (Vite, app/web)"
	@echo "  logs            Tail logs from the full Docker stack"
	@echo "  db-shell        Open a psql shell into the Dockerized Postgres (infra-only stack)"
	@echo "  clean           Stop both Docker stacks (removing volumes) and remove node_modules/dist"

env:
	@if [ -f .env ]; then \
		echo ".env already exists, skipping"; \
	else \
		cp .env.example .env; \
		echo "Created .env from .env.example — fill in required values before continuing"; \
	fi

install:
	npm install
	npm run build:shared
	npm install --prefix app/web

infra-up:
	docker compose -f docker-compose.infra.yml up -d --wait

infra-down:
	docker compose -f docker-compose.infra.yml down

infra-logs:
	docker compose -f docker-compose.infra.yml logs -f

dev: infra-up
	npx concurrently -n gateway,user-service,web -c blue,green,magenta \
		"npm run dev -w backend/gateway" \
		"npm run dev -w backend/user-service" \
		"npm run dev --prefix app/web"

up:
	docker compose up -d --build

down:
	docker compose down

migrate:
	npm run migrate:up -w backend/user-service

migrate-create:
	npm run migrate:create -w backend/user-service -- $(name)

dev-gateway:
	npm run dev -w backend/gateway

dev-user:
	npm run dev -w backend/user-service

dev-web:
	npm run dev --prefix app/web

logs:
	docker compose logs -f

db-shell:
	docker compose -f docker-compose.infra.yml exec postgres psql -U $(POSTGRES_USER) -d $(POSTGRES_DB)

clean:
	docker compose down -v
	docker compose -f docker-compose.infra.yml down -v
	rm -rf node_modules dist
	rm -rf shared/types/node_modules shared/types/dist
	rm -rf backend/gateway/node_modules backend/gateway/dist
	rm -rf backend/user-service/node_modules backend/user-service/dist
	rm -rf app/web/node_modules app/web/dist
