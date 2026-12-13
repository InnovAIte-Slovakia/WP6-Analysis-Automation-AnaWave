---
name: write-test-cases
description: 'Write detailed test cases (TC) for a change request following the project test case template. Triggered when user asks: "create TC", "write test cases", "vytvor testovacie pripady".'
---

# Skill: Write Test Cases

This skill creates detailed test cases for a change request using the project test case template structure. It ensures consistency and completeness with all information required by testers and developers.

## When to Use This Skill

Use this skill when you need to:
- Create new test case documents for a change request
- Write detailed test cases based on change request requirements
- Document test scenarios following the project standard

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

---

## Test Case Documentation Procedure

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure.

When tasked with writing Test Cases, follow these steps:

### Step 1: ana-doc-guard (MANDATORY)

First invoke the `ana-doc-guard` skill to identify task parameters.

### Step 2: Read Change Request Specification

Invoke the `read-change-request-specification` skill to understand the change request context, scope, and requirements.

### Step 3: Read Relevant Use Case (UC)

Read the existing UC document(s) related to the change request to understand:
- Current business process flow
- Affected activities/screens
- Business rules and validation logic
- Integration points with other modules

### Step 4: Analyze Requirements

Review the functional requirements and UC to identify what needs to be tested.

### Step 5: Identify Test Categories

Determine which test categories are needed:
- **UI Tests** - User interface testing
- **BL Tests** - Business logic testing
- **DB Tests** - Database testing
- **Integration Tests** - Integration testing

### Step 6: Apply Template

Use the standardized template from the instructions file ("Templates" section — Test cases row).

### Step 7: Discover ID

- List files in the TC folder from instructions file to find the next available TC number
- TC IDs follow the Test Case ID Scheme from the instructions file ("Test Case ID Scheme" section)
- For category-specific tests, optionally use prefixes as defined in the Test Case ID Scheme (e.g., TC-UI-, TC-BL-, TC-DB-, TC-INT-)

### Step 8: Create File

- Save to the TC folder from instructions file
- Use the naming convention from instructions file ("Naming Conventions" — Test case row)
- Verify the filename matches the internal document ID

### Step 9: Update Test Case List (MANDATORY)

- Add record to the TC list file in the TC folder from instructions file

---

## Test Case Template Structure

Use the standardized template from the instructions file ("Templates" section — Test cases row). The template path is injected via Step 0 config or read from ba-pipeline-instructions.md.

---

## Alternative: Comprehensive Test Case Document

For change requests, you may also create a comprehensive test case document. Follow the format defined in the configured template (from "Templates" section in instructions file).

---

## File Naming Conventions

Use the naming convention from the instructions file ("Naming Conventions" — Test case row).

The Test Case ID (form ID) follows the pattern from the "Test Case ID Scheme" section in the instructions file.

---

## Style Guidelines

- Use active voice
- Keep steps concise and atomic
- Include clear expected results
- Reference acceptance criteria (AC-XXX)
- Save the resulting file to the TC folder from instructions file
- Write in the document language from instructions file

---

## Rule

Confirm the next available TC number by listing files in the TC folder from instructions file before writing.

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
