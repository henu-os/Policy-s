"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Headphones,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
  X,
} from "lucide-react";

export type SupportPortalType = "Client Portal" | "HENU OS Team Portal" | "Public Policies";

const ISSUE_CATEGORIES = [
  "Login & Password Assistance",
  "Account Access Issue",
  "Client Portal Access",
  "HENU OS Team Portal Access",
  "Policy Content Issue",
  "Website Technical Issue",
  "Policy Correction Request",
  "General Support & Query",
] as const;

export function SupportDeskModal({
  open,
  onClose,
  defaultPortal = "Client Portal",
  defaultIssue = "Login & Password Assistance",
  defaultLoginId = "",
}: {
  open: boolean;
  onClose: () => void;
  defaultPortal?: SupportPortalType;
  defaultIssue?: (typeof ISSUE_CATEGORIES)[number];
  defaultLoginId?: string;
}) {
  const [issueType, setIssueType] = useState<string>(defaultIssue);
  const [portalType, setPortalType] = useState<SupportPortalType>(defaultPortal);
  const [loginId, setLoginId] = useState(defaultLoginId);
  const [userName, setUserName] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const generatedMessage = useMemo(() => {
    return [
      "Subject: HENU OS Support Request",
      "",
      "Hello HENU OS Support Team,",
      "",
      "I need assistance with the following issue.",
      "",
      `Issue Type: ${issueType}`,
      `Portal: ${portalType}`,
      `Login ID: ${loginId.trim() || "(Not provided)"}`,
      "",
      "Issue Description:",
      details.trim() || "Please assist me with accessing my account or policy documentation.",
      "",
      "Please assist me.",
      "",
      "Regards,",
      userName.trim() || "HENU OS Portal User",
    ].join("\n");
  }, [issueType, portalType, loginId, details, userName]);

  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const activeMessage = customMessage ?? generatedMessage;

  if (!open) return null;

  const whatsappHref = `https://wa.me/918155077057?text=${encodeURIComponent(activeMessage)}`;
  const emailHref = `mailto:support.henuos@gmail.com?cc=info@henuos.in&subject=${encodeURIComponent(
    `HENU OS Support Request - ${issueType}`
  )}&body=${encodeURIComponent(activeMessage)}`;

  function handleCopy() {
    navigator.clipboard?.writeText(activeMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="HENU OS Official Support Desk"
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl henu-bg border henu-border shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b henu-border henu-bg px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl henu-active-nav flex items-center justify-center shrink-0">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold henu-text">HENU OS Official Support Desk</h2>
                <span className="rounded-full henu-active-nav px-2.5 py-0.5 text-[10px] font-bold">
                  Support Contact
                </span>
              </div>
              <p className="text-xs henu-text-muted mt-0.5">
                HENU OS PRIVATE LIMITED • Technical &amp; Policy Website Support
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 henu-text-muted hover:opacity-80 cursor-pointer"
            aria-label="Close support desk"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Security Notice */}
          <div className="rounded-xl border henu-border henu-surface px-4 py-3 flex items-start gap-2.5 text-xs henu-text-muted">
            <ShieldAlert className="h-4 w-4 henu-primary-text shrink-0 mt-0.5" />
            <span>
              <strong>Security Reminder:</strong> Never share your password, OTP, or session tokens
              via WhatsApp, email, or phone. HENU OS Support will never ask for your password.
            </span>
          </div>

          {/* Step 1: Select Issue Category */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold henu-text">
              1. Select Support Issue Category
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ISSUE_CATEGORIES.map((cat) => {
                const selected = issueType === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setIssueType(cat);
                      setCustomMessage(null);
                    }}
                    className={`text-left rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "henu-active-nav border-[var(--henu-primary)]"
                        : "henu-surface henu-border henu-text hover:opacity-90"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Optional Context Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold henu-text-muted mb-1">
                Portal
              </label>
              <select
                value={portalType}
                onChange={(e) => {
                  setPortalType(e.target.value as SupportPortalType);
                  setCustomMessage(null);
                }}
                className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
              >
                <option value="Client Portal">Client Portal</option>
                <option value="HENU OS Team Portal">HENU OS Team Portal</option>
                <option value="Public Policies">Public Policies</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold henu-text-muted mb-1">
                Login ID / Email (optional)
              </label>
              <input
                value={loginId}
                onChange={(e) => {
                  setLoginId(e.target.value);
                  setCustomMessage(null);
                }}
                placeholder="Your ID or email"
                className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold henu-text-muted mb-1">
                Your Name (optional)
              </label>
              <input
                value={userName}
                onChange={(e) => {
                  setUserName(e.target.value);
                  setCustomMessage(null);
                }}
                placeholder="Full name"
                className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold henu-text-muted mb-1">
              Additional Details (never enter passwords)
            </label>
            <input
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                setCustomMessage(null);
              }}
              placeholder="Briefly describe your access or policy request..."
              className="w-full rounded-xl border henu-border henu-surface px-3 py-2 text-xs henu-text"
            />
          </div>

          {/* Step 3: Editable Message Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold henu-text">
                2. Editable Support Message Preview
              </label>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border henu-border henu-surface px-2.5 py-1 text-[11px] font-semibold henu-text cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy Message"}
              </button>
            </div>
            <textarea
              rows={9}
              value={activeMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full rounded-xl border henu-border henu-surface p-3.5 text-xs font-mono henu-text leading-relaxed focus:outline-none"
            />
          </div>

          {/* Action Buttons: WhatsApp & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-xs font-bold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp (+91 81550 77057)
            </a>
            <a
              href={emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 text-xs font-bold transition-colors"
            >
              <Mail className="h-4 w-4" />
              Send via Email (support.henuos@gmail.com)
            </a>
          </div>
          <p className="text-[11px] henu-text-muted text-center">
            Clicking either button opens WhatsApp or your email client with the prefilled draft so you can review and confirm sending.
          </p>

          {/* Support Meeting & Official Communication Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border henu-border henu-surface p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold henu-text">
                <Calendar className="h-4 w-4 henu-primary-text" />
                Book 30-Min Support Meeting
              </div>
              <p className="text-xs henu-text-muted leading-relaxed">
                Schedule a 1-on-1 video or phone consultation with our technical onboarding specialists.
              </p>
              <a
                href="https://calendly.com/henuos/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl henu-primary-bg text-white px-3.5 py-2 text-xs font-semibold"
              >
                Open Calendly Booking <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-xl border henu-border henu-surface p-4 space-y-2 text-xs">
              <div className="font-bold henu-text">Official Communication Desk</div>
              <div className="space-y-1.5 henu-text-muted">
                <div>
                  Email 1:{" "}
                  <a href="mailto:support.henuos@gmail.com" className="henu-primary-text font-semibold hover:underline">
                    support.henuos@gmail.com
                  </a>
                </div>
                <div>
                  Email 2:{" "}
                  <a href="mailto:info@henuos.in" className="henu-primary-text font-semibold hover:underline">
                    info@henuos.in
                  </a>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/918155077057"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="henu-primary-text font-semibold hover:underline"
                  >
                    +91 81550 77057
                  </a>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 henu-text-muted" />
                  Secondary Support:{" "}
                  <a href="tel:+918094100513" className="henu-text font-semibold hover:underline">
                    +91 80941 00513
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t henu-border px-6 py-3.5 flex items-center justify-between henu-bg">
          <span className="text-[11px] henu-text-muted">
            HENU OS PRIVATE LIMITED · https://www.henuos.in/
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl henu-primary-bg text-white px-5 py-2 text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
