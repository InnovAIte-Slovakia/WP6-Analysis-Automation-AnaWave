---
name: create-diagrams-in-mermaid
description: Create Use Case (UC), BPMN-style process, and Sequence diagrams as Mermaid markdown files (.md) written into the CHR work folder. For test/development runs, always write diagram files to the sandbox folder /tmp/kilo/mermaid-test/. Trigger on "create diagrams", "mermaid diagram", or UC/BPMN/Sequence diagram tasks. REAL renderable mermaid code is the priority — never a textual diagram description without mermaid code. This is the Step-5 path ONLY when the injected Enterprise Architect (EA MCP) section has Available: No; when Available: Yes Step 5 is handled entirely by create-diagrams-in-ea and this skill is NOT run.
---
# Skill: Create UC, BPMN, and Sequence Diagrams as Mermaid

This skill focuses on the creation of **Use Case (UC)**, **BPMN-style process**, and **Sequence** diagrams as **Mermaid diagrams in markdown files**. It provides guidance on how to visually represent the requirements and processes associated with the change request. The mermaid code renders natively in GitLab/GitHub markdown, VS Code preview, and most documentation tools — no diagram server, no MCP connection, and no test package are required.

**Step 5 selects one diagram path EXCLUSIVELY by EA availability.** Step 5 runs this skill only when the injected "Enterprise Architect (EA MCP)" section has `**Available:** No` (the default) — then the three `.md` files produced here are the sole diagram deliverable of the run and Mermaid is the source of truth (no element GUIDs, no MCP). When that section has `**Available:** Yes`, Step 5 is handled **entirely** by [`create-diagrams-in-ea`](../create-diagrams-in-ea/SKILL.md) (`UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]` in the EA Test package, delegated to `impact-analyst`) and this skill is **NOT run** — no Mermaid `.md` copies are produced in that mode, and diagram review happens in EA. There is no dual output and no fallback between the two paths.

---

