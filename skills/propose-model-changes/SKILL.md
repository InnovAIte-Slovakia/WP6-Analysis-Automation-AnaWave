---
name: propose-model-changes
description: 'Propose and apply specific changes to the architecture: Mermaid diagram `.md` files (default), or the EA model via `ea_*` MCP tools when EA Available: Yes (config-gated).'
---

# Skill: Propose Model Changes

Based on the analysis of the existing architecture (Mermaid diagram files by default, or the EA model when EA Available: Yes) and the requirements of the change request, this skill proposes **and applies** specific changes to the architecture. This includes identifying which architecture elements need to be added, modified, or removed, applying the changes through the selected path, and writing a change report.

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is Step 8 in the complete 11-step workflow.

## Safety: Baseline Commit

(Mermaid path — default.) The orchestrator commits the diagram `.md` files to git **before** Phase-3 delegation runs this skill — the pre-existing commit serves as the change baseline. This skill itself must **not** run git commands: it only reads and edits files. If invoked standalone (without the orchestrator having committed a baseline), warn the user to commit the diagram files first so the applied changes can be reviewed via `git diff`.

In EA mode (Available: Yes), the baseline is NOT a git commit: the model-change baseline is the EA package baseline created via `ea_create_baseline` (see the EA apply path below). Git commands remain forbidden in both paths.

## Input Requirements

- Architecture Analysis output (from the `analyze-mermaid-diagrams` skill) — Element Registry and gap analysis keyed by `filepath#nodeID`
- Impact Analysis results (from `identify-impact-analysis` skill)
- Use Case documents (from `write-use-cases` skill)

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

### Path selection (dual mode — after Step 0, before Step 1)

Read the injected **Enterprise Architect (EA MCP)** section (Tools and Integrations):

- `**Available:** Yes` → **EA path**: apply changes to the EA model via `ea_*` MCP tools (invoke on the injected MCP server name). Element identity = **EA GUID**. The analysis output keyed by EA GUID implies the EA path.
- `**Available:** No` or section missing → **Mermaid path (default)**: apply changes by editing Mermaid diagram `.md` files, unchanged Steps 1–7 below. Element identity = **`filepath#nodeID`**. The analysis output keyed by `filepath#nodeID` implies the Mermaid path.
- If Available: Yes but the EA MCP server is unreachable → **STOP** with a clear message telling the user to check the EA MCP configuration in `.kilo/kilo.jsonc`. **No silent fallback to Mermaid.**
- Step 5 is also exclusive by EA availability: **EA Available: Yes** → the diagrams live in EA only (authored in the Test package by `create-diagrams-in-ea` — `UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]`; identity key = **EA GUID**). No Mermaid `.md` diagram files exist for the run in this mode. **EA Available: No (default)** → Step 5 is Mermaid-only via `create-diagrams-in-mermaid` (`.md` diagram files, identity `filepath#nodeID`). There is no dual output and no fallback between the two.

### Step 1: Review Architecture Analysis Results

1. Read the output from the `analyze-mermaid-diagrams` skill
2. Identify elements marked for modification, creation, or deletion (keyed by `filepath#nodeID`)
3. Review dependency maps and gap analysis

### Step 2: Map Requirements to Diagram Elements

1. For each requirement (FR) from the change request:
   - Map to existing elements (by `filepath#nodeID`)
   - Identify gaps where new elements are needed
   - Note elements to be deprecated or removed

### Step 3: Apply Element Modifications

**First list the affected files** (from the Element Registry), then apply each change via the `edit` tool to the Mermaid fenced block in that file:

1. **Existing elements to modify**:
   - Specify `filepath#nodeID` and current label
   - Apply label or shape changes (node shape syntax per the `analyze-mermaid-diagrams` mapping tables; same conventions as `create-diagrams-in-mermaid`)
   - Justify each change based on requirements
2. **New elements to create**:
   - Propose node ID (ASCII), label (in the document language), and node shape
   - Specify the insertion point (line/edge inside the fenced block, subgraph/participant context)
   - Use terminology from the vocabulary file
3. **Elements to delete**:
   - Specify `filepath#nodeID` and reason for removal
   - Verify no active references remain (incoming/outgoing edges, messages, include/extend pointers across files)

**Self-check after edits:** only files listed in the Element Registry were edited; one diagram type per fenced block; node IDs stay ASCII; labels in the document language.

### Step 4: Apply Relationship Changes

Apply via the `edit` tool to the same diagram files:

1. **New connectors**: add source/target, type, direction, semantics (branch labels in the document language, e.g. `\|"Yes"\|`)
2. **Modified connectors**: adjust labels, direction, or endpoints
3. **Removed connectors**: remove the line; verify no cross-file reference or Edge Registry entry now dangles

### Step 5: Propose Diagram Updates

