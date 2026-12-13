---
name: read-change-request-specification
description: "Read and analyze change request specifications to extract business requirements, scope, and success criteria. Trigger: when user asks to 'read change request specification', 'analyze change request', or 'understand CR requirements'."
---

# Read Change Request Specification

**Purpose:** Analyze and understand change request specifications to extract business requirements, scope, and success criteria before proceeding to requirements elicitation.

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is Step 2 in the complete 11-step workflow.

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

1. **Locate the CR document** — Find the change request specification file in the project (typically in the change request folder from instructions, or as specified by user).

2. **Extract key information:**
   - Identify the requestor and business objective
   - List all functional requirements explicitly stated
   - Note non-functional requirements (performance, security, data integrity)
   - Identify scope boundaries (what is IN vs OUT of scope)

3. **Analyze edge cases** — Map potential failure scenarios and boundary conditions.

4. **Validate completeness** — Flag any ambiguous terms ("fast", "better", "user-friendly") and translate them into measurable criteria.

5. **Output the Business Analysis Brief:**
   - Use template from instructions file ("Templates" section — Business Analysis Brief row)
   - **Problem Statement:** Business pain point being solved
   - **Scope:** What is included and explicitly excluded
   - **Logic Flow:** Data flow and user journey
   - **Definition of Done:** Measurable completion criteria
   - **Risks & Assumptions:** Known constraints and dependencies
   - Save using the naming convention from instructions file ("Naming Conventions" section — BA Brief row)

## Operational Rules

- **Challenge ambiguities:** Ask for clarification if requirements are vague or create technical debt
- **Prioritize data integrity:** Analyze impact on existing schemas and historical records
- **Require specificity:** Convert subjective terms to measurable technical constraints
- **Write in the document language** specified in the instructions file ("Project Identity" section)

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
