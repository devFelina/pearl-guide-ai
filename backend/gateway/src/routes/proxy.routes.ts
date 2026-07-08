import httpProxy from "@fastify/http-proxy";
import type { FastifyInstance, FastifyRequest } from "fastify";
import { env } from "../config/env";

// Anti-spoofing: strip any of these if a client sent them directly, then
// re-inject trusted values derived from the token verified by
// fastify.authenticate. user-service trusts these headers only because
// x-gateway-secret proves the request came through us — see
// backend/user-service/src/middleware/identity.middleware.ts.
const TRUSTED_HEADERS = ["x-user-id", "x-user-email", "x-user-provider", "x-gateway-secret"];

export default async function proxyRoutes(fastify: FastifyInstance) {
  await fastify.register(httpProxy, {
    prefix: "/api/users",
    upstream: env.userServiceUrl,
    rewritePrefix: "/",
    preHandler: fastify.authenticate,
    replyOptions: {
      rewriteRequestHeaders: (originalReq, headers) => {
        const request = originalReq as unknown as FastifyRequest;

        for (const header of TRUSTED_HEADERS) {
          delete headers[header];
        }

        return {
          ...headers,
          "x-user-id": request.user?.firebaseUid ?? "",
          "x-user-email": request.user?.email ?? "",
          "x-user-provider": request.user?.provider ?? "",
          "x-gateway-secret": env.gatewayInternalSecret,
        };
      },
    },
  });
}
