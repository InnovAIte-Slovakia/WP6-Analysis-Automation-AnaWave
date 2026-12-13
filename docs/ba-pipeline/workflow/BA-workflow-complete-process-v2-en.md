# Complete Business Analysis Process for Changes (Version 2.0)

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4.1-flash**

---

## Process Overview

This document defines the standard procedure (workflow) for processing **Change Request (CHR)** — requests for changes in the configured system. The workflow includes all steps from reading the change specification to creating client documentation.

### Key Changes from v1.0
1. **Use Case Design moved before Impact Analysis** — UC documents exist before detailed impact analysis
2. **Added iterations for complex processes** — Feedback loops between phases
3. **Clearer Playwright usage definition** — When and how to use
4. **Separated simple vs. complex workflow** — Different paths based on CHR type

---

## Decision: Simple or Complex CHR?

Before starting the workflow, determine the CHR type:

| Criteria | Simple | Complex |
|----------|--------|---------|
| Number of affected UCs | 1 | 2+ |
| Number of affected screens | 1 | 2+ |
| DB change | None/1 table | 2+ tables |
| New functionality | No | Yes |
| Integrations | Existing | New external |
| Risk | Low | Medium/High |

**For simple CHR:** Use simplified workflow (main steps only)
**For complex CHR:** Use full workflow with all steps and iterations

---

## Process Phases

```mermaid
graph TD
    subgraph Phase1 ["PHASE 1: Discovery & Analysis"]
        A[1. ana-doc-guard] --> B[2. read-change-request-specification]
        B --> C[3. elicit-requirements]
    end

    subgraph Phase2 ["PHASE 2: Use Case Design"]
        C --> D[4. write-use-cases]
        D --> E["5. create-diagrams-in-mermaid (EA No)<br/>OR create-diagrams-in-ea (EA Yes)<br/>— exclusive by EA availability"]
    end

    subgraph Phase3 ["PHASE 3: Impact Analysis"]
        E --> F[6. analyze-mermaid-diagrams]
        F --> G[7. identify-impact-analysis]
        G --> H[7A. playwright-analysis - optional]
        H --> I[8. propose-model-changes]
    end

    subgraph Phase4 ["PHASE 4: Delivery"]
        I --> J[9. create-solution-proposal]
        J --> K[10. create-dev-assignment]
        K --> L[11. write-test-cases]
    end

    style Phase1 fill:#e1f5fe
    style Phase2 fill:#e8f5e9
    style Phase3 fill:#fff3e0
    style Phase4 fill:#fce4ec
```

---

## Iterations for Complex Processes

```mermaid
graph LR
    A[3. elicit-requirements] --> B[4. write-use-cases]
    B --> C[7. identify-impact-analysis]
    C -->|Complex: feedback| B
    C -->|Needs refinement| A
    A -->|Approved| D[6. analyze-mermaid-diagrams]
```

**Allowed iterations:**
- 3 → 4: After FR/NFR, you can go to UC design
- 4 → 3: If UC reveals missing requirements
- 7 → 4: If impact analysis reveals new dependencies
- 7 → 7A: Playwright to verify UI before finalization

---

## Detailed Step Description

### Step 0: Config Injection — PROJECT INSTRUCTIONS (all agents)

**When to use:** At the start of every pipeline run, before Step 1.

**What it does:**
- The orchestrator (sole reader) reads `ba-pipeline-instructions.md` and extracts project name & document language, folders, and pipeline step activation
- Injects the extracted values into downstream contexts — inline skill contexts (Steps 1–5) and subagent dispatch prompts (Steps 6–11) — per [`reference/config-injection.md`](../../../reference/config-injection.md)
- Subagents must not re-read the config file in pipeline mode — the injection IS the config

### PHASE 1: Discovery & Analysis

#### Step 1: [`ana-doc-guard`](../../../skills/ana-doc-guard/SKILL.md) — Mandatory Entry Point

**When to use:** Whenever the task is related to documentation.

**What it does:**
- Identifies TASK PARAMETERS (TASK, TOPIC, TARGET_FOLDER)
- Determines CHR type (simple/complex)
- Analyzes documentation structure

**Mandatory steps:**
1. **IDENTIFY TASK PARAMETERS** — What do I need to do? What is the topic?
2. **DETERMINE CHR COMPLEXITY** — Simple or complex?
3. **UNDERSTAND DOCUMENTATION STRUCTURE** — Read existing files
4. **PERFORM THE TASK** — Execute the task
5. **SUMMARIZE AND VERIFY** — Summarize and verify

---

#### Step 2: [`read-change-request-specification`](../../../skills/read-change-request-specification/SKILL.md) — Reading CHR

**When to use:** When you need to understand the change specification.