> **⚠️ PRIORITY RULE: Always create real, renderable ```` ```mermaid ```` fenced diagrams as markdown files.** Never produce a textual "diagram description" without mermaid code. Each diagram is exactly one standalone `.md` file — in the CHR work folder for deliverable runs, or in the sandbox folder for test/development runs.

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is Step 5 in the v2 workflow.

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

This skill uses two injected sections:

- **Project Identity** — **Document language**: diagram labels (actor names, task names, gateway branch labels, use case names) must be written in the document language from config. Never hardcode one language.
- **Where Things Are** — use-cases/CR folder (where the CHR work folder lives).

No tool config is needed: Mermaid requires no server and no test package.

---

## Prerequisites

Before creating diagrams in Mermaid, ensure:

1. **Diagram content sources exist** — UC documents / requirements catalog / impact analysis for the CHR (outputs of workflow Steps 2–8). Diagram content is derived from them, never invented.
2. **UC ID and CHR work folder are resolved** — from injected config ("Use cases and change requests" folder + "CHR work folder" naming pattern) or provided by the invoking agent.
3. **`mmdc` render check (optional, permission-enabled in pipeline)** — the optional visual validation in Step 4 runs via `command -v mmdc` + `mmdc -i <file> -o <png>`. To enable it, install mermaid-cli: `npm install -g @mermaid-js/mermaid-cli`. **Status on this machine: `mmdc` is NOT currently installed**, so Step 4's mandatory syntax self-review checklist is the active validation until it is. In pipeline mode the `ba-orchestrator` agent has explicit `command -v*` / `mmdc*` bash allows, so the render check is no longer blocked by the agent's permission allowlist — install mermaid-cli and it works.

---

## Sandbox Rules (Analog of the EA Test Package)

Mermaid diagrams are plain files; the "test package" analog is a sandbox folder.

| Context | Output Location | Example |
|---------|----------------|---------|
| **Test / Development / Experimentation** | **`/tmp/kilo/mermaid-test/`** | `/tmp/kilo/mermaid-test/UC-042-diagram.md` |
| Production (approved, deliverable runs only) | CHR work folder | `[CR/UC folder from config]/[CHR work folder from config]/UC-042-diagram.md` |

> **⚠️ RULE: During testing and development, ALWAYS write diagram files to `/tmp/kilo/mermaid-test/`.** Never write test diagrams into the CHR work folder unless the run is an approved deliverable. If injected config defines a diagram sandbox folder, it overrides this default.

---

## Standard Diagram Set

For every change request (complex CHR), create **three diagram files**:

| # | Diagram Type | Mermaid Implementation | Purpose |
|---|-------------|------------------------|---------|
| 1 | **Use Case Diagram** | `flowchart LR` (approximation) | Show actors, use cases, and relationships (include/extend) |
| 2 | **BPMN Diagram** | `flowchart TD` (BPMN-style) | Show business process flow with tasks, gateways, and events |
| 3 | **Sequence Diagram** | `sequenceDiagram` (native) | Show object interactions and message flow over time |

> **⚠️ Approximation limits (state them in run reports):** The Mermaid Use Case diagram approximates the native UML use case notation (actors, include/extend arrows, boundary subgraph), and the BPMN-style flowchart approximates pools/lanes. Sequence diagrams are **native and complete**. Use Case and BPMN fidelity in Mermaid is *approximate*, not EA-equivalent — say so explicitly when reporting.

---

## Diagram File Naming and Structure

| File | H1 title inside |
|------|-----------------|
| `UC-[ID]-diagram.md` | `UC_[ID] — [Description]` |
| `BPMN-[ID]-process.md` | `BPMN_[ID] — [Process Name]` |
| `SEQ-[ID]-interaction.md` | `SEQ_[ID] — [Interaction Name]` |

`[ID]` = the UC ID of the UC document being diagrammed, in the same form as the UC file naming pattern (e.g. `UC-042-…docx` → `UC-042-diagram.md`; if the UC docs carry a version suffix, include it, e.g. `UC-0001_01-diagram.md`). The `UC_`/`BPMN_`/`SEQ_` prefixes in H1 titles keep continuity with the earlier EA diagram naming so diagrams stay convertible back to EA if ever needed.

**Every diagram file contains, in this order:**

1. **H1 title** — `UC_[ID] — [Description]` style (description in the document language)
2. **Purpose paragraph** — one or two sentences stating what the diagram shows and for which CHR
3. **The ```` ```mermaid ```` fenced block** — the renderable diagram (exactly one diagram type per block)
4. **Element/connector list table** — mirrors the classic EA fallback doc structure (elements with types and connectors from → to), so the diagram content can later be converted back to EA elements/connectors without re-analysis

---

## Complete Workflow (Always Executed)

**Every step below MUST be executed.** Do not skip validation. If a mermaid block fails validation, fix the syntax and re-validate before reporting.

### Step 1: Resolve CHR Work Folder and UC ID (or Sandbox)

- **Deliverable run:** resolve the CHR work folder from injected config (use-cases/CR folder + "CHR work folder" pattern) and the UC ID from the UC documents.
- **Test/development run:** create the sandbox folder and target it for all three files:

```bash
mkdir -p /tmp/kilo/mermaid-test/
```

### Step 2: Gather Diagram Content

From the UC documents / requirements / impact analysis, extract:

- **Actors** (primary and secondary) for the UC diagram
- **Use cases** with their names in the document language, and `include` (mandatory behavior) / `extend` (optional behavior) relationships
- **Process flow for BPMN:** steps, decision gateways, and branch labels ("Yes"/"No" or the document-language equivalents)
- **Sequence interactions:** participants (actor / UI screen / service / system), request messages, return messages, and their order

Diagram label language = **document language from config**. Node IDs stay ASCII.

### Step 3: Write the Three Diagram Files

