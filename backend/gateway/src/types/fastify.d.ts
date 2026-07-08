import "fastify";
import type * as admin from "firebase-admin";
import type { AuthIdentity } from "@pearl-guide/shared-types";

declare module "fastify" {
  interface FastifyRequest {
    user?: AuthIdentity;
  }

  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
    firebaseAdmin: typeof admin;
  }
}
