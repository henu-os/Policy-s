-- CreateTable
CREATE TABLE "SalaryTemplate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL DEFAULT 'FULL_TIME',
    "basicPay" REAL NOT NULL,
    "hra" REAL NOT NULL DEFAULT 0,
    "otherAllowances" REAL NOT NULL DEFAULT 0,
    "variablePay" REAL NOT NULL DEFAULT 0,
    "applyStatutoryEpf" BOOLEAN NOT NULL DEFAULT false,
    "applyStatutoryEsi" BOOLEAN NOT NULL DEFAULT false,
    "applyPt" BOOLEAN NOT NULL DEFAULT false,
    "effectiveDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "CommissionRule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ruleCategory" TEXT NOT NULL,
    "structureType" TEXT NOT NULL DEFAULT 'FIXED_PERCENTAGE',
    "percentageRate" REAL NOT NULL DEFAULT 0,
    "fixedAmount" REAL,
    "slabsJson" TEXT,
    "eligibilityNote" TEXT NOT NULL,
    "effectiveDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "CommissionRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "claimKey" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "leadId" TEXT,
    "clientId" TEXT,
    "projectId" TEXT,
    "serviceCategory" TEXT NOT NULL,
    "ruleCode" TEXT NOT NULL,
    "projectValue" REAL NOT NULL,
    "amountCollected" REAL NOT NULL,
    "commissionPct" REAL NOT NULL,
    "commissionAmount" REAL NOT NULL,
    "attribution" TEXT NOT NULL DEFAULT 'INDIVIDUAL',
    "approvalStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "paymentStatus" TEXT NOT NULL DEFAULT 'UNPAID',
    "payoutDate" DATETIME,
    "overrideReason" TEXT,
    "overrideBy" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Payslip" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "payrollRunId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "workerType" TEXT NOT NULL DEFAULT 'FULL_TIME',
    "payableDays" REAL NOT NULL DEFAULT 26,
    "totalDays" REAL NOT NULL DEFAULT 26,
    "basicPay" REAL NOT NULL,
    "hra" REAL NOT NULL DEFAULT 0,
    "allowances" REAL NOT NULL DEFAULT 0,
    "variablePay" REAL NOT NULL DEFAULT 0,
    "overtimePay" REAL NOT NULL DEFAULT 0,
    "reimbursements" REAL NOT NULL DEFAULT 0,
    "grossPay" REAL NOT NULL DEFAULT 0,
    "employeeContrib" REAL NOT NULL DEFAULT 0,
    "employerContrib" REAL NOT NULL DEFAULT 0,
    "deductions" REAL NOT NULL DEFAULT 0,
    "ctcMonthly" REAL NOT NULL DEFAULT 0,
    "netPay" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'GENERATED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Payslip_payrollRunId_fkey" FOREIGN KEY ("payrollRunId") REFERENCES "PayrollRun" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Payslip_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Payslip" ("allowances", "basicPay", "createdAt", "deductions", "hra", "id", "netPay", "payrollRunId", "status", "userId") SELECT "allowances", "basicPay", "createdAt", "deductions", "hra", "id", "netPay", "payrollRunId", "status", "userId" FROM "Payslip";
DROP TABLE "Payslip";
ALTER TABLE "new_Payslip" RENAME TO "Payslip";
CREATE UNIQUE INDEX "Payslip_payrollRunId_userId_key" ON "Payslip"("payrollRunId", "userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "SalaryTemplate_code_key" ON "SalaryTemplate"("code");

-- CreateIndex
CREATE UNIQUE INDEX "CommissionRule_code_key" ON "CommissionRule"("code");

-- CreateIndex
CREATE UNIQUE INDEX "CommissionRecord_claimKey_key" ON "CommissionRecord"("claimKey");
