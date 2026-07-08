import fp from "fastify-plugin";
import rateLimit from "@fastify/rate-limit";
import type { FastifyInstance } from "fastify";
import { env } from "../config/env";

// In-memory store — fine for a single gateway instance. Once the gateway is
// scaled horizontally, swap to a Redis-backed store (REDIS_URL is already
// available) so limits are shared across instances.
export default fp(async function rateLimitPlugin(fastify: FastifyInstance) {
  await fastify.register(rateLimit, {
    max: env.rateLimitMax,
    timeWindow: "1 minute",
  });
});
