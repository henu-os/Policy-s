-- CreateTable
CREATE TABLE "PolicyVersion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "policyId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "contentMarkdown" TEXT NOT NULL,
    "metadataJson" TEXT,
    "changedBy" TEXT NOT NULL,
    "changeNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PolicyVersion_policyId_fkey" FOREIGN KEY ("policyId") REFERENCES "PolicyDocument" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_PolicyDocument" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "docCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "categoryGroup" TEXT NOT NULL DEFAULT 'COMPANY',
    "category" TEXT NOT NULL,
    "version" TEXT NOT NULL DEFAULT '1.0',
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "visibility" TEXT NOT NULL DEFAULT 'PRIVATE',
    "confidentiality" TEXT NOT NULL DEFAULT 'INTERNAL',
    "audience" TEXT NOT NULL DEFAULT 'All Employees',
    "departmentName" TEXT,
    "employmentTypes" TEXT,
    "ownerName" TEXT NOT NULL DEFAULT 'Siddharth Singh',
    "preparedBy" TEXT NOT NULL DEFAULT 'HR & Legal',
    "approvedBy" TEXT,
    "legalReviewRequired" BOOLEAN NOT NULL DEFAULT false,
    "approvalRequired" BOOLEAN NOT NULL DEFAULT true,
    "requiresAck" BOOLEAN NOT NULL DEFAULT true,
    "effectiveDate" DATETIME,
    "nextReviewDate" DATETIME,
    "contentMarkdown" TEXT NOT NULL,
    "definitions" TEXT,
    "clausesText" TEXT,
    "responsibilities" TEXT,
    "procedures" TEXT,
    "exceptions" TEXT,
    "disciplinary" TEXT,
    "acknowledgementText" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_PolicyDocument" ("category", "contentMarkdown", "createdAt", "docCode", "effectiveDate", "id", "nextReviewDate", "status", "title", "updatedAt", "version") SELECT "category", "contentMarkdown", "createdAt", "docCode", "effectiveDate", "id", "nextReviewDate", "status", "title", "updatedAt", "version" FROM "PolicyDocument";
DROP TABLE "PolicyDocument";
ALTER TABLE "new_PolicyDocument" RENAME TO "PolicyDocument";
CREATE UNIQUE INDEX "PolicyDocument_docCode_key" ON "PolicyDocument"("docCode");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "PolicyVersion_policyId_createdAt_idx" ON "PolicyVersion"("policyId", "createdAt");
