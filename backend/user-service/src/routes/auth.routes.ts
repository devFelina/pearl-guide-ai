import type { FastifyInstance } from "fastify";
import { identityMiddleware } from "../middleware/identity.middleware";
import { registerHandler, meHandler } from "../controllers/auth.controller";
import { identityHeadersJsonSchema } from "../schemas/user.schema";

const successResponse = {
  type: "object",
  properties: {
    success: { type: "boolean", enum: [true] },
    data: { $ref: "User#" },
  },
};

export default async function authRoutes(fastify: FastifyInstance) {
  fastify.post(
    "/auth/register",
    {
      preHandler: identityMiddleware,
      schema: {
        tags: ["auth"],
        summary: "Register or sync the current user's profile",
        description:
          "Idempotent — creates the profile row on first call for this Firebase UID, otherwise just refreshes it. " +
          "Works the same regardless of which Firebase sign-in provider was used (Google or email/password).",
        security: [{ gatewaySecret: [] }],
        headers: identityHeadersJsonSchema,
        response: {
          200: successResponse,
          401: { $ref: "ApiError#", description: "Missing identity headers" },
          403: { $ref: "ApiError#", description: "Request did not come through the gateway" },
        },
      },
    },
    registerHandler
  );

  fastify.get(
    "/auth/me",
    {
      preHandler: identityMiddleware,
      schema: {
        tags: ["auth"],
        summary: "Get the current user's profile",
        description: "Looks up the caller's profile by the Firebase UID from the gateway-injected identity headers.",
        security: [{ gatewaySecret: [] }],
        headers: identityHeadersJsonSchema,
        response: {
          200: successResponse,
          401: { $ref: "ApiError#", description: "Missing identity headers" },
          403: { $ref: "ApiError#", description: "Request did not come through the gateway" },
          404: { $ref: "ApiError#", description: "No profile registered yet for this account" },
        },
      },
    },
    meHandler
  );
}
