---
name: create-solution-proposal
description: >-
  Create a comprehensive solution proposal (Návrh zmeny) for a change request.
  Use this skill whenever the user asks to "create proposal", "návrh zmeny", "vytvor návrh",
  "compile solution proposal", "NAV RH-ZMENY", or needs to synthesize requirements analysis,
  impact assessment, use cases, and architecture (Mermaid diagram) changes into a formal change proposal document.
  Also use when the user wants to produce a client-facing deliverable that combines FR/NFR,
  UI/BL/DB impact lists, use case summaries, risk assessment, testing strategy, and
  implementation timeline into the Change Proposal template. Make sure to use this skill whenever
  all prerequisite analysis steps (requirements, impact, use cases) are complete and a formal
  proposal document is needed for stakeholder review and approval.
compatibility:
  required_tools:
    - read
    - edit
    - glob
    - grep
  dependencies:
    - read-change-request-specification (completed)
    - elicit-requirements (completed)
    - identify-impact-analysis (completed)
    - write-use-cases (completed)
---

# Skill: Create Detailed Solution Proposal

**Applicable Mode:** `business-analyst`

This skill synthesizes all prior analysis artifacts into a comprehensive solution proposal following the Change Proposal template structure. It is the convergence point of
the BA workflow, combining requirements, impact analysis, use cases, and architecture (Mermaid diagram) changes
into a single cohesive deliverable for stakeholder review and approval.

## Purpose

Produce a complete **Solution proposal** document that:

1. Documents all change requirements with clear rationale and system impact
2. Provides detailed implementation proposals across UI, Business Logic, Database, and Integration layers
3. Includes use case summaries and Mermaid diagrams for visual context
4. Defines risk assessment, testing strategy, and implementation timeline
5. Enables stakeholder approval and downstream developer assignment

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

**Language and Style:**
- Write in the document language from config (Project Identity)
- Style: Formal, professional, objective
- Terminology: Consistent with the business vocabulary folder from config (Where Things Are)
- Voice: Active voice, specific and concrete descriptions

### Audience Rule — The Solution Proposal is a CLIENT document

**Primary audience:** From config ("Project Identity" section — Audience → Solution proposals). Typically [Client organization from config] stakeholders — NOT developers.

**What belongs in the Solution Proposal:**
- Business impact: what changes for users, which processes are affected
- Functional scope: what the system will do, what screens/forms are added or changed
- Business rules and validations described in plain language
- Risks described in business terms (not technical terms)
- Acceptance criteria described as observable business outcomes

**What does NOT belong in the Solution Proposal (belongs in DEV Assignment instead):**
- Class names, method signatures, DAO/DTO/Service class names
- SQL statements (ALTER TABLE, SELECT, etc.)
- File paths and directory structures
- Framework/library names (Angular, NgRx, Java Spring, etc.)
- DB column names with technical prefixes (id_, fk_, col_, tmp_)
- API endpoint URLs, HTTP status codes
- Routing configuration details

This rule applies most strictly to the **[Implementation section name from config]** subsection, and also to **[System impact section name from config]**.

---

## Pre-Requisite Steps

Before invoking this skill, the following workflow steps should be completed:

| # | Skill | Output | Required? |
|---|-------|--------|-----------|
| 1 | **[ana-doc-guard](../ana-doc-guard/SKILL.md)** | Task parameters identified | **MANDATORY** |
| 2 | **[read-change-request-specification](../read-change-request-specification/SKILL.md)** | Business Analysis Brief | **MANDATORY** |
| 3 | **[elicit-requirements](../elicit-requirements/SKILL.md)** | FR/NFR requirements table | **MANDATORY** |
| 4 | **[analyze-mermaid-diagrams](../analyze-mermaid-diagrams/SKILL.md)** | Affected architecture elements with `filepath#nodeID` references | Optional |
| 5 | **[identify-impact-analysis](../identify-impact-analysis/SKILL.md)** | DB/BL/UI Impact Lists (DB: MUST use the configured DB skill — db-guru for SQL/relational DBs, mongo-guru for MongoDB) | **MANDATORY** |
| 6 | **[propose-model-changes](../propose-model-changes/SKILL.md)** | Applied architecture changes (Mermaid diagram `.md` files, `filepath#nodeID` keyed) | Optional |
| 7 | **`write-use-cases`** | UC-XXX-*.docx documents | **MANDATORY** |
| 8 | **[create-diagrams-in-mermaid](../create-diagrams-in-mermaid/SKILL.md)** | UC/BPMN/Sequence diagrams as Mermaid `.md` files | Optional |

