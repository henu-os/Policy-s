import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding 57 Employee Policy Reading Portal documents (Categories A–G)...");

  // Ensure INTERN, FREELANCER, INDEPENDENT_CONTRACTOR roles & intern demo user exist
  const readPerm = await prisma.permission.findUnique({
    where: { module_action: { module: "policies", action: "read" } },
  });

  for (const r of [
    { key: "INTERN", name: "Intern", description: "Intern policy reader" },
    { key: "FREELANCER", name: "Freelancer", description: "Freelancer policy reader" },
    { key: "INDEPENDENT_CONTRACTOR", name: "Independent Contractor", description: "Contractor policy reader" },
  ]) {
    const role = await prisma.role.upsert({
      where: { key: r.key },
      update: {},
      create: { ...r, isSystem: true },
    });
    if (readPerm) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: readPerm.id } },
        update: {},
        create: { roleId: role.id, permissionId: readPerm.id },
      });
    }
  }

  const internRole = await prisma.role.findUnique({ where: { key: "INTERN" } });
  if (internRole) {
    await prisma.user.upsert({
      where: { email: "intern@henuos.in" },
      update: {},
      create: {
        email: "intern@henuos.in",
        fullName: "Neha Joshi (Intern)",
        passwordHash: hashPassword("HenuOS@2026!"),
        roleId: internRole.id,
      },
    });
  }

  const ALL_WORKFORCE = "FULL_TIME,PART_TIME,FIXED_TERM,INTERN,FREELANCER,INDEPENDENT_CONTRACTOR";
  const PAYROLL_STAFF = "FULL_TIME,PART_TIME,FIXED_TERM";
  const FULL_TIME_ONLY = "FULL_TIME";

  const groups: Array<{
    groupName: string;
    prefix: string;
    items: Array<{ title: string; empTypes: string; dept?: string; ack?: boolean }>;
  }> = [
    {
      groupName: "A. Employment Types",
      prefix: "EP-A",
      items: [
        { title: "Full-Time Employment Policy", empTypes: FULL_TIME_ONLY, ack: true },
        { title: "Part-Time Employment Policy", empTypes: "PART_TIME", ack: true },
        { title: "Fixed-Term Employment Policy", empTypes: "FIXED_TERM", ack: true },
        { title: "Internship Policy", empTypes: "INTERN", ack: true },
        { title: "Freelancer Policy", empTypes: "FREELANCER", ack: true },
        { title: "Independent Contractor Policy", empTypes: "INDEPENDENT_CONTRACTOR", ack: true },
      ],
    },
    {
      groupName: "B. Working Policies",
      prefix: "EP-B",
      items: [
        { title: "Working Hours", empTypes: "FULL_TIME,PART_TIME,FIXED_TERM,INTERN" },
        { title: "Weekly Off", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Breaks", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Office Attendance Expectations", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Remote and Hybrid Working", empTypes: ALL_WORKFORCE },
        { title: "Punctuality", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Workplace Discipline", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Public Holidays (Working Schedule)", empTypes: PAYROLL_STAFF + ",INTERN" },
      ],
    },
    {
      groupName: "C. Salary & Compensation Policies",
      prefix: "EP-C",
      items: [
        { title: "Salary Structure", empTypes: PAYROLL_STAFF },
        { title: "Salary Payment", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Salary Revision", empTypes: FULL_TIME_ONLY },
        { title: "Allowances", empTypes: FULL_TIME_ONLY },
        { title: "Statutory Deductions", empTypes: PAYROLL_STAFF },
        { title: "Reimbursements", empTypes: PAYROLL_STAFF },
        { title: "Overtime", empTypes: PAYROLL_STAFF },
        { title: "Salary Confidentiality", empTypes: ALL_WORKFORCE, ack: true },
      ],
    },
    {
      groupName: "D. Leave Policies",
      prefix: "EP-D",
      items: [
        { title: "Casual Leave", empTypes: FULL_TIME_ONLY },
        { title: "Sick Leave", empTypes: PAYROLL_STAFF },
        { title: "Earned Leave", empTypes: FULL_TIME_ONLY },
        { title: "Emergency Leave", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Public Holidays (Leave Entitlement)", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Leave Without Pay", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Leave Carry Forward", empTypes: FULL_TIME_ONLY },
        { title: "Leave During Notice Period", empTypes: PAYROLL_STAFF },
      ],
    },
    {
      groupName: "E. Incentives & Performance",
      prefix: "EP-E",
      items: [
        { title: "Sales Incentives", empTypes: FULL_TIME_ONLY, dept: "Sales & BD" },
        { title: "Direct Client Acquisition Commission", empTypes: FULL_TIME_ONLY, dept: "Sales & BD" },
        { title: "Client Referral Commission", empTypes: ALL_WORKFORCE },
        { title: "Performance Incentives", empTypes: PAYROLL_STAFF },
        { title: "Performance Evaluation", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Appraisal Policy", empTypes: FULL_TIME_ONLY },
        { title: "Promotion Guidelines", empTypes: FULL_TIME_ONLY },
        { title: "Performance Improvement", empTypes: PAYROLL_STAFF },
      ],
    },
    {
      groupName: "F. Conduct & Security",
      prefix: "EP-F",
      items: [
        { title: "Code of Conduct", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Confidentiality", empTypes: ALL_WORKFORCE, ack: true },
        { title: "NDA Obligations", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Intellectual Property", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Cybersecurity", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Password Security", empTypes: ALL_WORKFORCE, ack: true },
        { title: "AI Tool Usage", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Client Information Protection", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Anti-Harassment", empTypes: ALL_WORKFORCE, ack: true },
        { title: "POSH", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Conflict of Interest", empTypes: ALL_WORKFORCE, ack: true },
        { title: "Company Property Usage", empTypes: ALL_WORKFORCE },
      ],
    },
    {
      groupName: "G. Employment Exit",
      prefix: "EP-G",
      items: [
        { title: "Resignation", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Notice Period", empTypes: PAYROLL_STAFF },
        { title: "Handover", empTypes: ALL_WORKFORCE },
        { title: "Termination", empTypes: ALL_WORKFORCE },
        { title: "Final Settlement", empTypes: PAYROLL_STAFF + ",INTERN" },
        { title: "Company Property Return", empTypes: ALL_WORKFORCE },
        { title: "Confidentiality After Exit", empTypes: ALL_WORKFORCE, ack: true },
      ],
    },
  ];

  for (const grp of groups) {
    for (let i = 0; i < grp.items.length; i++) {
      const item = grp.items[i];
      const docCode = `${grp.prefix}-${String(i + 1).padStart(2, "0")}`;
      const existing = await prisma.policyDocument.findUnique({ where: { docCode } });

      if (!existing) {
        const created = await prisma.policyDocument.create({
          data: {
            docCode,
            title: item.title,
            categoryGroup: grp.groupName,
            category: item.title,
            version: "1.0",
            status: "PUBLISHED",
            visibility: "PRIVATE",
            confidentiality: "INTERNAL",
            audience: item.empTypes.replace(/,/g, ", "),
            departmentName: item.dept || "All Departments",
            employmentTypes: item.empTypes,
            ownerName: "Siddharth Singh",
            preparedBy: "HENU OS HR & Legal",
            approvedBy: "Board of Directors",
            requiresAck: Boolean(item.ack),
            effectiveDate: new Date("2026-01-01"),
            contentMarkdown:
              `Official HENU OS PRIVATE LIMITED policy governing ${item.title}. ` +
              `Applies to: ${item.empTypes.replace(/,/g, ", ")}.`,
            clausesText: `1. Applicability & Eligibility\n2. Standard Rules & Expectations\n3. Compliance & Escalation`,
            responsibilities: "Workforce members must follow all provisions; Department Heads & HR oversee compliance.",
            acknowledgementText: `I confirm that I have read and understood ${item.title} (${docCode}).`,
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
            changeNote: "Initial published employee policy",
          },
        });
      }
    }
  }

  console.log("All 57 Employee Policy Reading Portal documents seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
