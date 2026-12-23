-- CreateTable
CREATE TABLE "DocumentRegister" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "docCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "categoryCode" TEXT NOT NULL,
    "categoryName" TEXT NOT NULL,
    "subcategory" TEXT,
    "folder" TEXT NOT NULL,
    "version" TEXT NOT NULL DEFAULT '1.0',
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "ownerName" TEXT NOT NULL DEFAULT 'Siddharth Singh',
    "departmentTag" TEXT NOT NULL DEFAULT 'Corporate',
    "confidentiality" TEXT NOT NULL DEFAULT 'INTERNAL',
    "effectiveDate" DATETIME,
    "expiryDate" DATETIME,
    "nextReviewDate" DATETIME,
    "contentText" TEXT NOT NULL,
    "isLegacyReference" BOOLEAN NOT NULL DEFAULT false,
    "comparisonReport" TEXT,
    "requiresAck" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "DocumentRegisterVersion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "documentId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "contentText" TEXT NOT NULL,
    "changedBy" TEXT NOT NULL,
    "changeNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DocumentRegisterVersion_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "DocumentRegister" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DocumentAcknowledgement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "documentId" TEXT NOT NULL,
    "userEmail" TEXT NOT NULL,
    "acknowledgedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DocumentAcknowledgement_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "DocumentRegister" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "DocumentRegister_docCode_key" ON "DocumentRegister"("docCode");

-- CreateIndex
CREATE INDEX "DocumentRegisterVersion_documentId_createdAt_idx" ON "DocumentRegisterVersion"("documentId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "DocumentAcknowledgement_documentId_userEmail_key" ON "DocumentAcknowledgement"("documentId", "userEmail");
