---
name: create-dev-assignment
description: Create a technical developer assignment (zadanie pre programátorov) from a completed solution proposal. Triggered when user requests "create dev assignment", "create programmer task", "vytvor zadanie pre programátorov", or similar.
---

# Skill: Create Developer Assignment

**Applicable Mode:** `business-analyst`

This skill creates a structured technical assignment document for developers, based on the completed solution proposal and impact analysis. It translates business requirements and architectural decisions into actionable development tasks.

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is **Step 10** in the complete 11-step workflow.

## Purpose

Produce a clear, unambiguous technical specification that developers can act on immediately — covering which DB objects, BL methods, and UI screens need to be created or modified, with references to the approved Use Cases and acceptance criteria.

---

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

---

## Pre-Requisite Steps

The following steps are **mandatory** before invoking this skill:

| # | Step | Skill | Required? |
|---|------|-------|-----------|
| 1 | Documentation guard | `ana-doc-guard` | **MANDATORY** |
| 2 | Read CHR | `read-change-request-specification` | **MANDATORY** |
| 3 | Requirements | `elicit-requirements` | **MANDATORY** |
| 4 | Architecture Analysis | `analyze-mermaid-diagrams` (Mermaid diagram files) | Optional |
| 5 | Impact Analysis | `identify-impact-analysis` | **MANDATORY** |
| 6 | Model Changes | `propose-model-changes` | Optional |
| 7 | Use Cases | `write-use-cases` | Optional |
| 8 | Diagrams | `create-diagrams-in-mermaid` | Optional |
| 9 | Solution Proposal | `create-solution-proposal` | Optional |

> **Minimum required:** Steps 1, 2, 3, and 5 must be completed. The DB/BL/UI impact lists from Step 5 are the core input for this skill.

---

## Input Artifacts

| Artifact | Source Step | Required? |
|----------|-------------|-----------|
| DB/BL/UI Impact Lists | `identify-impact-analysis` (Step 5) | **MANDATORY** |
| FR/NFR table | `elicit-requirements` (Step 3) | **MANDATORY** |
| Solution Proposal | `create-solution-proposal` (Step 9) | Optional |
| Use Case documents | `write-use-cases` (Step 7) | Optional |

---

## Instructions

### Step 1: Gather Context

1. Read the DB/BL/UI impact lists from the impact analysis
2. Read the FR/NFR requirements table
3. If available: read the Solution Proposal and UC documents
4. Note the GitLab issue number for the change request (for commit references)

### Step 2: Structure the Assignment

Create the developer assignment document with the following sections:

#### 2.1 Header / Identification

> **Note:** Header field labels and status wording are written in the [Document language from config].

```
Assignment ID:    [Developer assignment pattern from config]
Date:             [DD.MM.YYYY]
Prepared by:      [BA name]
Version:          1.0
Status:           Draft / For approval / Approved
Issue tracker ref: #[NNN]
```

#### 2.2 Business Context

- Brief description of the change (2-4 sentences)
- Reference to the Solution Proposal if available
- Reference to affected Use Cases if available

#### 2.3 Database Changes

For each DB object, specify:

| Objekt | Typ | Akcia | Popis zmeny |
|--------|-----|-------|-------------|
| `TABLE_NAME` | Table | CREATE / ALTER / DROP | What columns/constraints change |
| `PROC_NAME` | Procedure | CREATE / MODIFY | What logic changes |
| `VIEW_NAME` | View | CREATE / MODIFY / DROP | What the view returns |

> **Tip:** Use the configured DB skill (`db-guru` for SQL/relational DBs, `mongo-guru` for MongoDB) with the [DB tool from config] to verify current DB object definitions before specifying changes.

#### 2.4 Business Logic Changes

For each BL method, specify:

| Trieda / Service | Metóda | Akcia | Popis zmeny |
|-----------------|--------|-------|-------------|
| `ServiceClass` | `methodName()` | CREATE / MODIFY | What the method does / what changes |
| `DaoClass` | `findByXxx()` | MODIFY | What query changes |

