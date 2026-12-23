"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export function AcknowledgeButton({
  policyId,
  alreadyAcknowledged,
}: {
  policyId: string;
  alreadyAcknowledged: boolean;
}) {
  const router = useRouter();
  const [acked, setAcked] = useState(alreadyAcknowledged);
  const [loading, setLoading] = useState(false);

  async function handleAck() {
    setLoading(true);
    try {
      const res = await fetch("/api/policies/acknowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ policyId }),
      });
      if (res.ok) {
        setAcked(true);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  if (acked) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Acknowledged
      </span>
    );
  }

  return (
    <button
      onClick={handleAck}
      disabled={loading}
      className="rounded-lg bg-[#6D4AFF] hover:bg-[#5835EB] text-white px-3 py-1.5 text-[11px] font-semibold transition-colors disabled:opacity-60 cursor-pointer"
    >
      {loading ? "Saving..." : "Acknowledge Policy"}
    </button>
  );
}
