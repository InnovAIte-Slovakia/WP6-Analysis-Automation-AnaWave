# Quick Reference: Analyze Mermaid Diagram Files

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash**

---

## Diagram Source & Language (from config)

Existing Mermaid diagram files live in the folders from injected config "Where Things Are" (analysis folder, use-cases/CR folder, CHR work folder) plus any explicit paths from the invoking agent. **Label language = document language from config** (e.g. Slovak, German). Node IDs stay ASCII. See SKILL.md Step 0.

---

## File Discovery Patterns

| What you need | Command / Pattern |
|---------------|-------------------|
| Find diagram files in a folder | `glob **/*.md` (in each target folder) |
| Confirm a file contains a Mermaid block | `grep` for ` ```mermaid ` |
| Locate elements matching a CR term | `grep` for the term (document language) in node labels |
| Parse a block | `read` the file / `grep` with context |

---

## Mermaid Node & Edge Pattern Reference

### Use Case Diagram (`flowchart LR`)
| Construct | Syntax |
|-----------|--------|
| Actor (stadium) | `actor1(["Actor Name"])` |
| Use Case (circle) | `uc1(("Use Case Name"))` |
| Association | `actor1 --- uc1` |
| Include (mandatory) | `uc1 -.->\|"include"\| uc5` |
| Extend (optional) | `uc6 -.->\|"extend"\| uc1` |
| System boundary | `subgraph System["System name"]` ... `end` |

### BPMN Diagram (`flowchart TD`)
| Construct | Syntax |
|-----------|--------|
| Start / End event (stadium) | `start(["Start"])`, `fin(["End"])` — never node ID `end` |
| Task (rectangle) | `t1["Task name"]` |
| Gateway (diamond) | `g1{"Decision?"}` |
| Branch label | `g1 -->\|"Yes"\| t2` (document language) |

### Sequence Diagram (`sequenceDiagram`)
| Construct | Syntax |
|-----------|--------|
| Lifeline | `participant A as Actor` / `actor A as Actor` |
| Synchronous request | `A->>B: methodName()` |
| Asynchronous message | `A-->>B: event` |
| Return message | `B-->>A: return value` |
| Message order | top-to-bottom line order |

---

## Element Reference Convention

- **ElementID analog** = `filepath#nodeID`, e.g. `UC-042-diagram.md#uc1`
- **Diagram analog** = file path, e.g. `BPMN-042-process.md`
- Always reference elements as `filepath#nodeID` in reports and the implementation plan.

---

## Search Language

Search node labels in the **document language from config**. Grep with the CR term in that language (diacritics included). Keep node IDs ASCII when reporting.

---

## Impact Classification

| Impact | Description | Action Required |
|--------|-------------|-----------------|
| **Direct** | Element/node/edge is directly modified | Update the diagram file |
| **Indirect** | Element affected by changes to other elements | Review and possibly update |
| **None** | No impact identified | No action required |

---

## Element Registry Columns

| NodeID | Label | Type | Diagram file | Notes |
|--------|-------|------|--------------|-------|
| uc1 | Use Case Name | UseCase | `UC-042-diagram.md` | include → uc5 |

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
