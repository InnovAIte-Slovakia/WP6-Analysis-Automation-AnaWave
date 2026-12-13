# Folder Index: analyze-ea-model

**Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b**

---

## Skill Files

| File | Description |
|------|-------------|
| `SKILL.md` | Main skill definition and instructions |
| `QUICK_REFERENCE.md` | Condensed tool usage guide |
| `EXAMPLES.md` | Detailed workflow examples |
| `FOLDER_INDEX.md` | Folder index and metadata |
| `FOLDER_STRUCTURE.md` | Folder structure overview |

---

## Skill Purpose

This skill analyzes the existing Enterprise Architect (EA) model in the context of a change request (CR) to understand the current state of the system and its impact on proposed changes.

---

## Files Overview

### SKILL.md (Main Skill)
- Purpose and when to use
- Role definition
- MCP EA tools (Core + Additional)
- Step-by-step instructions (6 steps)
- Examples
- Output format

### QUICK_REFERENCE.md
- Tool quick reference tables
- Common search patterns
- ElementID vs GUID
- Status values
- Impact classification

### EXAMPLES.md
- Example 1: Business Process Elements (complete workflow)
- Example 2: Use Case Packages
- Example 3: Business Process Model
- Example 4: Cross-Reference Analysis
- Example 5: Gap Analysis for a New Feature
- Error Handling

---

## Related Skills

| Skill | Relationship |
|-------|--------------|
| `ana-doc-guard` | Must invoke before this skill |
| `analyze-mermaid-diagrams` | Mermaid counterpart — the default Step 6 path when EA Available: No |
| `propose-model-changes` | Next step after analysis (Step 8; EA apply path when EA Available: Yes) |

---

## Metadata

| Property | Value |
|----------|-------|
| Skill Name | analyze-ea-model |
| Version | 1.0 |
| MCP Tools | 12+ |

---

*Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b*
