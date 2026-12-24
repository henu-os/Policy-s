"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Globe,
  Headphones,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeProvider";
import { HenuLogo } from "@/components/HenuLogo";
import { SupportDeskModal } from "@/components/SupportDeskModal";

type LoginOption = "CLIENT" | "TEAM";

export default function HomePage() {
  const router = useRouter();
  const [loginOption, setLoginOption] = useState<LoginOption>("CLIENT");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, loginType: loginOption }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error?.message || "Invalid credentials");
        setLoading(false);
        return;
      }
      router.push(json.data.landingPath || "/policies/public");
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
          <div>
            <div className="text-sm font-bold leading-tight">HENU OS PRIVATE LIMITED</div>
            <div className="text-[11px] henu-text-muted">Corporate Policies &amp; Terms</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSupportOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold henu-text cursor-pointer"
          >
            <Headphones className="h-3.5 w-3.5 henu-primary-text" />
            <span className="hidden sm:inline">Support Desk</span>
          </button>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Section */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full henu-active-nav px-3 py-1 text-xs font-semibold">
              <Building2 className="h-3.5 w-3.5" />
              Official Policy &amp; Terms Platform
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              HENU OS <span className="henu-primary-text">Corporate Policies &amp; Terms</span>
            </h1>

            <p className="text-sm henu-text-muted leading-relaxed">
              Access verified corporate policies, commercial service conditions, privacy notices, and
              internal team governance documentation for <strong>HENU OS PRIVATE LIMITED</strong>.
            </p>

            {/* Two Access Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setLoginOption("CLIENT");
                  setError(null);
                }}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  loginOption === "CLIENT"
                    ? "henu-active-nav border-[var(--henu-primary)]"
                    : "henu-bg henu-border hover:opacity-90"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold henu-text">
                  <ShieldCheck className="h-4 w-4 henu-primary-text" />
                  OPTION 1 · CLIENT LOGIN
                </div>
                <p className="text-[11px] henu-text-muted mt-1">
                  Read client service terms, payment conditions, and service-specific policies.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoginOption("TEAM");
                  setError(null);
                }}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  loginOption === "TEAM"
                    ? "henu-active-nav border-[var(--henu-primary)]"
                    : "henu-bg henu-border hover:opacity-90"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold henu-text">
                  <Users className="h-4 w-4 henu-primary-text" />
                  OPTION 2 · HENU OS TEAM
                </div>
                <p className="text-[11px] henu-text-muted mt-1">
                  Authorized team members, policy administrators, and administrators.
                </p>
              </button>
            </div>

            <div className="pt-1">
              <Link
                href="/policies/public"
                className="inline-flex items-center gap-2 rounded-xl border henu-border henu-bg px-5 py-2.5 text-xs font-semibold henu-text hover:opacity-90"
              >
                <Globe className="h-4 w-4 henu-primary-text" />
                Browse Public Policies (No Login Required)
              </Link>
            </div>
          </div>

          {/* Right Section: Secure Login Form */}
          <div className="rounded-2xl henu-bg p-6 sm:p-8 border henu-border">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl henu-active-nav flex items-center justify-center">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold">
                    {loginOption === "CLIENT" ? "CLIENT LOGIN" : "HENU OS TEAM LOGIN"}
                  </h2>
                  <p className="text-xs henu-text-muted">
                    {loginOption === "CLIENT"
                      ? "Access Client Policy Reading Portal"
                      : "Access HENU OS Team Portal & Content Editor"}
                  </p>
                </div>
              </div>
            </div>

            {/* Two-Option Toggle Tabs */}
            <div className="grid grid-cols-2 rounded-xl border henu-border henu-surface p-1 mb-5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setLoginOption("CLIENT");
                  setError(null);
                }}
                className={`rounded-lg py-2 transition-colors cursor-pointer ${
                  loginOption === "CLIENT" ? "henu-primary-bg text-white" : "henu-text-muted"
                }`}
              >
                CLIENT LOGIN
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginOption("TEAM");
                  setError(null);
                }}
                className={`rounded-lg py-2 transition-colors cursor-pointer ${
                  loginOption === "TEAM" ? "henu-primary-bg text-white" : "henu-text-muted"
                }`}
              >
                HENU OS TEAM LOGIN
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {loginOption === "CLIENT" ? "Client ID / Email" : "Team ID / Official Email"}
                </label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  placeholder={
                    loginOption === "CLIENT" ? "Enter your client email" : "Enter your official team email"
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border henu-border henu-surface px-3.5 py-2.5 text-sm henu-text focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border henu-border henu-surface pl-3.5 pr-10 py-2.5 text-sm henu-text focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 henu-text-muted hover:opacity-80 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-500 font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl henu-primary-bg text-white py-2.5 text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Signing in..." : "Sign In"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Password Support */}
            <div className="mt-5 pt-4 border-t henu-border space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="henu-text-muted">Forgot your password?</span>
                <button
                  type="button"
                  onClick={() => setSupportOpen(true)}
                  className="henu-primary-text font-semibold hover:underline cursor-pointer"
                >
                  Contact Support
                </button>
              </div>
              <p className="text-[11px] henu-text-muted">
                Don&apos;t know your password?{" "}
                <button
                  type="button"
                  onClick={() => setSupportOpen(true)}
                  className="henu-primary-text font-semibold hover:underline cursor-pointer"
                >
                  Contact HENU OS Official Support.
                </button>
              </p>
              <p className="text-[11px] henu-text-muted pt-1">
                Authorized access only. Roles and permissions are verified strictly on the server.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t henu-border henu-bg px-6 py-4 text-xs henu-text-muted flex flex-wrap items-center justify-between gap-3">
        <span>HENU OS PRIVATE LIMITED · https://www.henuos.in/</span>
        <button
          type="button"
          onClick={() => setSupportOpen(true)}
          className="inline-flex items-center gap-1.5 henu-primary-text font-semibold hover:underline cursor-pointer"
        >
          <Headphones className="h-3.5 w-3.5" /> Official Support Desk
        </button>
      </footer>

      <SupportDeskModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        defaultPortal={loginOption === "CLIENT" ? "Client Portal" : "HENU OS Team Portal"}
        defaultIssue="Login & Password Assistance"
        defaultLoginId={email}
      />
    </div>
  );
}