### Handling Partial Inputs

Not all optional steps may be completed. Handle gracefully:

- **Missing architecture analysis (Step 4):** Use impact analysis results directly; note in document that architecture analysis was not performed
- **Missing applied model changes (Step 6):** Derive model changes from impact analysis; mark them in the document language per the template's proposed-model-changes section
- **Missing Mermaid diagram files (Step 8):** Omit the graphical-description subsections or use placeholder text noting diagrams are pending (`UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md` naming per the `create-diagrams-in-mermaid` skill)

**Minimum required inputs:** Change request, FR/NFR table, impact lists, at least one use case document.

---

## Input Artifacts

Gather these artifacts from prior workflow steps:

| Artifact | Source Step | What to Extract |
|----------|-------------|-----------------|
| Change request specification | Step 2 | Requester, business goal, scope, problem statement |
| FR/NFR requirements table | Step 3 | All functional and non-functional requirements with IDs and priorities |
| Architecture impact analysis | Step 4 | Affected elements (`filepath#nodeID`), their labels, and relationships |
| Applied model changes | Step 6 | Specific Mermaid diagram modifications with rationale |
| Use case documents | Step 7 | UC IDs, names, actors, main flow, extensions |
| Mermaid diagram files | Step 8 | `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md` for embedding as mermaid code |
| DB/BL/UI impact lists | Step 5 | Specific objects/methods/screens requiring changes |

---

## Output Format

### File Naming Convention

Name the file per the naming convention from the instructions file ("Naming Conventions" section — Solution proposal row): `[Solution proposal naming pattern from config]`.

### Output Location

Save the proposal in the proposal output subfolder from the instructions file ("Where Things Are" section — Proposal output subfolder row), under the CR/UC folder: `[CR/UC folder from config]/[Proposal output subfolder from config]`.

### Version Management

- Initial version: `1.0`
- Minor revisions (clarifications, additions): increment decimal (`1.1`, `1.2`)
- Major revisions (significant content changes): increment major (`2.0`)

### Document Template

Use the solution proposal template from the instructions file ("Templates" section — Solution proposal row): `[Solution proposal template path from config]`.

The template is the **authority** for section names, ordering, and content — follow its exact structure and do not deviate. The Implementation and System Impact subsections use the section names from config ("Proposal Document Section Names" section): **[Implementation section name from config]** and **[System impact section name from config]**.

The workflow steps below reference sections by role (document identification, organizational data, requirements, summary, risks, testing, timeline, appendices, approval, legal disclaimer); map each role to the template's actual section name.

---

## Workflow Steps

### Step 1: Gather and Organize Inputs

Collect all artifacts from prerequisite steps. Create an internal mapping:

```
Requirement (FR-XXX) → Use Case (UC-NNN) → Impact (UI/BL/DB) → Diagram Element (`filepath#nodeID`)
```

This mapping drives the entire document structure.

### Step 2: Create Document Header

Fill in the **document-identification section** per the template (document type, version, date, author, reviewer, last-modified date, status — as defined by the template):

| Field | Value |
|-------|-------|
| Document type | As defined by the template |
| Version | 1.0 (or appropriate version) |
| Date | Current date in the template's date format |
| Author | Author name (ask user or use context) |
| Reviewer | Reviewer name (ask user or leave placeholder) |
| Last modified | Current date in the template's date format |
| Status | Draft (or as defined by the template) |

### Step 3: Fill Organizational Data

Populate the **organizational-data section** per the template from the change request:

- Department/branch that requested the change
- Full address (from the CHR, or use the client organization address from config — "Project Identity" → Client organization)

### Step 4: Document Requirements (the requirements section)

This is the core of the document. For each requirement:

#### 4.1 Number and Name

```
### Requirement N: [Descriptive name]

