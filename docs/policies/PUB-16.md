# PUB-16 — AI Automation & Systems Policy

## 1. Document ID
`PUB-16`

## 2. Policy Title
AI Automation & Systems Policy

## 3. Version
`2.0`

## 4. Effective Date
`2026-12-24`

## 5. Last Updated Date
`2026-12-24`

## 6. Issuing Entity
**HENU OS PRIVATE LIMITED** (`https://www.henuos.in/`)

## 7. Introduction
This AI Automation & Systems Policy governs AI chatbots, autonomous/semi-autonomous AI agents, Retrieval-Augmented Generation (RAG) pipelines, intelligent document processing, Agentic ERP connectors, and workflow automations engineered by **HENU OS PRIVATE LIMITED**. Because artificial intelligence systems rely on probabilistic foundation models and external third-party APIs, this Policy establishes strict transparency regarding accuracy limitations, human-in-the-loop verification, data handling, API token costs, and upstream model changes.

## 8. Purpose
1. Disclose technical and operational characteristics of AI models and external LLM APIs.
2. Mandate human verification for high-stakes business, legal, medical, and financial decisions.
3. Clarify Client responsibility for third-party LLM token billing, API rate limits, and data minimization.

## 9. Scope
Applies to all AI Chatbots, AI Agents, n8n/Make/custom workflow automations, RAG knowledge bases, and AI-enabled ERP/CRM modules delivered by HENU OS.

## 10. Applicability
Applies to all clients commissioning or operating AI automation systems built by HENU OS, unless varied by a signed AI Services SOW.

## 11. Definitions
- **"Foundation Model / LLM"** means an external large language or multimodal model (e.g., Google Gemini, OpenAI GPT, Anthropic Claude, or open-weights models) invoked via API or local runtime.
- **"Hallucination"** means a plausible-sounding but factually inaccurate or fabricated output generated probabilistically by an AI model.
- **"Human-in-the-Loop (HITL)"** means mandatory human review and approval before an AI-generated output triggers an external action or customer commitment.

## 12. Detailed Provisions
### 12.1 AI Models & API Integrations
HENU OS designs system prompts, tool-calling schemas, guardrails, and webhook integrations connecting Client CRMs, ERPs, WhatsApp/email channels, and databases to selected AI models.

### 12.2 Data Processing & Third-Party Providers
Prompts, context documents, and retrieval snippets transmitted to external LLM APIs are processed under the selected provider's API terms. Whenever supported by the provider, HENU OS configures paid/enterprise API endpoints that opt out of public model training. Clients must avoid sending unnecessary Sensitive Personal Data (SPDI) or payment-card credentials into unredacted AI prompts.

### 12.3 Output Limitations & Mandatory Human Verification
- **No Accuracy Guarantee:** AI models are probabilistic and can produce hallucinations, omissions, or outdated inferences. HENU OS **never** guarantees `100%` factual accuracy of AI outputs.
- **Human Verification:** Clients must implement HITL review for financial approvals, legal/tax communications, medical guidance, HR decisions, and binding price quotes. Autonomous execution without human approval is undertaken solely at the Client's documented risk.

### 12.4 Automation Failures, Security & Usage Costs
1. **Automation Failures:** Workflows depend on external webhooks, third-party SaaS schemas, and LLM API uptime. HENU OS implements retry queues, validation checks, and error-alerting webhooks, but is not liable for upstream LLM outages or third-party API breaking changes.
2. **Security:** API keys are stored encrypted in server-side environment secrets, never exposed in client-side browser bundles.
3. **Usage Costs:** Token, embedding, vector-database, and third-party automation platform fees are billed directly to the Client's provider accounts. Clients should configure monthly spend caps and billing alerts.

### 12.5 Maintenance & Upstream Model Changes
AI providers periodically deprecate models or alter reasoning behavior. Updating prompts or migrating workflows after an upstream model deprecation is covered under an active Maintenance retainer (`PUB-17`), not as a perpetual free warranty.

## 13. Rights and Responsibilities
- **Client Responsibilities:** Provision and fund third-party AI API keys, validate domain knowledge bases, enforce HITL review, and comply with end-user AI disclosure norms.
- **HENU OS Responsibilities:** Implement prompt-injection guardrails, structured output validation, secure secret handling, and clear failure logging.

## 14. Procedures
1. Use-Case & Risk Scoping → Sandbox Prompt/RAG Evaluation → Guardrail & Rate-Limit Testing → Client API Key Cutover → Monitored Production Launch.

## 15. Conditions and Limitations
Qualifying custom-coded automation wrappers include the `27`-day bug-fixing warranty for deterministic software defects in HENU OS code, but **never** cover probabilistic LLM phrasing variations or third-party API outages.

## 16. Exceptions
On-premise or local-runtime AI deployments (e.g., via HENU OS local AI hooks) eliminate external cloud LLM calls but remain subject to local hardware limits and model-weight licensing.

## 17. Grievance and Escalation
AI safety or workflow incidents: `support@henuos.in` (`+91 8094100513`). Privacy/data concerns: `info@henuos.in`.

## 18. Applicable Legal Framework
- **Information Technology Act, 2000** & **DPDP Act, 2023** (phased data fiduciary obligations).
- **Indian Contract Act, 1872** (allocation of risk and limitation of liability).
- **MeitY AI Governance Advisories** (transparency and safe deployment practices).

## 19. Amendments and Updates
Updated as Indian AI governance rules and third-party provider standards evolve.

## 20. Contact Information
- **HENU OS PRIVATE LIMITED** | `info@henuos.in` | `support@henuos.in` | `+91 8094100513` | `https://www.henuos.in/`
