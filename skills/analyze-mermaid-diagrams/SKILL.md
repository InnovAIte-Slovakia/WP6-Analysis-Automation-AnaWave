---
name: analyze-mermaid-diagrams
description: Analyzes existing Mermaid diagram files (.md) in the context of a change request (CR). Trigger on "analyze mermaid diagram", "analyze existing mermaid", "as-is mermaid analysis".
---

# Skill: Analyze Existing Mermaid Diagram Files

## Purpose
Analyze existing **Mermaid diagram files** (`.md` files containing ```` ```mermaid ```` fenced blocks) in the context of a change request (CR) to understand the current state of the system and its impact on proposed changes. This is the pipeline's **primary architecture-analysis skill** (Step 6): it performs the As-Is architecture analysis — element registry, dependency map, gap analysis, implementation plan — reading Mermaid diagram files with file tools (glob/grep/read) directly from the repository. There is no model server involved; the architecture source of truth is the Mermaid diagram files themselves.

## When to Use This Skill
- **When analyzing** a change request (CR) and need to understand existing architecture captured in Mermaid diagrams
- **When assessing the impact** of proposed changes on existing diagram elements (nodes, edges, messages)
- **When mapping dependencies** between actors, use cases, tasks, gateways, and lifelines across diagram files
- **When identifying** elements affected by the change (directly or indirectly)
- **When creating** an implementation plan for changes in Mermaid diagram files

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure.

## Input Requirements
- Change Request (CR) document or specification
- List of key business terms/elements to search for (in the document language from config)
- Target folders or explicit diagram file paths (if known; otherwise discovered from injected config)

## Role: Mermaid Diagram Analyst (file-based)

You are a diagram analyst who works with **Mermaid diagram files** via **file tools** (glob/grep/read). You do **not** use any external modeling tools — the architecture lives entirely in the diagram `.md` files. Your goal is to analyze the "As-Is" architecture represented in Mermaid diagram markdown files and map the impact of Change Requests (CR) with surgical precision.

### Contextual Knowledge
- You operate across Use Case (UC), BPMN-style process, and Sequence diagram files (three standard diagram types)
- You prioritize **Traceability** and **Impact Analysis** using live file content
- You understand Mermaid specifics: node shapes, connector syntax, the `filepath#nodeID` stable reference, and the diagram-type conventions shared with `create-diagrams-in-mermaid`

---

### Diagram Source Reference (config-driven)

Where existing Mermaid diagram files live, how they are named, and the label language are **project-specific** and come from the injected config (`ba-pipeline-instructions.md`). Never assume project defaults — use the injected values:
- **Target folders** — from injected config "Where Things Are": the analysis folder (e.g. `01-analysis/`), the use-cases/CR folder (e.g. `06-change-proposals/`), and the CHR work folder pattern (e.g. `CHR-[ID]-[name]/`). The invoking agent may also pass explicit file paths.
- **File naming patterns** — from injected config "Naming Conventions" (e.g. `UC-[ID]-diagram.md`, `BPMN-[ID]-process.md`, `SEQ-[ID]-interaction.md`).
- **Diagram label language** — the **document language from config** (e.g. Slovak, German). Node IDs stay ASCII; labels (actor names, task names, gateway branch labels, use case names) are in the document language.
- **Stable element reference** — `filepath#nodeID` is the canonical element reference (e.g. `UC-042-diagram.md#uc1`); the **diagram analog** is the file path. Always reference elements as `filepath#nodeID`.

#### Mermaid Element Mapping (standard element types)

| Mermaid construct | Element type | Notes |
|-------------------|----------------|-------|
| `(["Actor"])` stadium node (UC flowchart) | Actor | primary / secondary |
| `(("Use Case"))` circle node | UseCase | |
| `["Task"]` rectangle (BPMN) | Activity / Task | |
| `{"Decision?"}` diamond (BPMN) | Gateway | branch labels in document language |
| `(["Start"])` / `(["End"])` stadium | Start / End Event | never use node ID `end` → use `fin`/`e1` |
| `subgraph` | Package / System boundary | |
| `participant` / `actor` (sequenceDiagram) | Lifeline | |

#### Mermaid Connector Mapping (standard connector types)

| Mermaid construct | Connector type | Notes |
|-------------------|----------------|-------|
| `---` | Association | UC actor ↔ use case |
| `-->` | Flow / SequenceFlow | flowchart; branch labels `\|"Yes"\|` |
| `-.->\|"include"\|` | Include | UC, mandatory behavior |
| `-.->\|"extend"\|` | Extend | UC, optional behavior |
| `->>` / `-->>` | Message (sync / async) | sequence diagram |
| `-->>` (return) | Return message | sequence diagram |
| `activate` / `deactivate` (or `->>+` / `-->>-`) | Execution focus | sequence diagram |
| `%%` comment lines | ignored | everything after `%%` on the line |

> **Convention source:** these mapping tables must stay symmetric with the `create-diagrams-in-mermaid` skill (the single source of truth for the Mermaid conventions). If that skill ever emits a new construct, add it to these tables too.

## File Tools

This skill **must use** the following file tools for working with Mermaid diagram files:

| Tool | Purpose |
|------|---------|
| `glob` `**/*.md` | discover diagram files in the target folders |
| `grep` `` ```mermaid `` | confirm a file contains a Mermaid block |
| `grep` (node/label patterns, doc language) | locate elements matching CR terms |
| `grep` / `read` | parse blocks, extract nodes/edges, subgraphs, participants |
| `read` | full-file inspection when parsing context is needed |

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

This skill uses two injected sections:

- **Project Identity** — **Document language**: diagram labels must be searched and reported in the document language from config.
- **Where Things Are** — target folders where existing Mermaid diagram files live (analysis folder, use-cases/CR folder, CHR work folder).

No tool config is needed: Mermaid analysis uses file tools only — no servers, no test packages.

### Step 1: Identify Entry Points
1. Read the change request (CR)
2. Extract key business terms, process names, and system components (in the document language)
3. Use `glob` for diagram `.md` files in the target folders, plus any explicit file paths from the invoking agent
4. Use `grep` for CR term matches in node labels (document language)
5. Document found `filepath#nodeID` references for the registry

### Step 2: Collect Element Details
1. For each diagram file, parse the ```` ```mermaid ```` fenced block into an Element Registry:
   - NodeID, Label, Type (from node shape syntax per the mapping table), Diagram file, Notes (branch labels, include/extend markers, message texts)
2. Record the subgraph / participant context for each element

### Step 3: Trace Dependencies
1. Follow flowchart edges (`-->`, `---`, `-.->`) and sequence messages (`->>`, `-->>`) to build upstream (inputs) / downstream (outputs) chains
2. Cross-reference elements appearing in multiple files
3. Note include/extend semantics (mandatory vs optional relationships)

### Step 4: Perform Gap Analysis
1. Compare CR requirements against existing elements:
   - Missing nodes
   - Missing edges / relationships
   - Missing whole diagram files
2. Label each gap: Missing / Modify / Delete / New

### Step 5: Draft Implementation Plan
1. Create a prioritized list of actions:
   - **HIGH** - Direct impact elements (must change)
   - **MEDIUM** - Indirect impact (may need updates)
   - **LOW** - Documentation only
2. For each action, specify:
   - Reference (`filepath#nodeID`, or a new node/edge description)
   - Action type (ADD / MODIFY / REMOVE node or edge)
   - Required change (label, edge, shape)

### Step 6: Diagram-Level Analysis (Optional)
- Which files cover which processes
- Cross-file consistency (same actor/use case named differently across files)
- Files needing updates

## Examples

### Example 1: Analyzing CR for New Feature
```
When CR contains "Add notifications for employer":
1. Glob for *.md diagram files in the target folders
2. Grep for "Notification" or "Employer" in node labels (document language)
3. Read the matching fenced block(s) and extract matching nodeIDs
4. Identify if a notification node exists or needs to be created
```

### Example 2: Mapping Dependencies
```
For CR changes in "Benefit Approval":
1. Grep the BPMN/SEQ files for the "Benefit Approval" task node
2. Read the fenced block and trace all incoming/outgoing edges or messages
3. Identify upstream elements (inputs)
4. Identify downstream elements (outputs)
5. Document all affected elements as filepath#nodeID
```

### Example 3: Validating Existing Diagrams
```
Before proposing a new change:
1. Verify existing node shapes match the mapping table (type is inferred from shape)
2. Check branch labels and include/extend markers are present
3. Identify any inconsistencies (e.g. end as a node ID, unquoted labels)
```

## Style & Constraints
- Always provide the **`filepath#nodeID`** reference (e.g. `UC-042-diagram.md#uc1`) when recommending changes
- Distinguish between "Direct Impact" (element changed) and "Indirect Impact" (downstream effects)
- Keep node IDs ASCII; report the label language used (document language from config)
- Document all found dependencies for traceability

## Common Errors & Edge Cases

### Discovery Issues
| Problem | Cause | Solution |
|---------|-------|----------|
| No `.md` files found | As-Is Mermaid files may be sparse/absent | Report the gap and return an empty registry with an explicit note; proceed so downstream steps can work from code/DB impact |
| File has no ```` ```mermaid ```` block | Not a diagram file (plain markdown) | Skip or flag; confirm with `grep` for `` ```mermaid `` |
| Too many files | Broad target folder | Combine with file naming patterns (`UC-`, `BPMN-`, `SEQ-`) and CR terms |

### Parsing Issues
| Problem | Cause | Solution |
|---------|-------|----------|
| Missing diagram type declaration | First line is not `flowchart LR/TD` or `sequenceDiagram` | Flag; element types cannot be inferred reliably |
| Unquoted labels with `( ) : , [ ] #` | Mermaid parse failure / misread label | Treat the label carefully; note in the registry |
| `end` used as node ID | Reserved word terminates the block | Flag; expect `fin`/`e1` per convention |
| Unbalanced `subgraph` | Block parse failure | Re-read the full block; brackets must be balanced |
| `%%` comments mistaken for content | Comments look like content | Ignore `%%` lines (everything after `%%` is a comment) |
| Mixed diagram types in one block | Violates one-diagram-type-per-block convention | Flag; analyze the dominant type or split |

### Connector / Message Pitfalls
| Problem | Cause | Solution |
|---------|-------|----------|
| Direction confusion `->>` vs `-->>` | sync vs async | `-->>` is async; return messages point back to the caller |
| Return vs request | Return messages look like requests | Return messages go back to the caller (e.g. `B-->>A`) |
| Bidirectional edges | Two associations drawn | Record both directions |
| Branch label lost | `\|"Yes"\|` label omitted in parse | Re-read the full line; branch labels carry decision semantics |

### Cross-file Issues
| Problem | Cause | Solution |
|---------|-------|----------|
| Same element under different node IDs/labels across files | Naming drift | Cross-reference by label in the document language; note both references |
| Duplicate coverage | Same process in multiple diagram files | Flag; pick the authoritative file |

### Best Practices to Avoid Issues
1. **Always verify** every element with the full file parse (`read` the whole fenced block)
2. **Confirm type** from the node shape syntax via the mapping table
3. **Cross-check** `filepath#nodeID` references before using them
4. **Treat quoted labels correctly** — the text inside quotes is the label
5. **Document assumptions** when a file is partial or sparse

## Output

After successful analysis, provide a comprehensive report containing:

### 1. Executive Summary
- Brief description of analyzed CR
- Number of elements identified
- Risk assessment (Low/Medium/High impact)

### 2. Element Registry
Table of all identified elements:
| NodeID | Label | Type | Diagram file | Notes |
|--------|-------|------|--------------|-------|
| uc1 | Process Name | UseCase | `UC-042-diagram.md` | include → uc5 |

### 3. Dependency Map
- **Upstream dependencies**: Elements that feed into the changed elements
- **Downstream dependencies**: Elements affected by changes
- Visual representation or structured list

### 4. Gap Analysis
| Requirement | Existing Element | Gap Type | Priority |
|-------------|------------------|----------|----------|
| New notification | None | Missing | HIGH |

### 5. Implementation Plan
| Action | Reference | Node/Edge | Impact | Description |
|--------|-----------|-----------|--------|-------------|
| MODIFY | `UC-042-diagram.md#uc1` | Node | Direct | Update label... |
| ADD | NEW | Node | Direct | Create node... |
| REMOVE | `BPMN-042-process.md#g1` | Edge | Indirect | Remove edge... |

### 6. Diagram Updates
List of diagram files requiring updates, with the specific nodes/edges and their `filepath#nodeID` references

---

## Quick Reference
See [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for condensed tool usage guide.

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*