Write `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md` into the folder resolved in Step 1, each with the four-part structure above. See **Diagram Type Details** for the exact mermaid syntax per diagram type and the **Example** section for complete files.

### Step 4: Validate

If `mmdc` is available (`command -v mmdc`), render **each file once** to catch syntax errors and produce visual proof:

```bash
mmdc -i UC-042-diagram.md -o /tmp/kilo/mermaid-test/UC-042-diagram.png
mmdc -i BPMN-042-process.md -o /tmp/kilo/mermaid-test/BPMN-042-process.png
mmdc -i SEQ-042-interaction.md -o /tmp/kilo/mermaid-test/SEQ-042-interaction.png
```

A non-zero exit or error line means: fix the syntax and re-render.

If `mmdc` is **not** available, run the **syntax self-review checklist** on every fenced block — this is mandatory, not optional:

```
[ ] First non-empty line declares exactly one diagram type (flowchart LR / flowchart TD / sequenceDiagram)
[ ] Labels containing ( ) : , [ ] # are wrapped in double quotes
[ ] No node ID is the reserved word end (use fin / e1 / ... for the BPMN end node)
[ ] Node IDs are ASCII; diacritics only appear inside quoted labels
[ ] Every subgraph block is properly terminated; brackets are balanced
[ ] Flowchart direction is declared explicitly (LR / TD)
[ ] Comments inside the block use %%
```

### Step 5: Report

Report the created files with full paths, for example:

```
✅ UC diagram:     [folder]/UC-042-diagram.md
✅ BPMN diagram:   [folder]/BPMN-042-process.md
✅ SEQ diagram:    [folder]/SEQ-042-interaction.md
Validation: mmdc render OK
```

(or `Validation: mmdc unavailable — syntax self-review checklist passed`)

---

## Diagram Type Details

### Use Case Diagram (mermaid `flowchart LR`)

- **Actors:** stadium nodes — `actor1(["Actor Name"])`
- **Use cases:** circle nodes — `uc1(("Use Case Name"))`
- **Association (Actor → UseCase):** `actor1 --- uc1`
- **Include (mandatory):** `uc1 -.->|"include"| uc5` — arrow from base use case to the included use case
- **Extend (optional):** `uc6 -.->|"extend"| uc1` — arrow from the extending use case to the base use case
- **System boundary:** wrap the use case nodes in a `subgraph System["System name"]`

### BPMN Diagram (mermaid `flowchart TD`)

- **Start / End events:** stadium nodes — `start(["Start"])`, `fin(["End"])`
- **Tasks:** rectangles — `t1["Task name"]`
- **Gateways:** diamonds — `g1{"Decision?"}`
- **Branch labels:** `g1 -->|"Yes"| t2` — labels in the document language from config

> ⚠️ **Reserved-word pitfall:** `end` cannot be used as a node ID in flowcharts. Use `fin` or `e1` as the ID; the node may still carry the visible label "End": `fin(["End"])`.

### Sequence Diagram (mermaid `sequenceDiagram`, native)

Sequence content maps 1:1 from the classic EA sequence semantics so the diagrams remain convertible back to EA if ever needed.

| Classic EA semantic | Mermaid syntax |
|---------------------|----------------|
| Synchronous request (`isAsynchronousMessage: false`, `isReturnMessage: false`) | `A->>B: methodName()` |
| Asynchronous message (`isAsynchronousMessage: true`) | `A-->>B: event` |
| Return message (`isReturnMessage: true`) | `B-->>A: return value` |
| Message `order: 1, 2, 3, ...` | Top-to-bottom order of the lines |
| Lifelines | `participant UI as UI Screen` / `actor A as Actor` |
| Execution focus | `activate A` / `deactivate A` (or `A->>+B:` / `B-->>-A:` shorthand) |

Message text after the colon is free-form (parentheses and spaces are safe there); the quoting pitfall applies to **flowchart node labels**, not to sequence message text.

