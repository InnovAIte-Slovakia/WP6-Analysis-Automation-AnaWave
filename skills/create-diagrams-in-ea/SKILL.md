---
name: create-diagrams-in-ea
description: >-
  Create Use Case (UC), BPMN, and Sequence diagrams in Enterprise Architect (invoked only when the injected EA section has **Available:** Yes).
  EXCLUSIVE Step-5 path: when EA Available: Yes this skill is the ONLY Step-5 executor and no Mermaid `.md` copies are produced.
  REAL diagrams in EA are the priority — no markdown fallback: EA MCP unreachable STOPs.
---

# Skill: Create UC, BPMN, and Sequence Diagrams in EA

## Purpose

Create **Use Case (UC)**, **Business Process Model and Notation (BPMN)**, and **Sequence** diagrams in the Enterprise Architect (EA) model through the EA MCP server. This is the **optional, config-gated EA path** of Step 5 (Diagrams), and when it runs it is the **ONLY** Step-5 path: it runs only when the injected "Enterprise Architect (EA MCP)" section has `**Available:** Yes`. When EA is Available: No (default), Step 5 is handled solely by `create-diagrams-in-mermaid` and this skill is never loaded.

### Exclusive selection contract (Step 5 by EA availability)

Step 5 produces exactly ONE diagram deliverable, selected exclusively by the injected EA `**Available:**` flag — no dual output, no fallbacks:

- **EA Available: Yes → this skill is the ONLY Step-5 path.** The three diagrams are authored in the **EA test package** using this skill, with the EA naming:

| Diagram | EA name | Type string |
|---------|---------|-------------|
| Use Case | `UC_[ID] — [Description]` | `UseCase` |
| BPMN process | `BPMN_[ID] — [Process]` | `Activity` |
| Sequence | `SEQ_[ID] — [Interaction]` | `Sequence` |

- **No Mermaid `.md` copies in EA mode.** The orchestrator does NOT run `create-diagrams-in-mermaid` when EA Available: Yes and no `UC-[ID]-diagram.md` / `BPMN-[ID]-process.md` / `SEQ-[ID]-interaction.md` files exist for the run — diagram review happens in EA. Consequently there are **no cross-checks against `.md` copies** (none exist); derive the diagram content from the same UC documents / impact analysis as every other artifact of the run.
- **EA Available: No (default)** → Step 5 runs `create-diagrams-in-mermaid` only; this skill is never loaded and `ea_*` tools are never invoked.
- **Hard stops stay hard:** an unreachable EA MCP in EA mode → **STOP** (check `.kilo/kilo.jsonc`); never silently fall back to Mermaid and never produce a markdown "manual creation" document.

## When to Use This Skill

- **Only when** the injected Enterprise Architect (EA MCP) section has `**Available:** Yes`
- Step 5 of the v2 pipeline, for complex CHRs, after UC documents exist (Step 4)
- Invoked by `anawave/ba-pipeline/impact-analyst` on behalf of `anawave/primary/ba-orchestrator` (the orchestrator delegates EA diagram creation; it performs no `ea_*` operations itself)
- Never invoked when EA is Available: No — there is no Mermaid-only invocation and no manual-creation fallback here

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure (when it was not already loaded by the invoker). This skill is Step 5 in the complete 11-step workflow.

## Input Requirements

- UC documents for the CHR (Step 4 outputs) and/or the FR/NFR table
- Change request description and impact-analysis findings (when available)
- UC ID and the CHR work folder (for run reporting/traceability; in EA mode there are no Mermaid `.md` copies to reference)
- Injected config (Step 0): EA test package, root package, MCP server name, document language

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

This skill uses these injected sections:

- **Tools and Integrations — Enterprise Architect (EA MCP)** — `**Available:**`, **Root package**, **Model structure type**, **MCP server name** (server to invoke all `ea_*` tools on), **Test package** (target package for test/development diagrams; resolve its packageID at runtime).
- **Project Identity** — **Document language**: diagram element and diagram names use the document language from config.
- **Where Things Are** — project folders (e.g. use-cases/CR folder) for reading input documents and locating the CHR work folder.
- **Translation Rules** — translate document-language business terms when referencing code-language layers (data/BE).

**Invoker gate + self-gate (hard guard — no silent fallback):**

