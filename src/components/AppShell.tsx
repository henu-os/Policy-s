"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  ChevronRight,
  FileText,
  LogIn,
  LogOut,
  Menu,
  Shield,
  X,
} from "lucide-react";
import { PORTAL_CONFIGS, PortalKey } from "@/lib/portals";
import { ThemeSwitcher } from "@/components/ThemeProvider";
import { HenuLogo } from "@/components/HenuLogo";

export interface ShellUser {
  id: string;
  email: string;
  fullName: string;
  roleKey: string;
  roleName: string;
}

export function AppShell({
  portalKey,
  activeTab,
  user,
  title,
  subtitle,
  children,
}: {
  portalKey: PortalKey;
  activeTab: string;
  user: ShellUser | null;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const config = PORTAL_CONFIGS[portalKey];
  const activeItem =
    config.items.find((i) => i.sectionKey === activeTab) || config.items[0];

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between henu-sidebar border-r henu-border">
      <div>
        <div className="flex items-center gap-3 px-5 py-5 border-b henu-border">
          <HenuLogo size={34} />
          <div>
            <div className="text-sm font-bold tracking-tight henu-text">
              HENU OS
            </div>
            <div className="text-[11px] font-semibold henu-primary-text">
              {config.name}
            </div>
          </div>
        </div>

        <div className="px-4 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider henu-text-muted">
          {config.name} Modules
        </div>

        <nav className="p-3 space-y-1">
          {config.items.map((item) => {
            const active = item.sectionKey === activeItem.sectionKey;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "henu-active-nav"
                    : "henu-text-muted hover:opacity-90"
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t henu-border henu-surface">
        {user ? (
          <>
            <div className="mb-3">
              <div className="text-xs font-semibold henu-text truncate">
                {user.fullName}
              </div>
              <div className="text-[11px] henu-text-muted truncate">
                {user.email}
              </div>
              <span className="mt-1.5 inline-block rounded-md henu-active-nav px-2 py-0.5 text-[10px] font-semibold">
                {user.roleName}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-lg border henu-border henu-bg px-3 py-1.5 text-xs font-medium henu-text cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-lg henu-primary-bg px-3 py-2 text-xs font-semibold text-white"
          >
            <LogIn className="h-3.5 w-3.5" />
            Portal Sign In
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex henu-bg henu-text">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen overflow-y-auto">
        {SidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 h-full henu-sidebar overflow-y-auto">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 p-1 rounded-lg henu-text-muted"
            >
              <X className="h-5 w-5" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 henu-bg border-b henu-border px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium henu-text-muted mb-1">
            <span>HENU OS Corporate Hub</span>
            <ChevronRight className="h-3 w-3" />
            <Link href={config.basePath} className="hover:underline">
              {config.name}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="henu-primary-text font-semibold">{activeItem.label}</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg border henu-border henu-text"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold henu-text truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs henu-text-muted truncate">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <ThemeSwitcher />
              {portalKey !== "PUBLIC" && (
                <Link
                  href="/public"
                  className="hidden sm:inline-block rounded-full henu-surface border henu-border px-3 py-1 text-xs font-medium henu-text-muted"
                >
                  Public Legal Center
                </Link>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
