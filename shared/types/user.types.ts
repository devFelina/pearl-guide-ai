export interface User {
  id: number;
  firebaseUid: string;
  email: string;
  displayName: string | null;
  authProvider: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthIdentity {
  firebaseUid: string;
  email: string;
  provider: string;
}
