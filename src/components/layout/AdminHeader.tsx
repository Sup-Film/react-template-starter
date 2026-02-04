import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ModeToggle } from "@/components/mode-toggle";

interface AdminHeaderProps {
  /** Current page title for breadcrumb */
  title?: string;
  /** Parent breadcrumb items */
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

/**
 * Admin header with breadcrumb navigation, environment badge, and user controls
 */
export function AdminHeader({
  title = "Overview",
  breadcrumbs = [],
}: AdminHeaderProps): React.ReactElement {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-admin-border-subtle bg-background/95 px-4 backdrop-blur-sm">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/admin">Admin</BreadcrumbLink>
          </BreadcrumbItem>
          {breadcrumbs.map((crumb) => (
            <React.Fragment key={crumb.label}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {crumb.href ? (
                  <BreadcrumbLink href={crumb.href}>
                    {crumb.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
          {breadcrumbs.length === 0 && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Right side controls */}
      <div className="ml-auto flex items-center gap-3">
        <Badge
          variant="outline"
          className="hidden border-admin-success/50 bg-admin-success/10 text-admin-success sm:flex"
        >
          Production
        </Badge>
        <ModeToggle />
      </div>
    </header>
  );
}

export default AdminHeader;
