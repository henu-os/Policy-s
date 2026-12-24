"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bold,
  Check,
  Copy,
  Download,
  FileEdit,
  Heading2,
  History,
  Italic,
  Link2,
  List,
  ListOrdered,
  Monitor,
  Plus,
  Printer,
  Quote,
  RotateCcw,
  Smartphone,
  Table,
  Trash2,
} from "lucide-react";

const PORTAL_TARGETS = [
  { key: "PUBLIC", label: "Public Portal", group: "Company & Legal", vis: "PUBLIC" as const },
  { key: "SERVICE", label: "Public Service Policies", group: "Service Policies", vis: "PUBLIC" as const },
  { key: "EMPLOYEE", label: "HENU OS Team Portal", group: "F. Conduct & Security", vis: "PRIVATE" as const },
  { key: "DEPARTMENT", label: "Department Policies", group: "DEPARTMENT", vis: "PRIVATE" as const },
  { key: "CLIENT", label: "Client Portal", group: "CLIENT", vis: "PUBLIC" as const },
];

export function PolicyBuilderForm() {
  const router = useRouter();
  const [portalTarget, setPortalTarget] = useState("PUBLIC");
  const [docCode, setDocCode] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General Policy");
  const [audience, setAudience] = useState("All Visitors / Employees");
  const [legalClassification, setLegalClassification] = useState<"M" | "C" | "R">("R");
  const [effectiveDate, setEffectiveDate] = useState("2026-12-23");
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [sections, setSections] = useState<Array<{ heading: string; body: string }>>([
    { heading: "Purpose & Scope", body: "" },
  ]);
  const [definitions, setDefinitions] = useState("");
  const [notices, setNotices] = useState("");
  const [previewTheme, setPreviewTheme] = useState<"edit" | "light" | "dark">("edit");
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [msg, setMsg] = useState<string | null>(null);

  const selectedPortal =
    PORTAL_TARGETS.find((p) => p.key === portalTarget) || PORTAL_TARGETS[0];

  function insertFormatting(snippet: string) {
    setContentMarkdown((prev) => (prev ? `${prev}\n${snippet}` : snippet));
  }

  function addSection() {
    setSections((prev) => [...prev, { heading: `Section ${prev.length + 1}`, body: "" }]);
  }

  function removeSection(idx: number) {
    setSections((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSave(publishImmediately: boolean) {
    setMsg(null);
    const compiledClauses = sections
      .filter((s) => s.heading.trim() || s.body.trim())
      .map((s, i) => `${i + 1}. ${s.heading}\n${s.body}`)
      .join("\n\n");

    const res = await fetch("/api/policies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        docCode,
        title,
        categoryGroup: selectedPortal.group,
        category,
        visibility: selectedPortal.vis,
        confidentiality: selectedPortal.vis === "PUBLIC" ? "PUBLIC" : "INTERNAL",
        audience,
        legalClassification,
        effectiveDate,
        contentMarkdown: contentMarkdown || title,
        clausesText: compiledClauses || undefined,
        definitions: definitions || undefined,
        disciplinary: notices || undefined,
      }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setMsg(json.error?.message || "Failed to save policy");
      return;
    }

    if (publishImmediately) {
      await fetch(`/api/policies/${json.data.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PUBLISHED", changeNote: "Published from CMS Editor" }),
      });
      setMsg(`Published ${json.data.docCode} to ${selectedPortal.label}.`);
    } else {
      setMsg(`Saved draft ${json.data.docCode} (v1.0).`);
    }

    setDocCode("");
    setTitle("");
    setContentMarkdown("");
    router.refresh();
  }

  return (
    <div className="rounded-2xl henu-bg p-6 border henu-border space-y-5">
      {/* Editor Header + Mode/Viewport Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold henu-text">Policy Content Editor</h2>
          <p className="text-xs henu-text-muted">
            Write, format, preview in Light/Dark &amp; Desktop/Mobile, and save or publish
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border henu-border henu-surface p-0.5 text-[11px] font-semibold">
            {(["edit", "light", "dark"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setPreviewTheme(m)}
                className={`rounded-lg px-3 py-1 capitalize cursor-pointer ${
                  previewTheme === m ? "henu-active-nav" : "henu-text-muted"
                }`}
              >
                {m === "edit" ? "Write" : `${m} Preview`}
              </button>
            ))}
          </div>

          {previewTheme !== "edit" && (
            <div className="inline-flex rounded-xl border henu-border henu-surface p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setPreviewViewport("desktop")}
                className={`rounded-lg p-1.5 cursor-pointer ${
                  previewViewport === "desktop" ? "henu-active-nav" : "henu-text-muted"
                }`}
                title="Desktop Preview"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewViewport("mobile")}
                className={`rounded-lg p-1.5 cursor-pointer ${
                  previewViewport === "mobile" ? "henu-active-nav" : "henu-text-muted"
                }`}
                title="Mobile Preview"
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {previewTheme !== "edit" ? (
        <div
          className={`mx-auto rounded-2xl border p-6 sm:p-8 space-y-5 transition-all ${
            previewViewport === "mobile" ? "max-w-[390px]" : "w-full"
          } ${
            previewTheme === "dark"
              ? "bg-[#111114] text-[#F4F2FA] border-[#303039]"
              : "bg-[#FFFFFF] text-[#171329] border-[#E8E6EF]"
          }`}
        >
          <div
            className="text-xs font-mono font-bold"
            style={{ color: previewTheme === "dark" ? "#9B85FF" : "#6D4AFF" }}
          >
            {docCode || "DOC-ID"} · v1.0 · {selectedPortal.label} · Effective {effectiveDate}
          </div>
          <h1 className="text-2xl font-bold">{title || "Untitled Policy"}</h1>
          <div className="text-sm leading-relaxed opacity-85 whitespace-pre-wrap">
            {contentMarkdown || "Introduction and main policy text..."}
          </div>
          {sections.map((s, idx) => (
            <div key={idx} className="pt-2">
              <h3 className="text-base font-bold mb-1">
                {idx + 1}. {s.heading}
              </h3>
              <p className="text-sm opacity-80 whitespace-pre-wrap">{s.body}</p>
            </div>
          ))}
          {definitions && (
            <div className="pt-2">
              <h3 className="text-base font-bold mb-1">Definitions</h3>
              <p className="text-sm opacity-80 whitespace-pre-wrap">{definitions}</p>
            </div>
          )}
          {notices && (
            <div className="rounded-xl border border-current/20 p-4 text-xs opacity-90">
              <strong>Important Notice:</strong> {notices}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Metadata Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold mb-1">Target Portal</label>
              <select
                value={portalTarget}
                onChange={(e) => setPortalTarget(e.target.value)}
                className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
              >
                {PORTAL_TARGETS.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold mb-1">Policy ID</label>
              <input
                required
                placeholder="e.g. PUB-18"
                value={docCode}
                onChange={(e) => setDocCode(e.target.value)}
                className="w-full rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold mb-1">Category</label>
              <input
                placeholder="e.g. Privacy Policy"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              placeholder="Policy Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="sm:col-span-2 rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
            />
            <input
              type="date"
              value={effectiveDate}
              onChange={(e) => setEffectiveDate(e.target.value)}
              className="rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              placeholder="Applicable Audience (e.g. All Visitors, Full-Time Employees, Clients)"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="sm:col-span-2 rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
            />
            <select
              value={legalClassification}
              onChange={(e) => setLegalClassification(e.target.value as "M" | "C" | "R")}
              className="rounded-xl border henu-border henu-bg px-3 py-2 text-xs henu-text"
              title="Legal Classification"
            >
              <option value="M">M — Mandatory (where applicable)</option>
              <option value="C">C — Conditional (threshold-based)</option>
              <option value="R">R — Recommended company policy</option>
            </select>
          </div>

          {/* Rich-Text Formatting Toolbar */}
          <div className="rounded-xl border henu-border overflow-hidden">
            <div className="flex flex-wrap items-center gap-1 henu-surface border-b henu-border px-3 py-2">
              {[
                { label: "Heading", icon: Heading2, snippet: "## Section Heading" },
                { label: "Bold", icon: Bold, snippet: "**bold text**" },
                { label: "Italic", icon: Italic, snippet: "*italic text*" },
                { label: "Numbered List", icon: ListOrdered, snippet: "1. First item\n2. Second item" },
                { label: "Bullet List", icon: List, snippet: "- Bullet point" },
                { label: "Table", icon: Table, snippet: "| Column A | Column B |\n| --- | --- |\n| Value 1 | Value 2 |" },
                { label: "Link", icon: Link2, snippet: "[Link Title](https://www.henuos.in/)" },
                { label: "Quote", icon: Quote, snippet: "> Important policy notice" },
              ].map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={() => insertFormatting(tool.snippet)}
                    title={tool.label}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium henu-text hover:opacity-80 cursor-pointer"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{tool.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => insertFormatting("{#section-anchor}")}
                className="rounded-lg px-2 py-1 text-[11px] font-mono henu-primary-text cursor-pointer"
              >
                #Anchor
              </button>
            </div>
            <textarea
              rows={5}
              placeholder="Write policy introduction and main content..."
              value={contentMarkdown}
              onChange={(e) => setContentMarkdown(e.target.value)}
              className="w-full henu-bg p-3 text-xs henu-text focus:outline-none"
            />
          </div>

          {/* Dynamic Sections Builder */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold henu-text">Structured Sections</span>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1 rounded-lg henu-active-nav px-2.5 py-1 text-[11px] font-bold cursor-pointer"
              >
                <Plus className="h-3 w-3" /> Add Section
              </button>
            </div>
            {sections.map((sec, idx) => (
              <div key={idx} className="rounded-xl henu-surface border henu-border p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...sections];
                      next[idx].heading = e.target.value;
                      setSections(next);
                    }}
                    placeholder="Section heading"
                    className="flex-1 rounded-lg border henu-border henu-bg px-2.5 py-1.5 text-xs henu-text"
                  />
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(idx)}
                      className="text-rose-600 p-1 cursor-pointer"
                      title="Remove section"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx].body = e.target.value;
                    setSections(next);
                  }}
                  placeholder="Section body text..."
                  className="w-full rounded-lg border henu-border henu-bg p-2 text-xs henu-text"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={2}
              placeholder="Definitions..."
              value={definitions}
              onChange={(e) => setDefinitions(e.target.value)}
              className="rounded-xl border henu-border henu-bg p-3 text-xs henu-text"
            />
            <textarea
              rows={2}
              placeholder="Important Notices..."
              value={notices}
              onChange={(e) => setNotices(e.target.value)}
              className="rounded-xl border henu-border henu-bg p-3 text-xs henu-text"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleSave(false)}
                className="rounded-xl border henu-border henu-surface px-4 py-2 text-xs font-semibold henu-text cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="rounded-xl henu-primary-bg text-white px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Publish Policy
              </button>
            </div>
            {msg && <span className="text-xs font-semibold henu-primary-text">{msg}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

export function PolicyStatusActions({
  policyId,
  currentStatus,
  currentTitle,
  currentContent,
  currentLegalClassification = "R",
  currentLegalReviewStatus = "NOT_REVIEWED",
  currentLegalReviewerName = "",
  versions = [],
}: {
  policyId: string;
  currentStatus: string;
  currentTitle?: string;
  currentContent: string;
  currentLegalClassification?: string;
  currentLegalReviewStatus?: string;
  currentLegalReviewerName?: string;
  versions?: Array<{ id: string; version: string; status: string; changedBy: string; changeNote: string | null; createdAt: string }>;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [editTitle, setEditTitle] = useState(currentTitle || "");
  const [draftText, setDraftText] = useState(currentContent);
  const [legalClass, setLegalClass] = useState(currentLegalClassification);
  const [legalStatus, setLegalStatus] = useState(currentLegalReviewStatus);
  const [legalReviewer, setLegalReviewer] = useState(currentLegalReviewerName);
  const [changeNote, setChangeNote] = useState("Updated policy content");

  async function setStatus(status: string) {
    await fetch(`/api/policies/${policyId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  async function handleDelete() {
    await fetch(`/api/policies/${policyId}`, { method: "DELETE" });
    router.refresh();
  }

  async function handleSaveNewVersion() {
    await fetch(`/api/policies/${policyId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editTitle ? { title: editTitle } : {}),
        contentMarkdown: draftText,
        legalClassification: legalClass,
        legalReviewStatus: legalStatus,
        legalReviewerName: legalReviewer.trim() ? legalReviewer.trim() : null,
        changeNote,
      }),
    });
    setEditing(false);
    router.refresh();
  }

  function copyPolicyUrl() {
    const url = `${window.location.origin}/policies/${policyId}`;
    navigator.clipboard?.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 1800);
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        {currentStatus !== "PUBLISHED" && currentStatus !== "ARCHIVED" && (
          <button
            onClick={() => setStatus("PUBLISHED")}
            className="rounded-lg bg-emerald-600 text-white px-2.5 py-1 text-[10px] font-bold cursor-pointer"
          >
            Publish
          </button>
        )}
        {currentStatus === "PUBLISHED" && (
          <button
            onClick={() => setStatus("DRAFT")}
            className="rounded-lg bg-amber-500 text-white px-2.5 py-1 text-[10px] font-bold cursor-pointer"
          >
            Unpublish
          </button>
        )}
        {currentStatus !== "ARCHIVED" ? (
          <button
            onClick={() => setStatus("ARCHIVED")}
            className="rounded-lg henu-surface border henu-border henu-text px-2.5 py-1 text-[10px] font-bold cursor-pointer"
          >
            Archive
          </button>
        ) : (
          <button
            onClick={() => setStatus("DRAFT")}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 text-white px-2.5 py-1 text-[10px] font-bold cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" /> Restore
          </button>
        )}
        <button
          onClick={() => setEditing(!editing)}
          className="inline-flex items-center gap-1 rounded-lg henu-surface border henu-border px-2 py-1 text-[10px] font-bold cursor-pointer"
        >
          <FileEdit className="h-3 w-3" /> Edit
        </button>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="inline-flex items-center gap-1 rounded-lg henu-surface border henu-border px-2 py-1 text-[10px] font-bold cursor-pointer"
        >
          <History className="h-3 w-3" /> Versions ({versions.length})
        </button>
        <button
          onClick={copyPolicyUrl}
          className="inline-flex items-center gap-1 rounded-lg henu-surface border henu-border px-2 py-1 text-[10px] font-bold cursor-pointer"
        >
          {copiedUrl ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
          {copiedUrl ? "Copied" : "URL"}
        </button>
        <a
          href={`/policies/${policyId}`}
          className="inline-flex items-center gap-1 rounded-lg henu-active-nav px-2 py-1 text-[10px] font-bold"
        >
          <Printer className="h-3 w-3" /> Read / Print
        </a>
        <a
          href={`/api/policies/${policyId}/export?format=pdf`}
          className="inline-flex items-center gap-1 rounded-lg henu-active-nav px-2 py-1 text-[10px] font-bold"
        >
          <Download className="h-3 w-3" /> PDF
        </a>
        <button
          onClick={handleDelete}
          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 px-2 py-1 text-[10px] font-bold cursor-pointer"
          title="Delete Policy"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      {editing && (
        <div className="w-full sm:w-96 rounded-xl henu-surface p-3 border henu-border space-y-2 mt-1">
          <div className="text-[11px] font-bold henu-primary-text">
            Edit Policy (Preserves previous version)
          </div>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Policy title"
            className="w-full rounded-lg border henu-border henu-bg px-2 py-1 text-xs"
          />
          <textarea
            rows={3}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="w-full rounded-lg border henu-border henu-bg p-2 text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={legalClass}
              onChange={(e) => setLegalClass(e.target.value)}
              className="rounded-lg border henu-border henu-bg px-2 py-1 text-[11px]"
              title="Legal Classification"
            >
              <option value="M">M — Mandatory</option>
              <option value="C">C — Conditional</option>
              <option value="R">R — Recommended</option>
            </select>
            <select
              value={legalStatus}
              onChange={(e) => setLegalStatus(e.target.value)}
              className="rounded-lg border henu-border henu-bg px-2 py-1 text-[11px]"
              title="Legal Review Status"
            >
              <option value="NOT_REVIEWED">Not Reviewed</option>
              <option value="PENDING_LEGAL_REVIEW">Pending Legal Review</option>
              <option value="LEGAL_COMMENTS_ADDED">Legal Comments Added</option>
              <option value="LEGALLY_REVIEWED_BY_COUNSEL">Reviewed by Counsel</option>
            </select>
          </div>
          <input
            value={legalReviewer}
            onChange={(e) => setLegalReviewer(e.target.value)}
            placeholder="Legal reviewer / Advocate name (optional)"
            className="w-full rounded-lg border henu-border henu-bg px-2 py-1 text-xs"
          />
          <input
            value={changeNote}
            onChange={(e) => setChangeNote(e.target.value)}
            placeholder="Change note..."
            className="w-full rounded-lg border henu-border henu-bg px-2 py-1 text-xs"
          />
          <button
            onClick={handleSaveNewVersion}
            className="rounded-lg henu-primary-bg text-white px-3 py-1 text-[11px] font-bold cursor-pointer"
          >
            Save New Version
          </button>
        </div>
      )}

      {showHistory && versions.length > 0 && (
        <div className="w-full sm:w-96 rounded-xl henu-surface p-3 border henu-border space-y-1.5 text-[11px]">
          <div className="font-bold henu-text">Version History</div>
          {versions.map((v) => (
            <div key={v.id} className="flex justify-between henu-text-muted">
              <span>
                <strong>v{v.version}</strong> ({v.status}) — {v.changeNote || "Updated"}
              </span>
              <span>{new Date(v.createdAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