---

## Syntax Pitfalls (CRITICAL — Mermaid fails quietly)

Mermaid render failures are **easy to miss in review** (a broken block just shows as plain text), and some errors only surface at render time. This section replaces the EA troubleshooting of diagram creation as the most failure-prone surface.

1. **Quote all labels containing parentheses, colons, commas, or special characters:** `id["Label (text)"]` — unquoted brackets/braces cause parse errors.
2. **`end` is a reserved word** in flowcharts — never as a node ID.
3. **Slovak (or other document-language) diacritics work in labels** — keep node IDs ASCII; the language-specific text goes inside the quoted label.
4. **One diagram type per fenced block** — do not mix `flowchart` and `sequenceDiagram` content.
5. **Declare direction explicitly** — `flowchart LR` / `flowchart TD` as the first line.
6. **Comments inside mermaid blocks use `%%`** — everything after `%%` on the line is ignored.

---

## Sandbox Workflow (MANDATORY for Testing)

| Path | Purpose |
|------|---------|
| `/tmp/kilo/mermaid-test/` | Sandbox for test/dev diagram files **and** for `mmdc` render output |

### Rules

1. **Create the sandbox first:** `mkdir -p /tmp/kilo/mermaid-test/`
2. **Write all test diagram files to the sandbox** — never into the CHR work folder during testing
3. **Validation renders also go to the sandbox:** `mmdc -i <file>.md -o /tmp/kilo/mermaid-test/<name>.png`
4. **Deliverable runs only:** write the final three files into the CHR work folder after user approval
5. **Content sources of truth:** reuse the same actors, use case names, and flows as the UC documents (document language)

**Why a portable sandbox?** `/tmp/kilo/` is a portable temp path (allowed by the skill-memory guard rails) — it exists across machines, keeps test artifacts out of the project tree, and mirrors the EA skill's test-package discipline.

---

## Best Practices

1. **ALWAYS create real mermaid code** — the three `.md` files are the primary deliverable; never a textual description.
2. **ALWAYS derive content from UC docs / impact analysis** — actors, use case names, flows come from the documents, in the document language.
3. **Use the sandbox for test/development runs** — `/tmp/kilo/mermaid-test/`; the CHR work folder only for approved deliverable runs.
4. **Create all three diagram types** — Use Case, BPMN, and Sequence views are complementary.
5. **Use consistent naming** — `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md`; H1 titles `UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]`.
6. **Keep node IDs ASCII; put document-language text in quoted labels.**
7. **Quote labels containing special characters** — parentheses, colons, commas.
8. **Never use `end` as a node ID.**
9. **Validate every block** — `mmdc` render when available; the self-review checklist always.
10. **Keep the element/connector table in each file** — it preserves EA-convertibility of the diagram content.
11. **One diagram per file, one fence per diagram** — never mix types in one block.
12. **Reference the source files** in run reports; `create-solution-proposal` embeds the mermaid code by copying the fenced blocks.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Diagram shows as plain text in markdown preview | Check the fence opens on its own line with the mermaid tag (three backticks + the word `mermaid`) and has no leading spaces |
| `mmdc` fails but the self-review checklist passed | Read the error line number; most common causes: unquoted label, `end` as node ID, unbalanced brackets |
| Label with parentheses breaks the flowchart | Wrap the label in quotes: `id["Label (text)"]` |
| BPMN end node breaks parsing | `end` is reserved — rename the node ID to `fin`/`e1`, keep the visible label "End" |
| Diacritics in labels fine but rendering still fails | Node IDs must be ASCII — only quoted labels carry the document language |
| Subgraph never closes | Add the subgraph terminator; never name a node `end`, which would terminate the block accidentally |
| `mmdc` not installed | Use the syntax self-review checklist (mandatory until installed); install mermaid-cli (`npm install -g @mermaid-js/mermaid-cli`) to enable the render check |