- **Invoker gate:** this skill is loaded only when the injected `**Available:**` flag is `Yes`. If it is invoked with `**Available:** No` (or the section is missing), **STOP** and report that Step 5 must run `create-diagrams-in-mermaid` only — never invoke `ea_*` tools. If the EA path was intended, enable/configure EA in `ba-pipeline-instructions.md` (run `node install/generate-instructions.js`) and re-run.
- **EA Available: Yes but the EA MCP server (name from injected config) is unreachable / `ea_*` calls fail due to connectivity** → **STOP** immediately and tell the user to check the EA MCP configuration in `.kilo/kilo.jsonc`. Do **NOT** fall back to Mermaid-only output and do **NOT** produce a markdown "manual creation" document.

---

## Prerequisites

Before creating diagrams in Enterprise Architect, ensure:

1. **Enterprise Architect is running** with the model loaded (root package from injected config)
2. **EA MCP server is connected** — the server named in the injected Enterprise Architect (EA MCP) section
3. **Target test package is identified** — for test/development runs, always use the **Test package** name from the injected config; resolve its package **ID at runtime** via `ea_find_packages_by_name`. Never hardcode a package ID.

## Package Rules

| Context | Target Package | PackageID | Path |
|---------|----------------|-----------|------|
| **Test / Development / Experimentation** | **[Test package from injected config]** | discover via `ea_find_packages_by_name name=<Test package> exactMatch=true` | `/Model/[Test package]/` |
| Production (approved changes only) | [Root package from injected config] sub-package | varies | `/Model/[Root package]/...` |

> **⚠️ RULE: During testing and development, ALWAYS create diagrams in the Test package from injected config.** Never create diagrams directly in the root package unless explicitly approved for production.

---

## MCP EA Tools for Diagram Creation

Invoke every tool below on the **EA MCP server named in the injected config** (never assume a server name).

### Package Management

| Tool | Purpose |
|------|---------|
| `ea_get_root_packages` | Get top-level packages in the model |
| `ea_get_current_package` | Get currently selected package |
| `ea_get_packages_information` | Get package details by ID |
| `ea_find_packages_by_name` | Find a specific package by name (runtime resolution of the Test package) |
| `ea_create_or_update_package` | Create or update packages |

### Element Management

| Tool | Purpose |
|------|---------|
| `ea_get_current_elements` | Get currently selected elements |
| `ea_get_elements_information` | Get element details (operations, attributes, children) |
| `ea_find_elements_by_name` | Find existing elements in the model |
| `ea_create_or_update_elements` | Create or update elements (batch) |
| `ea_find_element_in_diagrams` | Find diagrams where an element is used |

### Diagram Management

| Tool | Purpose |
|------|---------|
| `ea_get_current_diagram` | Get the currently active diagram |
| `ea_get_opened_diagrams` | Get all opened diagrams |
| `ea_get_diagrams_information` | Get diagram details with elements/connectors |
| `ea_create_or_update_diagram` | Create or update diagrams |
| `ea_get_diagram_image` | Export a diagram as PNG |

### Diagram Layout & Placement

| Tool | Purpose |
|------|---------|
| `ea_place_elements_on_diagram` | Place elements on the diagram canvas |
| `ea_layout_connectors` | Auto-layout connectors |

### Connector Management

| Tool | Purpose |
|------|---------|
| `ea_get_current_connector` | Get the currently selected connector |
| `ea_get_connectors_information` | Get connector details |
| `ea_create_or_update_connectors` | Create or update connectors (batch) |

### Sequence Diagrams

| Tool | Purpose |
|------|---------|
| `ea_create_or_update_messages` | Add messages to sequence diagrams |

> **Not granted to the Step-5 executor:** `ea_open_diagrams` / `ea_reload_diagrams` / `ea_select_element_*`, `ea_create_baseline` / `ea_apply_baseline` / `ea_clone_*`, and the attribute/operation/linked-document writers (baseline belongs to Step 8; the rest are denied in `install/ea-permissions.json`). Step 5 only authors diagrams in the Test package and verifies them via `get_*` / `find_*` calls.

---

## Standard Diagram Set

For every change request, create **three diagrams** in EA (the sole Step-5 deliverable of the run):

