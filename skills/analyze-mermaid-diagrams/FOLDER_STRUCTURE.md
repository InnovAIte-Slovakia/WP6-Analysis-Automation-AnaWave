# Folder Structure: analyze-mermaid-diagrams

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash**

---

## Directory Structure

```
skills/analyze-mermaid-diagrams/
├── SKILL.md              # Main skill definition
├── QUICK_REFERENCE.md    # Quick file-tool reference
├── EXAMPLES.md           # Detailed examples
├── FOLDER_INDEX.md       # Folder index and metadata
├── FOLDER_STRUCTURE.md   # This file
└── references/
    ├── memory.md         # Shared-memory protocol
    └── whoami.md         # Who Am I instructions
```

---

## File Purposes

### SKILL.md
**Main skill definition file**

Contains:
- Skill metadata (name, description)
- When to use this skill
- Role definition (file-based)
- Diagram source reference (config-driven)
- Mermaid element/connector mapping tables
- File Tools tables (glob/grep/read)
- 6-step instruction workflow
- Examples (3 scenarios)
- Style & Constraints
- Common Errors & Edge Cases
- Output format specification

**Purpose:** Primary reference for executing the skill

---

### QUICK_REFERENCE.md
**Condensed reference guide**

Contains:
- File discovery patterns
- Mermaid node/edge pattern reference (UC / BPMN / Sequence)
- `filepath#nodeID` reference convention
- Search-language note
- Impact classification table

**Purpose:** Quick lookup during skill execution

---

### EXAMPLES.md
**Detailed workflow examples**

Contains:
- Example 1: UC flowchart analysis
- Example 2: BPMN-style flowchart dependency tracing
- Example 3: Sequence diagram message-flow analysis
- Example 4: Cross-reference across UC → BPMN → SEQ files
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

### references/memory.md
**Shared-memory protocol**

Contains the skill-memory protocol (read/write/share, guard rails) used across skills workshops. See the protocol itself for details.

**Purpose:** Memory management during skill execution

---

### references/whoami.md
**Who Am I instructions**

Contains the instructions for constructing dynamic "Who Am I" responses from the currently loaded skill and memory.

**Purpose:** Identity/ability responses on request

---

## Usage Flow

```
1. ana-doc-guard (mandatory prerequisite)
         ↓
2. analyze-mermaid-diagrams/SKILL.md
   - Read main instructions
   - Use QUICK_REFERENCE.md for file-tool lookup
   - Reference EXAMPLES.md for complex cases
         ↓
3. Output: As-Is analysis report
   (Element Registry / Dependency Map / Gap Analysis / Implementation Plan)
         ↓
4. Next: create-diagrams-in-mermaid (updates) or propose-model-changes
```

---

## Maintenance

When updating this skill:
1. Update SKILL.md with new instructions
2. Update QUICK_REFERENCE.md with file-tool changes
3. Add new examples to EXAMPLES.md
4. Update FOLDER_INDEX.md with new files
5. Update this FOLDER_STRUCTURE.md
6. Keep the Mermaid mapping tables symmetric with `create-diagrams-in-mermaid`

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
