import "fastify";
import type { AuthIdentity } from "@pearl-guide/shared-types";

declare module "fastify" {
  interface FastifyRequest {
    identity?: AuthIdentity;
  }
}
