---
description: Analyze UI screens using Playwright MCP and extract element references from .yml snapshots for form automation
argument-hint: target screen name or business process to analyze
---
# Playwright UI Analysis and Form Automation

## Goal
Analyze an application screen using Playwright MCP, capture its structure from the `.yml` snapshot file, and identify element references for repetitive form-filling or automation tasks.

## Steps

### 1. Navigate to Target Screen
```javascript
await browser_navigate("[Playwright app URL from injected config]/{screen-route}")
```

### 2. Capture Page Snapshot
```javascript
await browser_snapshot({ filename: "screen-analysis.md" })
```

### 3. Review the Generated .yml File
- Location: `.playwright-mcp/page-{timestamp}.yml` (runtime artifacts, ignored in git)
- Identify all form fields, buttons, and interactive elements
- Note the `ref` values (e.g., `ref=e736`) for each element

### 4. Map Business Fields to Element References
Create a mapping table:
| Business Field | Element Type | ref ID | Selector Pattern |
|----------------|--------------|--------|------------------|
| Example: `[business field]` | `[element type]` | eXXX | ref=eXXX |

### 5. Create Reusable Automation Script
```javascript
// Navigate to screen
await browser_navigate("{screen-url}")

// Fill form using identified references
await browser_fill_form([
  { name: "Field Name", type: "textbox", ref: "eXXX", value: "data" },
  // ... more fields
])

// Submit if needed
await browser_click({ ref: "submit-button-ref" })
```

### 6. For Repeat Sessions
- Take a fresh snapshot (ref values are session-specific)
- Extract current ref values from the new `.yml` file
- Update automation script with new references

## Output Deliverables
- List of form fields with their ref IDs
- Reusable fill-form configuration
- Notes on any dynamic fields or validations observed

## Tips
- ref values persist within the same browser session
- Take new snapshots after page reloads or navigation
- Use element labels (not just ref) for more stable selectors
- Check for disabled fields and conditional visibility in the snapshot

---

*Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model litellm/deepseek-v4-flash*
