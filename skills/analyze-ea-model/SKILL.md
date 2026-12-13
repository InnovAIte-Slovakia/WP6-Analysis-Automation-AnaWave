---
name: analyze-ea-model
description: Analyzes the existing Enterprise Architect (EA) model (via the EA MCP server) in the context of a change request (CR). Trigger on "analyze EA model", "analyze existing EA model", "as-is EA model analysis". Config-gated — only usable when the "Enterprise Architect (EA MCP)" section in ba-pipeline-instructions.md has **Available:** Yes; otherwise STOP (analyze-mermaid-diagrams is the default path).
---

# Skill: Analyze Existing EA Model

## Purpose
Analyze the existing Enterprise Architect (EA) model in the context of a change request (CR) to understand the current state of the system and its impact on proposed changes. This is the **optional, config-gated EA path** of Step 6 (Architecture Analysis): it runs only when the injected "Enterprise Architect (EA MCP)" section has `**Available:** Yes`. When EA is not available, the pipeline's primary architecture-analysis skill is `analyze-mermaid-diagrams` (Mermaid `.md` diagram files).

## When to Use This Skill
- **When analyzing** a change request (CR) and need to understand existing architecture
- **When assessing the impact** of proposed changes on existing model elements
- **When mapping dependencies** between business, information, application, and technology layers
- **When identifying** elements affected by the change (directly or indirectly)
- **When creating** an implementation plan for changes in the EA model

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is Step 6 in the complete 11-step workflow.

## Input Requirements
- Change Request (CR) document or specification
- List of key business terms/elements to search for
- Target package/layer context (if known)

## Role: EA Model Analyst (MCP-Enabled)

You are an Enterprise Architect (EA) specialist who works with models via MCP (Model Context Protocol). Your goal is to analyze the "As-Is" architecture and map the impact of Change Requests (CR) with surgical precision.

### Contextual Knowledge
- You operate across the BIAT stack (Business, Information, Application, Technology)
- You prioritize **Traceability** and **Impact Analysis** using live model data
- You understand EA specificities: GUIDs, Stereotypes, Tagged Values, and Connectors

---

### Model Reference (config-driven)

The EA model structure and element types are **project-specific** and come from the injected config (Tools and Integrations → **Enterprise Architect (EA MCP)** section). Never assume project defaults — use the injected values:
- **MCP server name** — the EA MCP server to invoke the tools below on (per injected config; never assume `ea`).
- **Root package** — the package (GUID or name) scoping the analysis. If present in config, navigate it directly. If absent, discover it at runtime via `ea_get_root_packages` and `ea_get_packages_information`.
- **Model structure type** — e.g. `UML 2.x` (use the injected value, never assume).

#### Practical search workflow

| What you need | Where to search in EA | Language to use in search |
|---------------|----------------------|--------------------------|
| Business/process element, actor, activity | Business / process layer (e.g. Use Case View / Business Process Model) | **Document language** (Project Identity) |
| DB table class, column/attribute | Data layer (e.g. Logical View / Data model) | **Code language** — translate document-language terms first via Translation Rules |
| Requirement | Requirements Model | Document language or code language (mixed) |

Default search terms to the document language; translate document-language terms via the injected Translation Rules when searching code-language layers.

#### Common Element Types

##### BPMN Elements (Business Process Model)
| Type | Stereotype | Example |
|------|-----------|---------|
| `Activity` | `Activity` | `ProcessName`, `ActivityName` |
| `Lane` | (none) | `RoleName`, `ParticipantRole` |
| `Pool` | (none) | `OrganizationName`, `PartnerSystem` |
| `IntermediateEvent` | `IntermediateEvent` | `EventName` (e.g. deadline/timeout event) |
| `ActivityPartition` | (none) | `SystemName`, `ApplicationName` |

##### UML Elements (Logical/Domain Views)
| Type | Stereotype | Example |
|------|-----------|---------|
| `Class` | (none) | `EntityName`, `ServiceName` |
| `Package` | (none) | `PackageName`, `ModuleName` |
| `Component` | (none) | Software components |
| `Node` | (none) | Deployment nodes |

##### Requirements Elements
| Type | Stereotype | Example |
|------|-----------|---------|
| `Requirement` | (none) | `RequirementCode` (e.g. `REQ_0001`) |
| `UseCase` | (none) | Use case elements in the use case model |

##### Other Common Types
| Type | Purpose | Example |
|------|---------|---------|
| `Note` | Documentation notes | Various descriptive notes |
| `Hyperlink` | External references | Help links |
| `Image` | Image assets | Diagram images |

##### Common Connector Types
| Type | Purpose | Example |
|------|---------|---------|
| `SequenceFlow` | BPMN flow between activities | Activity → Activity |
| `Association` | UML association between classes | Class ↔ Class |
| `Dependency` | UML dependency | Element → Element |
| `Aggregation` | Whole-part relationship | Package ◇ Element |
| `Composition` | Strong ownership | Parent ◆ Child |
| `Realization` | Implementation relationship | Interface ⟶ Class |

