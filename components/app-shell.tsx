import Link from "next/link";
import type { Route } from "next";
import { Bell, Building2, ClipboardList, LayoutDashboard, ShieldCheck, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard/citizen" as Route, label: "Citizen", icon: UserRound },
  { href: "/dashboard/staff" as Route, label: "Staff", icon: ClipboardList },
  { href: "/dashboard/manager" as Route, label: "Manager", icon: LayoutDashboard },
  { href: "/dashboard/admin" as Route, label: "Admin", icon: ShieldCheck },
];

interface AppShellProps {
  active: "citizen" | "staff" | "manager" | "admin";
  title: string;
  description: string;
  children: React.ReactNode;
}

export function AppShell({ active, title, description, children }: AppShellProps) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/dashboard/citizen" className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Building2 className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">CivicFlow SA</span>
              <span className="block truncate text-xs text-muted-foreground">Queue management platform</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="success" className="hidden sm:inline-flex">
              Standalone MVP
            </Badge>
            <Button variant="outline" size="icon" aria-label="Notifications">
              <Bell />
            </Button>
            <Button asChild size="sm">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.href.split("/").at(-1);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isActive && "bg-secondary text-secondary-foreground",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Public service experience layer</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-normal sm:text-3xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
