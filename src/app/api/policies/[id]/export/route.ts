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

    // Default: PDF generation via pdf-lib
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    let y = 795;
    page.drawText("HENU OS PRIVATE LIMITED", {
      x: 50,
      y,
      size: 11,
      font: fontBold,
      color: rgb(0.427, 0.29, 1.0), // #6D4AFF
    });
    y -= 22;
    page.drawText(`${policy.docCode} — ${policy.title}`, {
      x: 50,
      y,
      size: 15,
      font: fontBold,
      color: rgb(0.09, 0.075, 0.16), // #171329
    });
    y -= 18;
    page.drawText(
      `Version: ${policy.version} | Status: ${policy.status} | Confidentiality: ${policy.confidentiality} | Audience: ${policy.audience}`,
      { x: 50, y, size: 9, font: fontReg, color: rgb(0.35, 0.35, 0.42) }
    );
    y -= 14;
    page.drawText(
      `Owner: ${policy.ownerName} | Prepared By: ${policy.preparedBy} | Approved By: ${policy.approvedBy || "Pending"}`,
      { x: 50, y, size: 9, font: fontReg, color: rgb(0.35, 0.35, 0.42) }
    );
    y -= 24;

    for (const [heading, body] of sections) {
      if (!body || y < 90) continue;
      page.drawText(heading, {
        x: 50,
        y,
        size: 11,
        font: fontBold,
        color: rgb(0.09, 0.075, 0.16),
      });
      y -= 15;
      const lines = body.match(/.{1,85}(\s|$)/g) || [body];
      for (const line of lines.slice(0, 6)) {
        if (y < 60) break;
        page.drawText(line.trim(), {
          x: 50,
          y,
          size: 9.5,
          font: fontReg,
          color: rgb(0.2, 0.2, 0.25),
        });
        y -= 13;
      }
      y -= 8;
    }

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