**What it does:**
- Locates CR document (typically in `[CR/UC folder from config]`)
- Extracts key information:
  - Requester and business goal
  - Functional requirements
  - Non-functional requirements
  - Scope (IN vs OUT of scope)

**Output:** Business Analysis Brief containing:
- Use template: `[BA Brief template from config]`
- **Problem Statement** — Business problem
- **Scope** — What is included and excluded
- **Logic Flow** — Data flow and user journey
- **Definition of Done** — Measurable completion criteria
- **Risks & Assumptions** — Known constraints and dependencies

---

#### Step 3: [`elicit-requirements`](../../../skills/elicit-requirements/SKILL.md) — Requirements Elicitation

**When to use:** When you need to structure FR and NFR.

**What it does:**

**Step 3.1: Identify Functional Requirements (FR)**
- **User Actions** — What users must be able to do
- **Data Handling** — What data is processed, stored, reported
- **Business Rules** — What logic the system must enforce

**Step 3.2: Identify Non-Functional Requirements (NFR)**
- **Performance** — Response time, throughput, resource utilization
- **Scalability** — Handling growth
- **Security** — Encryption, authentication, compliance
- **Usability** — UX and accessibility standards
- **Reliability** — Availability (e.g., 99.9%)

**Output:** Structured requirements table:
| ID | Description | Category | Priority |
|----|-------------|----------|----------|
| FR-001 | ... | FR / User Action | Must |
| NFR-001 | ... | NFR / Performance | Should |

---

### PHASE 2: Use Case Design

#### Step 4: [`write-use-cases`](../../../skills/write-use-cases/SKILL.md) — Creating UC

**When to use:** After requirements elicitation (step 3), before impact analysis.

**Why is it here?** Use Case documents define exactly what the system should do. Impact analysis needs these UCs to accurately determine what needs to change.

**Procedure:**

1. **Read BA Brief** — Use output from step 2 and 3
2. **Identify Actors** — Primary and Secondary actors
3. **Define Main Flow** — Basic flow (what happens normally)
4. **Define Alternative Flows** — **MANDATORY for all failure scenarios**
5. **Apply Template** — Use template `[UC template from config]`
6. **Validate Completeness** — Each Main Flow must have Alternative Flow
7. **Discover ID** — See [../../../skills/write-use-cases/DISCOVER-ID.md](../../../skills/write-use-cases/DISCOVER-ID.md)
8. **Create File** — Save as `[CR/UC folder from config]/[UC pattern from config]`

**Output:** Detailed UC document in the configured document language

**For simple CHR:** 1 UC is sufficient. For complex CHR: multiple UCs.

---

#### Step 5: [`create-diagrams-in-mermaid`](../../../skills/create-diagrams-in-mermaid/SKILL.md) (EA Available: No) / [`create-diagrams-in-ea`](../../../skills/create-diagrams-in-ea/SKILL.md) (EA Available: Yes) — Creating Diagrams

**When to use:** After creating UC (step 4), before impact analysis.

**Why is it here?** Diagrams visualize processes and help with impact analysis.

**What it does (one path ONLY, exclusive by EA availability — never both):**
- Creates Use Case diagrams (Mermaid `flowchart LR` / EA `UseCase`)
- Creates BPMN-style process diagrams (Mermaid `flowchart TD` / EA `Activity`)
- Creates Sequence diagrams (native Mermaid `sequenceDiagram` / EA `Sequence`)

**Mermaid mode output (EA Available: No — default):** Mermaid markdown files — `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md` in the CHR work folder (no EA / MCP needed). `ea_*` tools are never invoked.

**EA mode (Enterprise Architect Available: Yes):** Step 5 runs ONLY `create-diagrams-in-ea` — `create-diagrams-in-mermaid` is NOT run and NO Mermaid `.md` copies are produced. The orchestrator delegates EA diagram creation to `impact-analyst`, which creates `UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]` in the EA **Test package** (packageID resolved at runtime); the EA diagrams are the sole Step-5 output (diagram review happens in EA; git-diff review of diagrams exists only in Mermaid mode). An unreachable EA MCP at Step 5 **STOPs** the step (check `.kilo/kilo.jsonc`); never silently fall back to Mermaid and never produce a markdown "manual creation" document.

**For simple CHR:** Optional (can be skipped)
**For complex CHR:** Recommended (helps with communication)

---

### PHASE 3: Impact Analysis

#### Step 6: [`analyze-mermaid-diagrams`](../../../skills/analyze-mermaid-diagrams/SKILL.md) — Architecture Analysis (Mermaid Diagrams)

**When to use:** After UC design (step 4/5), to understand architectural impact.

**Why is it here?** With UC documents, we know exactly which architecture elements to analyze.