**Requirement ID:** [CHR requirement ID or sequential number]
```

Use sequential numbering starting from the CHR's requirement numbers if available, or start from 1.

#### 4.2 Write the Assignment

Answer these four questions clearly:
- **What changes** — Specific functionality, screen, process
- **Why it changes** — Business reason, user request, regulatory need
- **Who requests it** — Department, branch, or stakeholder
- **Expected outcome** — Expected result after implementation

#### 4.3 Write the Rationale

Provide context and justification. Reference:
- Business value
- Regulatory or compliance drivers
- User impact
- Alignment with strategic goals

#### 4.4 Write [System impact section name from config]

Describe impact on:
- Existing processes and workflows
- Users and their roles
- Other system components
- Performance and security

Use the impact analysis results (DB/BL/UI Impact Lists) from Step 5 of the workflow.

#### 4.5 Create [Implementation section name from config]

**Graphical description:**
- Include Mermaid diagrams (see Diagram Integration section below)
- Include screenshots or wireframes if available
- Reference diagram with a caption per the template

**Textual description:**
- Detailed step-by-step description of the implementation
- Screens to be modified
- New functionality to be added
- Validations and business rules to implement
- Data flow changes

**Use case schema:**
- Include use case summary from the UC document
- Map to the template format
- Include: UC number, name, goal, area & level, preconditions, success/failure states, actor, trigger, activity description, extensions, variations, priority, duration, frequency, parent/child UC, contact, secondary actors, open issues

**[Implementation section name from config]:**

> ⚠️ **AUDIENCE RULE — CRITICAL:**  
> The Solution Proposal is a **CLIENT/STAKEHOLDER document**. The audience is business stakeholders, NOT developers.  
> The **[Implementation section name from config]** section must describe changes in **business/functional terms** — what changes from the user's perspective, which system areas are affected, and at what scope.  
> **FORBIDDEN:** class names, method signatures, SQL statements, file paths, framework names (Angular, NgRx, Java), table column names with technical prefixes (DT_, SV_), ALTER TABLE, DAO, DTO, service classes, routing configs.  
> All technical detail belongs ONLY in the **DEV Assignment** (Step 10).

Break down changes by system layer using business language:

```
**User interface:**
- Describe: which screens/forms are added, modified, or removed
- Describe: what the user will see/do differently

**Business logic:**
- Describe: what business rules and validations the system will enforce
- Describe: what processing happens after user action

**Database:**
- Describe: what new data the system will store, or what existing data structure changes

**Integrations:**
- Describe: whether external systems or interfaces are affected
```

### Step 5: Create Summary Table (the summary-of-changes section per the template)

```
| Requirement | Change type | Priority | Estimated effort | Status |
|-------------|-------------|----------|------------------|--------|
| [ID] | UI / Logic | High | 8 h | Draft |
```

**Effort estimation guidance:**
- Use hours as unit
- Consider complexity (Low: 1-4h, Medium: 4-16h, High: 16-40h, Very High: 40h+)
- Account for all layers (UI + BL + DB + Integration)
- Include testing and documentation time
- When uncertain, provide ranges (e.g., "8-16 h")

### Step 6: Perform Risk Assessment (the risks section per the template)

```
| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|-----------|
| [Risk description] | [High/Medium/Low] | [High/Medium/Low] | [Mitigation strategy] |
```

Identify risks in these categories:
- **Technical risks** — complexity, dependencies, performance
- **Business risks** — user adoption, process disruption
- **Operational risks** — data migration, downtime
- **Compliance risks** — regulatory requirements

### Step 7: Define Testing Strategy (the testing section per the template)

```
**Testing strategy:**
[Describe approach: unit, integration, system, UAT]