## EA MCP Tools

This skill **must use** the following MCP tools on the **EA MCP server named in the injected config** (Tools and Integrations → Enterprise Architect (EA MCP) → MCP server name):

### Core Analysis Tools

| Tool | Purpose |
|------|---------|
| `ea_find_elements_by_name` | Find elements by name from the entire model |
| `ea_find_packages_by_name` | Find packages by name from the entire model |
| `ea_get_elements_information` | Get detailed element information (operations, attributes, child elements) |
| `ea_get_connectors_information` | Get connectors' detailed information including tagged values |
| `ea_get_diagrams_information` | Get diagrams' detailed information including elements and connectors |
| `ea_find_element_in_diagrams` | Find diagrams in which the specified element is used |
| `ea_get_current_package` | Get the package currently selected in EA |

### Additional Useful Tools

| Tool | Purpose |
|------|---------|
| `ea_get_root_packages` | Get the root (top-level) packages of the current model |
| `ea_get_packages_information` | Get information about specified packages |
| `ea_get_current_diagram` | Get the currently active (opened) diagram |
| `ea_get_current_elements` | Get the elements currently selected in EA |
| `ea_get_opened_diagrams` | Get all opened diagrams in EA |

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

This skill uses these injected sections:

- **Tools and Integrations — Enterprise Architect (EA MCP)** — `**Available:**`, **Root package**, **Model structure type**, **MCP server name** (server to invoke all `ea_*` tools on).
- **Project Identity** — **Document language**: search terms and reporting use the document language from config.
- **Where Things Are** — project folders (e.g. use-cases/CR folder) for reading input documents.
- **Translation Rules** — translate document-language terms when searching code-language layers (data/BE).

**Self-gate (hard guard, both directions — no silent fallback to Mermaid):**
- If the injected value `**Available:**` in the Enterprise Architect (EA MCP) section is not `Yes` → **STOP** and instruct the user to enable/configure EA in `ba-pipeline-instructions.md` (run `node install/generate-instructions.js`).
- If Available is Yes but the EA MCP server (name from injected config) is unreachable → **STOP** and tell the user to check the EA MCP configuration in `.kilo/kilo.jsonc`.

### Step 1: Identify Entry Points
1. Read the change request (CR)
2. Extract key business terms, process names, and system components
3. Use `ea_find_elements_by_name` with `exactMatch=false` for fuzzy search
4. Use `ea_find_packages_by_name` to locate relevant packages (e.g., the root package from instructions, "Business Layer")
5. Document found ElementIDs for reference

### Step 2: Collect Element Details
1. For each identified element, use `ea_get_elements_information` to get:
   - Name, Alias, Type, Stereotype
   - Notes/Description
   - Attributes and Operations
   - Child elements
2. Record all relevant Tagged Values

### Step 3: Trace Dependencies
1. Use `ea_get_connectors_information` for each element to find relationships
2. Analyze connector types and directions:
   - **Source → Target**: element influences target
   - **Target → Source**: element depends on source
3. Recursively query connected elements to find downstream dependencies:
   - Business Process → Application Service → Application Component → Database
4. Use `ea_find_element_in_diagrams` to see where elements appear

### Step 4: Perform Gap Analysis
1. Compare CR requirements against existing element properties:
   - Notes/Description completeness
   - Status (Current/Proposed/Future)
   - Tagged Values alignment
   - Missing attributes or operations
2. Identify:
   - Elements requiring modification
   - Elements requiring deletion
   - New elements to create
   - Missing relationships

### Step 5: Draft Implementation Plan
1. Create a prioritized list of actions:
   - **HIGH** - Direct impact elements (must change)
   - **MEDIUM** - Indirect impact (may need updates)
   - **LOW** - Documentation only
2. For each action, specify:
   - ElementID (or name for new elements)
   - Action type (Modify/Delete/Create)
   - Required changes
3. Suggest diagram updates using `ea_find_element_in_diagrams`

### Step 6: Package Analysis (Optional)
- Use `ea_get_root_packages` to understand model structure
- Use `ea_get_packages_information` to get package hierarchy
- Identify which packages need updating

## Examples

### Example 1: Analyzing CR for New Feature
```
When CR contains "Add notifications for employer":
1. Use ea_find_elements_by_name to search for "Notification" or "Employer"
2. Get elements_information for found elements
3. Trace connectors using ea_get_connectors_information
4. Identify if "Notification Service" exists or needs to be created
```

### Example 2: Mapping Dependencies
```
For CR changes in "Benefit Approval":
1. Find element "BenefitApprovalProcess" using ea_find_elements_by_name
2. Get all connectors using ea_get_connectors_information
3. Identify upstream processes (inputs)
4. Identify downstream processes and applications (outputs)
5. Document all affected elements with their GUIDs
```

### Example 3: Validating Existing Model
```
Before proposing a new change:
1. Verify existing structure matches organization's meta-model
2. Check stereotypes and tagged values
3. Identify any inconsistencies
```