1. Identify diagram files affected by element changes
2. Suggest new diagrams for new processes or components
3. Diagram types: Use Case, BPMN-style process, and Sequence — the diagram output of Step 5 is **exclusive by EA availability**. Mermaid mode (default, EA Available: No): new or updated diagrams are produced as **Mermaid markdown files** by the [`create-diagrams-in-mermaid`](../create-diagrams-in-mermaid/SKILL.md) skill (pipeline Step 5): `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md`. EA mode (EA Available: Yes): the diagrams live in EA only — authored in the EA Test package by [`create-diagrams-in-ea`](../create-diagrams-in-ea/SKILL.md) (`UC_[ID] — …`, `BPMN_[ID] — …`, `SEQ_[ID] — …`); identity there is the EA GUID and **no `.md` copies are produced**. In pipeline mode do not create new diagram files here — request them via the applicable Step-5 path's conventions and name the affected/new diagrams only.

### Step 6: Verify Syntax and Create Change Report

1. **Syntax checklist** before finishing: balanced `subgraph` brackets, usable node IDs (no reserved `end`), quoted labels where punctuation is used, intact ` ```mermaid ` fences, no stray broken edges
2. Write the report in the document language from the instructions file
3. Structure:
   - Summary of applied changes
   - Element modification table (`filepath#nodeID`, Label, Action, Change description)
   - New nodes
   - Removed nodes
   - Relationship changes
   - Diagram updates (Mermaid mode — EA Available: No: new/updated diagrams delivered as Mermaid markdown files by `create-diagrams-in-mermaid`, pipeline Step 5; EA mode — EA Available: Yes: diagrams created/updated in the EA Test package by `create-diagrams-in-ea`; exclusive by EA availability)
   - Risk assessment
4. Save to the output folder from the instructions file

### Step 7: Validate Against Constraints

1. Check all element labels against the business vocabulary file
2. Verify node/edge conventions match `create-diagrams-in-mermaid` (shapes, branch labels, include/extend markers)
3. Ensure traceability from requirements → use cases → impact → diagram elements (`filepath#nodeID`)

## EA Apply Path (Available: Yes)

Restore of the former EA "apply changes" semantics — used instead of Mermaid Steps 1–7 when the injected EA section has `**Available:** Yes`:

**Input:** EA Model Analysis output (from the `analyze-ea-model` skill) — Element Registry keyed by EA GUID, plus the Impact Analysis results and UC documents as usual.

1. **Baseline first:** ensure `ea_create_baseline` on the affected EA package **before the first write** (NOT a git commit — that EA package baseline replaces the orchestrator's git-commit baseline for model changes).
2. **Element modifications / new elements** via `ea_create_or_update_elements` / `_attributes` / `_operations` / `_connectors` / `_diagram` / `_package` (types, stereotypes, tagged values per the analysis).
3. **Placement:** place new elements with `ea_place_elements_on_diagram`, then `ea_layout_connectors`.
4. **Deletions:** destructive EA ops are denied (`ea_clone_*`, `ea_apply_baseline`, and the EA delete tools do not exist in the permission allow set) — removed elements are **flagged as proposals** (documented in the change report), **never applied**.
5. **Propose Diagram Updates:** in EA mode the affected/new diagrams are authored in the Test package by `create-diagrams-in-ea` (Step 5, EA Available: Yes — the sole Step-5 path; no Mermaid `.md` copies are produced in EA mode) — request them by naming the affected/new EA diagrams only, never create them here.
6. **Report:** change report keyed by EA GUID (state the identity key in use); structure mirrors the Applied Model Changes Report below (Element Modifications, New Elements, Removed Elements as proposals, Relationship Changes, Diagram Updates, Risk assessment). Save to the output folder from the instructions file.

## Output

### Applied Model Changes Report

**1. Element Modifications**

| filepath#nodeID | Label | Action | Change description |
|-----------------|-------|--------|--------------------|
| `UC-042-diagram.md#uc1` | Process name | MODIFY | ... |

**2. New Nodes**

| filepath#nodeID | Label | Node shape / type | Insertion point | Description |
|-----------------|-------|-------------------|-----------------|-------------|
| `BPMN-042-process.md#t5` | Task name | rectangle | after line ... | ... |

**3. Removed Nodes**

| filepath#nodeID | Label | Reason |
|-----------------|-------|--------|
| ... | ... | ... |

**4. Relationship Changes**

| Source | Target | Type | Action | Description |
|--------|--------|------|--------|-------------|
| `UC-042-diagram.md#a1` | `UC-042-diagram.md#uc2` | `---` | ADD | ... |

**5. Diagram Updates**

Diagram-update output follows the exclusive Step-5 selection by EA availability:

- **Mermaid mode (default, EA Available: No):** new or updated diagrams are delivered as Mermaid markdown files by the `create-diagrams-in-mermaid` skill (pipeline Step 5).
- **EA mode (EA Available: Yes):** the diagrams are created/updated in the EA Test package by `create-diagrams-in-ea` (names `UC_[ID] — …`, `BPMN_[ID] — …`, `SEQ_[ID] — …`); no Mermaid `.md` copies exist for the run.

| Diagram name | Target (Mermaid mode) | Changes |
|--------------|-----------------------|---------|
| ... | `UC-[ID]-diagram.md` / `BPMN-[ID]-process.md` / `SEQ-[ID]-interaction.md` | ... |

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*
