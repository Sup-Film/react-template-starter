import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import RootLayout from "@/routes/root";
import HomeRoute from "@/routes/home";
import AdminLayout from "@/routes/admin";
import DashboardPage from "@/routes/admin/dashboard";
import ServicesPage from "@/routes/admin/services";
import KnowledgePage from "@/routes/admin/knowledge";
import CreateKnowledgePage from "@/routes/admin/knowledge-create";
import ErrorState from "~components/ErrorState";

const rootRoute = createRootRoute({
  component: RootLayout,
  errorComponent: ErrorState,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeRoute,
});

// Admin routes with separate layout
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  component: AdminLayout,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin",
  component: DashboardPage,
});

const adminServicesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/services",
  component: ServicesPage,
});

const adminKnowledgeRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/knowledge",
  component: KnowledgePage,
});

const adminKnowledgeCreateRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/knowledge/create",
  component: CreateKnowledgePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  adminLayoutRoute.addChildren([
    adminIndexRoute,
    adminServicesRoute,
    adminKnowledgeRoute,
    adminKnowledgeCreateRoute,
  ]),
]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
