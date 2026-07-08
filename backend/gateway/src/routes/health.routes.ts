import type { FastifyInstance } from "fastify";
import { env } from "../config/env";

const gatewayHealthResponse = {
  type: "object",
  properties: {
    status: { type: "string", enum: ["ok"] },
    service: { type: "string" },
  },
};

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/health",
    {
      schema: {
        tags: ["health"],
        summary: "Gateway self health check",
        response: { 200: gatewayHealthResponse },
      },
    },
    async () => ({ status: "ok", service: "gateway" })
  );

  fastify.get(
    "/api/users/health",
    {
      schema: {
        tags: ["health"],
        summary: "user-service health check, relayed through the gateway",
        description:
          "Unauthenticated infra diagnostic relay — lets you confirm the gateway can reach user-service without needing a Firebase token on hand.",
        response: {
          200: {
            type: "object",
            properties: {
              status: { type: "string" },
              service: { type: "string" },
              db: { type: "string" },
            },
          },
          502: {
            type: "object",
            properties: {
              status: { type: "string", enum: ["error"] },
              service: { type: "string" },
              message: { type: "string" },
            },
          },
        },
      },
    },
    async (_request, reply) => {
      try {
        const response = await fetch(`${env.userServiceUrl}/health`);
        const body = await response.json();
        reply.code(response.status).send(body);
      } catch (err) {
        reply.code(502).send({ status: "error", service: "user-service", message: (err as Error).message });
      }
    }
  );
}