**Test scenarios:**
1. [Scenario 1 — main flow]
2. [Scenario 2 — alternative flow]
3. [Scenario N — edge case]

**Acceptance criteria:**
- [ ] Criterion 1 (measurable, testable)
- [ ] Criterion 2
```

Base test scenarios on use case main flows and alternative flows.

### Step 8: Develop Implementation Timeline (the timeline section per the template)

```
| Phase | Start date | End date | Responsible |
|-------|------------|----------|-------------|
| Design and approval | [date] | [date] | [Person] |
| Implementation | [date] | [date] | [Person] |
| Testing | [date] | [date] | [Person] |
| Deployment | [date] | [date] | [Person] |
```

Use the date format from the template. If dates are unknown, use placeholders and note that the timeline is to be determined.

### Step 9: Add Appendices and References (the appendices section per the template)

List all supporting documents:
- Use case documents: from the naming convention in the instructions file ("Naming Conventions" section — Use case row)
- Mermaid diagram files: reference by relative path (`UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md` in the CHR work folder)
- BA Brief: reference the BA Brief file
- Impact analysis: reference the impact analysis output file

### Step 10: Add Approval Section (the approval section per the template)

```
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Author | [Name] | _____ | [date] |
| Reviewer | [Name] | _____ | [date] |
| Department head | [Name] | _____ | [date] |
| Project manager | [Name] | _____ | [date] |
```

### Step 11: Add Legal Disclaimer

Include the legal disclaimer from the instructions file ("Legal and Branding" section). This is mandatory — omitting it is a compliance issue.

### Step 12: Add AI Content Marking

Per EU AI Act compliance (Article 50), include at the end of the document:

```
---

*Generated/modified by Kilo Code {kilo_version}, used model {full-model-name}*
```

---

## Diagram Integration (Mermaid Diagram Files)

### Source: Mermaid Diagram Files (Step 8)

Diagrams are produced by the [`create-diagrams-in-mermaid`](../create-diagrams-in-mermaid/SKILL.md) skill as standalone markdown files in the CHR work folder:

- `UC-[ID]-diagram.md` — Use Case diagram (mermaid `flowchart LR`)
- `BPMN-[ID]-process.md` — BPMN-style process diagram (mermaid `flowchart TD`)
- `SEQ-[ID]-interaction.md` — Sequence diagram (native mermaid `sequenceDiagram`)

### Embedding Diagrams in the Proposal

Copy the ```` ```mermaid ```` fenced block from each diagram file into the proposal's graphical-description subsection:

1. Identify the UC or requirement relevant to each graphical-description section
2. Open the corresponding diagram `.md` file from the CHR work folder
3. Copy the entire ```` ```mermaid ```` fenced block **verbatim** — mermaid syntax must stay intact
4. Paste it under the relevant requirement with a caption per the template
5. Reference the source file by relative path in the list of figures

The mermaid code renders natively in GitLab/GitHub markdown and in VS Code preview — no image export step is needed.

### If Diagram Files Are Missing

If the diagram `.md` files are not yet present, note "diagrams pending — see `create-diagrams-in-mermaid` output (`UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md`)" and omit the fenced blocks.

### Referencing Diagrams in Document

In the list-of-figures section and each requirement's graphical-description section, per the template.

---

## Traceability Matrix

As a secondary deliverable, produce a traceability matrix that links:

| Requirement ID | Use Case ID | Diagram Element (`filepath#nodeID`) | UI Impact | BL Impact | DB Impact | Status |
|---------------|-------------|-------------------------------------|-----------|-----------|-----------|--------|
| FR-001 | UC-042 | `UC-042-diagram.md#uc1` | Screen A | Method X | Table Y | Planned |

This matrix ensures 100% requirements traceability and can be included as an appendix or maintained as a separate file.

---

## Quality Checklist

Before finalizing, verify:

### Document Completeness
- [ ] All sections present (per the template, from document identification through legal disclaimer)
- [ ] Document metadata filled (version, date, author, status)
- [ ] Organizational data populated
- [ ] Table of contents matches actual sections
- [ ] List of figures matches all included diagrams

### Requirements Quality
- [ ] Each requirement has all subsections per the template (assignment, rationale, system impact, implementation proposal)
- [ ] Each requirement has all implementation layers (UI, BL, DB, Integrations)
- [ ] Use case schemas are complete (all fields from template)
- [ ] Requirements are numbered sequentially (per the template's requirement numbering)

### Technical Accuracy
- [ ] Impact lists match the identify-impact-analysis output
- [ ] Diagram element references are correct (`filepath#nodeID` verified against the diagram files)
- [ ] Database objects identified using the configured DB skill (db-guru for SQL/relational DBs, mongo-guru for MongoDB)
- [ ] BL methods traced via Service Map

### Consistency
- [ ] Terminology matches business vocabulary from instructions file
- [ ] All use case IDs referenced in document exist as UC documents
- [ ] Priority levels are consistent
- [ ] Effort estimates are documented and justified
- [ ] All dates use the template's date format

### Language and Style
- [ ] Document is in the language from instructions file
- [ ] Formal, professional tone throughout
- [ ] No untranslated foreign terms (except technical identifiers)
- [ ] Grammar and spelling checked

### Compliance
- [ ] AI content marking included
- [ ] Legal disclaimer from instructions file present
- [ ] Approval section with all roles
- [ ] File naming convention from instructions file followed
- [ ] Saved in correct location from instructions file

---

## References

### Templates and Guides
- Template from instructions file ("Templates" section — Solution proposal row)
- Business vocabulary from instructions file ("Where Things Are" section)
- Use case template from instructions file ("Templates" section)

### Learned / Known Limitations
- Diagrams are Mermaid markdown files — see [`create-diagrams-in-mermaid`](../create-diagrams-in-mermaid/SKILL.md) for naming and validation (the diagram image-export workaround formerly documented in `learned.md` is obsolete)

### Related Skills
- [`read-change-request-specification`](../read-change-request-specification/SKILL.md)
- [`elicit-requirements`](../elicit-requirements/SKILL.md)
- [`identify-impact-analysis`](../identify-impact-analysis/SKILL.md)
- `write-use-cases`
- [`create-diagrams-in-mermaid`](../create-diagrams-in-mermaid/SKILL.md)
- [`create-dev-assignment`](../create-dev-assignment/SKILL.md) — Next step after proposal approval

---

## Example Usage

### Scenario (Illustrative — invented data, not from any real project)

> This example uses **fictional names** to walk through the workflow end to end. Replace every `[placeholder]` with values from `ba-pipeline-instructions.md`.

**Context:** Change request for adding export-to-PDF functionality to the reports screen.

**Workflow execution:**
1. ana-doc-guard → Identified task: create proposal
2. read-change-request-specification → Extracted requirement: export reports to PDF
3. elicit-requirements → Documented FR for the export action, print layout, and file naming; NFR for export response time
4. identify-impact-analysis → Found impact on the reports screen, the report generation service, and the report data view
5. write-use-cases → Created UC document
6. create-solution-proposal → Compiled into proposal document

**Output:** Proposal document saved to `[CR/UC folder from config]/[Proposal output subfolder from config]`, named per the solution proposal naming pattern from config.

---

## Output Deliverables

| Deliverable | Format | Location |
|-------------|--------|----------|
| **Primary:** Solution proposal | Markdown/DOCX | `[CR/UC folder from config]/[Proposal output subfolder from config]` |
| **Secondary:** Traceability matrix | Markdown | Same folder as primary |
| **Secondary:** Diagram files (mermaid source) | Markdown (.md) | CHR work folder — UC/BPMN/SEQ diagram files from Step 8 (referenced by relative path; mermaid code copied into the proposal) |

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
