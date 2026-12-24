import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CATEGORY_META: Record<string, { categoryGroup: string; category: string; audience: string; legalClassification: string }> = {
  "PUB-01": { categoryGroup: "A. Company & Corporate Info", category: "Company Information", audience: "Public Visitors, Clients & Regulators", legalClassification: "M" },
  "PUB-02": { categoryGroup: "A. Company & Corporate Info", category: "Governance & Ethics", audience: "Public Visitors & Clients", legalClassification: "R" },
  "PUB-11": { categoryGroup: "A. Company & Corporate Info", category: "Contact & Grievance", audience: "Public Visitors & Clients", legalClassification: "M" },
  "PUB-03": { categoryGroup: "B. Website & Privacy", category: "Privacy Policy", audience: "Website Visitors & Data Principals", legalClassification: "M" },
  "PUB-04": { categoryGroup: "B. Website & Privacy", category: "Website Terms", audience: "Website Visitors", legalClassification: "M" },
  "PUB-05": { categoryGroup: "B. Website & Privacy", category: "Cookie Policy", audience: "Website Visitors", legalClassification: "M" },
  "PUB-06": { categoryGroup: "B. Website & Privacy", category: "Data Protection", audience: "Clients & Data Principals", legalClassification: "M" },
  "PUB-07": { categoryGroup: "B. Website & Privacy", category: "Information Security", audience: "Public Visitors & Clients", legalClassification: "M" },
  "PUB-08": { categoryGroup: "B. Website & Privacy", category: "Intellectual Property", audience: "Public Visitors & Clients", legalClassification: "M" },
  "PUB-09": { categoryGroup: "B. Website & Privacy", category: "Disclaimer & Accessibility", audience: "Website Visitors", legalClassification: "R" },
  "PUB-B-06": { categoryGroup: "B. Website & Privacy", category: "Data Collection", audience: "Website Visitors & Clients", legalClassification: "M" },
  "PUB-B-07": { categoryGroup: "B. Website & Privacy", category: "Data Retention", audience: "Clients & Data Principals", legalClassification: "M" },
  "PUB-B-08": { categoryGroup: "B. Website & Privacy", category: "User Rights & Grievances", audience: "Website Visitors & Data Principals", legalClassification: "M" },
  "PUB-B-09": { categoryGroup: "B. Website & Privacy", category: "Third-Party Sharing", audience: "Website Visitors & Clients", legalClassification: "M" },
  "PUB-B-10": { categoryGroup: "B. Website & Privacy", category: "Acceptable Use", audience: "Website Visitors", legalClassification: "R" },
  "PUB-10": { categoryGroup: "C. General Client Terms", category: "Refund & Cancellation", audience: "Clients & Prospective Customers", legalClassification: "C" },
  "PUB-17": { categoryGroup: "C. General Client Terms", category: "Maintenance & Support", audience: "Clients", legalClassification: "R" },
  "PUB-C-03": { categoryGroup: "C. General Client Terms", category: "Advance & Milestone Payments", audience: "Clients & Prospective Customers", legalClassification: "C" },
  "PUB-14": { categoryGroup: "D. Service Pillars", category: "Custom Software Development", audience: "Software Clients", legalClassification: "C" },
  "PUB-12": { categoryGroup: "D. Service Pillars", category: "Performance Marketing", audience: "Marketing Clients", legalClassification: "C" },
  "PUB-16": { categoryGroup: "D. Service Pillars", category: "AI Automation & Systems", audience: "AI Automation Clients", legalClassification: "C" },
  "PUB-D-04": { categoryGroup: "D. Service Pillars", category: "Startup Transformation", audience: "Startup Founders & Clients", legalClassification: "C" },
  "PUB-15": { categoryGroup: "D. Service Pillars", category: "Mobile Application Development", audience: "Mobile App Clients", legalClassification: "C" },
  "PUB-13": { categoryGroup: "D. Service Pillars", category: "Web Development (Webverse)", audience: "Website Clients", legalClassification: "C" },
};

function extractSection(md: string, headingPrefix: string): string | null {
  const regex = new RegExp(`##\\s+${headingPrefix}[^\\n]*\\n([\\s\\S]*?)(?=\\n##\\s+\\d+\\.|$)`, "i");
  const m = md.match(regex);
  return m ? m[1].trim() : null;
}

