import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import { POLICY_CATEGORIES, PolicyCategoryGroup } from "../src/lib/policy-catalog";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding clean HENU OS Policy & Terms database...");

  const readPerm = await prisma.permission.upsert({
    where: { module_action: { module: "policies", action: "read" } },
    update: {},
    create: { module: "policies", action: "read", description: "Read policies" },
  });
  const managePerm = await prisma.permission.upsert({
    where: { module_action: { module: "policies", action: "manage" } },
    update: {},
    create: { module: "policies", action: "manage", description: "Create, edit, and publish policies" },
  });

  const roles = [
    { key: "PUBLIC_VIEWER", name: "Public Viewer", description: "Public policy reader", perms: [readPerm.id] },
    { key: "CLIENT", name: "Client", description: "Client policy reader", perms: [readPerm.id] },
    { key: "EMPLOYEE", name: "Employee", description: "Employee policy reader", perms: [readPerm.id] },
    { key: "ADMIN", name: "Admin Content Editor", description: "Policy content editor", perms: [readPerm.id, managePerm.id] },
    { key: "SUPER_ADMIN", name: "Super Admin", description: "Full policy editor", perms: [readPerm.id, managePerm.id] },
  ];

  const roleMap = new Map<string, string>();
  for (const r of roles) {
    const role = await prisma.role.upsert({
      where: { key: r.key },
      update: { name: r.name, description: r.description },
      create: { key: r.key, name: r.name, description: r.description, isSystem: true },
    });
    roleMap.set(r.key, role.id);
    for (const pid of r.perms) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: pid } },
        update: {},
        create: { roleId: role.id, permissionId: pid },
      });
    }
  }

  const pwHash = hashPassword("HenuOS@2026!");
  const users = [
    { email: "admin@henuos.in", fullName: "Policy Content Admin", roleKey: "ADMIN" },
    { email: "dm.exec@henuos.in", fullName: "Priya Nair (Employee)", roleKey: "EMPLOYEE" },
    { email: "client@acme-tech.in", fullName: "Rajesh Gupta (Client)", roleKey: "CLIENT" },
    { email: "public@henuos.in", fullName: "Public Visitor", roleKey: "PUBLIC_VIEWER" },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { fullName: u.fullName },
      create: {
        email: u.email,
        fullName: u.fullName,
        passwordHash: pwHash,
        roleId: roleMap.get(u.roleKey)!,
      },
    });
  }

  const groups = Object.keys(POLICY_CATEGORIES) as PolicyCategoryGroup[];
  for (const group of groups) {
    const cfg = POLICY_CATEGORIES[group];
    for (let i = 0; i < cfg.items.length; i++) {
      const title = cfg.items[i];
      const docCode = `${cfg.prefix}-${String(i + 1).padStart(2, "0")}`;
      await prisma.policyDocument.upsert({
        where: { docCode },
        update: {},
        create: {
          docCode,
          title,
          categoryGroup: group,
          category: title,
          version: "1.0",
          status: "PUBLISHED",
          visibility: group === "CLIENT" ? "PUBLIC" : "PRIVATE",
          contentMarkdown: `Official ${title} for HENU OS PRIVATE LIMITED (https://www.henuos.in/).`,
        },
      });
    }
  }

  console.log("Clean policy seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
