import { LogOut, Settings, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";

export function UserMenuContent({
  side = "bottom",
  align = "end",
}: {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}) {
  const { profile, firebaseUser, logout } = useAuth();
  const displayName = profile?.displayName ?? firebaseUser?.displayName ?? null;
  const email = profile?.email ?? firebaseUser?.email ?? "";

  return (
    <DropdownMenuContent side={side} align={align} className="w-56">
      <DropdownMenuGroup>
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="truncate text-sm font-medium">{displayName ?? "Traveler"}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{email}</span>
        </DropdownMenuLabel>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem disabled>
          <UserRound />
          Profile
          <Badge variant="secondary" className="ml-auto">
            Soon
          </Badge>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <Settings />
          Settings
          <Badge variant="secondary" className="ml-auto">
            Soon
          </Badge>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive" onClick={() => void logout()}>
        <LogOut />
        Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
}
