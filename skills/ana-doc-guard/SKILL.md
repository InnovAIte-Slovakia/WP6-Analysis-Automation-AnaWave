---
name: ana-doc-guard
description: ANY documentation related task MUST use this skill as basic workflow
---

Goal is to help the user with their TASK involving writing, reading, updating, and reviewing documentation for the project.

This documentation is organized in root project folders defined in the project instructions file.

**This skill MUST be invoked and followed for ANY documentation-related task. Do NOT treat documentation tasks as generic search or information retrieval tasks.**

Ultimate goal of running the task with this skill is to identify the correct location, style, and required content based on the user task, and then perform the user task.

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

---

### Step 1: IDENTIFY TASK PARAMETERS (MANDATORY - ALWAYS SECOND)

Before performing any action, you MUST explicitly identify and display:

1. **TASK** - What is the user asking me to do? (e.g., "create use case", "document decision", "update vocabulary")
2. **TOPIC** - What is the subject matter? (e.g., "use case UC-042", "decision template", "business terminology")
3. **TARGET_FOLDER(s)** - Which root folder(s) are relevant? Use the Quick Reference below (or "Where Things Are" from instructions file)
4. **CROSS_REFERENCES** - What other folders relate to this task?

**Display this analysis to the user in a clear format before proceeding.**

Use the **Quick Reference** tables below to map user request to folders. The skill ships no per-project `FOLDER_INDEX.md` — for the authoritative folder paths, read the **Where Things Are** section of `ba-pipeline-instructions.md` (config); it is the single source of truth for folder locations, templates, and naming conventions.

If `ba-pipeline-instructions.md` exists, the folder paths in the instructions file govern; use them instead of the placeholders in the Quick Reference.

### Step 2: UNDERSTAND DOCUMENTATION STRUCTURE (MANDATORY - ALWAYS THIRD)

Based on identified TARGET_FOLDER(s), you MUST:

1. Review the TARGET_FOLDER structure to understand:

   - Documentation format and structure
   - Level of detail expected
   - Existing content and gaps
   - Naming conventions and style
2. Read any existing files in TARGET_FOLDER to understand:

   - What is already documented
   - What is missing
   - Current state of documentation
3. You MUST summarize TASK PARAMETERS and tell the user WHERE and WHAT you plan to do. The HOW is not important now; it is the subject of the next step.

**Do NOT skip this step. This ensures consistency and prevents duplicating or contradicting existing documentation.**

### Step 3: PERFORM THE TASK (MANDATORY - ALWAYS FOURTH)

Execute the user's TASK following the rules and structure learned in Steps 0-2.

### Step 4: SUMMARIZE AND VERIFY (MANDATORY - ALWAYS FIFTH)

When the task is complete or when the user asks:

1. Summarize what was done
2. Verify it aligns with the documentation structure
3. Confirm that all cross-references are properly documented
4. List any follow-up actions needed

---

## 🚨 ANTI-PATTERNS TO AVOID

**These mistakes caused the initial failure. NEVER do these:**

1. ❌ **Treating documentation tasks as generic search** - Do NOT use simple keyword search without skill methodology
2. ❌ **Skipping Step 0 (READ INSTRUCTIONS)** - Do NOT proceed without reading the project instructions file first
3. ❌ **Skipping Step 1 (IDENTIFY)** - Do NOT proceed without explicitly identifying TASK, TOPIC, TARGET_FOLDER
4. ❌ **Skipping Step 2 (UNDERSTAND)** - Do NOT assume documentation structure; always review existing files first
5. ❌ **Missing cross-references** - Do NOT ignore related folders; check Folder Relationships section
6. ❌ **Incomplete searches** - Do NOT search only one folder when multiple folders are relevant
7. ❌ **Ignoring existing documentation** - Do NOT create duplicate documentation; check what exists first

---

## ✅ CORRECT WORKFLOW EXAMPLE

**User Request**: "Create a new use case for citizen request processing"

**Step 0 - READ INSTRUCTIONS:**

- Read `ba-pipeline-instructions.md`
- Note: project name, document language, use case folder, template path, naming convention, UC list file

**Step 1 - IDENTIFY (Display this):**

```
TASK: Create a new use case for citizen request processing
TOPIC: Use case documentation, citizen interaction, request workflow
TARGET_FOLDERS:
  - Primary: [use case folder from instructions file]
  - Secondary: [analysis folder from instructions file]
  - Related: [decision folder from instructions file]
CROSS_REFERENCES: Business vocabulary, existing use cases, decision templates
```

**Step 2 - UNDERSTAND:**

- Check UC list file (from instructions) for existing UCs and next ID
- Review UC template (from instructions) for template structure
- Check business vocabulary file (from instructions) for terminology
- Understand naming convention (from instructions)

