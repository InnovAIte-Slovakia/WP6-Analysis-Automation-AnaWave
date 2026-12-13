# Examples: Analyze EA Model

**Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b**

---

## Example 1: Analyzing Business Process Elements

### Scenario
Change Request: "Modify the claim settlement process" — names shown here are generic placeholders; use the actual names from the CR and the document language from config.

### Analysis Workflow

#### Step 1: Find Process Elements
```javascript
// Search for the process activity (use the document language from config; translate via Translation Rules for code-language layers)
ea_find_elements_by_name name="<ProcessName>" exactMatch=false

// Expected response:
// [
//   { elementID: 42, name: "ProcessName", type: "Activity", stereotypes: "Activity" },
//   { elementID: 19, name: "RoleName", type: "Lane" }
// ]
```

#### Step 2: Get Element Details
```javascript
// Get details for the activity
ea_get_elements_information elementID=[42]

// Response shows:
// - Type: Activity
// - Stereotype: Activity
// - Tagged Values: { ActivityType: "Task", BPMNVersion: "1.1", Implementation: "Unspecified" }
// - Connectors: [SequenceFlow to element 81, SequenceFlow from element 44]
// - Owned elements: [IntermediateEvent "EventName"]
```

#### Step 3: Trace Process Flows
```javascript
// Get SequenceFlow connectors
ea_get_connectors_information connectorID=[22, 23]

// Response shows:
// 22: SequenceFlow "ProcessName" → "NextStep" (direction: from source to target)
// 23: SequenceFlow "InputStep" → "ProcessName"
```

#### Step 4: Find Diagrams
```javascript
// Find which process diagrams contain this activity
ea_find_element_in_diagrams elementID=42

// Expected response:
// [
//   { diagramID: 4, name: "ProcessName", type: "BPMN2.0::Business Process" }
// ]
```

---

## Example 2: Analyzing Use Case Packages

### Scenario
Find and analyze the use case structure in a module (e.g., the benefits module).

### Workflow

```javascript
// 1. Find the module package
ea_find_packages_by_name name="<PackageName>" exactMatch=true

// Response: packageID: 62

// 2. Get package details
ea_get_packages_information packageID=[62]

// Response shows:
// - Description: "Module description from the model"
// - Sub-packages: Registration, Settlement, Review, etc.
// - Contains detailed description of business functions handled by the module
```

---

## Example 3: Analyzing the Business Process Model

### Scenario
Understand the full process structure before adding a new process.

### Workflow

```javascript
// 1. Find the process package
ea_find_packages_by_name name="<ProcessPackageName>" exactMatch=true

// Response: packageID: 67

// 2. Get package info (includes diagrams and elements)
ea_get_packages_information packageID=[67]

// Response shows:
// Owned diagrams:
//   - diagramID: 1, "ProcessDiagram1" (BPMN1.1::BPMN)
//   - diagramID: 2, "ProcessDiagram2" (BPMN2.0::Business Process)

// Owned elements:
//   - Lanes: "RoleName1", "RoleName2"
//   - Pools: "OrganizationName1", "OrganizationName2"
//   - ActivityPartitions: "SystemName1", "SystemName2"
//   - IntermediateEvents: Various timer events
```

---

## Example 4: Cross-Reference Analysis

### Scenario
Trace from Requirements → Process → Logical/Data Model (translate document-language terms to the code language per Translation Rules).

```javascript
// 1. Find requirements
ea_find_elements_by_name name="<RequirementCode>" exactMatch=true
// Response: elementID: 354, type: Requirement

// 2. Find related process activities
ea_find_elements_by_name name="<ProcessTerm>" exactMatch=false
// Response: Activities that implement the requirement

// 3. Find related classes in the logical/data model
ea_find_elements_by_name name="<EntityName>" exactMatch=false
// Response: elementID: 835, type: Class, name: "EntityName"

// 4. Get diagram info for visualization
ea_get_diagrams_information diagramIDs=[139, 167]
```

---

## Example 5: Gap Analysis for a New Feature

### Scenario
Change Request: "Add notifications for employer" — determine whether the notification functionality already exists.

### Workflow

```javascript
// 1. Search for existing notification elements (document language from config)
ea_find_elements_by_name name="Notification" exactMatch=false
// Response: none → gap confirmed

// 2. Check for related employer/role elements
ea_find_elements_by_name name="Employer" exactMatch=false
// Response: elementID: 210, type: Lane

// 3. Verify no hidden dependencies
ea_find_element_in_diagrams elementID=210
// Response: diagramIDs showing where the employer role appears

// 4. Conclusion: new "Notification Service" element + connectors required; existing employer lane reused
```

---

## Error Handling

### Common Issues

| Error | Cause | Solution |
|-------|-------|----------|
| Element not found | Wrong name or diacritics mismatch | Try without diacritics: "Ziadost" vs "Žiadosť"; check the document language from config (translate via Translation Rules for code-language layers) |
| Empty connectors array | Element has no SequenceFlows | Check if it's a Pool/Lane (containers, not flow elements) |
| Package not found | Wrong package name | Use `ea_get_root_packages` then navigate the hierarchy |
| Too many results | Generic search term | Filter by type or package context from response |

### General Guidance
- **Model structure, root package and MCP server name** come from the injected config (Tools and Integrations → Enterprise Architect (EA MCP)). If the root package is absent, discover structure at runtime via `ea_get_root_packages` / `ea_get_packages_information` and default search terms to the document language.
- **Process elements** (Lanes/Pools) are containers, not flow elements — they don't have SequenceFlows.
- **Diacritics** may be used in element names — search with `exactMatch=false`.
- **Package hierarchy** can be deep — use `ea_get_packages_information` to find sub-packages.
- **Verify matches** with `ea_get_elements_information` (check type/stereotype) before using an element in the analysis.

---

*Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b*
