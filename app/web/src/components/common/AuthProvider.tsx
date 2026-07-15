import axios from "axios";
import { onIdTokenChanged } from "firebase/auth";
import { useEffect } from "react";

import { fetchMe, registerUser } from "@/api/auth.api";
import { auth } from "@/lib/firebase";
import { useAuthStore } from "@/store/auth-store";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setFirebaseUser = useAuthStore((state) => state.setFirebaseUser);
  const setProfile = useAuthStore((state) => state.setProfile);
  const setStatus = useAuthStore((state) => state.setStatus);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);

      if (!firebaseUser) {
        setProfile(null);
        setStatus("unauthenticated");
        return;
      }

      try {
        const response = await fetchMe();
        if (response.success) {
          setProfile(response.data);
          setStatus("authenticated");
          return;
        }
        setStatus("unauthenticated");
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          try {
            await registerUser();
            const response = await fetchMe();
            if (response.success) {
              setProfile(response.data);
              setStatus("authenticated");
              return;
            }
          } catch {
            // profile registration failed; fall through to unauthenticated
          }
        }
        setProfile(null);
        setStatus("unauthenticated");
      }
    });

    return unsubscribe;
  }, [setFirebaseUser, setProfile, setStatus]);

  return children;
}
