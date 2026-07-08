import fs from "node:fs";
import fp from "fastify-plugin";
import * as admin from "firebase-admin";
import type { FastifyInstance } from "fastify";
import { env } from "../config/env";

export default fp(async function firebasePlugin(fastify: FastifyInstance) {
  if (admin.apps.length === 0) {
    const serviceAccount = JSON.parse(
      fs.readFileSync(env.firebaseServiceAccountKey, "utf-8")
    );

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: env.firebaseProjectId,
    });
  }

  fastify.decorate("firebaseAdmin", admin);
});
