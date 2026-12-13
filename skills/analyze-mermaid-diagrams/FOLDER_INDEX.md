# Folder Index: analyze-mermaid-diagrams

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash**

---

## Skill Files

| File | Description |
|------|-------------|
| `SKILL.md` | Main skill definition and instructions |
| `QUICK_REFERENCE.md` | Condensed file-tool usage guide |
| `EXAMPLES.md` | Detailed workflow examples |

---

## Skill Purpose

This skill analyzes the existing Mermaid diagram files (`.md` files with ```` ```mermaid ```` fenced blocks) in the context of a change request (CR) to understand the current state of the system and its impact on proposed changes. It is the pipeline's **primary architecture-analysis skill** (Step 6).

---

## Files Overview

### SKILL.md (Main Skill)
- Purpose and when to use
- Role definition (file-based)
- Mermaid element/connector mapping tables
- File Tools (glob/grep/read)
- Step-by-step instructions (6 steps)
- Examples
- Common errors & edge cases
- Output format

### QUICK_REFERENCE.md
- File discovery patterns
- Mermaid node/edge pattern reference per diagram type
- `filepath#nodeID` reference convention
- Search-language note
- Impact classification

### EXAMPLES.md
- Example 1: UC flowchart analysis
- Example 2: BPMN-style flowchart dependency tracing
- Example 3: Sequence diagram message-flow analysis
- Example 4: Cross-reference across UC → BPMN → SEQ files
- Example 5: Gap Analysis for a New Feature
- Error Handling

---

## Related Skills

| Skill | Relationship |
|-------|--------------|
| `ana-doc-guard` | Must invoke before this skill |
| `create-diagrams-in-mermaid` | Diagram creation; the source of the Mermaid conventions this skill analyzes |
| `propose-model-changes` | Next step after analysis |

---

## Metadata

| Property | Value |
|----------|-------|
| Skill Name | analyze-mermaid-diagrams |
| Version | 1.1 |
| Tools | File tools (glob/grep/read) |

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
