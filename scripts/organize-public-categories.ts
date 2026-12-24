import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const MAP: Array<[string[], string]> = [
  [["PUB-01", "PUB-02", "PUB-11"], "Company & Legal"],
  [["PUB-03", "PUB-06", "PUB-B-06", "PUB-B-07", "PUB-B-08", "PUB-B-09", "CP-A-05"], "Privacy & Data Protection"],
  [["PUB-04", "PUB-05", "PUB-09", "PUB-B-10"], "Website Terms"],
  [["CP-A-01", "CP-A-02", "CP-A-03", "CP-A-04", "CP-A-08", "CP-A-09", "CP-A-10"], "Commercial & Client Terms"],
  [["PUB-C-03", "CP-B-01", "CP-B-02", "CP-B-03", "CP-B-04", "CP-B-05", "CP-B-06"], "Payment Policies"],
  [["PUB-10", "CP-A-11", "CP-B-07"], "Refund & Cancellation"],
  [["PUB-08", "CP-A-07", "CP-D-10"], "Intellectual Property"],
  [["PUB-07", "CP-A-06"], "Information Security"],
  [["PUB-12", "CP-C-01", "CP-C-02", "CP-C-03", "CP-C-04", "CP-C-05", "CP-C-06", "CP-C-07", "CP-C-08", "CP-C-09"], "Digital Marketing"],
  [["PUB-14", "CP-D-01", "CP-D-02", "CP-D-03", "CP-D-06", "CP-D-07", "CP-D-08"], "Custom Software"],
  [["PUB-16", "CP-E-01", "CP-E-02", "CP-E-03", "CP-E-04", "CP-E-05", "CP-E-06"], "AI Automation"],
  [["PUB-D-04"], "Startup Transformation"],
  [["PUB-15", "CP-D-05"], "Mobile Development"],
  [["PUB-13", "CP-D-04"], "Web Development"],
  [["PUB-17", "CP-D-09"], "Maintenance & Support"],
  [["CP-F-01"], "Other Legal Policies"],
];

async function main() {
  for (const [codes, group] of MAP) {
    await prisma.policyDocument.updateMany({
      where: { docCode: { in: codes } },
      data: { categoryGroup: group },
    });
  }
  const counts = await prisma.policyDocument.groupBy({
    by: ["categoryGroup"],
    where: {
      status: "PUBLISHED",
      visibility: "PUBLIC",
      OR: [{ docCode: { startsWith: "PUB-" } }, { docCode: { startsWith: "CP-" } }],
    },
    _count: { id: true },
    orderBy: { categoryGroup: "asc" },
  });
  console.log("16_CATEGORIES:", JSON.stringify(counts, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
