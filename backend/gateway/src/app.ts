import Fastify, { type FastifyInstance } from "fastify";
import firebasePlugin from "./plugins/firebase.plugin";
import authPlugin from "./plugins/auth.plugin";
import corsPlugin from "./plugins/cors.plugin";
import rateLimitPlugin from "./plugins/rate-limit.plugin";
import swaggerPlugin from "./plugins/swagger.plugin";
import healthRoutes from "./routes/health.routes";
import proxyRoutes from "./routes/proxy.routes";

export async function buildApp(): Promise<FastifyInstance> {
  const fastify = Fastify({ logger: true });

  await fastify.register(corsPlugin);
  await fastify.register(rateLimitPlugin);
  await fastify.register(firebasePlugin);
  await fastify.register(authPlugin);
  await fastify.register(swaggerPlugin);

  await fastify.register(healthRoutes);
  await fastify.register(proxyRoutes);

  return fastify;
}