| # | Diagram Type | Type String | Purpose |
|---|--------------|-------------|---------|
| 1 | **Use Case Diagram** | `UseCase` | Show actors, use cases, and relationships (include/extend) |
| 2 | **BPMN Diagram** | `Activity` | Show business process flow with tasks, gateways, and events |
| 3 | **Sequence Diagram** | `Sequence` | Show object interactions and message flow over time |

---

## Complete Workflow (REAL EA Diagrams — Always)

**Every step below MUST be executed.** If any step fails with an MCP connectivity error, STOP per the Step 0 hard guard. Do not substitute a markdown document.

### Step 1: Verify EA Connectivity and Identify the Target Package

```javascript
// Verify EA is reachable and resolve the test package ID at runtime
ea_find_packages_by_name name=<Test package from injected config> exactMatch=true
// Expected: packageID = <resolved test package ID>
// If the test package is missing and a sandbox is required, the invoker must approve creating it
// under the root package via ea_create_or_update_package, then use the returned packageID.
// If the call fails due to connectivity: STOP (check the EA MCP configuration in .kilo/kilo.jsonc).
```

### Step 2: Search for Existing Elements (AVOID DUPLICATES)

```javascript
ea_find_elements_by_name name="Actor Name" exactMatch=false
ea_find_elements_by_name name="Use Case Name" exactMatch=false
```

### Step 3: Create New Elements (Only if not found)

```javascript
ea_create_or_update_elements elementInfo=[{
  "elementID": 0,
  "name": "Element Name",
  "type": "UseCase",  // or "Actor", "Activity", "Lifeline", etc.
  "owningPackageID": <resolved test package ID>,
  "description": "Description of the element"
}]
```

### Step 4: Create the Three Diagrams

Use the UC ID from the UC documents; names follow the EA naming from the **Exclusive selection contract** (document language for the description/process/interaction parts).

#### 4A: Use Case Diagram

```javascript
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0,
  "name": "UC_[ID] — [Description]",
  "type": "UseCase",
  "description": "Use Case diagram for [feature]",
  "owningPackageID": <resolved test package ID>
}
// Returns: diagramID
```

**Elements to place:**
- Actors (reference existing root-package actors by elementID)
- Use Cases (new elements created in the test package)
- System boundary (optional)

**Connectors:**
- Association: Actor → UseCase
- Include: UseCase → UseCase (mandatory behavior)
- Extend: UseCase → UseCase (optional behavior)

#### 4B: BPMN Diagram

```javascript
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0,
  "name": "BPMN_[ID] — [Process Name]",
  "type": "Activity",
  "description": "BPMN process diagram for [feature]",
  "owningPackageID": <resolved test package ID>
}
```

**Elements to create:**
- Start Event (`type: "Activity"`, name per document language)
- Tasks (`type: "Activity"`)
- Decision Gateway (`type: "Activity"`)
- End Event (`type: "Activity"`)

**Connectors:**
- Flow: Task → Task (`type: "Flow"`)
- Decision branches: Gateway → Task (`type: "Flow"`, branch labels in the document language)

#### 4C: Sequence Diagram

```javascript
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0,
  "name": "SEQ_[ID] — [Interaction Name]",
  "type": "Sequence",
  "description": "Sequence diagram for [feature]",
  "owningPackageID": <resolved test package ID>
}
```

**Elements to create:**
- Lifelines (`type: "Lifeline"`, name: actor/system name)
- Place lifelines horizontally across the diagram

**Messages:**
```javascript
ea_create_or_update_messages diagramID=<seq_diagram_id> messageInfo=[{
  "connectorID": 0,
  "name": "methodName()",
  "sourceElementID": <sender_lifeline_id>,
  "targetElementID": <receiver_lifeline_id>,
  "isAsynchronousMessage": false,
  "isReturnMessage": false,
  "order": 1  // Message order (1, 2, 3, ...)
}]
```

### Step 5: Place Elements on Diagrams

```javascript
ea_place_elements_on_diagram diagramID=<diagram_id> placements=[{
  "elementID": <element_id>,
  "x": 100,
  "y": 100,
  "width": 100,
  "height": 60
}]
```

