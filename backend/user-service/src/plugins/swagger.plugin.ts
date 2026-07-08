import fp from "fastify-plugin";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import type { FastifyInstance } from "fastify";
import { userJsonSchema, apiErrorJsonSchema } from "../schemas/user.schema";

export default fp(async function swaggerPlugin(fastify: FastifyInstance) {
  fastify.addSchema(userJsonSchema);
  fastify.addSchema(apiErrorJsonSchema);

  await fastify.register(swagger, {
    openapi: {
      openapi: "3.0.0",
      info: {
        title: "AI Tour Guide — User Service API",
        description:
          "Component 1 — user accounts/profiles. Not exposed publicly; reached only through the gateway at /api/users/* (see the gateway's own /docs). " +
          "Every route here trusts the identity headers the gateway injects after verifying the caller's Firebase ID token — see the root README's 'Auth design' section.",
        version: "0.1.0",
      },
      tags: [
        { name: "health", description: "Service and dependency health checks" },
        { name: "auth", description: "Profile registration and lookup, keyed by Firebase UID" },
      ],
      components: {
        securitySchemes: {
          gatewaySecret: {
            type: "apiKey",
            in: "header",
            name: "x-gateway-secret",
            description: "Shared secret only the gateway knows — see GATEWAY_INTERNAL_SECRET",
          },
        },
      },
    },
    // Preserve addSchema's $id (e.g. "User") as the component name — the
    // default resolver names every shared schema "def-0", "def-1", etc.
    refResolver: {
      buildLocalReference: (json: { $id?: string }, _baseUri: unknown, _fragment: unknown, index: number) =>
        json.$id ?? `def-${index}`,
    },
    // Only show routes we've deliberately tagged/documented.
    hideUntagged: true,
  });

  await fastify.register(swaggerUi, {
    routePrefix: "/docs",
  });
});
