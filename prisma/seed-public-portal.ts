import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding all 17 Public Policy Reading Portal documents...");

  const publicDocs = [
    // 1–11: Company & Legal Public Policies
    {
      docCode: "PUB-01",
      title: "1. Company Information",
      categoryGroup: "Company & Legal",
      category: "Company Information",
      contentMarkdown:
        "HENU OS PRIVATE LIMITED (https://www.henuos.in/) is an Indian private limited company incorporated on 2 December 2025. Registered Office: Pali, Rajasthan. Corporate Operating Office: Ahmedabad, Gujarat. GSTIN: 08AAICH3195CIZL.",
      definitions: "Company refers to HENU OS PRIVATE LIMITED, its directors, and authorized representatives.",
      clausesText: "1.1 Legal Entity: Private Limited Company under the Companies Act, 2013.\n1.2 Core Business: Information Technology, Custom Software, Digital Marketing, and AI Automation.",
      responsibilities: "Corporate disclosures are maintained accurately by Company Administration.",
      procedures: "Official communications may be verified via https://www.henuos.in/.",
    },
    {
      docCode: "PUB-02",
      title: "2. About Our Policies",
      categoryGroup: "Company & Legal",
      category: "About Our Policies",
      contentMarkdown:
        "This portal provides transparent access to HENU OS PRIVATE LIMITED's published public policies, website terms, and service-specific conditions.",
      definitions: "Published Policy means a document formally approved and released for public reading.",
      clausesText: "2.1 Version Control: Every published policy carries a Document ID, version number, and effective date.\n2.2 Updates: Material updates are reflected with a revised version and last-updated timestamp.",
    },
    {
      docCode: "PUB-03",
      title: "3. Privacy Policy",
      categoryGroup: "Company & Legal",
      category: "Privacy Policy",
      contentMarkdown:
        "HENU OS PRIVATE LIMITED respects visitor and client privacy and processes personal data lawfully in alignment with applicable Indian data protection principles.",
      definitions: "Personal Data means any data about an individual who is identifiable by or in relation to such data.",
      clausesText: "3.1 Collection: We collect only contact and inquiry details voluntarily submitted.\n3.2 Purpose Limitation: Data is used strictly to respond to inquiries or deliver contracted services.\n3.3 No Unauthorized Sale: Personal data is never sold to third parties.",
      procedures: "Data access or deletion requests may be submitted to our official contact address.",
    },
    {
      docCode: "PUB-04",
      title: "4. Website Terms & Conditions",
      categoryGroup: "Company & Legal",
      category: "Website Terms & Conditions",
      contentMarkdown:
        "By accessing https://www.henuos.in/ and this policy portal, visitors agree to these Website Terms & Conditions.",
      clausesText: "4.1 Permitted Use: Content is provided for informational and commercial evaluation purposes.\n4.2 Prohibited Conduct: Automated scraping, unauthorized framing, or security probing is prohibited.\n4.3 Governing Law: Governed by the laws of India.",
    },
    {
      docCode: "PUB-05",
      title: "5. Cookie Policy",
      categoryGroup: "Company & Legal",
      category: "Cookie Policy",
      contentMarkdown:
        "HENU OS websites use strictly necessary cookies and local preferences (such as Light/Dark theme selection and authenticated session cookies where applicable).",
      clausesText: "5.1 Essential Cookies: Required for secure session state and theme persistence.\n5.2 Control: Visitors may clear or block cookies via browser settings.",
    },
    {
      docCode: "PUB-06",
      title: "6. Data Protection Policy",
      categoryGroup: "Company & Legal",
      category: "Data Protection Policy",
      contentMarkdown:
        "Establishes safeguards for handling client datasets, project credentials, and personal information entrusted to HENU OS PRIVATE LIMITED.",
      clausesText: "6.1 Access Control: Role-based access restriction on all client repositories and accounts.\n6.2 AI Data Guardrail: Confidential client data is never fed into unauthorized public AI models.",
    },
    {
      docCode: "PUB-07",
      title: "7. Information Security Policy",
      categoryGroup: "Company & Legal",
      category: "Information Security Policy",
      contentMarkdown:
        "Outlines HENU OS's commitment to secure engineering, encrypted password storage, audit logging, and controlled repository access.",
      clausesText: "7.1 Approved Infrastructure: Company-approved GitHub and cloud accounts are mandatory.\n7.2 Credential Hygiene: Password sharing and unverified third-party software are prohibited.",
    },
    {
      docCode: "PUB-08",
      title: "8. Intellectual Property Policy",
      categoryGroup: "Company & Legal",
      category: "Intellectual Property Policy",
      contentMarkdown:
        "All trademarks, logos, website copy, and proprietary frameworks on henuos.in belong to HENU OS PRIVATE LIMITED unless otherwise licensed.",
      clausesText: "8.1 Website IP: No reproduction without prior written consent.\n8.2 Client Project IP: Governed strictly by the applicable signed Statement of Work (SOW) upon full payment.",
    },
    {
      docCode: "PUB-09",
      title: "9. Disclaimer",
      categoryGroup: "Company & Legal",
      category: "Disclaimer",
      contentMarkdown:
        "Information on this public portal is provided for general transparency. Specific commercial engagements are governed exclusively by executed written agreements.",
      clausesText: "9.1 No Implied Warranty: Public website descriptions do not override executed contract terms.\n9.2 External Links: HENU OS is not responsible for third-party external websites.",
    },
    {
      docCode: "PUB-10",
      title: "10. Refund Policy (Publicly Offered Services)",
      categoryGroup: "Company & Legal",
      category: "Refund Policy",
      contentMarkdown:
        "Applies to publicly offered HENU OS services where no separate custom SOW overrides these terms. Refund eligibility depends on service type and milestone status.",
      clausesText: "10.1 Uninitiated Work: Advance payments for uninitiated services prior to resource allocation may be reviewed for refund.\n10.2 Completed Milestones & Third-Party Spend: Completed deliverables, active retainers, and third-party ad/API spend are non-refundable.",
    },
    {
      docCode: "PUB-11",
      title: "11. Contact & Legal Information",
      categoryGroup: "Company & Legal",
      category: "Contact & Legal Information",
      contentMarkdown:
        "For legal notices, privacy inquiries, or policy clarifications, contact HENU OS PRIVATE LIMITED.",
      clausesText: "11.1 Website: https://www.henuos.in/\n11.2 Registered Office: Pali, Rajasthan, India\n11.3 Operating Office: Ahmedabad, Gujarat, India\n11.4 GSTIN: 08AAICH3195CIZL",
    },

    // 12–17: Separately Configurable Service Policies
    {
      docCode: "PUB-12",
      title: "12. Digital Marketing Services Policy",
      categoryGroup: "Service Policies",
      category: "Digital Marketing Services",
      contentMarkdown:
        "Governs Social Media Management, Instagram Management, Reels Editing, Creative Design, Meta Ads Management, Lead Generation, and Monthly Reporting.",
      clausesText:
        "12.1 Payment Terms: Monthly retainer payable 100% in advance (or per signed campaign SOW).\n" +
        "12.2 Ad Spend: Third-party Meta/Google ad spend is paid directly by Client and is non-refundable.\n" +
        "12.3 Account Ownership: Client retains 100% ownership of all social media and ad accounts.\n" +
        "12.4 Warranty: Digital marketing services do not carry software bug-fixing warranties; deliverables follow agreed creative revision limits.",
    },
    {
      docCode: "PUB-13",
      title: "13. Website Development Services Policy",
      categoryGroup: "Service Policies",
      category: "Website Development Services",
      contentMarkdown:
        "Governs corporate websites, landing pages, CMS builds, and responsive web frontends.",
      clausesText:
        "13.1 Payment Terms: 60% advance prior to kickoff; 40% upon staging approval / launch.\n" +
        "13.2 Delivery & Revisions: 3–5 weeks typical timeline with 2 rounds of consolidated design revisions.\n" +
        "13.3 Warranty: Includes 27-day free bug-fixing warranty from launch against agreed specifications.\n" +
        "13.4 Refunds: Completed design/development stages are non-refundable.",
    },
    {
      docCode: "PUB-14",
      title: "14. Software Development Services Policy",
      categoryGroup: "Service Policies",
      category: "Software Development Services",
      contentMarkdown:
        "Governs Custom ERP, CRM, Accounting Software, Inventory Management, Business Management Software, and API Integrations.",
      clausesText:
        "14.1 Payment Terms: 60% advance and 40% upon agreed milestone/delivery.\n" +
        "14.2 Source Code Ownership: Transfers to Client upon 100% payment realization per signed SOW.\n" +
        "14.3 Warranty: Includes 27-day free bug-fixing warranty post-production handover (subject to executed contract).\n" +
        "14.4 Refunds: Completed and UAT-accepted milestones are non-refundable.",
    },
    {
      docCode: "PUB-15",
      title: "15. Mobile Application Services Policy",
      categoryGroup: "Service Policies",
      category: "Mobile Application Services",
      contentMarkdown:
        "Governs Android and iOS mobile application design, engineering, API integration, and store submission support.",
      clausesText:
        "15.1 Payment Terms: 60% advance / 40% milestone delivery.\n" +
        "15.2 Store Accounts: Client provides Apple Developer and Google Play Console accounts.\n" +
        "15.3 Warranty: 27-day free bug-fixing warranty post-store release (excludes OS policy rejections outside code scope).",
    },
    {
      docCode: "PUB-16",
      title: "16. AI Automation Services Policy",
      categoryGroup: "Service Policies",
      category: "AI Automation Services",
      contentMarkdown:
        "Governs AI Chatbots, AI Agents, Workflow Automation, Business Process Automation, and Intelligent Document Processing (IDP).",
      clausesText:
        "16.1 Payment Terms: 60% advance / 40% milestone delivery.\n" +
        "16.2 Third-Party LLM/API Costs: Client bears direct API/token usage fees.\n" +
        "16.3 Warranty: 27-day defect warranty on custom automation scripts (excludes upstream third-party model/API changes).\n" +
        "16.4 Data Protection: Client data is processed strictly per signed authorization.",
    },
    {
      docCode: "PUB-17",
      title: "17. Maintenance & Support Services Policy",
      categoryGroup: "Service Policies",
      category: "Maintenance & Support Services",
      contentMarkdown:
        "Governs ongoing server monitoring, security patches, dependency updates, and technical support retainers.",
      clausesText:
        "17.1 Payment Terms: Monthly/quarterly retainer payable in advance.\n" +
        "17.2 Support Hours & SLA: Covered during Mon–Sat business hours per agreed SLA tier.\n" +
        "17.3 Scope: Covers maintenance & bug fixes; new feature builds require a separate SOW.\n" +
        "17.4 Cancellation: 30 days prior written notice; active billing period is non-refundable.",
    },
  ];

  for (const d of publicDocs) {
    await prisma.policyDocument.upsert({
      where: { docCode: d.docCode },
      update: {
        title: d.title,
        categoryGroup: d.categoryGroup,
        category: d.category,
        status: "PUBLISHED",
        visibility: "PUBLIC",
        confidentiality: "PUBLIC",
        audience: "Public Visitors & Prospective Clients",
        contentMarkdown: d.contentMarkdown,
        definitions: d.definitions || null,
        clausesText: d.clausesText,
        responsibilities: d.responsibilities || "HENU OS PRIVATE LIMITED & Visitors/Clients per applicable terms.",
        procedures: d.procedures || "Refer to https://www.henuos.in/ for official contact channels.",
      },
      create: {
        ...d,
        version: "1.0",
        status: "PUBLISHED",
        visibility: "PUBLIC",
        confidentiality: "PUBLIC",
        audience: "Public Visitors & Prospective Clients",
        ownerName: "Siddharth Singh",
        preparedBy: "HENU OS Legal & Compliance",
        approvedBy: "Board of Directors",
        effectiveDate: new Date("2026-01-01"),
      },
    });
  }

  console.log("All 17 Public Policy Reading Portal documents seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
