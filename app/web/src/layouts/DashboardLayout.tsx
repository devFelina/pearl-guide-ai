import { Outlet } from "react-router-dom";

import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { NotificationButton } from "@/components/dashboard/NotificationButton";
import { ThemeToggle } from "@/components/dashboard/ThemeToggle";
import { UserAvatar } from "@/components/dashboard/UserAvatar";
import { UserMenuContent } from "@/components/dashboard/UserMenuContent";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center justify-between gap-2 border-b border-border px-4">
          <SidebarTrigger />

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <NotificationButton />
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <UserAvatar />
                  </Button>
                }
              />
              <UserMenuContent side="bottom" align="end" />
            </DropdownMenu>
          </div>
        </header>
        <div className="flex-1 p-6 md:p-10">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
