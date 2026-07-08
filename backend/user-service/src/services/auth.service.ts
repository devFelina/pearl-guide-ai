import type { User, AuthIdentity } from "@pearl-guide/shared-types";
import { query } from "../db/pool";

interface UserRow {
  id: number;
  firebase_uid: string;
  email: string;
  display_name: string | null;
  auth_provider: string;
  created_at: string;
  updated_at: string;
}

function toUser(row: UserRow): User {
  return {
    id: row.id,
    firebaseUid: row.firebase_uid,
    email: row.email,
    displayName: row.display_name,
    authProvider: row.auth_provider,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function registerUser(identity: AuthIdentity): Promise<User> {
  const result = await query<UserRow>(
    `INSERT INTO users (firebase_uid, email, auth_provider)
     VALUES ($1, $2, $3)
     ON CONFLICT (firebase_uid)
     DO UPDATE SET email = EXCLUDED.email, updated_at = now()
     RETURNING *`,
    [identity.firebaseUid, identity.email, identity.provider]
  );

  return toUser(result.rows[0]);
}

export async function getUserByFirebaseUid(firebaseUid: string): Promise<User | null> {
  const result = await query<UserRow>("SELECT * FROM users WHERE firebase_uid = $1", [firebaseUid]);
  return result.rows[0] ? toUser(result.rows[0]) : null;
}
