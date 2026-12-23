-- CreateTable
CREATE TABLE "ApprovalWorkflowRule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workflowType" TEXT NOT NULL,
    "mode" TEXT NOT NULL DEFAULT 'MULTI_LEVEL',
    "conditionNote" TEXT,
    "preparerRole" TEXT NOT NULL,
    "reviewerRole" TEXT NOT NULL,
    "approverRole" TEXT NOT NULL,
    "escalationRole" TEXT NOT NULL DEFAULT 'SUPER_ADMIN',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ApprovalRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requestCode" TEXT NOT NULL,
    "workflowType" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" REAL,
    "currentLevel" INTEGER NOT NULL DEFAULT 1,
    "status" TEXT NOT NULL DEFAULT 'PENDING_REVIEW',
    "preparedBy" TEXT NOT NULL,
    "reviewedBy" TEXT,
    "approvedBy" TEXT,
    "rejectionNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ApprovalStepLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requestId" TEXT NOT NULL,
    "actor" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "comment" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ApprovalStepLog_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "ApprovalRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AuthorizedSignatory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "scope" TEXT NOT NULL,
    "limitAmount" TEXT,
    "resolutionRef" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ConflictOfInterest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "declarantName" TEXT NOT NULL,
    "declarantEmail" TEXT NOT NULL,
    "disclosure" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'REVIEWED',
    "declaredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "RiskItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "riskCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "severity" TEXT NOT NULL DEFAULT 'MEDIUM',
    "mitigation" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'MONITORING',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "InternalAuditRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "auditCode" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "findings" TEXT NOT NULL,
    "auditor" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "auditDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ComplianceItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'STATUTORY',
    "authority" TEXT NOT NULL,
    "jurisdiction" TEXT NOT NULL,
    "applicability" TEXT NOT NULL DEFAULT 'VERIFY_WITH_CA_CS',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "filingStatus" TEXT NOT NULL DEFAULT 'NOT_DUE',
    "reviewStatus" TEXT NOT NULL DEFAULT 'PENDING_REVIEW',
    "responsiblePerson" TEXT NOT NULL DEFAULT 'HR & Accounts Executive',
    "escalatedTo" TEXT,
    "dueDate" DATETIME,
    "reminderDate" DATETIME,
    "completedAt" DATETIME,
    "referenceNo" TEXT,
    "evidenceDocId" TEXT,
    "sourceReference" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_ComplianceItem" ("authority", "createdAt", "dueDate", "id", "jurisdiction", "referenceNo", "status", "title") SELECT "authority", "createdAt", "dueDate", "id", "jurisdiction", "referenceNo", "status", "title" FROM "ComplianceItem";
DROP TABLE "ComplianceItem";
ALTER TABLE "new_ComplianceItem" RENAME TO "ComplianceItem";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "ApprovalWorkflowRule_workflowType_key" ON "ApprovalWorkflowRule"("workflowType");

-- CreateIndex
CREATE UNIQUE INDEX "ApprovalRequest_requestCode_key" ON "ApprovalRequest"("requestCode");

-- CreateIndex
CREATE UNIQUE INDEX "RiskItem_riskCode_key" ON "RiskItem"("riskCode");

-- CreateIndex
CREATE UNIQUE INDEX "InternalAuditRecord_auditCode_key" ON "InternalAuditRecord"("auditCode");
