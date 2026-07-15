import { useAuthStore } from "@/store/auth-store";

export function useAuth() {
  const firebaseUser = useAuthStore((state) => state.firebaseUser);
  const profile = useAuthStore((state) => state.profile);
  const status = useAuthStore((state) => state.status);
  const logout = useAuthStore((state) => state.logout);

  return { firebaseUser, profile, status, logout };
}
