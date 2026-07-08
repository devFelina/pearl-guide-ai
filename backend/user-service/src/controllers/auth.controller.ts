import type { FastifyRequest, FastifyReply } from "fastify";
import { ok, fail } from "@pearl-guide/shared-types";
import { registerUser, getUserByFirebaseUid } from "../services/auth.service";

export async function registerHandler(request: FastifyRequest, reply: FastifyReply) {
  const user = await registerUser(request.identity!);
  reply.send(ok(user));
}

export async function meHandler(request: FastifyRequest, reply: FastifyReply) {
  const user = await getUserByFirebaseUid(request.identity!.firebaseUid);

  if (!user) {
    reply.code(404).send(fail("NOT_FOUND", "No profile registered for this account yet"));
    return;
  }

  reply.send(ok(user));
}
