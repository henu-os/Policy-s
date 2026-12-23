-- AlterTable
ALTER TABLE "Contract" ADD COLUMN "executionEvidence" TEXT;
ALTER TABLE "Contract" ADD COLUMN "signatureMethod" TEXT;

-- CreateTable
CREATE TABLE "TemplateVariable" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "varKey" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "defaultValue" TEXT,
    "isSystem" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "TemplateVariable_varKey_key" ON "TemplateVariable"("varKey");