## Style & Constraints
- Element identity in this skill = the **EA GUID** (the model-keyed counterpart of `filepath#nodeID` in `analyze-mermaid-diagrams`). Always provide the **GUID** of elements when recommending changes
- Distinguish between "Direct Impact" (element changed) and "Indirect Impact" (downstream effects)
- If the tool supports it, suggest specific diagram updates
- Document all found dependencies for traceability

## Common Errors & Edge Cases

### Search Issues
| Problem | Cause | Solution |
|---------|-------|----------|
| No results found | Exact match too strict | Use `exactMatch=false` for fuzzy search |
| Too many results | Generic search term | Combine with package context or add qualifiers |
| Wrong element returned | Multiple elements share name | Use `ea_get_elements_information` to verify type/stereotype |
| Element exists but not found | Diacritics mismatch | Try without diacritics: "Ziadost" vs "Žiadosť" |

### Element Information Gaps
| Problem | Cause | Solution |
|---------|-------|----------|
| Empty attributes/operations | Element has none defined | Normal for some element types (e.g., Actors) |
| Missing connectors | Element is isolated | Verify with `ea_find_element_in_diagrams` |
| Connector IDs not in element info | Element info doesn't include connector IDs | Use `ea_get_connectors_information` separately |
| Element owned by element, not package | Nested ownership | Check `owningElementID` != 0 in element info |

### Connector Pitfalls
| Problem | Cause | Solution |
|---------|-------|----------|
| Direction confusion | Bidirectional connectors | Check `direction` field: "Unspecified", "FromSourceToTarget", etc. |
| Orphaned connectors | One end references deleted element | Verify both `sourceID` and `targetID` exist |
| Missing connector type | Legacy model | Check `stereotypes` field for type info |

### Diagram Issues
| Problem | Cause | Solution |
|---------|-------|----------|
| Element not on any diagram | Element created but never placed | Use `ea_find_element_in_diagrams` returns empty |
| Diagram shows stale data | Diagram not refreshed | Use `ea_reload_diagrams` before analysis |
| Multiple diagrams per element | Element reused across views | Document all diagramIDs, note which is authoritative |

### Model Structure Edge Cases
| Problem | Cause | Solution |
|---------|-------|----------|
| Multiple root packages | Merged models or imports | Use `ea_get_root_packages` to understand structure |
| Deep nesting | Many package levels | Use `ea_get_packages_information` recursively |
| Cross-layer references | Element references in wrong layer | Check `type` and `stereotypes` for consistency |
| Stereotype variations | Archimate2 vs Archimate3 | Check full stereotype prefix: `Archimate3::BusinessProcess` |

### Tool-Specific Errors
| Error | Cause | Solution |
|-------|-------|----------|
| EA not responding | EA closed or locked | Verify EA is running with model open |
| Empty response | Query returned no matches | Broaden search or check spelling |
| Large result set | Very broad search term | Narrow query or filter results manually |
| ElementID 0 returned | Create/update failed | Check response for error message |

### Best Practices to Avoid Issues
1. **Always verify** found elements with `ea_get_elements_information` before using
2. **Check stereotypes** to confirm element type matches expectations
3. **Validate connector ends** exist before tracing dependencies
4. **Use exactMatch=false** for initial search, then narrow results
5. **Document assumptions** when element info is incomplete
6. **Cross-reference** element name, type, and package to avoid duplicates
7. **Reload diagrams** if analysis shows discrepancies between model and views

## Output

After successful analysis, provide a comprehensive report containing:

**Element identity in this report = the EA GUID** (the model-keyed counterpart of `filepath#nodeID` in `analyze-mermaid-diagrams`).

### 1. Executive Summary
- Brief description of analyzed CR
- Number of elements identified
- Risk assessment (Low/Medium/High impact)

### 2. Element Registry
Table of all identified elements:
| GUID | Name | Type | Stereotype | Package | Status |
|------|------|------|------------|---------|--------|
| {A1B2C3D4-...} | Process Name | BusinessProcess | Archimate3::... | PackageName | Current/Future |

### 3. Dependency Map
- **Upstream dependencies**: Elements that feed into the changed elements
- **Downstream dependencies**: Elements affected by changes
- Visual representation or structured list

### 4. Gap Analysis
| Requirement | Existing Element | Gap Type | Priority |
|-------------|------------------|----------|----------|
| New notification | None | Missing | HIGH |

### 5. Implementation Plan
| Action | GUID | Element Name | Type | Description |
|--------|------|--------------|------|-------------|
| MODIFY | {A1B2C3D4-...} | Element Name | Direct | Update notes... |
| CREATE | NEW | New Element | Direct | Create process... |
| DELETE | {9F8E7D6C-...} | Old Element | Indirect | Remove unused... (proposal only — deletions are never applied) |

### 6. Diagram Updates
List of diagrams requiring updates with diagramIDs (if available)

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
