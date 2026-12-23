"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Check,
  Download,
  History,
  Link2,
  Menu,
  Printer,
  Search,
  Shield,
  X,
} from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeProvider";
import { AcknowledgeButton } from "@/components/AcknowledgeButton";

export interface PolicyReaderDoc {
  id: string;
  docCode: string;
  title: string;
  categoryGroup: string;
  category: string;
  version: string;
  status: string;
  visibility: string;
  confidentiality: string;
  audience: string;
  ownerName: string;
  preparedBy: string;
  approvedBy: string | null;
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
}

export interface PolicyVersionItem {
  id: string;
  version: string;
  status: string;
  changedBy: string;
  changeNote: string | null;
  createdAt: string;
}

interface SectionBlock {
  id: string;
  number: string;
  title: string;
  body: string;
}

export function PolicyReaderView({
  policy,
  versions,
  canSeeApprovalAndVersions,
  canAcknowledge,
  alreadyAcknowledged,
  backHref,
  backLabel,
}: {
  policy: PolicyReaderDoc;
  versions: PolicyVersionItem[];
  canSeeApprovalAndVersions: boolean;
  canAcknowledge: boolean;
  alreadyAcknowledged: boolean;
  backHref: string;
  backLabel: string;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeId, setActiveId] = useState("introduction");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showVersions, setShowVersions] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const sections: SectionBlock[] = useMemo(() => {
    const list: SectionBlock[] = [
      {
        id: "introduction",
        number: "1",
        title: "Introduction & Overview",
        body: policy.contentMarkdown,
      },
      {
        id: "purpose-scope",
        number: "2",
        title: "Purpose & Scope",
        body: `This policy (${policy.docCode}) applies to ${policy.audience} across HENU OS PRIVATE LIMITED (${policy.categoryGroup} governance).`,
      },
    ];

    if (policy.definitions) {
      list.push({
        id: "definitions",
        number: "3",
        title: "Definitions",
        body: policy.definitions,
      });
    }
    if (policy.clausesText) {
      list.push({
        id: "main-sections",
        number: String(list.length + 1),
        title: "Main Policy Sections & Clauses",
        body: policy.clausesText,
      });
    }
    if (policy.responsibilities) {
      list.push({
        id: "responsibilities",
        number: String(list.length + 1),
        title: "Employee & Management Responsibilities",
        body: policy.responsibilities,
      });
    }
    if (policy.procedures) {
      list.push({
        id: "procedures",
        number: String(list.length + 1),
        title: "Procedures",
        body: policy.procedures,
      });
    }
    if (policy.disciplinary) {
      list.push({
        id: "violations",
        number: String(list.length + 1),
        title: "Violations & Disciplinary Provisions",
        body: policy.disciplinary,
      });
    }
    if (policy.exceptions) {
      list.push({
        id: "exceptions",
        number: String(list.length + 1),
        title: "Exceptions",
        body: policy.exceptions,
      });
    }
    list.push({
      id: "review-amendments",
      number: String(list.length + 1),
      title: "Review & Amendments",
      body: `This policy is maintained at version ${policy.version} under ${policy.ownerName}. Next scheduled review: ${
        policy.nextReviewDate
          ? new Date(policy.nextReviewDate).toLocaleDateString()
          : "Annual Governance Cycle"
      }.`,
    });
    list.push({
      id: "acknowledgement",
      number: String(list.length + 1),
      title: "Acknowledgement",
      body:
        policy.acknowledgementText ||
        `I confirm that I have read, understood, and agree to abide by ${policy.title} (${policy.docCode}).`,
    });

    return list;
  }, [policy]);

  const filteredSections = useMemo(() => {
    if (!searchTerm.trim()) return sections;
    const q = searchTerm.toLowerCase();
    return sections.filter(
      (s) => s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
    );
  }, [sections, searchTerm]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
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

  function copySectionLink(sectionId: string) {
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(sectionId);
    setTimeout(() => setCopiedId(null), 1800);
  }

  const TocList = (
    <nav className="space-y-1" aria-label="Document Table of Contents">
      <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider henu-text-muted">
        In This Document
      </div>
      {sections.map((s) => {
        const active = activeId === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setMobileTocOpen(false)}
            className={`block rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
              active
                ? "henu-active-nav font-semibold"
                : "henu-text-muted hover:opacity-90"
            }`}
          >
            {s.number}. {s.title}
          </a>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen henu-bg henu-text flex flex-col">
      {/* Top Documentation Header */}
      <header className="sticky top-0 z-40 henu-bg border-b henu-border px-4 sm:px-6 lg:px-8 py-3 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileTocOpen(true)}
              className="lg:hidden p-2 rounded-lg border henu-border"
              aria-label="Open table of contents"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Link href={backHref} className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg henu-primary-bg text-white shrink-0">
                <Shield className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">HENU OS Corporate Hub</div>
                <div className="text-[11px] henu-text-muted truncate">{backLabel}</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 rounded-xl border henu-border henu-surface px-3 py-1.5">
              <Search className="h-3.5 w-3.5 henu-text-muted" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search in document..."
                className="bg-transparent text-xs henu-text focus:outline-none w-44"
              />
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Mobile TOC Drawer */}
      {mobileTocOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileTocOpen(false)}
          />
          <div className="relative z-10 w-72 h-full henu-sidebar border-r henu-border p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold">Table of Contents</span>
              <button onClick={() => setMobileTocOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            {TocList}
          </div>
        </div>
      )}

      {/* Three-Part Reading Layout */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex gap-8 px-4 sm:px-6 lg:px-8 py-8">
        {/* Left Sticky TOC Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 no-print">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
            {TocList}
          </div>
        </aside>

        {/* Spacious Central Reading Area */}
        <main className="flex-1 min-w-0 max-w-[760px]">
          {/* Document Header & Metadata */}
          <div className="pb-6 mb-8 border-b henu-border">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold henu-primary-text mb-2">
              <span>{policy.docCode}</span>
              <span>·</span>
              <span>Version {policy.version}</span>
              <span>·</span>
              <span>{policy.confidentiality}</span>
              {canSeeApprovalAndVersions && (
                <>
                  <span>·</span>
                  <span>{policy.status}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              {policy.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-6 text-xs henu-text-muted">
              <div>
                <div className="font-semibold henu-text">Audience</div>
                <div>{policy.audience}</div>
              </div>
              <div>
                <div className="font-semibold henu-text">Category</div>
                <div>{policy.categoryGroup}</div>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="mt-6 flex flex-wrap items-center gap-2 no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              <a
                href={`/api/policies/${policy.id}/export?format=pdf`}
                className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" /> PDF
              </a>
              <a
                href={`/api/policies/${policy.id}/export?format=docx`}
                className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" /> DOCX
              </a>
              {canSeeApprovalAndVersions && (
                <button
                  onClick={() => setShowVersions(!showVersions)}
                  className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <History className="h-3.5 w-3.5" /> Version History ({versions.length})
                </button>
              )}
            </div>

            {showVersions && canSeeApprovalAndVersions && (
              <div className="mt-4 rounded-2xl henu-surface border henu-border p-4 space-y-2 no-print">
                <div className="text-xs font-bold">Version &amp; Approval History</div>
                {versions.map((v) => (
                  <div key={v.id} className="text-xs flex justify-between henu-text-muted">
                    <span>
                      <strong className="henu-text">v{v.version}</strong> ({v.status}) —{" "}
                      {v.changeNote || "Updated"} by {v.changedBy}
                    </span>
                    <span>{new Date(v.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Legal Document Sections (Editorial Reading Typography) */}
          <article className="space-y-10">
            {filteredSections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                    {sec.number}. {sec.title}
                  </h2>
                  <button
                    onClick={() => copySectionLink(sec.id)}
                    title="Copy section link"
                    className="no-print inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] henu-text-muted hover:opacity-100 cursor-pointer"
                  >
                    {copiedId === sec.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" /> Link
                      </>
                    )}
                  </button>
                </div>

                <div className="text-[15.5px] leading-[1.75] henu-text-muted whitespace-pre-wrap">
                  {sec.body}
                </div>

                {sec.id === "acknowledgement" && canAcknowledge && (
                  <div className="mt-4 pt-4 border-t henu-border no-print">
                    <AcknowledgeButton
                      policyId={policy.id}
                      alreadyAcknowledged={alreadyAcknowledged}
                    />
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Branding & Back to Top */}
          <div className="mt-14 pt-6 border-t henu-border space-y-5 no-print">
            <div className="rounded-2xl border henu-border henu-surface p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
              <img
                src="/brand/founder-mark.png"
                alt="Founder Mark — Siddharth Singh"
                className="h-14 w-auto rounded-lg bg-white p-1.5 object-contain"
              />
              <img
                src="/brand/henu-support.png"
                alt="HENU Support — We Are With You"
                className="h-14 w-auto rounded-lg bg-white p-1.5 object-contain"
              />
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3">
              <Link href={backHref} className="text-xs font-semibold henu-primary-text">
                ← {backLabel}
              </Link>
              <span className="text-xs henu-text-muted">
                HENU OS PRIVATE LIMITED · https://www.henuos.in/
              </span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1.5 rounded-xl border henu-border henu-surface px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" /> Back to top
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