**Step 3 - PERFORM:**

- Create new UC document using template
- Follow active voice, atomic steps, alternative flows
- Document in the language specified in instructions file
- Register in UC list

**Step 4 - SUMMARIZE:**

- Display what was created
- Show where UC is stored
- Provide next steps (decision templates, requirements)

---

## QUICK REFERENCE - FOLDER MAPPING CHEAT SHEET

> **Note:** Paths below are placeholders. Read actual values from `ba-pipeline-instructions.md` per Step 0. If `ba-pipeline-instructions.md` exists, values in that file govern absolutely.

### Document Type → Folder Mapping

| Document Type                              | Primary Folder                  | Secondary      | Tertiary        |
| ------------------------------------------ | ------------------------------- | -------------- | --------------- |
| **Use Cases & Requirements**         |                                 |                |                 |
| Use case document                          | [use-cases folder from config]  | [analysis folder from config]   | [decisions folder from config] |
| Use case template                          | [use-cases folder from config]  | -              | -               |
| Use case list/tracking                     | [use-cases folder from config]  | -              | -               |
| Change request requirements                | [analysis folder from config]   | [use-cases folder from config] | -               |
| Business requirements                      | [analysis folder from config]   | [use-cases folder from config] | -               |
| **Business Analysis**                |                                 |                |                 |
| Business vocabulary                        | [analysis folder from config]   | -              | -               |
| Vocabulary analysis                        | [analysis folder from config]   | -              | -               |
| Duplicate term analysis                    | [analysis folder from config]   | -              | -               |
| **System Architecture**              |                                 |                |                 |
| Mermaid diagram files                      | [architecture diagrams folder from config] | -  | -               |
| System architecture diagrams               | [architecture diagrams folder from config] | -  | -               |
| Component models                           | [architecture diagrams folder from config] | -  | -               |
| Data flow diagrams                         | [architecture diagrams folder from config] | -  | -               |
| **Integration & Interfaces**         |                                 |                |                 |
| Integration specifications                 | [integrations folder from config] | -            | -               |
| API documentation                          | [integrations folder from config] | -            | -               |
| Interface contracts                        | [integrations folder from config] | -            | -               |
| Message formats                            | [integrations folder from config] | -            | -               |
| **Decisions & Resolutions**          |                                 |                |                 |
| Decision template                          | [decisions folder from config]  | -              | -               |
| Decision example                           | [decisions folder from config]  | -              | -               |
| Legal resolution                           | [decisions folder from config]  | -              | -               |
| Cancelled decision                         | [decisions folder from config] (cancelled subfolder) | - | - |
| **User & Operational Documentation** |                                 |                |                 |
| User manual                                | [user docs folder from config]  | -              | -               |
| User guide                                 | [user docs folder from config]  | -              | -               |
| Training material                          | [user docs folder from config]  | -              | -               |
| FAQ document                               | [user docs folder from config]  | -              | -               |
| Operational procedure                      | [operational docs folder from config] | -         | -               |
| System administration guide                | [operational docs folder from config] | -         | -               |
| Runbook                                    | [operational docs folder from config] | -         | -               |
| Troubleshooting guide                      | [operational docs folder from config] | -         | -               |
| Test case documentation                    | [test cases folder from config] | -              | -               |
| Testing procedure                          | [test cases folder from config] | -              | -               |
| Test plan                                  | [test cases folder from config] | -              | -               |
| Test results                               | [test cases folder from config] | -              | -               |
| **Project Management**               |                                 |                |                 |
| Meeting minutes                            | [meeting minutes folder from config] | -          | -               |
| Project status report                      | [meeting minutes folder from config] | -          | -               |
| Action item tracking                       | [meeting minutes folder from config] | -          | -               |
| Decision record                            | [meeting minutes folder from config] | -          | -               |
| Team coordination notes                    | [meeting minutes folder from config] | -          | -               |

---

### Keyword → Folder Mapping

| Keyword        | Folder                  | Keyword     | Folder          | Keyword         | Folder                 |
| -------------- | ----------------------- | ----------- | --------------- | --------------- | ---------------------- |
| Use case       | [use-cases folder from config]  | Decision    | [decisions folder from config] | User guide      | [user docs folder from config]       |
| UC             | [use-cases folder from config]  | Resolution  | [decisions folder from config] | Training        | [user docs folder from config]       |
| Change request | [use-cases folder from config]  | Template    | [decisions folder from config] | Operational     | [operational docs folder from config] |
| Proposal       | [use-cases folder from config]  | Legal       | [decisions folder from config] | Runbook         | [operational docs folder from config] |
| Requirement    | [analysis folder from config]   | Cancelled   | [decisions folder from config] | Test            | [test cases folder from config]      |
| Vocabulary     | [analysis folder from config]   | Meeting     | [PM office folder from config] | Procedure       | [operational docs folder from config] |
| Business term  | [analysis folder from config]   | Minutes     | [PM office folder from config] | Manual          | [manuals folder from config]          |
| Architecture   | [architecture diagrams folder from config] | Protocol    | [PM office folder from config] | Documentation   | [manuals folder from config]          |
| Integration    | [integrations folder from config] | Status      | [PM office folder from config] | FAQ             | [user docs folder from config]        |
| Interface      | [integrations folder from config] | Action item | [PM office folder from config] | Troubleshooting | [operational docs folder from config] |

