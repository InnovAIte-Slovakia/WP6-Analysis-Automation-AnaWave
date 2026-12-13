# Examples: Analyze Mermaid Diagram Files

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash**

---

## Example 1: Finding/Analyzing Elements in a UC Flowchart

### Scenario
Change Request: "Modify the claim settlement use case" — labels shown here are generic placeholders; use the actual names from the CR in the document language from config.

### Analysis Workflow

#### Step 1: Find the UC Diagram File
```bash
# Glob the target folder for UC diagram files (file naming pattern from config)
glob "**/UC-*.md"
# → UC-042-diagram.md
```

#### Step 2: Confirm the Mermaid Block and Parse
```bash
# Confirm the file contains a mermaid block
grep "```mermaid" UC-042-diagram.md
# read the fenced block
```

#### Step 3: Build the Element Registry
```
Parsed from UC-042-diagram.md (flowchart LR):
- actor1(["Clerk"])        → Actor, primary
- uc1(("Settle Claim"))    → UseCase
- uc5(("Validate Claim"))  → UseCase
- uc1 -.->|"include"| uc5  → Include (mandatory)
- actor1 --- uc1           → Association
```
References: `UC-042-diagram.md#uc1`, `UC-042-diagram.md#actor1`

---

## Example 2: Tracing Dependencies in a BPMN-Style Flowchart

### Scenario
CR changes the "Benefit Approval" process (BPMN-style `flowchart TD` with gateways and branch labels).

### Workflow

#### Step 1: Find the BPMN File
```bash
glob "**/BPMN-*.md"
# → BPMN-042-process.md
```

#### Step 2: Parse the Flow
```
Parsed from BPMN-042-process.md (flowchart TD):
- start(["Start"]) → t1["List benefits"]
- t1 --> g1{"At least one benefit?"}
- g1 -->|"No"| t2["Add benefit"]
- g1 -->|"Yes"| t3["Approve benefit"]
- t3 --> fin(["End"])
```

#### Step 3: Trace Upstream / Downstream
- Upstream of `t3`: `t1`, `g1`
- Downstream of `t3`: `fin(["End"])`
- Branch label on `g1` decides the path — `t2` (No) vs `t3` (Yes)

References: `BPMN-042-process.md#t3`, `BPMN-042-process.md#g1`

---

## Example 3: Sequence Diagram Message-Flow Analysis

### Scenario
CR changes the interaction between UI and service for benefit approval.

### Workflow

#### Step 1: Find the SEQ File
```bash
glob "**/SEQ-*.md"
# → SEQ-042-interaction.md
```

#### Step 2: Parse Messages
```
Parsed from SEQ-042-interaction.md (sequenceDiagram):
- A->>UI: openList()          sync request
- UI->>SVC: listBenefits()    sync request
- SVC-->>UI: benefit list     return message
- UI-->>A: show benefits      return message
- A->>UI: approve()           sync request
- UI-->>A: approval message   return message
```

#### Step 3: Trace Message Dependencies
- `UI->>SVC: listBenefits()` is upstream of `SVC-->>UI: benefit list`
- `A->>UI: approve()` is upstream of `UI-->>A: approval message`

References: `SEQ-042-interaction.md#UI`, `SEQ-042-interaction.md#SVC`

---

## Example 4: Cross-Reference Across UC → BPMN → SEQ Files

### Scenario
Trace the same business element across all three diagram types.

### Workflow

```bash
# 1. Find the use case in the UC diagram
grep "Approve benefit" UC-042-diagram.md
# → uc3(("Approve Benefit"))

# 2. Find the task in the BPMN process
grep "Approve benefit" BPMN-042-process.md
# → t3["Approve benefit"]

# 3. Find the interaction in the SEQ diagram
grep "approve" SEQ-042-interaction.md
# → A->>UI: approve()
```

Conclusion: "Approve benefit" appears as `uc3` (UC file), `t3` (BPMN file), and the `approve()` message (SEQ file). Cross-reference these in the Element Registry; note if labels drift across files.

---

## Example 5: Gap Analysis for a New Feature

### Scenario
Change Request: "Add notifications for employer" — determine whether notification functionality already exists.

### Workflow

```bash
# 1. Search for existing notification nodes (document language)
grep -i "notifik" UC-*.md BPMN-*.md SEQ-*.md
# → none → gap confirmed

# 2. Check for related employer/role elements
grep -i "zamestnávateľ" UC-*.md
# → actor1(["Zamestnávateľ"]) → Actor present

# 3. Conclusion: new notification use case/task/message nodes required;
#    the employer actor already exists and is reused
```

---

## Error Handling

### Common Issues

| Error | Cause | Solution |
|-------|-------|----------|
| No diagram files found | As-Is Mermaid files sparse/absent | Report the gap and return an empty registry; proceed so downstream steps can work from code/DB impact |
| File has no mermaid block | Not a diagram file | Skip or flag; confirm with `grep "```mermaid"` |
| Node not found | Wrong label/diacritics mismatch | Try without diacritics; search in the document language from config |
| `end` used as node ID | Reserved word | Flag; expect `fin`/`e1` per convention |
| Unquoted labels with `( ) : ,` | Parse misread | Treat label carefully; note in the registry |
| Mixed diagram types in one block | Violates convention | Flag; analyze the dominant type or split |
| Same element named differently across files | Cross-file drift | Cross-reference by label; note both references |

### General Guidance
- **Target folders and label language** come from injected config ("Where Things Are", "Project Identity"). If absent, STOP per the fallback in `config-injection.md`.
- **Types are inferred from node shape** — use the mapping table in SKILL.md; confirm with the full file parse.
- **`filepath#nodeID`** is the stable element reference — always use it for traceability.
- **Branch labels** (`\|"Yes"\|`) carry decision semantics — do not drop them.
- **`%%` lines** are comments — ignore them.

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
