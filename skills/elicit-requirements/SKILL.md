---
name: elicit-requirements
description: "Elicit and document functional and non-functional requirements from a change request. Trigger: when user asks to 'analyze requirements', 'document change request requirements', or 'requirements documentation'"
---
# Skill: Elicit Requirements from Change Request

Extract and document FR/NFR from a change request. Output: structured requirements list (Markdown + CSV for TOGAF 9.2 catalog).

## When to Use
- User requests requirements analysis
- User asks for "change request requirements" or "requirements documentation"
- User wants FR/NFR breakdown for a new feature or change

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is Step 3 in the complete 11-step workflow.

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

### Step 1: Identify Functional Requirements (FR) - The "What"
Document specific behaviors and features the system must provide:
- **User Actions:** What users must be able to do
- **Data Handling:** What data is processed, stored, or reported
- **Business Rules:** What logic the system must enforce

### Step 2: Identify Non-Functional Requirements (NFR) - The "How"
Document quality attributes and operational constraints:
- **Performance:** Response times, throughput, resource usage
- **Scalability:** Growth handling (e.g., "Support 10k concurrent users")
- **Security:** Encryption, authentication, compliance
- **Usability:** UX and accessibility standards
- **Reliability:** Uptime targets (e.g., "99.9% availability")

### Step 3: Elicit Requirements
1. Ask user for the change request context and core purpose
2. For each functional feature, identify related NFRs
3. Apply SMART criteria to each requirement

### Step 4: Output Formats

Ask user which format they prefer:

#### Option A: Markdown Table (Default - Human-readable)
Present requirements in a structured Markdown table:
```markdown
| ID | Description | Category | Sub-category | Priority |
|----|-------------|----------|--------------|----------|
| REQ-001 | ... | Functional | Business Process | Must Have |
```

Columns: ID, Description, Category, Sub-category, Priority

#### Option B: TOGAF 9.2 CSV Catalog (Machine-readable)
Save full requirements to CSV file with 21 columns.

**Output Location:** The CSV output location comes from the config (injected, or `ba-pipeline-instructions.md`): `[analysis folder from config]/[requirements catalog filename from config]`. If the "Requirements catalog" naming row is absent from the config, use the standard filename `TOGAF-9.2-requirements-catalog.csv`.

**CSV Columns (21 fields):**
| # | Column | Description |
|---|--------|-------------|
| 1 | REQ_ID | Unique ID (REQ-001, REQ-002...) |
| 2 | REQ_NAME | Short name |
| 3 | DESCRIPTION | Full description |
| 4 | CATEGORY | Functional / Non-Functional |
| 5 | SUB_CATEGORY | Detailed category (see below) |
| 6 | PRIORITY | Must Have / Should Have / Could Have / Won't Have |
| 7 | SOURCE | Stakeholder/document source |
| 8 | RATIONALE | Business justification |
| 9 | OWNER | Responsible person/team |
| 10 | STATUS | Draft / Approved / Implemented / Rejected |
| 11 | VERSION | 1.0 |
| 12 | RELATED_ELEMENTS | UC, BL, DB references |
| 13 | ACCEPTANCE_CRITERIA | Verification criteria |
| 14 | RISK | Low / Medium / High / Critical |
| 15 | VERIFICATION_METHOD | Test method |
| 16 | DEPENDENCIES | Related requirements |
| 17 | CONFLICTS | Conflicting requirements |
| 18 | NOTES | Additional comments |
| 19 | CREATED_DATE | YYYY-MM-DD |
| 20 | MODIFIED_DATE | YYYY-MM-DD |
| 21 | AUTHOR | Author name |

**Sub-categories:**
- Functional: Business Process, Data Management, User Interface, Integration, Reporting, Security/Authorization, Audit, Workflow, Notification
- Non-Functional: Performance, Reliability, Availability, Security, Scalability, Maintainability, Usability, Portability, Interoperability, Compliance, Data Integrity, Operational, Environmental

**Language:** All requirement text (DESCRIPTION, RATIONALE, and the Markdown table) must be written in the **document language** from the config ("Project Identity" section).

### Step 5: Execute Output
1. Ask user: "Choose output format: (A) Markdown table or (B) TOGAF 9.2 CSV catalog?"
2. If Option A: Display Markdown table directly
3. If Option B: Write CSV to `[analysis folder from config]/[requirements catalog naming from config]` and confirm save

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
