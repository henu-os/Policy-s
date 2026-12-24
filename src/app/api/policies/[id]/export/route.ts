import { NextRequest } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { handleApiError } from "@/lib/api-response";
import { recordAuditLog } from "@/lib/audit";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const format = req.nextUrl.searchParams.get("format") || "pdf";
    const user = await getCurrentUser();

    const isPolicyAdmin =
      user &&
      ["SUPER_ADMIN", "ADMIN", "HR_EXECUTIVE", "BOARD_GOVERNANCE"].includes(
        user.roleKey
      );

    const policy = await prisma.policyDocument.findUnique({ where: { id } });
    if (!policy) {
      return Response.json(
        { ok: false, error: { code: "NOT_FOUND", message: "Policy not available" } },
        { status: 404 }
      );
    }

    // Strict portal/role authorization to prevent direct URL access to restricted policies
    if (!isPolicyAdmin) {
      if (policy.status !== "PUBLISHED") {
        return Response.json(
          { ok: false, error: { code: "FORBIDDEN", message: "Unpublished policy cannot be accessed" } },
          { status: 403 }
        );
      }
      if (!user && policy.visibility !== "PUBLIC") {
        return Response.json(
          { ok: false, error: { code: "UNAUTHORIZED", message: "Authentication required" } },
          { status: 401 }
        );
      }
      if (user?.roleKey === "CLIENT" && policy.categoryGroup !== "CLIENT" && policy.visibility !== "PUBLIC") {
        return Response.json(
          { ok: false, error: { code: "FORBIDDEN", message: "Clients can only access client-facing policies" } },
          { status: 403 }
        );
      }
      if (
        user &&
        ["EMPLOYEE", "INTERN", "FREELANCER", "INDEPENDENT_CONTRACTOR"].includes(user.roleKey) &&
        policy.categoryGroup === "SALES"
      ) {
        return Response.json(
          { ok: false, error: { code: "FORBIDDEN", message: "Restricted to Sales Portal" } },
          { status: 403 }
        );
      }
    }

    if (user) {
      await recordAuditLog({
        actorId: user.id,
        actorEmail: user.email,
        actorRole: user.roleKey,
        action: "DOWNLOAD",
        resource: "policies",
        resourceId: policy.id,
        details: { format, docCode: policy.docCode },
      });
    }

    const sections: Array<[string, string | null]> = [
      ["Summary & Purpose", policy.contentMarkdown],
      ["Definitions", policy.definitions],
      ["Clauses", policy.clausesText],
      ["Responsibilities", policy.responsibilities],
      ["Procedures", policy.procedures],
      ["Exceptions", policy.exceptions],
      ["Disciplinary Provisions", policy.disciplinary],
      ["Acknowledgement Statement", policy.acknowledgementText],
    ];

    if (format === "docx") {
      const children: Paragraph[] = [
        new Paragraph({
          text: "HENU OS PRIVATE LIMITED — CORPORATE POLICY DOCUMENT",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `${policy.docCode} | ${policy.title}`, bold: true, size: 28 }),
          ],
        }),
        new Paragraph({
          text: `Version: ${policy.version} | Status: ${policy.status} | Confidentiality: ${policy.confidentiality} | Audience: ${policy.audience}`,
        }),
        new Paragraph({
          text: `Owner: ${policy.ownerName} | Prepared By: ${policy.preparedBy} | Approved By: ${policy.approvedBy || "Pending"}`,
        }),
        new Paragraph({ text: "" }),
      ];

      for (const [heading, body] of sections) {
        if (!body) continue;
        children.push(new Paragraph({ text: heading, heading: HeadingLevel.HEADING_2 }));
        children.push(new Paragraph({ text: body }));
        children.push(new Paragraph({ text: "" }));
      }

      const doc = new Document({ sections: [{ children }] });
      const buf = await Packer.toBuffer(doc);
      return new Response(new Uint8Array(buf), {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": `attachment; filename="${policy.docCode}_v${policy.version}.docx"`,
        },
      });
    }

    // Default: Multi-page PDF generation via pdf-lib with consistent headers, footers & page numbering
    const sanitize = (input: string) =>
      input
        .replace(/₹/g, "INR ")
        .replace(/[—–]/g, "-")
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .replace(/•/g, "*")
        .replace(/[^\x20-\x7E\n\r\t]/g, " ");

    const pdfDoc = await PDFDocument.create();
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const effectiveStr = policy.effectiveDate
      ? new Date(policy.effectiveDate).toISOString().slice(0, 10)
      : "Upon Publication";
    const updatedStr = new Date(policy.updatedAt).toISOString().slice(0, 10);

    const pages: ReturnType<typeof pdfDoc.addPage>[] = [];
    let page = pdfDoc.addPage([595, 842]);
    pages.push(page);
    let y = 795;

    const addPageWithHeader = () => {
      page = pdfDoc.addPage([595, 842]);
      pages.push(page);
      page.drawText(
        sanitize(`HENU OS PRIVATE LIMITED  |  ${policy.docCode} (v${policy.version})`),
        { x: 50, y: 812, size: 8, font: fontBold, color: rgb(0.45, 0.45, 0.52) }
      );
      page.drawLine({
        start: { x: 50, y: 805 },
        end: { x: 545, y: 805 },
        thickness: 0.5,
        color: rgb(0.85, 0.85, 0.9),
      });
      y = 785;
    };

    const ensureSpace = (needed: number) => {
      if (y - needed < 60) {
        addPageWithHeader();
      }
    };

    const wrapLines = (text: string, maxChars = 88): string[] => {
      const out: string[] = [];
      for (const rawLine of sanitize(text).split(/\r?\n/)) {
        const line = rawLine.trimEnd();
        if (!line) {
          out.push("");
          continue;
        }
        const words = line.split(/\s+/);
        let cur = "";
        for (const w of words) {
          if ((cur + " " + w).trim().length > maxChars) {
            if (cur) out.push(cur);
            cur = w;
          } else {
            cur = cur ? cur + " " + w : w;
          }
        }
        if (cur) out.push(cur);
      }
      return out;
    };

    page.drawText("HENU OS PRIVATE LIMITED", {
      x: 50,
      y,
      size: 11,
      font: fontBold,
      color: rgb(0.427, 0.29, 1.0),
    });
    y -= 22;
    for (const tLine of wrapLines(`${policy.docCode} - ${policy.title}`, 60)) {
      page.drawText(tLine, {
        x: 50,
        y,
        size: 14,
        font: fontBold,
        color: rgb(0.09, 0.075, 0.16),
      });
      y -= 18;
    }
    page.drawText(
      sanitize(
        `Version: ${policy.version} | Effective: ${effectiveStr} | Updated: ${updatedStr} | ${policy.confidentiality}`
      ),
      { x: 50, y, size: 8.5, font: fontReg, color: rgb(0.35, 0.35, 0.42) }
    );
    y -= 14;
    page.drawText(sanitize(`Audience: ${policy.audience} | Category: ${policy.categoryGroup}`), {
      x: 50,
      y,
      size: 8.5,
      font: fontReg,
      color: rgb(0.35, 0.35, 0.42),
    });
    y -= 22;

    for (const [heading, body] of sections) {
      if (!body) continue;
      ensureSpace(32);
      page.drawText(sanitize(heading), {
        x: 50,
        y,
        size: 11,
        font: fontBold,
        color: rgb(0.09, 0.075, 0.16),
      });
      y -= 15;
      for (const line of wrapLines(body, 88)) {
        ensureSpace(15);
        if (line) {
          page.drawText(line, {
            x: 50,
            y,
            size: 9.2,
            font: fontReg,
            color: rgb(0.2, 0.2, 0.25),
          });
        }
        y -= line ? 13 : 7;
      }
      y -= 8;
    }

    const totalPages = pages.length;
    pages.forEach((pg, idx) => {
      pg.drawLine({
        start: { x: 50, y: 42 },
        end: { x: 545, y: 42 },
        thickness: 0.5,
        color: rgb(0.85, 0.85, 0.9),
      });
      pg.drawText(
        sanitize(
          `HENU OS PRIVATE LIMITED | ${policy.docCode} v${policy.version} | Effective ${effectiveStr} | https://www.henuos.in/`
        ),
        { x: 50, y: 28, size: 7.5, font: fontReg, color: rgb(0.45, 0.45, 0.52) }
      );
      pg.drawText(`Page ${idx + 1} of ${totalPages}`, {
        x: 495,
        y: 28,
        size: 7.5,
        font: fontBold,
        color: rgb(0.45, 0.45, 0.52),
      });
    });

    const pdfBytes = await pdfDoc.save();
    return new Response(new Uint8Array(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${policy.docCode}_v${policy.version}.pdf"`,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
