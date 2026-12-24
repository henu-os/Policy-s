"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  Headphones,
  Link2,
  LogIn,
  LogOut,
  Menu,
  Printer,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeProvider";
import { AcknowledgeButton } from "@/components/AcknowledgeButton";
import { HenuLogo } from "@/components/HenuLogo";
import { SupportDeskModal } from "@/components/SupportDeskModal";

export interface ReaderPolicyItem {
  id: string;
  docCode: string;
  title: string;
  categoryGroup: string;
  category: string;
  version: string;
  status: string;
  confidentiality: string;
  audience: string;
  departmentName?: string | null;
  employmentTypes?: string | null;
  requiresAck?: boolean;
  ownerName: string;
  effectiveDate: string | null;
  nextReviewDate: string | null;
  updatedAt: string;
  contentMarkdown: string;
  definitions: string | null;
  clausesText: string | null;
  responsibilities: string | null;
  procedures: string | null;
  exceptions: string | null;
  disciplinary: string | null;
  acknowledgementText: string | null;
  versions?: Array<{
    id: string;
    version: string;
    status: string;
    changedBy: string;
    changeNote: string | null;
    createdAt: string;
  }>;
}

interface SectionBlock {
  id: string;
  number: string;
  title: string;
  body: string;
  isNotice?: boolean;
}

interface SearchHit {
  id: string;
  docCode: string;
  title: string;
  shortIntro: string;
  category: string;
  categoryGroup: string;
  matchedSection: string;
  updatedAt: string;
  href: string;
}

