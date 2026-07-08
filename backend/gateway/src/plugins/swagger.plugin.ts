import fp from "fastify-plugin";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import type { FastifyInstance } from "fastify";

export default fp(async function swaggerPlugin(fastify: FastifyInstance) {
  await fastify.register(swagger, {
    openapi: {
      openapi: "3.0.0",
      info: {
        title: "AI Tour Guide — Gateway API",
        description:
          "Single entry point for all client requests (ADR-006). Verifies the caller's Firebase ID token, applies CORS/rate limiting, " +
          "then proxies authenticated requests to internal services. Routes under /api/users/* are a direct proxy to user-service — " +
          "their full request/response schemas are documented on user-service's own /docs (see backend/user-service), not duplicated here.",
        version: "0.1.0",
      },
      tags: [{ name: "health", description: "Gateway and downstream service health checks" }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            description: "Firebase ID token obtained client-side via the Firebase Client SDK",
          },
        },
      },
    },
    // Preserve addSchema's $id as the component name — the default resolver
    // names every shared schema "def-0", "def-1", etc.
    refResolver: {
      buildLocalReference: (json: { $id?: string }, _baseUri: unknown, _fragment: unknown, index: number) =>
        json.$id ?? `def-${index}`,
    },
    // @fastify/http-proxy auto-registers its own untagged wildcard routes
    // (/api/users/, /api/users/{*}) to do the actual proxying — hide anything
    // without an explicit tag so only routes we've deliberately documented
    // (health checks here; register/me on user-service's own /docs) show up.
    hideUntagged: true,
  });

  await fastify.register(swaggerUi, {
    routePrefix: "/docs",
  });
});
