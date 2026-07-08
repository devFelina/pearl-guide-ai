export const userJsonSchema = {
  $id: "User",
  type: "object",
  properties: {
    id: { type: "number" },
    firebaseUid: { type: "string" },
    email: { type: "string" },
    displayName: { type: ["string", "null"] },
    authProvider: { type: "string", description: "Firebase sign-in provider, e.g. 'password' or 'google.com'" },
    createdAt: { type: "string", format: "date-time" },
    updatedAt: { type: "string", format: "date-time" },
  },
};

export const apiErrorJsonSchema = {
  $id: "ApiError",
  type: "object",
  properties: {
    success: { type: "boolean", enum: [false] },
    error: {
      type: "object",
      properties: {
        code: { type: "string" },
        message: { type: "string" },
      },
    },
  },
};

export const identityHeadersJsonSchema = {
  type: "object",
  properties: {
    "x-gateway-secret": {
      type: "string",
      description: "Shared secret proving the request came through the gateway",
    },
    "x-user-id": { type: "string", description: "Firebase UID, injected by the gateway" },
    "x-user-email": { type: "string", description: "Injected by the gateway" },
    "x-user-provider": { type: "string", description: "Injected by the gateway" },
  },
  required: ["x-gateway-secret", "x-user-id"],
};