**Placement guidelines:**
- Use Case: actors on the left (x: 50–100), use cases in the center (x: 250–400), system on the right (x: 500+)
- BPMN: top-to-bottom flow (y increases: 50, 130, 210, ...)
- Sequence: lifelines horizontal (x: 100, 300, 500, 700), messages vertical

### Step 6: Create Connectors

```javascript
ea_create_or_update_connectors connectorInfo=[{
  "connectorID": 0,
  "name": "connector name",
  "type": "Include",  // or "Association", "Extend", "Flow", etc.
  "sourceEnd": {"relatedElementID": <source_element_id>},
  "targetEnd": {"relatedElementID": <target_element_id>}
}]
```

### Step 7: Layout and Verify

```javascript
ea_layout_connectors diagramID=<diagram_id>
ea_get_diagrams_information diagramID=[<diagram_id>]   // verify elements/connectors landed
ea_get_diagram_image diagramID=<diagram_id>
```

(If the diagram needs a manual refresh, ask the user to reload it in the EA UI — `ea_reload_diagrams` is not granted to this executor.)

### Step 8: Report the EA Outputs

Report the created diagrams with their EA names, diagramIDs, and package path. These EA diagrams are the **sole Step-5 output** of the run (exclusive selection — no Mermaid `.md` copies exist to cross-check); flag any content concern against the UC documents / impact analysis instead.

**On any `ea_*` connectivity failure:** STOP and report the exact error plus the instruction to check the EA MCP configuration in `.kilo/kilo.jsonc`. Never emit a `FALLBACK — MANUAL CREATION REQUIRED` document.

---

## Diagram Type Details

### Use Case Diagrams

- **Type string:** `UseCase`
- **Elements:** Actors (`Actor`), Use Cases (`UseCase`), System Boundary (optional)
- **Connectors:**
  - `Association` — Actor to UseCase
  - `Include` — UseCase to UseCase (mandatory inclusion)
  - `Extend` — UseCase to UseCase (optional extension)

### BPMN / Activity Diagrams

- **Type string:** `Activity`
- **Elements:** All activities use `type: "Activity"` with descriptive names
- **Connectors:**
  - `Flow` — Normal flow between activities
  - Name the connector for decision branches (e.g. "Yes"/"No", in the document language from config)

### Sequence Diagrams

- **Type string:** `Sequence`
- **Elements:** Lifelines (`type: "Lifeline"`)
- **Messages:** Use `ea_create_or_update_messages` with the `order` parameter
- **Message types:**
  - Synchronous: `isAsynchronousMessage: false`
  - Asynchronous: `isAsynchronousMessage: true`
  - Return: `isReturnMessage: true`

---

## Test Package Workflow (MANDATORY for Testing)

### Package Structure

| Package | Path | Purpose |
|---------|------|---------|
| **[Root package from injected config]** | `/Model/[Root package]` | Source of original elements — **NEVER modify** |
| **[Test package from injected config]** | `/Model/[Test package]` | Target for test diagrams (sandbox) |

### Rules

1. **Resolve the test package first:**
   ```javascript
   ea_find_packages_by_name name=<Test package from injected config> exactMatch=true
   ```

2. **Create all new test elements in the test package (resolved packageID):**
   ```javascript
   ea_create_or_update_elements elementInfo=[{
     "elementID": 0,
     "name": "UC XYZ — Test",
     "type": "UseCase",
     "owningPackageID": <resolved test package ID>
   }]
   ```

3. **Reference elements from the root package (DO NOT CLONE):**
   ```javascript
   // Find the element in the root package first
   ea_find_elements_by_name name="<actor name from project model>" exactMatch=false

   // Place the ORIGINAL element (from the root package) directly on the test diagram
   ea_place_elements_on_diagram diagramID=<test_diagram_id> placements=[{
     "elementID": <element ID from ea_find_elements_by_name>,
     "x": 100,
     "y": 100,
     "width": 100,
     "height": 60
   }]
   ```

4. **Key rule:** always reference original elements from the root package by their elementID. Do NOT clone elements into the test package.

### Why Reference Instead of Clone?

- Changes to original elements in the root package automatically appear in test diagrams
- No duplicate elements to maintain
- Clear traceability — you know it references the source from the root package
- Cleaner model — the test package only contains new test elements
- The root package model remains untouched

