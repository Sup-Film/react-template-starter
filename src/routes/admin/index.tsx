import React from "react";
import { Outlet } from "@tanstack/react-router";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AdminHeader } from "@/components/layout/AdminHeader";
import SuspenseLoader from "~components/SuspenseLoader";

/**
 * Admin layout with collapsible sidebar, header, and main content area
 * Uses SidebarProvider for sidebar state management
 */
export function AdminLayout(): React.ReactElement {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="min-h-screen">
        <AdminHeader />
        <main className="flex-1 p-6">
          <SuspenseLoader>
            <Outlet />
          </SuspenseLoader>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AdminLayout;