export function PolicyPortalReader({
  portal,
  policies,
  selectedId,
  initialQuery = "",
  user,
  acknowledgedIds = [],
}: {
  portal: "PUBLIC" | "EMPLOYEE" | "CLIENT";
  policies: ReaderPolicyItem[];
  selectedId?: string;
  initialQuery?: string;
  user: { id: string; fullName: string; email: string; roleName: string } | null;
  acknowledgedIds?: string[];
}) {
  const router = useRouter();
  const [globalQuery, setGlobalQuery] = useState(initialQuery);
  const [searchFilter, setSearchFilter] = useState("ALL");
  const [recentOnly, setRecentOnly] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);

  const [docSearch, setDocSearch] = useState("");
  const [activeSection, setActiveSection] = useState("intro");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [fontSize, setFontSize] = useState<14 | 16 | 18>(16);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [supportOpen, setSupportOpen] = useState(false);

  const activeIndex = useMemo(() => {
    const idx = policies.findIndex((p) => p.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [policies, selectedId]);

  const activePolicy = policies[activeIndex];
  const prevPolicy = activeIndex > 0 ? policies[activeIndex - 1] : null;
  const nextPolicy =
    activeIndex >= 0 && activeIndex < policies.length - 1 ? policies[activeIndex + 1] : null;

  const groupedPolicies = useMemo(() => {
    const map = new Map<string, ReaderPolicyItem[]>();
    for (const p of policies) {
      const grp = p.categoryGroup;
      const arr = map.get(grp) || [];
      arr.push(p);
      map.set(grp, arr);
    }
    return Array.from(map.entries());
  }, [policies]);

  useEffect(() => {
    if (!searchOpen) return;
    let cancelled = false;
    setSearching(true);
    const params = new URLSearchParams();
    if (globalQuery.trim()) params.set("q", globalQuery.trim());
    if (searchFilter !== "ALL") params.set("filter", searchFilter);
    if (recentOnly) params.set("recent", "1");

    fetch(`/api/search?${params.toString()}`)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled && json.ok) {
          setSearchResults(json.data);
        }
      })
      .finally(() => {
        if (!cancelled) setSearching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [searchOpen, globalQuery, searchFilter, recentOnly]);

  const sections: SectionBlock[] = useMemo(() => {
    if (!activePolicy) return [];
    const list: SectionBlock[] = [
      {
        id: "intro",
        number: "1",
        title: "Introduction & Overview",
        body: activePolicy.contentMarkdown,
      },
      {
        id: "scope",
        number: "2",
        title: "Purpose & Applicability",
        body: `This document (${activePolicy.docCode}) governs ${activePolicy.audience} under HENU OS PRIVATE LIMITED (${activePolicy.categoryGroup}).`,
      },
    ];
    if (activePolicy.definitions) {
      list.push({ id: "definitions", number: String(list.length + 1), title: "Definitions", body: activePolicy.definitions });
    }
    if (activePolicy.clausesText) {
      list.push({ id: "clauses", number: String(list.length + 1), title: "Main Policy Clauses", body: activePolicy.clausesText });
    }
    if (activePolicy.responsibilities) {
      list.push({ id: "responsibilities", number: String(list.length + 1), title: "Responsibilities", body: activePolicy.responsibilities });
    }
    if (activePolicy.procedures) {
      list.push({ id: "procedures", number: String(list.length + 1), title: "Procedures", body: activePolicy.procedures });
    }
    if (activePolicy.disciplinary) {
      list.push({ id: "notices", number: String(list.length + 1), title: "Compliance & Important Notices", body: activePolicy.disciplinary, isNotice: true });
    }
    if (activePolicy.exceptions) {
      list.push({ id: "exceptions", number: String(list.length + 1), title: "Exceptions & Amendments", body: activePolicy.exceptions });
    }
    list.push({
      id: "final",
      number: String(list.length + 1),
      title: "Acknowledgement & Governance",
      body:
        activePolicy.acknowledgementText ||
        `Issued by ${activePolicy.ownerName} on behalf of HENU OS PRIVATE LIMITED.`,
    });
    return list;
  }, [activePolicy]);

  const filteredSections = useMemo(() => {
    if (!docSearch.trim()) return sections;
    const q = docSearch.toLowerCase();
    return sections.filter(
      (s) => s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
    );
  }, [sections, docSearch]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  function copyLink(secId: string) {
    const url = `${window.location.origin}${window.location.pathname}?doc=${activePolicy?.id}#${secId}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(secId);
    setTimeout(() => setCopiedId(null), 1800);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const portalBase =
    portal === "PUBLIC"
      ? "/policies/public"
      : portal === "EMPLOYEE"
      ? "/policies/employees"
      : "/policies/clients";
  const portalName =
    portal === "PUBLIC"
      ? "Public Policies"
      : portal === "EMPLOYEE"
      ? "HENU OS TEAM"
      : "Client Terms & Conditions";

  const SidebarContent = (
    <div className="py-4 px-3 space-y-4">
      {groupedPolicies.map(([groupName, items]) => {
        const isCollapsed = Boolean(collapsedGroups[groupName]);
        return (
          <div key={groupName}>
            <button
              type="button"
              onClick={() =>
                setCollapsedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }))
              }
              className="w-full flex items-center justify-between px-3 py-1 text-[11px] font-bold uppercase tracking-wider henu-text-muted cursor-pointer"
            >
              <span>{groupName}</span>
              {isCollapsed ? (
                <ChevronRight className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
            {!isCollapsed && (
              <div className="mt-1 space-y-0.5">
                {items.map((item) => {
                  const isSelected = activePolicy?.id === item.id;
                  return (
                    <div key={item.id}>
                      <Link
                        href={`${portalBase}?doc=${item.id}`}
                        onClick={() => setMobileSidebarOpen(false)}
                        className={`block rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                          isSelected
                            ? "henu-active-nav font-semibold"
                            : "henu-text-muted hover:opacity-95"
                        }`}
                      >
                        {item.title}
                      </Link>
                      {isSelected && (
                        <div className="ml-3 mt-1 mb-2 pl-3 border-l henu-border space-y-0.5">
                          {sections.map((s) => (
                            <a
                              key={s.id}
                              href={`#${s.id}`}
                              onClick={() => setMobileSidebarOpen(false)}
                              className={`block py-1 text-[11px] transition-colors ${
                                activeSection === s.id
                                  ? "henu-primary-text font-semibold"
                                  : "henu-text-muted hover:opacity-90"
                              }`}
                            >
                              {s.number}. {s.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen henu-bg henu-text flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 henu-bg border-b henu-border no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border henu-border"
              aria-label="Open policies navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Link href="/policies/public" className="flex items-center gap-2.5 shrink-0">
              <HenuLogo size={32} />
              <div className="hidden sm:block">
                <div className="text-sm font-bold tracking-tight henu-text">HENU OS PRIVATE LIMITED</div>
                <div className="text-[11px] henu-text-muted">Corporate Policies &amp; Terms</div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1 ml-6">
              {[
                { label: "Public Policies", href: "/policies/public", active: portal === "PUBLIC" },
                { label: "HENU OS TEAM", href: "/policies/employees", active: portal === "EMPLOYEE" },
                { label: "Client Terms & Conditions", href: "/policies/clients", active: portal === "CLIENT" },
              ].map((nav) => (
                <Link
                  key={nav.href}
                  href={nav.href}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    nav.active ? "henu-active-nav" : "henu-text-muted hover:opacity-90"
                  }`}
                >
                  {nav.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center gap-2 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs henu-text-muted cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search policies...</span>
            </button>

            <ThemeSwitcher />

            {user ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Sign Out</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl henu-primary-bg text-white px-3 py-1.5 text-xs font-semibold"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            )}
          </div>
        </div>

        {/* Global Search & Filters Panel */}
        {searchOpen && (
          <div className="border-t henu-border henu-surface px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-4xl mx-auto space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex-1 min-w-[220px] flex items-center gap-2 rounded-xl border henu-border henu-bg px-3 py-2">
                  <Search className="h-4 w-4 henu-text-muted" />
                  <input
                    autoFocus
                    value={globalQuery}
                    onChange={(e) => setGlobalQuery(e.target.value)}
                    placeholder="Search policy titles, categories, headings, content, or service names..."
                    className="flex-1 bg-transparent text-xs henu-text focus:outline-none"
                  />
                </div>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="rounded-xl border henu-border henu-bg px-3 py-2 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                {[
                  { key: "ALL", label: "All Permitted" },
                  { key: "PUBLIC", label: "Public Policies" },
                  { key: "SERVICE", label: "Service Category" },
                  { key: "EMPLOYEE", label: "Employee Policies" },
                  { key: "CLIENT", label: "Client Policies" },
                  { key: "DEPARTMENT", label: "Department" },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setSearchFilter(f.key)}
                    className={`rounded-lg px-2.5 py-1 font-semibold cursor-pointer ${
                      searchFilter === f.key ? "henu-primary-bg text-white" : "henu-bg henu-text-muted border henu-border"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setRecentOnly(!recentOnly)}
                  className={`rounded-lg px-2.5 py-1 font-semibold cursor-pointer ${
                    recentOnly ? "henu-active-nav" : "henu-bg henu-text-muted border henu-border"
                  }`}
                >
                  Recently Updated
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {searching ? (
                  <div className="text-xs henu-text-muted">Searching...</div>
                ) : searchResults.length === 0 ? (
                  <div className="text-xs henu-text-muted">No matching published policies found.</div>
                ) : (
                  searchResults.map((hit) => (
                    <Link
                      key={hit.id}
                      href={hit.href}
                      onClick={() => setSearchOpen(false)}
                      className="block rounded-xl henu-bg border henu-border p-3 hover:opacity-95"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono font-bold henu-primary-text">
                          {hit.docCode} · {hit.category} · Matched: {hit.matchedSection}
                        </span>
                        <span className="henu-text-muted">
                          Updated {new Date(hit.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-xs font-bold henu-text mt-0.5">{hit.title}</div>
                      <p className="text-[11px] henu-text-muted mt-0.5">{hit.shortIntro}</p>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileSidebarOpen(false)} />
          <div className="relative z-10 w-80 h-full henu-sidebar border-r henu-border overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b henu-border">
              <span className="text-xs font-bold">Policy Directory</span>
              <button onClick={() => setMobileSidebarOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Two-Column Reading Layout */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex">
        <aside className="hidden lg:block w-80 shrink-0 border-r henu-border henu-sidebar sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto no-print">
          {SidebarContent}
        </aside>

        <main className="flex-1 min-w-0 px-6 sm:px-10 lg:px-16 py-8">
          {!activePolicy ? (
            <div className="max-w-[760px] py-16 text-sm henu-text-muted">
              No published policies available.
            </div>
          ) : (
            <div className="max-w-[760px]">
              {/* Breadcrumbs */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs henu-text-muted mb-4 no-print">
                <Link href="/public" className="hover:underline">HENU OS</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href={portalBase} className="hover:underline">{portalName}</Link>
                <ChevronRight className="h-3 w-3" />
                <span>{activePolicy.categoryGroup}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="henu-primary-text font-semibold">{activePolicy.title}</span>
              </div>

              {/* Metadata Header */}
              <div className="pb-6 mb-8 border-b henu-border">
                <div className="text-xs font-mono font-bold henu-primary-text mb-2">
                  {activePolicy.docCode} · Version {activePolicy.version} · {activePolicy.confidentiality}
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  {activePolicy.title}
                </h1>

                <div className="mt-4 flex flex-wrap gap-6 text-xs henu-text-muted">
                  <div>
                    <div className="font-semibold henu-text">Effective Date</div>
                    <div>
                      {activePolicy.effectiveDate
                        ? new Date(activePolicy.effectiveDate).toLocaleDateString()
                        : "Upon Publication"}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold henu-text">Last Updated</div>
                    <div>{new Date(activePolicy.updatedAt).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="font-semibold henu-text">Department</div>
                    <div>{activePolicy.departmentName || "All Departments"}</div>
                  </div>
                  <div>
                    <div className="font-semibold henu-text">Audience</div>
                    <div>{activePolicy.audience}</div>
                  </div>
                </div>

                {activePolicy.employmentTypes && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activePolicy.employmentTypes.split(",").map((et) => (
                      <span
                        key={et}
                        className="rounded-md henu-active-nav px-2 py-0.5 text-[10px] font-bold"
                      >
                        {et.trim().replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                )}

                {/* Reading Tools Toolbar (incl. Font Size Controls) */}
                <div className="mt-6 flex flex-wrap items-center gap-2 no-print">
                  <div className="flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5">
                    <Search className="h-3.5 w-3.5 henu-text-muted" />
                    <input
                      value={docSearch}
                      onChange={(e) => setDocSearch(e.target.value)}
                      placeholder="Search within document..."
                      className="bg-transparent text-xs henu-text focus:outline-none w-36"
                    />
                  </div>
                  <div className="inline-flex items-center rounded-xl border henu-border henu-surface p-0.5 text-[11px] font-bold">
                    {([
                      { size: 14 as const, label: "A-" },
                      { size: 16 as const, label: "A" },
                      { size: 18 as const, label: "A+" },
                    ]).map((f) => (
                      <button
                        key={f.label}
                        type="button"
                        onClick={() => setFontSize(f.size)}
                        className={`rounded-lg px-2 py-1 cursor-pointer ${
                          fontSize === f.size ? "henu-active-nav" : "henu-text-muted"
                        }`}
                        title={`Font size ${f.size}px`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" /> Print
                  </button>
                  <a
                    href={`/api/policies/${activePolicy.id}/export?format=pdf`}
                    className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" /> Download PDF
                  </a>
                </div>
              </div>

              {/* Numbered Document Sections */}
              <article className="henu-prose divide-y henu-border">
                {filteredSections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className={`scroll-mt-24 py-7 first:pt-0 ${
                      sec.isNotice ? "my-4 rounded-2xl henu-surface border henu-border p-5" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="text-xl font-bold tracking-tight">
                        {sec.number}. {sec.title}
                      </h2>
                      <button
                        onClick={() => copyLink(sec.id)}
                        className="no-print inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] henu-text-muted hover:opacity-100 cursor-pointer"
                      >
                        {copiedId === sec.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Link2 className="h-3.5 w-3.5" /> Copy link
                          </>
                        )}
                      </button>
                    </div>

                    <div
                      className="leading-[1.75] henu-text-muted whitespace-pre-wrap"
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {sec.body}
                    </div>

                    {sec.id === "final" && user && portal === "EMPLOYEE" && activePolicy.requiresAck !== false && (
                      <div className="mt-5 pt-4 border-t henu-border no-print">
                        <AcknowledgeButton
                          policyId={activePolicy.id}
                          alreadyAcknowledged={acknowledgedIds.includes(activePolicy.id)}
                        />
                      </div>
                    )}
                  </section>
                ))}
              </article>

              {/* Related Policies Cross-References */}
              {(() => {
                const related = policies
                  .filter(
                    (p) =>
                      p.id !== activePolicy.id &&
                      (p.categoryGroup === activePolicy.categoryGroup ||
                        activePolicy.contentMarkdown.includes(p.docCode))
                  )
                  .slice(0, 6);
                if (related.length === 0) return null;
                return (
                  <div className="mt-10 rounded-2xl border henu-border henu-surface p-5 space-y-2.5 no-print">
                    <div className="text-xs font-bold henu-text">Related Policies</div>
                    <div className="flex flex-wrap gap-2">
                      {related.map((rel) => (
                        <Link
                          key={rel.id}
                          href={`${portalBase}?doc=${rel.id}`}
                          className="rounded-lg border henu-border henu-bg px-3 py-1.5 text-[11px] font-semibold henu-primary-text hover:opacity-90"
                        >
                          {rel.docCode} · {rel.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Previous & Next Policy Navigation + Back to Top */}
              <div className="mt-14 pt-6 border-t henu-border space-y-4 no-print">
                <div className="flex flex-col sm:flex-row justify-between gap-3">
                  {prevPolicy ? (
                    <Link
                      href={`${portalBase}?doc=${prevPolicy.id}`}
                      className="inline-flex items-center gap-2 rounded-xl border henu-border henu-surface px-4 py-2.5 text-xs font-semibold"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Previous: {prevPolicy.title}
                    </Link>
                  ) : (
                    <div />
                  )}
                  {nextPolicy && (
                    <Link
                      href={`${portalBase}?doc=${nextPolicy.id}`}
                      className="inline-flex items-center gap-2 rounded-xl border henu-border henu-surface px-4 py-2.5 text-xs font-semibold"
                    >
                      Next: {nextPolicy.title} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <div className="rounded-2xl border henu-border henu-surface p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <img
                      src="/brand/founder-mark.png"
                      alt="Founder Mark — Siddharth Singh"
                      className="h-14 w-auto rounded-lg bg-white p-1.5 object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <img
                      src="/brand/henu-support.png"
                      alt="HENU Support — We Are With You"
                      className="h-14 w-auto rounded-lg bg-white p-1.5 object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs henu-text-muted pt-2">
                  <span>HENU OS PRIVATE LIMITED · https://www.henuos.in/</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSupportOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold henu-primary-text cursor-pointer"
                    >
                      <Headphones className="h-3.5 w-3.5" /> Official Support Desk
                    </button>
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold henu-text cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" /> Back to top
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <SupportDeskModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        defaultPortal={
          portal === "CLIENT"
            ? "Client Portal"
            : portal === "EMPLOYEE"
            ? "HENU OS Team Portal"
            : "Public Policies"
        }
        defaultIssue="Policy Content Issue"
      />
    </div>
  );
}
