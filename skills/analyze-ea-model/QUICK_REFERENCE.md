# Quick Reference: Analyze EA Model

**Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b**

---

## Model Structure & Naming Language (from config)

Model structure and root package come from the injected config (Tools and Integrations → Enterprise Architect (EA MCP)) — see SKILL.md Step 0. If the root package is not defined in config, discover it at runtime via `ea_get_root_packages` / `ea_get_packages_information`. Search in the document language from config (translate document-language terms via Translation Rules when searching code-language layers). Never assume project defaults. Invoke all tools on the EA MCP server named in the injected config.

---

## Tool Quick Reference

### Finding Elements & Packages

| Tool | Description | Example |
|------|-------------|---------|
| `ea_find_elements_by_name` | Find elements by name | `ea_find_elements_by_name name="<TermName>" exactMatch=false` |
| `ea_find_packages_by_name` | Find packages by name | `ea_find_packages_by_name name="<root package from config>" exactMatch=true` |
| `ea_get_root_packages` | Get top-level packages | `ea_get_root_packages` |

### Getting Information

| Tool | Description | Example |
|------|-------------|---------|
| `ea_get_elements_information` | Get element details | `ea_get_elements_information elementID=[12345]` |
| `ea_get_connectors_information` | Get connector details | `ea_get_connectors_information connectorID=[67890]` |
| `ea_get_diagrams_information` | Get diagram details | `ea_get_diagrams_information diagramIDs=[111]` |
| `ea_get_packages_information` | Get package details | `ea_get_packages_information packageID=[999]` |

### Diagram Analysis

| Tool | Description | Example |
|------|-------------|---------|
| `ea_find_element_in_diagrams` | Find diagrams with element | `ea_find_element_in_diagrams elementID=12345` |
| `ea_get_current_diagram` | Get active diagram | `ea_get_current_diagram` |
| `ea_get_opened_diagrams` | Get all opened diagrams | `ea_get_opened_diagrams` |

### Current Selection

| Tool | Description | Example |
|------|-------------|---------|
| `ea_get_current_package` | Get selected package | `ea_get_current_package` |
| `ea_get_current_elements` | Get selected elements | `ea_get_current_elements` |
| `ea_get_current_connector` | Get selected connector | `ea_get_current_connector` |

---

## Common Search Patterns

Use the document language from config (translate via Translation Rules for code-language layers) when searching.

### Find Business/Process Elements
```javascript
// Find by business terms from the CR/UC documents (in the document language)
ea_find_elements_by_name name="<business term from CR>" exactMatch=false

// Find process activities
ea_find_elements_by_name name="<ProcessName>" exactMatch=false
// Filter results by type: "Activity"

// Find lanes (roles)
ea_find_elements_by_name name="<RoleName>" exactMatch=false
// Filter results by type: "Lane"
```

### Find by Package
```javascript
// Find use case / module packages
ea_find_packages_by_name name="<PackageName>" exactMatch=true

// Find process package
ea_find_packages_by_name name="<ProcessPackageName>" exactMatch=true

// Find requirements
ea_find_packages_by_name name="Requirements Model" exactMatch=true
```

### Find by Element Type
```javascript
// Find requirements
ea_find_elements_by_name name="<RequirementCode>" exactMatch=true
// Filter results by type: "Requirement"

// Find classes in the data/logical model
ea_find_elements_by_name name="<EntityName>" exactMatch=false
// Filter results by type: "Class"
```

### Trace Dependency Chain
```javascript
// 1. Find element
ea_find_elements_by_name name="<ElementName>" exactMatch=false

// 2. Get connectors (note returned ElementID)
ea_get_connectors_information connectorID=[ID]

// 3. Get downstream element details
ea_get_elements_information elementID=[ downstream_ID ]

// 4. Find diagrams containing element
ea_find_element_in_diagrams elementID=[ID]
```

---

## GUID vs ElementID

- **GUID**: Global unique string (e.g., `{A1B2C3D4-...}`) - the canonical element identity for analysis and reporting (the model-keyed counterpart of `filepath#nodeID` in `analyze-mermaid-diagrams`)
- **ElementID**: Internal numeric ID (e.g., `12345`) - used by EA MCP tools

Both can be used to reference elements. Report identity as the **EA GUID**; use the ElementID when a specific MCP tool call requires it.

---

## Common Element Types

Element names are project-specific — the examples below are generic placeholders.

### BPMN Elements
| Type | Example |
|------|---------|
| `Activity` | `ProcessName` |
| `Lane` | `RoleName` |
| `Pool` | `OrganizationName` |
| `IntermediateEvent` | `EventName` |
| `ActivityPartition` | `SystemName` |

### UML Elements
| Type | Example |
|------|---------|
| `Class` | `EntityName`, `ServiceName` |
| `Package` | `PackageName`, `ModuleName` |
| `Requirement` | `RequirementCode` |
| `UseCase` | Use case elements |

### Common Tagged Values
| Tag | Values |
|-----|--------|
| `BPMNVersion` | "1.1", "2.0" |
| `ActivityType` | "Task", "SubProcess", "None" |
| `Implementation` | "Unspecified", "Service", "Java" |
| `CatchOrThrow` | "Catch", "Throw" |
| `Trigger` | "Timer", "Message", "Signal" |

> Tagged values and stereotypes are project-specific — verify actual tags on elements via `ea_get_elements_information`.

---

## Impact Classification

| Impact | Description | Action Required |
|--------|-------------|-----------------|
| **Direct** | Element is directly modified | Update element properties |
| **Indirect** | Element affected by changes to other elements | Review and possibly update |
| **None** | No impact identified | No action required |

---

*Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b*
