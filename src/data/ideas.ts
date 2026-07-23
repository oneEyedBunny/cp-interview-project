import type { Idea } from "../types/idea";
import contractVerifierDiagram from "../assets/architecture/contract-verifier.svg";
import capExpenseDiagram from "../assets/architecture/cap-expense.svg";

// Matches the Impact Hypothesis Calc cost-saving sort — Reordering is a one-line
// change per idea, nothing else in the app depends on array order.
export const ideas: Idea[] = [
  {
    id: 10,
    rank: 1,
    title: "Quote-to-Cash — Contract Verifier",
    function: "Legal",
    process: "Winning public sector RFPs is a huge milestone, but transitioning from a winning proposal to a final contract is often a painful bottleneck for legal teams. During the bid phase, sales teams scatter technical commitments, and support guarantees across 100+ page submissions to secure the deal. Legal counsel is then left manually cross-referencing these dense proposals line by line to ensure every single promise is accurately reflected in the final agreement. Sales reps write RFP answers to close deals, not to build a clean audit trail for lawyers.",
    whereAIFits: "LLMs thrive at processing massive context windows and spotting subtle semantic mismatches between informal proposal promises and formal legal text. Because CRMs (like Salesforce) and your contract platforms (like DocuSign or Ironclad) offer robust enterprise APIs, we can seamlessly pull proposal files and contract drafts into an automated review pipeline. This drastically reduces the hours spent on tedious manual document comparison.\n\nAn AI agent extracts functional commitments, technical specs, and SLAs from the RFP response and maps them directly to corresponding clauses in the draft contract. It then flags missing terms, modified SLAs, or conflicting language onto a Legal review dashboard. It would also make proposals for resolving these issues. Legal as the Human in the Loop (HITL) can quickly review, edit, or approve the findings, and once validated, the agent syncs the final updates back to the system of record.\n\nReusability: This shares its extraction-and-validation backbone with the clearance guard dog (idea #4) — different documents, same pipeline pattern.",
    effort: "Medium",
    effortDescription: "Matching conversational sales responses with rigid contract legalese across lengthy documents requires thoughtful prompt design and smart text-chunking strategies. However, the core integration logic relies on mature, off-the-shelf APIs from tools like Salesforce and DocuSign, so there's likely no need for custom infrastructure or complex multi-agent synchronization.",
    risk: "Medium",
    riskDescription: "Because binding legal commitments carry direct financial exposure, we have to guard against missed promises or AI hallucinations. We contain this risk by keeping the tool strictly in a co-pilot role, the agent never signs agreements or alters live records autonomously. A lawyer remains firmly in the loop to make the final judgment call. I kept this at Medium Risk rather than Low because user habituation is a real concern; legal reviewers must stay vigilant and avoid passively accepting automated flags.",
    impactStat: "~364 hrs/yr",
    impactHypothesis: "Could return an estimated 364 hours annually to legal counsel, assuming roughly two contract executions per week at your revenue scale, with sales spared some of the clarification back-and-forth. The hours are probably the smaller piece; the larger payoff would be liability avoidance, since a single missed SLA commitment in a municipal contract could outweigh the entire time savings. In production, the efficiency measure would be contract cycle time rather than hours, converted back to this model through assumptions validated in discovery. If the manual review pattern holds, this also shortens quote-to-cash for customers as deal volume grows, directly supporting a stated strategic initiative.",
    phase2: {
      diagramSrc: contractVerifierDiagram,
      summary: "Contract-triggered flow: When a Salesforce opportunity enters the contracting stage and a draft exists in the CLM, the pipeline pulls the RFP response and contract pair. An agent extracts every commitment into a structured register, retrieves the matching contract clauses for each, and judges whether the promise survived. It flags gaps with proposed resolution language for legal review. Nothing syncs to the CLM until counsel dispositions every flag. Frontier model calls where judgment lives, a lightweight model for tagging and packaging; retrieval and deterministic code everywhere else.",
      sections: [
        {
          heading: "Orchestration & Integration",
          items: [
            "Salesforce stage represents bid has been won is the trigger.",
            "One db because vector volume is per-contract/small, one backup, and easier joins. Needs a purge cadence to keep storage cost manageable.",
            "Batch runs at the commitment level, failed run resumes from the last completed commitment. Coupled with monthly-scale volume means throughput shouldn't constrain the design.",
          ],
        },
        {
          heading: "Models & Retrieval",
          items: [
            "Frontier-tier models where errors are silent; Token savings come from the retrieval architecture, each frontier call sees a few clauses.",
            "Contracts self-reference (\"as defined in Section 4.2\"), so clause-boundary chunking and the retrieval similarity threshold are the two tuning surfaces.",
            "Prompt versioning: Extract and judge prompts are versioned in the db; a prompt change is a version bump that re-runs the eval suite before release.",
            "Golden dataset and deterministic checks compute recall on planted errors, and an LLM-as-judge from a different model family (to avoid self-grading bias) grades extraction and resolution-language quality. Selective second-opinion verification on low-confidence flags is a possible.",
          ],
        },
        {
          heading: "Governance & Human Oversight",
          items: ["Possible VPC-hosted model if required."],
        },
        {
          heading: "Measurement & Evaluation",
          items: [
            "Flag override rate. Rising overrides suggest model drift; near-zero overrides suggest rubber-stamping, both are signals.",
            "Contract cycle time (contract entering review → all flags resolved) rather than hours, since measuring reading time on a dashboard can't be measured easily. Cycle time converts to the hours model via assumption: X flags per contract at an estimated Y minutes of active review.",
          ],
        },
      ],
    },
  },
  {
    id: 5,
    rank: 2,
    title: "Software Capitalization & Expense Tagger",
    function: "Accounting",
    process: "Each month, accountants \"close the books\" and split software engineering costs (salaries, contractor fees, etc.) between capitalization and expense based on the type of work performed and the stage the project is at. This split is usually painful because accountants have to decipher engineering-speak in Jira tickets or chase down Engineering managers. Jira tickets are written by engineers, for engineers not for accountants.",
    whereAIFits: "AI excels at semantic understanding where traditional code fails to parse technical context or engineering slang. Since Jira & NetSuite all offer robust APIs, this is a great low-hanging-fruit project to eliminate manual data matching and back-and-forth reviews. It also builds an automated, auditable record that speeds up the monthly close.\n\nAn AI agent reads Jira epic descriptions and determines whether the work is new feature development (capitalizable) or maintenance/bug fixes (expense), and applies the correct accounting classification. The agent stages each classification with supporting documentation in a db. Accounting is the HITL and controls the final classification of every line; the JE is then assembled by allocating actual period costs across the confirmed split. The agent posts it to NetSuite as a draft entry, where NetSuite's own approval workflow completes the final mile.\n\nReusability: The text-classification core (ingest ticket text → classify against defined rules → route to review queue) is a pattern G&A team can reuse. Expense report categorization and vendor invoice coding are the same machine with different rules.",
    impactStat: "~228 hrs/yr",
    impactHypothesis: "Could return an estimated 228 hours annually across twelve closes, likely split between accountants interpreting tickets and engineering managers fielding context requests. Beyond hours, this classification feeds gross margin reporting, so consistency and an audit trail may matter as much as speed. Any time recovered lands in what's typically accounting's most compressed week of the month.",
    effort: "Low",
    effortDescription: "A linear, conditional text-classification workflow using standard Jira webhooks and APIs. It doesn't require complex multi-agent orchestration or conversational memory, it simply ingests text, evaluates it against defined accounting rules, and routes it to a review queue.",
    risk: "Medium",
    riskDescription: "Misclassifications or hallucinations could lead to GL errors. This is easily mitigated with a Human-in-the-Loop (HITL) checkpoint: the AI never posts directly to the general ledger without human sign-off. Storing record history in a db ensures data traceability and compliance.",
    phase2: {
      diagramSrc: capExpenseDiagram,
      summary: "Monthly batch flow: Actual spends are pulled from Netsuite on a trigger aligned with the first day of the close cycle. An agent sweeps the period's closed Jira epics and tickets, classifies work as capitalizable or expense using accounting's rules, and stages the classifications for finance review. The journal entry assembles from human-confirmed classifications. One frontier model call where judgment lives; deterministic code everywhere else.",
      sections: [
        {
          heading: "Orchestration & Integration",
          items: [
            "Clear epics classify once and children inherit; the agent only drills into tickets when an epic is mixed. Fewer calls helps to keep costs down and is a reasonable assumption from a finance perspective. Consistent ticket ratings across eng teams is critical to the process.",
            "Batch cadence plus per item records in the DB mitigates throughput issues and failure recoverability. Semantic challenges already have human scrutiny. Infrastructure hardening (retries with jitter & exponential backoff, idempotent writes, dead-letter queue) would be included.",
          ],
        },
        {
          heading: "Models & Retrieval",
          items: [
            "Tiering: Frontier only for classification. Gathering, staging, and JE assembly are deterministic code; routing uses a lightweight model. No model touches the JE math, classification proportions applied to actuals, deterministically.",
            "Prompt versioning: Prompt templates are versioned and stored in the db.",
            "Release gating: Golden dataset, accuracy checked deterministically before any prompt or model change ships.",
          ],
        },
        {
          heading: "Governance & Human Oversight",
          items: [
            "Confidence queues: The classifier self-reports certainty on every item. High-confidence classifications in a bulk-classify queue for possible batch confirmation; low-confidence, mixed-epic, and thin-ticket items route to individual line review.",
            "Accounting owns confirming results with line by line review possible; engineering managers consulted on ambiguous items.",
            "Write-back: Draft JEs only in NetSuite. NetSuite's own approval workflow before booking to GL, the tool never bypasses finance's controls.",
          ],
        },
        {
          heading: "Measurement & Evaluation Metrics",
          items: [
            "Classification agreement rate (% of model classifications the reviewer confirms unchanged)",
            "Close-cycle time end to end for this task",
            "% unclassifiable (feeds Jira-hygiene process push)",
            "Audit-trail completeness",
          ],
        },
      ],
    },
  },
  {
    id: 2,
    rank: 3,
    title: "Financial Narrative Variance Reporting",
    function: "FP&A",
    process: "Every month during financial close, FP&A analysts have to dig into budget-vs-actuals and explain to leadership what actually drove the numbers. Uncovering the \"why\" behind a sudden swing is a high-pressure, manual hunt. Analysts lose critical time during a tight close window tracking down answers across different teams and disparate tools (like supply chain systems or dev ticketing tools). Automating variance narrative generation for key focus areas would save significant time while delivering more consistent, trustworthy operational insights.",
    whereAIFits: "Large language models excel at context-stitching across fragmented data sources—connecting technical operational activity directly to financial outcomes. To keep scope manageable, V1 focuses on two high-impact, high-variance areas: R&D (Engineering) and Cloud Infrastructure COGS. Because NetSuite, Jira, and AWS all offer robust REST APIs, we can reliably automate the underlying data pull.\n\nAn agent pulls month-end actuals from NetSuite, identifies related cost centers and flags variances exceeding pre-set thresholds. It then accounts for billing lags via time-shifted lookback logic, it targets the relevant operational tools: for R&D, it pulls Jira epics, sprint milestones, and release notes; for Cloud COGS, it queries the AWS Cost Explorer API and deployment logs to isolate technical cost drivers (like db migrations or large customer imports). The agent then translates that technical context into a financial commentary and stages both the numbers and narrative draft on an FP&A dashboard. Analysts review, refine, or sign off on the story before the agent syncs the final variance commentary directly to NetSuite.\n\nReusability: This could share its core pattern (batch API pulls, time-shifted lookback normalization, LLM narrative drafting, analyst review queue) with the token forecaster (#5). We could build the pipeline once, and point it at different cost centers.",
    effort: "Medium",
    effortDescription: "Connecting three distinct API ecosystems (NetSuite, Jira, and AWS) isn't trivial. Navigating time-shifted billing lags, aligning AWS cost spikes with accounting close periods, and mapping GL cost centers to dev tags requires thoughtful lookback logic and data normalization. However, because this runs as a predictable monthly batch job without requiring real-time streaming or complex multi-agent orchestration, the V1 build remains well-bounded.",
    risk: "Medium",
    riskDescription: "Financial variance commentary directly informs leadership decisions, so hallucinated context or incorrect figures carry high executive visibility. This risk is completely contained by positioning the tool strictly as an internal research assistant: the agent never publishes reports autonomously, staging every narrative draft on an internal queue for mandatory analyst review and sign-off before executive distribution.",
    impactStat: "~168 hrs/yr",
    impactHypothesis: "Could return an estimated 168 hours annually by eliminating one of the most time-consuming parts of the close: chasing the \"why\" behind a variance with little context. An analyst sees R&D spend jump, but the explanation lives in a Jira epic or AWS bill they're unfamiliar with, leading to time spent tracking down answers instead of analyzing results. The bigger payoff is decision quality: the agent brings the operational context alongside the numbers, so analysts spend the close validating explanations rather than hunting for them.",
  },
  {
    id: 8,
    rank: 4,
    title: "GovTech Clearance Guard Dog",
    function: "HR",
    process: "Engineers working on FedRAMP and StateRAMP projects must maintain strict background checks and security clearance packages to work in those environments. This validation is likely highly manual and frustrating for HR because traditional systems are text-blind, meaning they can check if a file was uploaded to ADP or other HR systems, but they can't actually read what's inside the documents. This leaves HR stuck manually opening PDFs, checking dates, and hunting for errors.",
    whereAIFits: "AI excels at document parsing and extraction. While traditional HR tools only check for file uploads, AI can look inside a PDF and evaluate the actual text. Since standard HR and compliance platforms (like ADP, Drata, or Vanta) offer mature APIs, freeing up HR from manual data-matching and paper-chasing is a solid win. It also creates an automated compliance log where errors are caught instantly and audit records are reliably stored.\n\nWhen a new document (like an I-9 or background check) is uploaded, a local pre-processing script strips high-sensitivity fields (SSNs, account numbers, etc) before the text reaches the model, which runs in a private VPC. The agent then extracts key dates, validates against a checklist, and surfaces flagged anomalies as well as completed checks to an HR dashboard for review. Once HR reviews and signs off, the agent syncs the compliance status back to ADP/Vanta via API and automatically manages email follow-ups for expired, incorrect, or missing documents.\n\nReusability: The document-extraction pipeline (ingest PDF → extract fields → validate against checklist → human sign-off → sync to system of record) is the same DNA as the contract verifier (#1). One extraction pattern, two functions served.",
    effort: "Low",
    effortDescription: "A straightforward OCR and document-extraction pipeline. It pulls key fields (Name, Issue Date, Expiration Date) using straightforward conditional logic. There is no complex multi-agent reasoning or long-term memory required.",
    risk: "High",
    riskDescription: "PII and compliance data require careful handling, per the rubric, regulated data profiles with FedRAMP/StateRAMP touchpoints rate High regardless of controls. This risk is managed by stripping high-sensitivity fields before the model reads the file, hosting the model in a private cloud/VPC, and keeping the tool internal with strict Human-in-the-Loop (HITL) review before posting updates.",
    impactStat: "~151 hrs/yr",
    impactHypothesis: "Could return an estimated 151 hours annually of manual document review, based on assumed hiring and renewal volume. The hours likely understate the value. The real payoff is compliance posture: errors surfaced at upload rather than at audit, expirations tracked automatically, and an audit trail that supports FedRAMP/StateRAMP obligations. That data sensitivity is why this rates High on risk and would carry the strictest controls.",
  },
  {
    id: 3,
    rank: 5,
    title: "Token-Burn Operational Forecaster",
    function: "Finance",
    process: "As generative AI capabilities expand across internal teams and customer-facing products, predicting AI token consumption becomes a major planning challenge for FP&A. Today, finance likely receives lumped-together monthly bills from providers with zero line-item visibility and possibly confusing usage dashboards. When a cost surge hits, FP&A can't decide whether it's driven by increased employee adoption, an engineering prompt evaluation run, or a rush of new customers using products that have AI features. Without forward-looking visibility across both sales and operations, static budgeting leaves leadership reactive to infrastructure cost.",
    whereAIFits: "Effective token forecasting requires blending baseline usage trends with unstructured operational and sales context data. First, a lightweight Python script runs linear regression on historical telemetry data to establish a quantitative baseline token run rate per employee - deliberately not an AI task; if no baseline model exists today, standing one up would be part of the process improvement itself. Above that baseline, the LLM's real value is reading unstructured context that regression can't:\n\nThe AI agent scans key operational systems:\nCustomer usage changes: It queries the Salesforce API for AI-enabled product deals, evaluating stage probability, target close dates, and contract tiers to project post-sale customer token volume.\nInternal usage: It reads Jira epics and roadmap tickets tagged under the AI Center of Excellence and engineering teams to estimate token burdens for upcoming project milestones (like document indexing or model testing). As this team expands with embedded engineers, new AI features become a steady part of the roadmap, so roadmap items would ideally carry token-burn estimates the same way headcount plans carry salary estimates.\nInternal headcount changes: A standard % change is applied to account for planned increases or decreases in headcount.\n\nThe agent merges these baseline regression numbers and semantic drivers into a token forecast draft on an FP&A dashboard, where finance analysts can review, apply top-down manual adjustments, and sign off. A next step iteration would be once finance approves the forecast baseline, the system exports cost ranges to CloudWatch to set up automated mid-month budget alerts.\n\nReusability: The batch-forecast skeleton here (scheduled API ingestion → normalization → LLM context synthesis → dashboard review) is the same one as the variance narratives (#3), so we could likely re-use this.",
    effort: "Medium",
    effortDescription: "Connecting three distinct data sources (telemetry logs, Salesforce, and Jira) requires thoughtful data normalization. Running a lightweight Python script for baseline regression is straightforward, but normalizing token consumption across time-shifted sales close dates, sprint timelines, and planned headcount changes requires custom lookback and weighting logic. However, because this operates as a monthly batch workflow rather than real-time streaming, the implementation scope stays well-bounded.",
    risk: "Low",
    riskDescription: "This functions strictly as an internal forecasting and decision-support co-pilot. Finance retains complete oversight via manual review and adjustment checkpoints before any forecast is published or synced to SOR budgeting tools in Netsuite.",
    impactStat: "~108 hrs/yr",
    impactHypothesis: "The smallest hours estimate in the portfolio (~108/yr of reactive spend investigation), intentionally, since the forecasting capability itself would be net-new. The payoff is forward-looking: industry data suggests most enterprises miss AI cost forecasts by 25%+ and experience overruns, so building this discipline early could protect margins as AI features scale. If your AI usage grows the way your ARR is, the impact grows with it.",
  },
];
