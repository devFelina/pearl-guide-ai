import fp from "fastify-plugin";
import type { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { fail } from "@pearl-guide/shared-types";

export default fp(async function authPlugin(fastify: FastifyInstance) {
  fastify.decorate(
    "authenticate",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const header = request.headers.authorization;
      const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

      if (!token) {
        reply.code(401).send(fail("UNAUTHENTICATED", "Missing bearer token"));
        return;
      }

      try {
        const decoded = await fastify.firebaseAdmin.auth().verifyIdToken(token);
        request.user = {
          firebaseUid: decoded.uid,
          email: decoded.email ?? "",
          provider: decoded.firebase.sign_in_provider,
        };
      } catch {
        reply.code(401).send(fail("UNAUTHENTICATED", "Invalid or expired token"));
      }
    }
  );
});
