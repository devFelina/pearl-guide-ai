import path from "node:path";
import dotenv from "dotenv";

// Services run with their package directory as cwd (npm workspaces), but the
// single .env file lives at the repo root — load it explicitly from there.
dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.USER_SERVICE_PORT ?? 3001),
  databaseUrl: required("DATABASE_URL"),
  gatewayInternalSecret: required("GATEWAY_INTERNAL_SECRET"),
};
