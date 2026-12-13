# Config Injection Protocol (canonical reference)

## Why this file exists

This is the single source of truth for how project configuration (`ba-pipeline-instructions.md`) reaches every skill and subagent. Previously, every skill/subagent inlined a "Step 0: PROJECT INSTRUCTIONS" block with its own injected-values list + standalone fallback. In pipeline mode that boilerplate was dead text (the orchestrator already injects the values), and it was a duplication/maintenance risk — every list drifted independently. The protocol now lives here **once**; skills and subagents point here.

## Standard pipeline flow (injected)

1. The **orchestrator** (`agents/primary/ba-orchestrator.md`) is the **sole reader** of `ba-pipeline-instructions.md`. It reads the file once per pipeline run.
2. The orchestrator **injects** the relevant sections into:
   - **Inline skill contexts** (Steps 1–5) — prepended as the `PROJECT CONTEXT` block.
   - **Subagent dispatch prompts** (Steps 6–11) — embedded as a full config/context block in the `task:` prompt. Do NOT rely on the subagent's own Step 0 — the injection IS the config.
3. **Injected values supersede ALL hardcoded paths.** A hardcoded value is used only when the injected value is explicitly `N/A` (not applicable).
4. Skills/subagents **must NOT re-read `ba-pipeline-instructions.md` in pipeline mode** — the injected context is authoritative.

## Standalone invocation (fallback)

If a skill/subagent is invoked **outside** the pipeline with no injected config:

1. Read `ba-pipeline-instructions.md` at the workspace root.
2. Extract only the sections listed for that skill in the **Per-Skill Injection Map** below.
3. If `ba-pipeline-instructions.md` does **not** exist at the workspace root: **STOP** and ask the user to run `node install/generate-instructions.js` (also triggered automatically by `install/init.js`) to generate it, then re-run. **There are no project fallback defaults** — config is mandatory.

## Per-Skill Injection Map (which config sections go to which skill)

| Skill | Injected Sections from Config |
|-------|------------------------------|
| `ana-doc-guard` | Project Identity, Where Things Are, Templates |
| `read-change-request-specification` | Project Identity, Where Things Are, Templates, Naming Conventions |
| `elicit-requirements` | Project Identity, Where Things Are |
| `write-use-cases` | Project Identity, Where Things Are, Templates, Naming Conventions, Use Case Tracking, Use Case ID Scheme |
| `create-diagrams-in-mermaid` | Project Identity, Where Things Are — row applies for the default Mermaid-mode Step 5 (EA Available: No) |
| `create-diagrams-in-ea` | Tools and Integrations (Enterprise Architect), Project Identity, Where Things Are, Translation Rules — row applies ONLY for the EA-mode Step 5 (Available: Yes; exclusive — the sole Step-5 path in that mode) |
| `analyze-mermaid-diagrams` | Project Identity, Where Things Are |
| `analyze-ea-model` | Tools and Integrations (Enterprise Architect), Project Identity, Where Things Are, Translation Rules |
| `identify-impact-analysis` | Project Identity, Codebase Locations, Where Things Are, Naming Conventions — Code Layers, Translation Rules, Legacy Exceptions, Tools and Integrations |
| `propose-model-changes` | Project Identity, Where Things Are, Translation Rules, Tools and Integrations (Enterprise Architect — when EA Available: Yes) |
| `create-solution-proposal` | Project Identity, Where Things Are, Templates, Naming Conventions, Proposal Document Section Names, Legal and Branding |
| `create-dev-assignment` | Project Identity, Where Things Are, Naming Conventions, Naming Conventions — Code Layers, Translation Rules, Tools and Integrations (Database) |
| `write-test-cases` | Project Identity, Where Things Are, Templates, Naming Conventions |
| `db-guru` | Tools and Integrations (Database), Translation Rules |
| `mongo-guru` | Tools and Integrations (Database), Translation Rules |
| `playwright-analysis` | Tools and Integrations (Playwright, Service Map), Codebase Locations |

> **Naming cross-check:** skills that apply naming (`identify-impact-analysis`, `create-dev-assignment`, `create-solution-proposal`) must use the injected "Naming Conventions — Code Layers" values together with the cross-check protocol in `.kilo/reference/naming-conventions.md`. Injected config values come first; the reference supplies the generic patterns and verification procedure.

## Related

- `ba-pipeline-instructions.md` (workspace root) — the config file this protocol reads/injects.
- [`naming-conventions.md`](naming-conventions.md) — canonical naming protocol reference; used with the injected "Naming Conventions — Code Layers" values (cross-check + translation workflow).
- [`agents/primary/ba-orchestrator.md`](../agents/primary/ba-orchestrator.md) — the injection procedure (Step 0, PROJECT CONTEXT block, Override rule) and orchestration-hardening rules (Mandatory Complete-Injection Rule, Post-Dispatch Verification).
- `install/generate-instructions.js` — generates `ba-pipeline-instructions.md` when missing (also run by `install/init.js`).

---
