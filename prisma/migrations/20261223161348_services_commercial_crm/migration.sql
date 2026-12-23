-- AlterTable
ALTER TABLE "ClientAccount" ADD COLUMN "businessInfo" TEXT;
ALTER TABLE "ClientAccount" ADD COLUMN "contactPhone" TEXT;
ALTER TABLE "ClientAccount" ADD COLUMN "salesRepEmail" TEXT;

-- CreateTable
CREATE TABLE "ServiceOffering" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "serviceScope" TEXT NOT NULL,
    "deliverables" TEXT NOT NULL,
    "pricingModel" TEXT NOT NULL DEFAULT 'FIXED',
    "fixedPrice" REAL,
    "monthlyPrice" REAL,
    "hourlyRate" REAL,
    "milestoneSchedule" TEXT DEFAULT '60% Advance / 40% Delivery',
    "optionalAddons" TEXT,
    "deliveryTimeline" TEXT NOT NULL,
    "revisionLimits" TEXT NOT NULL,
    "maintenanceTerms" TEXT,
    "supportTerms" TEXT,
    "warrantyTerms" TEXT,
    "cancellationTerms" TEXT NOT NULL,
    "refundTerms" TEXT NOT NULL,
    "clientResponsibilities" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "CommercialClause" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "clauseType" TEXT NOT NULL,
    "serviceScope" TEXT NOT NULL DEFAULT 'ALL',
    "title" TEXT NOT NULL,
    "bodyText" TEXT NOT NULL,
    "isApproved" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ProposalQuotation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "quoteNumber" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "serviceCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "paymentTerms" TEXT NOT NULL DEFAULT '60% Advance / 40% Milestone',
    "status" TEXT NOT NULL DEFAULT 'SENT',
    "validUntil" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProposalQuotation_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "ClientAccount" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ClientPayment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "receiptNo" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "invoiceRef" TEXT,
    "amount" REAL NOT NULL,
    "method" TEXT NOT NULL DEFAULT 'BANK_TRANSFER',
    "paidAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ClientPayment_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "ClientAccount" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ClientComplaint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ticketCode" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "severity" TEXT NOT NULL DEFAULT 'MEDIUM',
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ClientComplaint_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "ClientAccount" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ContractRenewal" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "contractCode" TEXT NOT NULL,
    "renewalDate" DATETIME NOT NULL,
    "proposedAmt" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'UPCOMING',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContractRenewal_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "ClientAccount" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceOffering_code_key" ON "ServiceOffering"("code");

-- CreateIndex
CREATE UNIQUE INDEX "CommercialClause_code_key" ON "CommercialClause"("code");

-- CreateIndex
CREATE UNIQUE INDEX "ProposalQuotation_quoteNumber_key" ON "ProposalQuotation"("quoteNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ClientPayment_receiptNo_key" ON "ClientPayment"("receiptNo");

-- CreateIndex
CREATE UNIQUE INDEX "ClientComplaint_ticketCode_key" ON "ClientComplaint"("ticketCode");