**What it does:**
- Analyzes existing Mermaid diagram `.md` files (UC / BPMN-style process / Sequence) with file tools — no MCP
- Builds the Element Registry keyed by `filepath#nodeID` (e.g. `UC-042-diagram.md#uc1`)
- Traces dependencies between elements (edges, messages, include/extend)
- Identifies affected elements based on the UC

**Output:** Element Registry — affected elements as `filepath#nodeID` references with dependency map

> If no Mermaid diagram files exist, report the gap and continue with Step 7 (code/DB impact).

---

#### Step 7: [`identify-impact-analysis`](../../../skills/identify-impact-analysis/SKILL.md) — Identifying Impact on UI/BL/DB

**When to use:** After architecture analysis (step 6), to identify specific code changes.

**Recommended procedure:**

1. **Analyze UC Documents** — Use UCs from step 4
2. **Identify Affected Screen/Activity** — Extract screen/activity name from UC
3. **Search Service Map** — Use `[Service Map from config]` to find BL methods:
   - **Step 1**: Convert `[Service Map from config]` to CSV
   - **Step 2**: Extract BL methods from CSV by searching for screen name
4. **Propose BL Modifications** — Identify methods to create/modify
5. **Determine DB Impact** — Find DB objects from BL methods (**MANDATORY: use the configured DB skill**) — `db-guru` (SQL database — tables, procedures, views) OR `mongo-guru` (MongoDB: `mongosh` CLI — collections, fields, indexes, views), selected by the **Database type** configured in `ba-pipeline-instructions.md`
6. **Propose New Objects** — If CHR requires new functionality

**Output:** Lists:
- **DB Impact List** — Tables, procedures, views to change
- **BL Impact List** — Service classes, DAO methods to change
- **UI Impact List** — Screens, components to change

---

#### Step 7A (Optional): [`playwright-analysis`](../../../skills/playwright-analysis/SKILL.md) — Screen Analysis Using Playwright

**When to use:** In two situations:

1. **Before writing UC** — To verify existing UI and its behavior
2. **After writing UC** — For visual verification that implementation matches UC

**What it does:**
- Analyzes the configured application's screens and activities using Playwright
- Provides instructions in business terms
- Connects UC documents with real UI and BL code

**Use cases:**
- Verify existing functionality before change design
- Analyze specific screens
- Trace from UC documents to UI/BL code
- Verify that implementation matches UC documentation

**Output:**
- Screen analysis with UI element descriptions
- References to relevant UI components and BL methods
- Visual screenshots (if needed)

**Output location:** `[Temp folder from config]/_work/playwright-files/` or directly in CHR documentation

---

#### Step 8: [`propose-model-changes`](../../../skills/propose-model-changes/SKILL.md) — Applying Model Changes (Mermaid)

**When to use:** After impact identification (step 7), before solution proposal.

**What it does:**
- Applies specific changes directly to the Mermaid diagram `.md` files (via `edit`, keyed by `filepath#nodeID`)
- Creates new nodes/edges as needed, labels in the document language
- Removes obsolete elements with justification and reference checks

**Baseline:** The orchestrator commits the diagram `.md` files to git **before** Phase-3 delegation — that commit is the change baseline (replaces the former EA baseline). The impact-analyst runs no git commands itself.

**Output:** Applied model changes report with implementation recommendations

---

### PHASE 4: Delivery

#### Step 9: [`create-solution-proposal`](../../../skills/create-solution-proposal/SKILL.md) — Creating Solution Proposal

**When to use:** When you need to create a comprehensive proposal for the client.

**Input artifacts (must be available):**
- Business Analysis Brief (from Step 2)
- FR/NFR table (from Step 3)
- Use case documents (from Step 4)
- Mermaid diagram files (from Step 5)
- Architecture analysis with element registry (from Step 6, `filepath#nodeID` keyed)
- DB/BL/UI Impact Lists (from Step 7)
- Applied model changes (from Step 8)

**Output:** Change proposal according to template `[Solution proposal template from config]`

---

#### Step 10: Programmers Assignment — Task for Programmers

**When to use:** After approval of the Solution Proposal.

**What it contains:**
- **Technical Specification** — What exactly needs to be implemented
- **BL Impact List** — List of methods to change
- **DB Impact List** — List of tables/procedures to change
- **UI Impact List** — List of screens/components to change
- **UC References** — Which UCs cover the functionality
- **Acceptance Criteria** — When the task is completed

**Location:** Typically in `[CR/UC folder from config]/[Proposal output subfolder from config]/` or in GitLab issue

---

#### Step 11: [`write-test-cases`](../../../skills/write-test-cases/SKILL.md) — Creating Test Cases

**When to use:** After creating UC and before/after implementation.

