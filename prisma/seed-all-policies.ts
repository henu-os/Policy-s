import { PrismaClient } from "@prisma/client";
import { POLICY_CATEGORIES, PolicyCategoryGroup } from "../src/lib/policy-catalog";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding all 54 HENU OS policies across Categories A–E...");

  // Upgrade existing APPROVED policies to PUBLISHED so portal visibility rule (status === "PUBLISHED") works seamlessly
  await prisma.policyDocument.updateMany({
    where: { status: "APPROVED" },
    data: { status: "PUBLISHED" },
  });

  const groups = Object.keys(POLICY_CATEGORIES) as PolicyCategoryGroup[];
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());

  for (const group of groups) {
    const cfg = POLICY_CATEGORIES[group];
    const isClientOrPublic = group === "CLIENT";
    const visibility = group === "CLIENT" ? "PUBLIC" : "PRIVATE";
    const confidentiality =
      group === "CLIENT" ? "PUBLIC" : group === "SALES" ? "CONFIDENTIAL" : "INTERNAL";
    const audience =
      group === "CLIENT"
        ? "Clients & Public"
        : group === "SALES"
        ? "Sales & BD Team"
        : group === "DEPARTMENT"
        ? "Department Teams"
        : "All Employees & Workforce";

    for (let idx = 0; idx < cfg.items.length; idx++) {
      const title = cfg.items[idx];
      const num = String(idx + 1).padStart(2, "0");
      const docCode = `${cfg.prefix}-${num}`;

      const existing = await prisma.policyDocument.findUnique({
        where: { docCode },
      });

      if (!existing) {
        const created = await prisma.policyDocument.create({
          data: {
            docCode,
            title,
            categoryGroup: group,
            category: title,
            version: "1.0",
            status: "PUBLISHED",
            visibility,
            confidentiality,
            audience,
            departmentName:
              group === "DEPARTMENT" ? title.replace(" Policies", "") : "Corporate",
            employmentTypes:
              group === "EMPLOYEE" ? "FULL_TIME,PART_TIME,INTERN,FREELANCER,INDEPENDENT_CONTRACTOR" : null,
            ownerName: "Siddharth Singh",
            preparedBy: "HENU OS Legal & HR",
            approvedBy: "Board of Directors",
            legalReviewRequired: isClientOrPublic || title.includes("POSH") || title.includes("Termination"),
            approvalRequired: true,
            requiresAck: group === "COMPANY" || group === "EMPLOYEE" || group === "SALES",
            effectiveDate: new Date("2026-01-01"),
            nextReviewDate: nextYear,
            contentMarkdown: `Official ${title} for HENU OS PRIVATE LIMITED (https://www.henuos.in/). Governs ${audience.toLowerCase()} across Pali (Rajasthan) and Ahmedabad (Gujarat) operations.`,
            definitions: `Key terms used in ${title} carry their standard corporate and statutory meaning under applicable Indian law.`,
            clausesText: `1. Scope & Applicability\n2. Mandatory Compliance & Standards\n3. Reporting & Escalation`,
            responsibilities: `${audience} must adhere to all provisions; Department Heads and HR/Admin monitor compliance.`,
            procedures: `Any exception or clarification must be submitted in writing through the HENU OS Corporate Hub.`,
            exceptions: `Exceptions require prior written approval from the Policy Owner and Managing Director.`,
            disciplinary:
              group === "EMPLOYEE" || group === "COMPANY" || group === "SALES"
                ? `Violations may result in formal warning, PIP, suspension, or lawful termination.`
                : null,
            acknowledgementText: `I have read, understood, and agree to comply with ${title} (${docCode}).`,
          },
        });

        await prisma.policyVersion.create({
          data: {
            policyId: created.id,
            version: "1.0",
            status: "PUBLISHED",
            title: created.title,
            contentMarkdown: created.contentMarkdown,
            changedBy: "system@henuos.in",
            changeNote: "Initial published baseline",
          },
        });
      }
    }
  }

  const total = await prisma.policyDocument.count();
  console.log(`Policy seeding complete! Total policies in database: ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
