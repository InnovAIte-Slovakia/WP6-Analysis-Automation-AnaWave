---
name: playwright-analysis
description: Analyze application screens and activities using Playwright. Instructions are given in business terms. This skill connects business assignments to real-world code.
---

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash**

# Skill: Playwright-Based Application Analysis

This skill enables Business Analysts to analyze application screens and activities using Playwright for browser automation, while connecting business requirements to actual code implementation.

## When to Use

- When the user asks to "analyze a screen", "inspect activity", "check functionality", or "verify behavior" in the application
- When you need to trace business requirements to actual UI and BL code
- When performing impact analysis and needing to understand how a screen works in the running application
- When validating that implemented features match business specifications

> **Important:** This skill uses business terminology only. All instructions from the user should be in business terms (in the document language, from config `Project Identity` → Document language), and the skill will translate these to technical searches.

---

## Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

Playwright runtime values (App URL, Login URL, credentials, role selection, alert handling) are handled by the analysis script itself from its runtime environment (env vars) — not stored in config and not needed by this agent. Never hardcode or invent them.

---

## Workflow Overview

```mermaid
graph TD
    A[User provides business description] --> B[Identify screen/activity from business terms]
    B --> C[Navigate to screen using Playwright]
    C --> D[Analyze UI elements and behavior]
    D --> E[Trace to business documents]
    E --> F[Search UI code (Frontend)]
    F --> G[Search BL code (Backend)]
    G --> H[Connect business requirement to code]
```

---

## Instructions

### Step 1: Understand Business Request

1. Receive the business description from the user (in the document language)
2. Extract key business terms:
   - Screen/activity name (e.g., `[document-language screen name]`)
   - Business process (e.g., `[document-language business process]`)
   - Entity type (e.g., `[document-language entity term]`)
3. Identify what the user wants to analyze:
   - Screen structure and fields
   - User interactions and workflows
   - Business rules and validations
   - Data flow and processing
4. Map business terms to code-level terms only via the config **Translation Rules** section and the **Business vocabulary** CSV (from "Where Things Are" → Business vocabulary) — never keep a translation table in this skill.

### Step 2: Identify Target Screen/Activity

1. **Search Business Documents** to find related Use Cases:
   - Check `[UC list file from config]` for relevant UC IDs
   - Read UC documents in `[UC folder from config]/UC-[ID]-[name].docx`
   - Look for screen names mentioned in UC descriptions

2. **Use Service Map** to identify the screen route:
    - Location: from the instructions file ("Tools and Integrations" section — Service Map → Location)
    - Search by screen name in the document language or business process
    - Extract the route/path from the service map

### Step 3: Navigate to Screen Using Playwright