> **Discovering existing elements:** find existing elements (actors, tables, etc.) with `ea_find_elements_by_name` and reference the originals by their elementID — never hardcode an element ID, and never clone elements into the test package.

---

## Best Practices

1. **ALWAYS create real diagrams in EA** — the EA diagrams are the sole Step-5 deliverable in EA mode (exclusive selection: no Mermaid `.md` copies are produced when EA Available: Yes).
2. **ALWAYS search for existing elements before creating** — reuse actors/use cases; never create duplicates.
3. **For TEST diagrams: reference elements from the root package** — never clone.
4. **Always use the injected Test package for test/development diagrams** — never create diagrams in the root package during testing.
5. **Create all three diagram types** — Use Case, BPMN, and Sequence views are complementary.
6. **Verify the package exists** before creating elements (runtime resolution, no hardcoded IDs).
7. **Use consistent naming** — `UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]`.
8. **Place elements strategically** — actors on the left, system on the right; top-to-bottom for BPMN; horizontal lifelines for sequence.
9. **Use meaningful connector types** — Include, Extend, Association, Flow.
10. **Export the diagram image** for documentation.
11. **Verify programmatically after every change** — `ea_get_diagrams_information` and `ea_get_diagram_image`. If the EA UI shows a stale canvas, ask the user to reload the diagram in the EA UI (`ea_reload_diagrams` is not granted to this executor).
12. **Never substitute EA diagrams with a markdown spec** — an unreachable EA MCP is a STOP condition, not a fallback.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection timeout | Ensure EA is running with the model loaded; if it persists, STOP and check `.kilo/kilo.jsonc` |
| Element not appearing | Verify via `ea_get_diagrams_information`; if the model is correct but the canvas is stale, ask the user to reload the diagram in the EA UI |
| Connector not visible | Check element IDs are correct |
| Package not found | Use `ea_find_packages_by_name` with `exactMatch=true` (Test package) or `false` to broaden |
| Sequence messages not showing | Place lifelines on the diagram first, then add messages with the `order` parameter |
| Diagram created in the wrong package | Verify `owningPackageID` is the resolved Test package ID |

---

## Example: Complete Test Diagram Set

For a change request "UC_0001_01 — Sample Feature" (real names come from the project model and the document language from config):

```javascript
// 1. Resolve the test package
ea_find_packages_by_name name=<Test package from injected config> exactMatch=true
// Result: packageID = <resolved test package ID>

// 2. Find an existing actor from the root package
ea_find_elements_by_name name="<actor name from project model>" exactMatch=false
// Result: elementID = <element ID from ea_find_elements_by_name>

// 3. Create new UC elements in the test package
ea_create_or_update_elements elementInfo=[{
  "elementID": 0, "name": "Add Record", "type": "UseCase",
  "owningPackageID": <resolved test package ID>, "description": "Add new record"
}, {
  "elementID": 0, "name": "Edit Record", "type": "UseCase",
  "owningPackageID": <resolved test package ID>, "description": "Edit existing record"
}, {
  "elementID": 0, "name": "Delete Record", "type": "UseCase",
  "owningPackageID": <resolved test package ID>, "description": "Delete record"
}, {
  "elementID": 0, "name": "List Records", "type": "UseCase",
  "owningPackageID": <resolved test package ID>, "description": "Show list of records"
}]

// 4. Create the Use Case diagram
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0, "name": "UC_0001_01 — Sample Feature",
  "type": "UseCase", "owningPackageID": <resolved test package ID>
}

// 5. Place elements on the UC diagram
ea_place_elements_on_diagram diagramID=<uc_diagram_id> placements=[...]

// 6. Create connectors (Association + Include)
ea_create_or_update_connectors connectorInfo=[...]

// 7. Create the BPMN diagram
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0, "name": "BPMN_0001_01 — Record Process",
  "type": "Activity", "owningPackageID": <resolved test package ID>
}

// 8. Create the Sequence diagram
ea_create_or_update_diagram diagramInfo={
  "diagramID": 0, "name": "SEQ_0001_01 — Record Interaction",
  "type": "Sequence", "owningPackageID": <resolved test package ID>
}

// 9. Layout and verify all diagrams
ea_layout_connectors diagramID=<each_diagram_id>
ea_get_diagrams_information diagramID=[<all_diagram_ids>]
```

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4.1-flash*
