import Fastify, { type FastifyInstance } from "fastify";
import { pool } from "./db/pool";
import swaggerPlugin from "./plugins/swagger.plugin";
import healthRoutes from "./routes/health.routes";
import authRoutes from "./routes/auth.routes";

export async function buildApp(): Promise<FastifyInstance> {
  const fastify = Fastify({ logger: true });

  fastify.addHook("onClose", async () => {
    await pool.end();
  });

  await fastify.register(swaggerPlugin);

  await fastify.register(healthRoutes);
  await fastify.register(authRoutes);

  return fastify;
}
