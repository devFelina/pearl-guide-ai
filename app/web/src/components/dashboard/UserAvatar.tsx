import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import { initialsFor } from "@/lib/user-display";

export function UserAvatar({ className }: { className?: string }) {
  const { profile, firebaseUser } = useAuth();
  const displayName = profile?.displayName ?? firebaseUser?.displayName ?? null;
  const email = profile?.email ?? firebaseUser?.email ?? "";
  const photoURL = firebaseUser?.photoURL ?? undefined;

  return (
    <Avatar className={className}>
      {photoURL ? (
        <AvatarImage src={photoURL} alt={displayName ?? email} referrerPolicy="no-referrer" />
      ) : null}
      <AvatarFallback>{initialsFor(displayName, email)}</AvatarFallback>
    </Avatar>
  );
}