---

## Example: Complete Diagram File Set

For a change request "UC_0001_01 — Sample Feature" (labels below are placeholders — real names come from the UC documents and the document language from config):

**File `UC-0001-diagram.md`** (Use Case, `flowchart LR`):

````markdown
# UC_0001 — Sample Feature

Use Case diagram for the Sample Feature CHR. Shows actors, use cases, and include/extend relationships.

```mermaid
flowchart LR
    subgraph System["Sample System"]
        uc1(("Add Record"))
        uc2(("Edit Record"))
        uc3(("Delete Record"))
        uc4(("List Records"))
        uc5(("Validate Minimum Records"))
    end
    actor1(["Clerk"])
    actor1 --- uc1
    actor1 --- uc2
    actor1 --- uc3
    actor1 --- uc4
    uc1 -.->|"include"| uc5
    uc6(["Supervisor"]) --- uc2
```

| Element / Connector | Type | Notes |
|---------------------|------|-------|
| Clerk | Actor | Primary actor |
| Supervisor | Actor | Secondary actor |
| Add Record | Use Case | `uc1` |
| Edit Record | Use Case | `uc2` |
| Delete Record | Use Case | `uc3` |
| List Records | Use Case | `uc4` |
| Validate Minimum Records | Use Case | `uc5` |
| Clerk → Add/Edit/Delete/List Records | Association | `---` |
| Add Record → Validate Minimum Records | Include (mandatory) | `-.->|"include"|` |
````

**File `BPMN-0001-process.md`** (BPMN-style, `flowchart TD`):

````markdown
# BPMN_0001 — Record Process

BPMN-style process flow for the Sample Feature CHR. To-be process with gateways and branch labels.

```mermaid
flowchart TD
    start(["Start"]) --> t1["List records"]
    t1 --> g1{"At least one record?"}
    g1 -->|"No"| t2["Add record"]
    g1 -->|"Yes"| t3["Edit record"]
    t2 --> t4["Save record"]
    t3 --> t4
    t4 --> g2{"Next record?"}
    g2 -->|"Yes"| t3
    g2 -->|"No"| fin(["End"])
```

| Element / Connector | Type | Notes |
|---------------------|------|-------|
| Start / End | Event (stadium node) | `start` / `fin` — never an ID named `end` |
| List records / Add record / Edit record / Save record | Task | `t1`, `t2`, `t3`, `t4` |
| At least one record? / Next record? | Gateway (diamond) | `g1`, `g2` |
| Gateway → Task branches | Flow | labels "Yes"/"No" in the document language |
````

**File `SEQ-0001-interaction.md`** (Sequence, native `sequenceDiagram`):

````markdown
# SEQ_0001 — Record Interaction

Sequence diagram for the Sample Feature CHR. Request/return flow between actor, UI, and service.

```mermaid
sequenceDiagram
    participant A as Clerk
    participant UI as Record screen
    participant SVC as Record service
    A->>UI: openList()
    UI->>SVC: listRecords()
    SVC-->>UI: record list
    UI-->>A: show records
    A->>UI: clickEdit()
    UI->>SVC: loadRecord()
    SVC-->>UI: record data
    UI-->>A: edit dialog
    A->>UI: saveRecord(new data)
    UI->>SVC: saveRecord()
    activate SVC
    SVC-->>UI: save OK
    deactivate SVC
    UI-->>A: show message
```

| Participant / Message | Type | Mapping |
|-----------------------|------|---------|
| Clerk / Record screen / Record service | Lifelines | `participant` |
| openList(), clickEdit(), saveRecord() | Synchronous requests | `->>` |
| record list, record data, save OK, show message | Return messages | `-->>` |
| Line order | Message order | like EA `order: 1, 2, 3` |
````

> Sandbox note: for test/development runs, the same three names are written to `/tmp/kilo/mermaid-test/` instead of the CHR work folder.

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
