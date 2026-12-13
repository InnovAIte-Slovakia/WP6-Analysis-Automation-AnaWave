---
name: write-use-cases
description: Creates detailed use cases (UC) for a change request using the configured UC template. Triggered when user requests: "create UC", "write UC", "vytvor UC", "napíš UC", or similar.
---

# Skill: Write Use Cases

This skill creates detailed use cases for a change request using a structured pattern. It ensures consistency and completeness with all information required by developers and testers.

## When to Use This Skill

Use this skill when you need to:
- Create a new use case document from scratch
- Write detailed UC based on change request requirements
- Document business processes as use cases

## Use Case Documentation Procedure

> **Important:** Before starting, invoke the `ana-doc-guard` skill to identify task parameters and understand documentation structure.

When tasked with writing a Use Case, follow these steps to ensure technical accuracy and consistency:

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

### Step 1: ana-doc-guard (MANDATORY)

First invoke the `ana-doc-guard` skill to identify task parameters.

### Step 2: Read Change Request Specification

Invoke the `read-change-request-specification` skill to understand the change request context, scope, and requirements.

### Step 3: Analyze Context

Review existing documentation and business logic to align with current system behavior.

### Step 4: Identify Actors

Define the Primary Actor (initiator) and Secondary Actors (external systems/APIs).

### Step 5: Apply Template

Use the standardized template from the instructions file ("Templates" section — Use case document row).

### Step 6: Validate Flows

Ensure every Main Flow step has a corresponding Alternative Flow for failure scenarios.

### Step 7: Set Language

Write the document in the language specified in the instructions file ("Project Identity" section).

### Step 8: Discover ID

- See [DISCOVER-ID.md](./DISCOVER-ID.md) for detailed procedure.
- Use the UC list file from the instructions file ("Use Case Tracking" section).
- Two scenarios:
  - **New activity**: Find highest UC number → add 1
  - **Existing activity**: Find last version for that activity → add 1

### Step 9: Create File

- Save to the UC folder from the instructions file.
- Use the naming convention from the instructions file ("Naming Conventions" section — Use case file row).
- Verify the filename matches the internal document ID.

### Step 10: Update UC List (MANDATORY)

- Add record to the UC list CSV file from the instructions file.
- See [DISCOVER-ID.md](./DISCOVER-ID.md) section "Step 3: Add New UC to List"
- Also update the UC list Excel file manually
  
  
## Use Case Template

Format the output using the structure from the instructions file ("Templates" section — Use case document row).

## Style Guidelines

- Use active voice (e.g., "System saves data" instead of "Data is saved").
- Keep steps concise and atomic.
- Save the resulting file to the UC folder from the instructions file.

## Rule

Confirm the next available UC number by listing files in the UC folder from the instructions file before writing.

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
