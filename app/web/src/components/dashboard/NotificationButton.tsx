import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

export function NotificationButton() {
  return (
    <Button
      variant="ghost"
      size="icon"
      disabled
      aria-label="Notifications (coming soon)"
      title="Notifications (coming soon)"
      className="relative"
    >
      <Bell className="size-4" />
      <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-gold" />
    </Button>
  );
}
