import type { FastifyInstance } from "fastify";
import { pool } from "../db/pool";

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/health",
    {
      schema: {
        tags: ["health"],
        summary: "Service and database health check",
        response: {
          200: {
            type: "object",
            properties: {
              status: { type: "string", enum: ["ok"] },
              service: { type: "string" },
              db: { type: "string", enum: ["connected"] },
            },
          },
          503: {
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
        await pool.query("SELECT 1");
        reply.send({ status: "ok", service: "user-service", db: "connected" });
      } catch (err) {
        reply.code(503).send({ status: "error", service: "user-service", message: (err as Error).message });
      }
    }
  );
}
