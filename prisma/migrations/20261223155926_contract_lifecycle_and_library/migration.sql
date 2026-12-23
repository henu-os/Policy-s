-- CreateTable
CREATE TABLE "ContractVersion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "contractId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "renderedBody" TEXT NOT NULL,
    "changedBy" TEXT NOT NULL,
    "changeNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContractVersion_contractId_fkey" FOREIGN KEY ("contractId") REFERENCES "Contract" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Contract" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "contractCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "categoryGroup" TEXT NOT NULL DEFAULT 'EMPLOYEE',
    "category" TEXT NOT NULL,
    "partyName" TEXT NOT NULL,
    "partyEmail" TEXT,
    "userId" TEXT,
    "clientId" TEXT,
    "templateCode" TEXT,
    "variablesJson" TEXT,
    "renderedBody" TEXT,
    "clausesJson" TEXT,
    "version" TEXT NOT NULL DEFAULT '1.0',
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "eSignProvider" TEXT,
    "eSignStatus" TEXT NOT NULL DEFAULT 'NOT_SENT',
    "signedByName" TEXT,
    "signedAt" DATETIME,
    "effectiveDate" DATETIME,
    "expiryDate" DATETIME,
    "valueAmount" REAL,
    "documentId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Contract_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Contract_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "ClientAccount" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Contract_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Contract" ("category", "clientId", "contractCode", "createdAt", "documentId", "effectiveDate", "expiryDate", "id", "partyName", "status", "title", "updatedAt", "userId", "valueAmount") SELECT "category", "clientId", "contractCode", "createdAt", "documentId", "effectiveDate", "expiryDate", "id", "partyName", "status", "title", "updatedAt", "userId", "valueAmount" FROM "Contract";
DROP TABLE "Contract";
ALTER TABLE "new_Contract" RENAME TO "Contract";
CREATE UNIQUE INDEX "Contract_contractCode_key" ON "Contract"("contractCode");
CREATE TABLE "new_Document" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "folder" TEXT NOT NULL DEFAULT 'Legal Documents',
    "storageKey" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "sha256" TEXT NOT NULL,
    "classification" TEXT NOT NULL DEFAULT 'INTERNAL',
    "approvalStatus" TEXT NOT NULL DEFAULT 'APPROVED',
    "comparisonReport" TEXT,
    "uploadedById" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Document_uploadedById_fkey" FOREIGN KEY ("uploadedById") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Document" ("classification", "createdAt", "id", "mimeType", "sha256", "sizeBytes", "storageKey", "title", "uploadedById") SELECT "classification", "createdAt", "id", "mimeType", "sha256", "sizeBytes", "storageKey", "title", "uploadedById" FROM "Document";
DROP TABLE "Document";
ALTER TABLE "new_Document" RENAME TO "Document";
CREATE UNIQUE INDEX "Document_storageKey_key" ON "Document"("storageKey");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "ContractVersion_contractId_createdAt_idx" ON "ContractVersion"("contractId", "createdAt");