async function main() {
  const dir = path.join(process.cwd(), "docs", "policies");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  console.log(`Found ${files.length} detailed policy Markdown files.`);

  const effective = new Date("2026-12-24T00:00:00.000Z");
  const nextReview = new Date("2027-12-24T00:00:00.000Z");

  for (const file of files) {
    const docCode = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const meta = CATEGORY_META[docCode] || {
      categoryGroup: "Public Policies",
      category: "General",
      audience: "Public Visitors",
      legalClassification: "R",
    };

    const title = extractSection(raw, "2\\.\\s+Policy Title") || docCode;
    const versionMatch = extractSection(raw, "3\\.\\s+Version")?.replace(/`/g, "").trim() || "2.0";
    const definitions = extractSection(raw, "11\\.\\s+Definitions");
    const clausesText = extractSection(raw, "12\\.\\s+Detailed Provisions");
    const responsibilities = extractSection(raw, "13\\.\\s+Rights and Responsibilities");
    const procedures = extractSection(raw, "14\\.\\s+Procedures");
    const exceptions = extractSection(raw, "16\\.\\s+Exceptions");
    const grievance = extractSection(raw, "17\\.\\s+Grievance and Escalation");

    const existing = await prisma.policyDocument.findUnique({ where: { docCode } });

    if (existing) {
      await prisma.policyVersion.create({
        data: {
          policyId: existing.id,
          version: existing.version,
          status: existing.status,
          title: existing.title,
          contentMarkdown: existing.contentMarkdown,
          changedBy: "policy-sync-script",
          changeNote: `Preserved v${existing.version} prior to Master Public Policy Expansion`,
        },
      });

      await prisma.policyDocument.update({
        where: { id: existing.id },
        data: {
          title,
          categoryGroup: meta.categoryGroup,
          category: meta.category,
          version: versionMatch,
          status: "PUBLISHED",
          visibility: "PUBLIC",
          confidentiality: "PUBLIC",
          audience: meta.audience,
          legalClassification: meta.legalClassification,
          legalReviewStatus: "NOT_REVIEWED",
          effectiveDate: effective,
          nextReviewDate: nextReview,
          contentMarkdown: raw,
          definitions,
          clausesText,
          responsibilities,
          procedures,
          exceptions,
          disciplinary: grievance
            ? `Grievance & Precedence: ${grievance}\n\nGeneral public policies do not override a mutually executed MSA/SOW.`
            : "General public policies do not override a mutually executed MSA/SOW.",
        },
      });
      console.log(`Updated ${docCode} (preserved v${existing.version} -> v${versionMatch})`);
    } else {
      const created = await prisma.policyDocument.create({
        data: {
          docCode,
          title,
          categoryGroup: meta.categoryGroup,
          category: meta.category,
          version: versionMatch,
          status: "PUBLISHED",
          visibility: "PUBLIC",
          confidentiality: "PUBLIC",
          audience: meta.audience,
          ownerName: "Siddharth Singh",
          preparedBy: "HENU OS Legal & Documentation Desk",
          legalClassification: meta.legalClassification,
          legalReviewStatus: "NOT_REVIEWED",
          legalReviewRequired: true,
          approvalRequired: true,
          requiresAck: false,
          effectiveDate: effective,
          nextReviewDate: nextReview,
          contentMarkdown: raw,
          definitions,
          clausesText,
          responsibilities,
          procedures,
          exceptions,
          disciplinary: grievance
            ? `Grievance & Precedence: ${grievance}\n\nGeneral public policies do not override a mutually executed MSA/SOW.`
            : "General public policies do not override a mutually executed MSA/SOW.",
        },
      });

      await prisma.policyVersion.create({
        data: {
          policyId: created.id,
          version: versionMatch,
          status: "PUBLISHED",
          title: created.title,
          contentMarkdown: created.contentMarkdown,
          changedBy: "policy-sync-script",
          changeNote: "Initial detailed policy publication (pending external legal review)",
        },
      });
      console.log(`Created ${docCode} (v${versionMatch})`);
    }
  }

  // Archive hidden PUB-*-01 legacy duplicates
  const archived = await prisma.policyDocument.updateMany({
    where: {
      docCode: {
        in: ["PUB-COMP-01", "PUB-LEG-01", "PUB-POL-01", "PUB-PRIV-01", "PUB-SVC-01", "PUB-TERMS-01"],
      },
    },
    data: { status: "ARCHIVED" },
  });
  console.log(`Archived legacy PUB-*-01 duplicates: ${archived.count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
