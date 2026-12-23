"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, ArrowRight, Lock, Globe } from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeProvider";
import { HenuLogo } from "@/components/HenuLogo";

const PORTAL_PRESETS = [
  { label: "Admin Content Editor (admin@henuos.in)", email: "admin@henuos.in" },
  { label: "Employee Policy Portal (dm.exec@henuos.in)", email: "dm.exec@henuos.in" },
  { label: "Client Policy Portal (client@acme-tech.in)", email: "client@acme-tech.in" },
  { label: "Public Policy Portal (public@henuos.in)", email: "public@henuos.in" },
];

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@henuos.in");
  const [password, setPassword] = useState("HenuOS@2026!");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error?.message || "Sign-in failed");
        setLoading(false);
        return;
      }
      router.push(json.data.landingPath || "/public");
      router.refresh();
    } catch {
      setError("Network error while signing in");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen henu-surface henu-text flex flex-col">
      <header className="border-b henu-border henu-bg px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <HenuLogo size={32} />
          <span className="text-sm font-bold">HENU OS Corporate Policies &amp; Terms</span>
        </div>
        <ThemeSwitcher />
      </header>

      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              HENU OS <span className="henu-primary-text">Policies &amp; Terms</span>
            </h1>

            <p className="text-sm henu-text-muted leading-relaxed">
              Official policy, terms &amp; conditions, and legal documentation portal for{" "}
              <strong>HENU OS PRIVATE LIMITED</strong> (https://www.henuos.in/).
            </p>

            <div className="pt-2">
              <Link
                href="/policies/public"
                className="inline-flex items-center gap-2 rounded-xl henu-primary-bg text-white px-5 py-2.5 text-xs font-semibold"
              >
                <Globe className="h-4 w-4" />
                Open Public Policy Portal (No Login Required)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl henu-bg p-6 sm:p-8 border henu-border">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="h-8 w-8 rounded-lg henu-active-nav flex items-center justify-center">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold">Portal Sign In</h2>
                <p className="text-xs henu-text-muted">Employee, Client &amp; Content Editor Access</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Portal Preset</label>
                <select
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
                >
                  {PORTAL_PRESETS.map((acc) => (
                    <option key={acc.email} value={acc.email}>
                      {acc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl henu-primary-bg text-white font-semibold py-2.5 px-4 text-xs cursor-pointer"
              >
                {loading ? "Signing In..." : "Sign In"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