---

### Common User Queries → Folder

| User Says                | Go To                   | Then Check                          |
| ------------------------ | ----------------------- | ----------------------------------- |
| "Create use case"        | [use-cases folder from config]  | [UC template from config], [UC list file from config] |
| "Find use case template" | [use-cases folder from config]  | [UC template from config]           |
| "List all use cases"     | [use-cases folder from config]  | [UC list file from config]          |
| "Document decision"      | [decisions folder from config]  | [decision folder structure from config] |
| "Find decision template" | [decisions folder from config]  | [similar decision folder from config] |
| "Business vocabulary"    | [analysis folder from config]   | [business vocabulary file from config] |
| "System architecture"    | [architecture diagrams folder from config] | *.md (Mermaid) files         |
| "Integration specs"      | [integrations folder from config] | *.md or *.docx files              |
| "User manual"            | [user docs folder from config]  | *.md or *.docx files                |
| "Operational procedure"  | [operational docs folder from config] | *.md or *.docx files           |
| "Test case"              | [test cases folder from config] | *.md or *.docx files                |
| "Meeting minutes"        | [meeting minutes folder from config] | *.docx files                    |
| "Project status"         | [meeting minutes folder from config] | *.docx files                    |
| "Change request"         | [use-cases folder from config]  | [UC list file from config]          |
| "Duplicate analysis"     | [analysis folder from config]   | duplicate_analysis.md               |

---

### Folder Descriptions (One-Liner)

| Folder                    | Description                                                         |
| ------------------------- | ------------------------------------------------------------------- |
| **[manuals folder]**      | User guides, operational procedures, test cases, training materials |
| **[analysis folder]**     | Business requirements, vocabulary, architecture diagram files (Mermaid), integration specs |
| **[PM office folder]**    | Meeting minutes, project status, action items, decisions            |
| **[use-cases folder]**    | Use cases, change requests, proposals, UC templates, tracking       |
| **[decisions folder]**    | Decision templates, legal resolutions, examples                     |

---

### Use Case Document Structure (Generic)

When creating a use case, follow this generic structure (templates from config govern exact section wording):

1. UC Header (ID, Name, Description, Actors)
2. Primary Actor
3. Secondary Actors
4. Preconditions
5. Main Flow (active voice, atomic steps)
6. Alternative Flows (for each failure point)
7. Postconditions
8. Business Rules
9. Notes & Comments

---

### Folder Relationships (Cross-References)

```
[manuals folder]/
  ├─ depends on: [analysis folder], [use-cases folder], [decisions folder]
  ├─ feeds into: [PM office folder]
  └─ related: All folders (provides user-facing documentation)

[analysis folder]/
  ├─ depends on: [use-cases folder]
  ├─ feeds into: [use-cases folder], [decisions folder], [manuals folder]
  └─ related: [PM office folder]

[PM office folder]/
  ├─ depends on: All folders
  ├─ feeds into: [use-cases folder], [decisions folder]
  └─ related: [analysis folder]

[use-cases folder]/
  ├─ depends on: [analysis folder]
  ├─ feeds into: [decisions folder], [manuals folder], [PM office folder]
  └─ related: [analysis folder]

[decisions folder]/
  ├─ depends on: [use-cases folder], [analysis folder]
  ├─ feeds into: [manuals folder], [PM office folder]
  └─ related: [use-cases folder]
```

---

## APPENDIX: Initial Setup (First Time Only)

### Step 0: WORKSPACE INITIALIZATION (ONLY ON FIRST INVOCATION)

When this skill is invoked for the first time in a workspace, verify the folder structure exists:

- **If `ba-pipeline-instructions.md` exists**: Read folder paths from "Where Things Are" section, verify they exist
- **If `ba-pipeline-instructions.md` does not exist**: STOP. Run `install/generate-instructions.js` to create it.
- **If folders missing**: Create them based on the **Where Things Are** section of `ba-pipeline-instructions.md`
- **Always verify**: Key files exist in each folder:
  - UC template — from "Templates" section in config
  - UC list — from "Use Case Tracking" section in config
  - Business vocabulary — from "Where Things Are" section in config (Business vocabulary row)
  - Decision folders — from "Where Things Are" section in config

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