**What it does:**
- Creates test scenarios for each UC
- Covers Main Flow and Alternative Flows
- Defines inputs, expected outputs, test data
- Uses template from `[Test cases template from config]`

**Output:** TC document (Test Case) — typically in Excel or Markdown

**TC structure:**
| TC ID | UC ID | Name | Input | Expected Output | Priority |
|-------|-------|------|-------|-----------------|----------|
| [TC pattern from config] | [UC pattern from config] | ... | ... | ... | Must |

---

## Summary — Steps Table (v2.0)

| # | Step | Skill | Phase | Output | Output Location | Mandatory? |
|---|------|-------|-------|--------|-----------------|------------|
| 1 | Ana Doc Guard | `ana-doc-guard` | 1 | Analyzed parameters | Context | **YES** |
| 2 | Read CHR | `read-change-request-specification` | 1 | Business Analysis Brief | `[CR/UC folder from config]` | **YES** |
| 3 | Requirements Elicitation | `elicit-requirements` | 1 | FR/NFR table | `[CR/UC folder from config]` | **YES** |
| 4 | Create UC | `write-use-cases` | 2 | UC-[ID]-[name].docx | `[CR/UC folder from config]/[UC pattern from config]` | **YES** |
| 5 | Create Diagrams | `create-diagrams-in-mermaid` (EA Available: No) OR `create-diagrams-in-ea` (EA Available: Yes, delegated) — exclusive | 2 | EA No: UC/BPMN/SEQ diagram `.md` files; EA Yes: EA diagrams (UC_/BPMN_/SEQ_) — never both | EA No: CHR work folder; EA Yes: EA Test package | Optional |
| 6 | Architecture Analysis | `analyze-mermaid-diagrams` | 3 | Element Registry (`filepath#nodeID`) | Diagram `.md` files | Optional |
| 7 | Impact Identification | `identify-impact-analysis` | 3 | DB/BL/UI Impact Lists | `[CR/UC folder from config]` | **YES** |
| 7A | Screen Analysis (Playwright) | `playwright-analysis` | 3 | UI element analysis | `[Temp folder from config]` | Optional |
| 8 | Model Changes Applied | `propose-model-changes` | 3 | Applied diagram changes | Diagram `.md` files | Optional |
| 9 | Solution Proposal | `create-solution-proposal` | 4 | [Solution proposal output] | `[CR/UC folder from config]` | Auto (complex: yes; simple: yes) |
| 10 | Programmers Assignment | `create-dev-assignment` | 4 | [Developer assignment output] | `[CR/UC folder from config]/[Proposal output subfolder from config]/` or GitLab issue | Auto (complex: yes; simple: yes) |
| 11 | Test Cases | `write-test-cases` | 4 | TC document | `[Test cases folder from config]` | Auto (complex: yes; simple: optional) |

---

## Simplified Workflow for Simple CHR

```
1 → 2 → 3 → 4 → 7 → 9 → 10

(7 steps instead of 11)
```

- Skip: Steps 5, 6, 7A, 8, 11
- UC: 1 document
- Impact analysis: Simplified version

---

## Complete Workflow for Complex CHR

```
1 → 2 → 3 → 4 → 5 → 6 → 7 → 7A → 8 → 9 → 10 → 11

(11 steps, all phases)
```

- All steps including iterations
- Multiple UC documents
- Full impact analysis with Playwright verification
- Test cases for all UCs

---

## Important Notes

### Mandatory Use of `ana-doc-guard`
- **Step 1 is mandatory for any documentation task**
- Determines CHR type (simple/complex) and thus the workflow

### Mandatory Use Case Creation
- **Step 4 is mandatory** — Creating UC documents is now before Impact Analysis
- UC documents are key for accurate impact analysis

### Document Language
- **Use Cases and Solution Proposal:** Always in the configured document language
- **Internal logic and tool commands:** In English

### AI Content Marking (EU AI Act)
- Every file created by AI must contain:
  - **Label:** `Generated/modified by Kilo Code {version}, used model {model-name}`
  - **Marking:** Comment in code / metadata in documents

### Git Commit Rules
- Always include GitLab issue reference in first line of message: `#NNN`

### Skill Memory (.memory/anawave/)
- After each completed skill operation, agents write a memory entry to `.memory/anawave/<skill>/memory/` per the skill's `references/memory.md` (filename `<ms-timestamp>-<operation>.md`; cross-skill sharing via `ln -s` relative symlinks)
- Commits remain the orchestrator's responsibility — subagents have no git permissions

---

## Related Files

- [`BA-subagent-architecture.md`](../BA-subagent-architecture.md) — Architecture design decision (why/how subagents)
- [`reference/config-injection.md`](../../../reference/config-injection.md) — Config injection protocol + per-skill injection map

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3*
<!-- Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3 -->
