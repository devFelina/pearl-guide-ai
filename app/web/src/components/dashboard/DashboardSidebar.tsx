import { ChevronsUpDown, LayoutDashboard, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { UserAvatar } from "@/components/dashboard/UserAvatar";
import { UserMenuContent } from "@/components/dashboard/UserMenuContent";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";

const COMING_SOON_ITEMS = [
  { title: "Itinerary", icon: MapPin },
  { title: "Recommendations", icon: Sparkles },
  { title: "Safety", icon: ShieldCheck },
];

export function DashboardSidebar() {
  const { profile, firebaseUser } = useAuth();
  const email = profile?.email ?? firebaseUser?.email ?? "";
  const displayName = profile?.displayName ?? firebaseUser?.displayName ?? null;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link to="/" className="flex items-center gap-2 overflow-hidden px-2 py-1">
          <span className="flex size-6 shrink-0 items-center justify-center bg-primary font-heading text-xs font-bold text-primary-foreground">
            P
          </span>
          <span className="truncate font-heading text-base font-extrabold tracking-tight group-data-[collapsible=icon]:hidden">
            Pearl Guide <span className="text-gold">AI</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Dashboard" render={<Link to="/dashboard" />}>
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Coming soon</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {COMING_SOON_ITEMS.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton disabled tooltip={item.title}>
                    <item.icon />
                    <span>{item.title}</span>
                    <Badge variant="secondary" className="ml-auto group-data-[collapsible=icon]:hidden">
                      Soon
                    </Badge>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    tooltip={displayName ?? email}
                    className="data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground"
                  >
                    <UserAvatar />
                    <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                      <span className="truncate text-sm font-medium">{displayName ?? email}</span>
                      <span className="truncate text-xs text-muted-foreground">{email}</span>
                    </div>
                    <ChevronsUpDown className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                }
              />
              <UserMenuContent side="top" align="end" />
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
