import path from "node:path";
import dotenv from "dotenv";

// Services run with their package directory as cwd (npm workspaces), but the
// single .env file (and secrets/ folder) lives at the repo root — resolve
// both explicitly from there instead of relying on process.cwd().
const repoRoot = path.resolve(__dirname, "../../../../");

dotenv.config({ path: path.join(repoRoot, ".env") });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.GATEWAY_PORT ?? 3000),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX ?? 100),
  userServiceUrl: required("USER_SERVICE_URL"),
  gatewayInternalSecret: required("GATEWAY_INTERNAL_SECRET"),
  firebaseProjectId: required("FIREBASE_PROJECT_ID"),
  // Resolved relative to the repo root (not process.cwd()) so it works the
  // same whether run natively (cwd = backend/gateway) or in Docker.
  firebaseServiceAccountKey: path.resolve(repoRoot, required("FIREBASE_SERVICE_ACCOUNT_KEY")),
};
