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
  console.log("Provisioning roles, permissions, and base policies...");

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
    { key: "TEAM_MEMBER", name: "HENU OS Team Member", description: "HENU OS Team policy reader", perms: [readPerm.id] },
    { key: "EMPLOYEE", name: "HENU OS Team Member", description: "HENU OS Team policy reader", perms: [readPerm.id] },
    { key: "POLICY_ADMIN", name: "Policy Administrator", description: "Policy content editor", perms: [readPerm.id, managePerm.id] },
    { key: "ADMIN", name: "Administrator", description: "Policy content editor", perms: [readPerm.id, managePerm.id] },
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

  // Optional environment-based initial provisioning (never hardcoded in source)
  const provisionSpecs = [
    { emailEnv: "PROVISION_SUPER_ADMIN_EMAIL", passEnv: "PROVISION_SUPER_ADMIN_PASSWORD", name: "Super Administrator", roleKey: "SUPER_ADMIN" },
    { emailEnv: "PROVISION_ADMIN_EMAIL", passEnv: "PROVISION_ADMIN_PASSWORD", name: "Policy Administrator", roleKey: "POLICY_ADMIN" },
    { emailEnv: "PROVISION_TEAM_EMAIL", passEnv: "PROVISION_TEAM_PASSWORD", name: "HENU OS Team Member", roleKey: "TEAM_MEMBER" },
    { emailEnv: "PROVISION_CLIENT_EMAIL", passEnv: "PROVISION_CLIENT_PASSWORD", name: "Client Portal User", roleKey: "CLIENT" },
  ];

  for (const spec of provisionSpecs) {
    const email = process.env[spec.emailEnv]?.trim().toLowerCase();
    const pass = process.env[spec.passEnv];
    if (email && pass && pass.length >= 10) {
      await prisma.user.upsert({
        where: { email },
        update: { passwordHash: hashPassword(pass), status: "ACTIVE", roleId: roleMap.get(spec.roleKey)! },
        create: {
          email,
          fullName: spec.name,
          passwordHash: hashPassword(pass),
          roleId: roleMap.get(spec.roleKey)!,
          status: "ACTIVE",
        },
      });
      console.log(`Provisioned ${spec.roleKey} account from environment.`);
    }
  }

  const groups = Object.keys(POLICY_CATEGORIES) as PolicyCategoryGroup[];
  for (const group of groups) {
    const cfg = POLICY_CATEGORIES[group];
    for (let i = 0; i < cfg.items.length; i++) {
      const title = cfg.items[i];
      const docCode = `${cfg.prefix}-${String(i + 1).padStart(2, "0")}`;
      const isPublic = group === "COMPANY" || group === "CLIENT";
      await prisma.policyDocument.upsert({
        where: { docCode },
        update: {},
        create: {
          docCode,
          title,
          categoryGroup: group,
          category: cfg.label,
          version: "1.0",
          status: "PUBLISHED",
          visibility: isPublic ? "PUBLIC" : "PRIVATE",
          confidentiality: isPublic ? "PUBLIC" : "INTERNAL",
          audience: isPublic ? "Public & Clients" : "HENU OS Team",
          ownerName: "HENU OS Corporate Desk",
          preparedBy: "HENU OS Policy Desk",
          effectiveDate: new Date("2026-12-24"),
          contentMarkdown: `${title} for HENU OS PRIVATE LIMITED (${cfg.label}).`,
        },
      });
    }
  }

  console.log("Provisioning complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