1. **Run the screen analysis via browser automation** — invoke the analysis script through `browser_run_code`; it handles login, role selection, and alert dismissal itself (runtime values come from the script's environment)
2. **Navigate to the target screen** using the route identified in Step 2
3. **Take snapshot** of the current state:
   ```javascript
   await browser_snapshot({ filename: "screen-analysis.md" })
   ```

### Step 4: Analyze UI Elements and Behavior

1. **Capture page structure:**
   ```javascript
   await browser_snapshot({ depth: 5 })
   ```

2. **Identify key UI elements:**
   - Form fields and their labels
   - Buttons and actions
   - Tables and data displays
   - Error messages and validations
   - Navigation elements

3. **Document findings** in business terms:
   - What fields are displayed?
   - What actions can be performed?
   - What validations are applied?
   - What is the data flow?

### Step 5: Trace to Business Documents

1. **Find related Use Cases:**
   - Search `[UC list file from config]` for keywords
   - Read relevant UC documents in `[UC folder from config]`
   - Extract business requirements

2. **Find related Change Requests:**
   - Check `[UC folder from config]` for CR documents
   - Review requirements and specifications

### Step 6: Search UI Code (Frontend)

**Repository Location:** From the instructions file ("Codebase Locations" section — Frontend row).

**Search Strategies:**

1. **By Screen Route:**
   ```bash
   grep -r "route-name" "[Frontend path from injected config]"
   ```

2. **By Business Term:**
   ```bash
grep -r "business-term" "[Frontend path from injected config]"
   ```

3. **By Use Case ID:**
   ```bash
   grep -r "UC-[ID]" "[Frontend path from injected config]"
   ```

4. **Key Directories:** Search the configured Frontend path; the subfolder structure varies by project (use the Service Map to map routes to files).

### Step 7: Search BL Code (Backend)

**Repository Location:** From the instructions file ("Codebase Locations" section — Backend row).

**Search Strategies:**

1. **Using Service Map** (recommended):
   - First find the screen in the Service Map (from config)
   - Extract BL service and method names
   - Search for those methods in the BL code

2. **By Business Term:**
   ```bash
   grep -r "business-term" "[Backend path from injected config]"
   ```

3. **By Entity Name:**
   ```bash
   grep -r "EntityName" "[Backend path from injected config]"
   ```

4. **Key Directories:** Search the configured Backend path; database objects live under the configured Database objects path (from "Codebase Locations").

### Step 8: Connect Business to Code

1. **Create Impact Summary:**
   - Document the screen/activity analyzed
   - List related business documents (UCs, CRs)
   - Identify UI components affected
   - Identify BL methods involved
   - Identify database objects used

2. **Deliverables:**
   - Screen behavior analysis
   - Code location references
   - Business requirement traceability

---

## Example Analysis

### User Request (Business Terms)
> "Analyze the `[document-language screen name]` functionality."

### Analysis Process

1. **Identify Screen:** 
   - Business: `[document-language screen name]` (from config `Project Identity` → Document language)
   - Technical: Route `[route from Service Map]`, likely related to `[UC id from config]`

2. **Navigate to Screen:**
   - Use Playwright to open `[route from Service Map]`
   - Document UI elements and interactions

3. **Find Related Documents:**
   - Check the UC list file (from config) for `[UC id from config]`
   - Read the UC document in `[UC folder from config]`

4. **Search UI Code:**
   ```bash
   grep -r "[route from Service Map]" "[Frontend path from injected config]"
   ```

5. **Search BL Code:**
   - Use service map to find BL methods for `[screen name in the document language]`
   - Search for relevant methods in the configured Backend path

6. **Connect and Document:**
   - Create analysis summary with code references

---

## Available Playwright Tools

| Tool | Purpose |
|------|---------|
| `browser_navigate` | Navigate to URL |
| `browser_snapshot` | Get page structure |
| `browser_click` | Click element |
| `browser_fill_form` | Fill form fields |
| `browser_type` | Type text |
| `browser_select_option` | Select dropdown option |
| `browser_evaluate` | Run JavaScript |
| `browser_take_screenshot` | Take screenshot |
| `browser_network_requests` | Capture network traffic |

---

## Important Notes

1. **Business Language Only:** User instructions should be in business terms. The skill translates to technical searches.

2. **Credentials & role:** Login, role selection, and alert dismissal are handled by the analysis script from its runtime environment. Always record the active role in the output — it affects visible menu items.

3. **Service Map is Key:** Always use the Service Map (from config) to find BL methods — this is the authoritative source.

4. **Document Traceability:** Always maintain connection between business requirements and code implementation.

5. **Use Existing Skills:** For formal impact analysis, use `identify-impact-analysis` skill after this analysis.

6. **Always verify screenshots visually** — subagents can fabricate content that looks plausible. After any Playwright run, read the actual PNG files and compare with the report.

7. **Use `browser_take_screenshot` with full-page scroll** — for long forms, use progressive scroll (e.g. 0, 500, 1000, 1500px) AND save a named screenshot at each position. Never rely on a single snapshot for a scrollable form. Verify that consecutive screenshots actually show different content (not the same frozen frame).

8. **Wildcard `%` search requires at least one filled field** — if the app's search dialogs validate that at least one parameter is filled, enter `%` as a wildcard to retrieve records.

9. **Subagent navigation menu reporting is unreliable** — when using the `general` subagent for browser automation, it may fabricate menu items not actually visible. Always verify the navigation menu from screenshots, not from the subagent's text description.

10. **Save screenshots to a stable temp path** — use the configured Temp folder (from "Where Things Are") with descriptive names (e.g. `screen-name-section-top.png`). Use a version prefix (e.g. `v3-`) when retrying to avoid overwriting evidence from earlier runs.

---

## Output File Convention

After completing a screen analysis, create a Markdown output file in the analysis folder from the instructions file ("Where Things Are" section — Analysis row):

- **Output folder:** from the instructions file ("Where Things Are" section — Analysis row)
- **Naming:** `screen-analysis-[kebab-case-screen-name].md`
- **Example:** `[Output folder from config]/screen-analysis-[kebab-case-screen-name].md`
- **Content:** All sections from this skill's analysis steps, with screenshot-verified data only
- **AI marker:** Include at top and bottom per `ai-generated-content.md` rules
- **Role used:** Always document which role was active during analysis

---

## Related Skills

- **[ana-doc-guard](../ana-doc-guard/SKILL.md)** - Mandatory documentation workflow
- **[identify-impact-analysis](../identify-impact-analysis/SKILL.md)** - Formal impact analysis
- **[db-guru](../db-guru/SKILL.md)** - Database object analysis (SQL/relational DB)
- **[mongo-guru](../mongo-guru/SKILL.md)** - Database object analysis (MongoDB)
- **[elicit-requirements](../elicit-requirements/SKILL.md)** - Requirements documentation

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
