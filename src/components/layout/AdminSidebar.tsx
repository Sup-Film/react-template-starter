import React from "react";
import {
  LayoutDashboard,
  Bot,
  BookOpen,
  Activity,
  Shield,
  Settings,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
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
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Navigation items for admin sidebar */
const workspaceItems = [
  {
    title: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
];

const aiServicesItems = [
  {
    title: "Gen AI Services",
    href: "/admin/services",
    icon: Bot,
  },
  {
    title: "Knowledge",
    href: "/admin/knowledge",
    icon: BookOpen,
  },
];

const governanceItems = [
  {
    title: "Monitoring",
    href: "/admin/monitoring",
    icon: Activity,
  },
  {
    title: "Access Control",
    href: "/admin/access",
    icon: Shield,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface NavItemProps {
  item: {
    title: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  };
}

/**
 * Renders a single navigation item in the sidebar
 */
function NavItem({ item }: NavItemProps): React.ReactElement {
  const router = useRouterState();
  const isActive = router.location.pathname === item.href;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
        className={cn(
          "cursor-pointer transition-colors",
          isActive && "bg-admin-primary/10 text-admin-primary",
        )}
      >
        <Link to={item.href}>
          <item.icon className="size-4" />
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/**
 * Admin sidebar with collapsible navigation
 * Follows the navigation structure: Overview, AI Services, Governance
 */
export function AdminSidebar(): React.ReactElement {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-admin-border-subtle">
      <SidebarHeader className="h-16 border-b border-admin-border-subtle">
        <div className="flex items-center gap-2 px-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-admin-primary">
            <Bot className="size-4 text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Gen AI</span>
              <Badge variant="outline" className="w-fit text-xs">
                v3.18.7
              </Badge>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Workspace Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspaceItems.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* AI Services Section */}
        <SidebarGroup>
          <SidebarGroupLabel>AI Services</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {aiServicesItems.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Governance Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Governance</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {governanceItems.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-admin-border-subtle p-2">
        <div className="flex items-center gap-2 px-2 py-1">
          <div className="size-8 rounded-full bg-admin-secondary/20" />
          {!isCollapsed && (
            <div className="flex flex-col text-xs">
              <span className="font-medium">Administrator</span>
              <span className="text-muted-foreground">admin@example.com</span>
            </div>
          )}
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

export default AdminSidebar;
