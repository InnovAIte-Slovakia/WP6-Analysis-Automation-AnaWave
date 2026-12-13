# Quick Reference: playwright-analysis Skill

**Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model gti-litellm/google/claude-sonnet-4-6**

This document provides quick reference information for the Playwright-based application analysis skill.

## Application Access

> **All values below come from `ba-pipeline-instructions.md` ("Tools and Integrations" → Playwright). Replace with injected config values at runtime.**

| Item | Value |
|------|-------|
| **Login URL** | `[Playwright login URL from injected config]` |
| **App URL** | `[Playwright app URL from injected config]` |
| **Username** | `[Playwright username from injected config]` |
| **Password** | `[Playwright password from injected config]` |
| **Post-login** | Handled by the analysis script from its runtime environment (`PLAYWRIGHT_ROLE` role selection, alert dismissal) |

## Screen Routes

Screen routes come from the **Service Map** (config "Tools and Integrations" → Service Map → Location) — never hardcode routes in this skill.

## Playwright Tools Quick Reference

| Tool | Usage |
|------|-------|
| `browser_navigate` | Navigate to URL |
| `browser_snapshot` | Get page structure |
| `browser_click` | Click element |
| `browser_fill_form` | Fill form fields |
| `browser_type` | Type text into field |
| `browser_select_option` | Select dropdown |
| `browser_take_screenshot` | Take screenshot |
| `browser_network_requests` | Capture network traffic |

## Search Commands

### UI Code (Frontend — from config `Codebase Locations`)

```bash
# By route
grep -r "[route from Service Map]" "[Frontend path from injected config]"

# By business term
grep -r "[business-term]" "[Frontend path from injected config]"

# By UC ID
grep -r "[UC ID]" "[Frontend path from injected config]"
```

### BL Code (Backend — from config `Codebase Locations`)

```bash
# Using service map (recommended)
# 1. Open service map from ba-pipeline-instructions.md ("Tools and Integrations" — Service Map → Location)
#    Path: [Service Map path from injected config]
# 2. Search for screen name
# 3. Extract BL service.method

# By entity (from ba-pipeline-instructions.md "Codebase Locations" — Backend)
grep -r "[EntityName]" "[Backend path from injected config]"

# By business term
grep -r "[business-term]" "[Backend path from injected config]"
```

## Business Term Translations

Business-term ↔ code-term mappings come from the config **Translation Rules** section and the **Business vocabulary** CSV (config "Where Things Are" → Business vocabulary) — never keep a translation table in this skill.

## Key Directories

| Directory | Purpose |
|-----------|---------|
| `[Frontend path from injected config]` | Screen components |
| `[Frontend services path from injected config]` | Frontend services |
| `[Backend path from injected config]` | Business logic |
| `[DB path from injected config]/tables/` | Database tables |
| `[DB path from injected config]/procedures/` | Stored procedures |

## Analysis Workflow Summary

1. **Understand Request** - Get business description from user
2. **Identify Screen** - Find route from service map or UC documents
3. **Navigate** - Use Playwright to open the screen
4. **Analyze** - Document UI elements and behavior
5. **Trace** - Search business documents for related UCs/CRs
6. **Search UI** - Find code in Frontend repository (from config `Codebase Locations`)
7. **Search BL** - Find code in Backend repository (from config `Codebase Locations`)
8. **Connect** - Create impact summary with code references
9. **Output** - Save MD file to `[Analysis folder from injected config]/screen-analysis-[name].md`

## Common Pitfalls (lessons from 2026-06-23 run)

| Pitfall | Avoid by |
|---------|---------|
| Wildcard `%` search fails with empty form | Enter `%` in the required search field if the app validates that at least one parameter is filled |
| Subagent fabricates navigation menu items | Always verify menu from actual screenshots, not text |
| Scroll screenshots are duplicate frames | Verify consecutive screenshots show different content |
| Role not documented in output | Always record active role in output file |
| Single snapshot misses long forms | Use progressive scroll with named screenshots per position |

---
*Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model litellm/deepseek-v4-flash*
