import React from "react";
import { Link, Outlet } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import SuspenseLoader from "~components/SuspenseLoader";

export const RootLayout: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-xs font-semibold uppercase tracking-[0.35em]"
          >
            Aurum React
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a
              href="#story"
              className="transition-colors hover:text-foreground"
            >
              Story
            </a>
            <a
              href="#structure"
              className="transition-colors hover:text-foreground"
            >
              Architecture
            </a>
            <a
              href="#steps"
              className="transition-colors hover:text-foreground"
            >
              Launch
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <ModeToggle />
            <Button asChild size="sm" variant="ghost">
              <a href="#steps">Get started</a>
            </Button>
          </div>
        </div>
      </header>
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 lg:py-16">
        <SuspenseLoader>
          <Outlet />
        </SuspenseLoader>
      </main>
    </div>
  );
};

export default RootLayout;
