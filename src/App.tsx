import * as React from "react";
import {
  createRouter,
  RouterProvider,
  createRootRoute,
  createRoute as createTanStackRoute,
  Outlet,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Index from "./pages/Index";
import Walk from "./pages/Walk";
import History from "./pages/History";
import HistoryDetail from "./pages/HistoryDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

// Create root route
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Outlet />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  ),
});

// Create routes
const indexRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Index,
});

const walkRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/walk",
  component: Walk,
});

const historyRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/history",
  component: History,
});

const historyDetailRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/history/:walkId",
  component: HistoryDetail,
});

const aboutRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});

const contactRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  walkRoute,
  historyRoute,
  historyDetailRoute,
  aboutRoute,
  contactRoute,
]);

// Create router with proper TypeScript configuration
const router = createRouter({
  routeTree,
  defaultPreload: "intent" as const,
  defaultPreloadStaleTime: 0,
});

// Register router for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const App = () => <RouterProvider router={router} />;

export default App;