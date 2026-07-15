import type { User as FirebaseUser } from "firebase/auth";
import { signOut } from "firebase/auth";
import { create } from "zustand";

import { auth } from "@/lib/firebase";
import type { User } from "@/types/user.types";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthState {
  firebaseUser: FirebaseUser | null;
  profile: User | null;
  status: AuthStatus;
  setFirebaseUser: (user: FirebaseUser | null) => void;
  setProfile: (profile: User | null) => void;
  setStatus: (status: AuthStatus) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  firebaseUser: null,
  profile: null,
  status: "loading",
  setFirebaseUser: (firebaseUser) => set({ firebaseUser }),
  setProfile: (profile) => set({ profile }),
  setStatus: (status) => set({ status }),
  logout: async () => {
    await signOut(auth);
    set({ firebaseUser: null, profile: null, status: "unauthenticated" });
  },
}));
