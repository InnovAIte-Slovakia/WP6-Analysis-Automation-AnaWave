# Template: Use Case (UC)

**Version:** 1.1
**Date:** 2026-09-08
**Generated/modified by AI Kilo Code 7.4.22-gratex-013, used model gti-litellm/deepseek-v4-flash**

> This file is the Markdown equivalent of the `UC-TEMPLATE.docx` template. The structure (section names, order,
> separate `##` sections for header fields) is binding — see "Non-negotiable output contract"
> in `.kilo/skills/write-use-cases/SKILL.md`. Fill in the placeholder values in `[square brackets]`.
> Use active voice, write steps atomically, and for every step of the main scenario that can fail,
> add an alternative scenario block.
>
> **Intended for the client (client organization from config) — BUSINESS terminology ONLY.**
> The UC document is a client deliverable. Write scenarios and requirements EXCLUSIVELY in business/functional
> terminology — no technical details (class names, method names, SQL, database objects,
> file paths, frameworks). Technical details belong in the Developer Assignment (DEV document).
>
> **Canonical source:** `UC-TEMPLATE.docx` is the single source of truth for the UC structure. This `.md` file
> is a derived copy — when changing the structure, update both.

---

# [UC_XXXX – Use Case Name]

## Id
UC_[XXXX]

## Name
[Use Case Name]

## Actor
[Primary actor]; [Secondary actor (external system), if any]

## Description
[Brief description: who does what and why; what result is expected. 2–3 sentences.]

## Preconditions
1. [Condition before the main scenario starts.]
2. [Another condition.]

## Postconditions
1. [Condition after successful completion of the main scenario.]
2. [Another condition.]

## Main Scenario (Scenario Steps)
1. [Actor] [performs an action].
2. The system [system response].
3. [Actor] [performs an action].
4. The system [system response].

## Alternative Scenario (Steps)
### A1 – [Name of error / alternative branch]
1. In step [N], the system [detects / the following occurs …].
2. The system displays an error message: "[message text]".
3. The system [does not perform the action / returns to step N].

### A2 – [Name of error / alternative branch]
1. In step [N], the system [detects / the following occurs …].
2. The system displays an error message: "[message text]".
3. The system [does not perform the action / returns to step N].

## Supplementary Requirements
1. [Non-functional / supplementary requirement, e.g. format, performance, audit.]
2. [Another requirement.]

## Included Scenario
- [Name of the included scenario] (called from step [N]).

## Reference
- Link to [UC_XXXX / another document].

## Legislation
- [Act / regulation as amended.]

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-013, used model gti-litellm/deepseek-v4-flash*
