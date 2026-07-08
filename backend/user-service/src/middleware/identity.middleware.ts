import type { FastifyRequest, FastifyReply } from "fastify";
import { fail } from "@pearl-guide/shared-types";
import { env } from "../config/env";

// This service is never exposed to clients directly (ADR-006) — the gateway
// is the only caller, and it already verified the Firebase ID token. We trust
// the identity headers it injects, gated by a shared secret so a request that
// somehow reaches this service without going through the gateway is rejected
// rather than silently trusting a forged x-user-id.
export async function identityMiddleware(request: FastifyRequest, reply: FastifyReply) {
  const secret = request.headers["x-gateway-secret"];
  if (secret !== env.gatewayInternalSecret) {
    reply.code(403).send(fail("FORBIDDEN", "Request did not come through the gateway"));
    return;
  }

  const firebaseUid = request.headers["x-user-id"];
  const email = request.headers["x-user-email"];
  const provider = request.headers["x-user-provider"];

  if (typeof firebaseUid !== "string" || !firebaseUid) {
    reply.code(401).send(fail("UNAUTHENTICATED", "Missing identity headers"));
    return;
  }

  request.identity = {
    firebaseUid,
    email: typeof email === "string" ? email : "",
    provider: typeof provider === "string" ? provider : "",
  };
}
