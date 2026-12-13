# Folder Structure: analyze-ea-model

**Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b**

---

## Directory Structure

```
skills/analyze-ea-model/
├── SKILL.md              # Main skill definition
├── QUICK_REFERENCE.md    # Quick tool reference
├── EXAMPLES.md           # Detailed examples
├── FOLDER_INDEX.md       # Folder index and metadata
├── FOLDER_STRUCTURE.md   # This file
└── references/           # memory.md, whoami.md
```

---

## File Purposes

### SKILL.md
**Main skill definition file**

Contains:
- Skill metadata (name, description)
- When to use this skill
- Role definition and contextual knowledge
- MCP EA Tools tables (Core + Additional)
- 6-step instruction workflow
- Examples (3 scenarios)
- Style & Constraints
- Output format specification

**Purpose:** Primary reference for executing the skill

---

### QUICK_REFERENCE.md
**Condensed reference guide**

Contains:
- Tool tables (Finding, Getting, Diagram, Selection)
- Common search patterns with examples
- ElementID vs GUID explanation
- Status values reference
- Impact classification table

**Purpose:** Quick lookup during skill execution

---

### EXAMPLES.md
**Detailed workflow examples**

Contains:
- Example 1: Business Process Elements (full workflow)
- Example 2: Use Case Packages
- Example 3: Business Process Model
- Example 4: Cross-Reference Analysis
- Example 5: Gap Analysis for a New Feature
- Error handling guide

**Purpose:** Learning and reference for complex scenarios

---

### FOLDER_INDEX.md
**Folder index and metadata**

Contains:
- File listing
- Skill purpose summary
- Files overview
- Related skills
- Metadata

**Purpose:** Navigation and overview

---

## Usage Flow

```
1. ana-doc-guard (mandatory prerequisite)
         ↓
2. analyze-ea-model/SKILL.md
   - Read main instructions
   - Use QUICK_REFERENCE.md for tool lookup
   - Reference EXAMPLES.md for complex cases
         ↓
3. Output: Analysis report (Element Registry keyed by EA GUID)
         ↓
4. Next: propose-model-changes (Step 8 — EA apply path when EA Available: Yes)
```

---

## Maintenance

When updating this skill:
1. Update SKILL.md with new instructions
2. Update QUICK_REFERENCE.md with tool changes
3. Add new examples to EXAMPLES.md
4. Update FOLDER_INDEX.md with new files
5. Update this FOLDER_STRUCTURE.md

---

*Generated/modified by Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/qwen3.6-27b*
