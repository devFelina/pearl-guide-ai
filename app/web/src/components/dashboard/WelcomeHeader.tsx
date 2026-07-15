import { useAuth } from "@/hooks/use-auth";

export function WelcomeHeader() {
  const { profile, firebaseUser } = useAuth();
  const displayName = profile?.displayName ?? firebaseUser?.displayName;

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">Dashboard</p>
      <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight">
        Welcome{displayName ? `, ${displayName}` : ""}
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        This is a temporary home base. Itinerary planning, recommendations, and safety tools will
        land here as the rest of Pearl Guide AI comes online.
      </p>
    </div>
  );
}