- Reference the package path from instructions file ("Naming Conventions — Code Layers" — Business Logic section)
- Specify input/output parameter changes if applicable
- Note any new validation rules or business rules

#### 2.5 UI Changes

For each UI screen/component, specify:

| Obrazovka | Komponent | Akcia | Popis zmeny |
|-----------|-----------|-------|-------------|
| `ScreenName` | `ComponentName` | CREATE / MODIFY | What the user sees / what changes |
| Route: `/path/to/screen` | Form field | ADD / REMOVE | Field label, validation, behaviour |

- Reference the component path from instructions file ("Codebase Locations" — Frontend)
- Specify new form fields, validation rules, or UI behaviour changes

#### 2.6 Acceptance Criteria

List measurable criteria that define "done" for each requirement:

| ID | Kritérium | Overenie |
|----|-----------|----------|
| AC-001 | [Measurable condition] | [How to verify — manual test / automated test] |
| AC-002 | ... | ... |

> **Rule:** Each acceptance criterion must be testable. Avoid vague terms like "works correctly" — use specific, observable outcomes.

#### 2.7 Dependencies and Constraints

- List any external dependencies (other systems, APIs, scheduled jobs)
- Note deployment order if DB changes must precede BL/UI changes
- Identify any data migration requirements

#### 2.8 Open Questions

List any unresolved technical questions that developers must clarify before or during implementation.

---

## Output Format

Save the developer assignment to `[CR/UC folder from config]/[Proposal output subfolder from config]` ("Where Things Are" — Use cases and change requests row).

Use the naming convention from instructions file: `[Developer assignment pattern from config]` ("Naming Conventions" — Developer assignment row).

Include an issue tracker reference: `[Issue tracker from environment] issue title: [#NNN] DEV: [Short description of change]`.

---

## Style Guidelines

- Write in the document language from instructions for business context sections — section headings, header field labels, and business-context prose are written in the [Document language from config]; technical identifiers (class names, method names, SQL) remain in English
- Be **specific and unambiguous** — developers should not need to guess
- Reference exact file paths, class names, and method signatures
- Every DB/BL/UI change must have a corresponding acceptance criterion

---

## Naming Convention Rules — CRITICAL

The DEV document copies names directly from the Impact Analysis. **If the Impact Analysis contains naming errors, they will propagate here.** Before writing any technical name, verify it follows conventions from the instructions file.

### DB — column and table names

Use conventions from config ("Naming Conventions — Code Layers" — Database section): type-based column prefixes, UPPER_CASE table names with English terms, and primary keys derived from the table name — as defined in the config.

**Translation workflow:** [Document language from config] CHR concept → English term (per [Translation rules from config]) → apply prefix.
**Always verify** with [DB tool from config] (column-lookup command) that the name does not already exist.

### BL — Java class, method, and field names

Use the class-suffix and base-package conventions from config ("Naming Conventions — Code Layers" — Business Logic section).

### UI — Angular artifact names

Use the file/class/i18n conventions from config ("Naming Conventions — Code Layers" — User Interface section).

### Cross-check protocol

Before writing the DEV document, verify each proposed name from the Impact Analysis:
1. **DB columns:** Do they follow naming conventions from instructions file?
2. **BL classes/methods:** Do they follow conventions from instructions file?
3. **UI folders/classes:** Do they follow conventions from instructions file?

If any name in the Impact Analysis does not follow conventions → **correct it in the DEV doc** and note the correction.

---

## Checklist Before Delivery

- [ ] All DB objects listed with exact names and change type
- [ ] All BL methods listed with package path and change description
- [ ] All UI screens listed with component path and change description
- [ ] Each change has at least one acceptance criterion
- [ ] GitLab issue reference included
- [ ] References to UC documents included (if available)
- [ ] Open questions documented
- [ ] AI marking included (EU AI Act compliance)

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
