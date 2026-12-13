# Reference Protocols

Two canonical protocols govern how the pipeline applies project configuration and how it proposes/verifies technical names. Both are shipped in `reference/` (installed to `.kilo/reference/`) and are the single source of truth for their concern — agents and skills point to them rather than re-inlining the rules.

---

## 1. Config Injection Protocol

**Canonical file:** [`../../reference/config-injection.md`](../../reference/config-injection.md)

### Why it exists
Previously every skill/subagent inlined its own "Step 0: PROJECT INSTRUCTIONS" block with an injected-values list plus a standalone fallback. In pipeline mode that boilerplate was dead text (the orchestrator already injects the values) and a duplication/maintenance risk — each list drifted independently. The protocol now lives in one file; skills/subagents point to it.

### Standard pipeline flow (injected)
1. The **orchestrator** (`agents/primary/ba-orchestrator.md`) is the **sole reader** of `ba-pipeline-instructions.md`; it reads the file once per run.
2. It **injects** the relevant sections into:
   - **Inline skill contexts** (Steps 1–5) — prepended as the `PROJECT CONTEXT` block.
   - **Subagent dispatch prompts** (Steps 6–11) — embedded as a full config/context block in the `task:` prompt. The subagent's own Step 0 is not relied upon — the injection IS the config.
3. **Injected values supersede ALL hardcoded paths.** A hardcoded value is used only when the injected value is explicitly `N/A`.
4. Skills/subagents **must NOT re-read `ba-pipeline-instructions.md` in pipeline mode**.

### Standalone invocation (fallback)
If a skill/subagent is invoked outside the pipeline with no injected config: read `ba-pipeline-instructions.md` at the workspace root, extract only that skill's sections (per the Per-Skill Injection Map), and — if the file is missing — STOP and ask the user to run `node install/generate-instructions.js`.

### Per-Skill Injection Map (which config sections go to which skill)

| Skill | Injected Sections |
|-------|-------------------|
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

### Orchestration hardening
The orchestrator additionally enforces:
- **Mandatory Complete-Injection Rule** — before every delegation, the prompt must contain, without summarizing, all config sections mapped to the subagent's steps (full values), all input artifact paths, and all session-derived facts the subagent cannot infer. Self-check: *"Could the subagent complete end-to-end without reading the config file or guessing a value?"*
- **Post-Dispatch Verification** — after a subagent returns, verify skill-load confirmation, file locations, resolved template markers, and naming spot-checks before presenting output.

---

## 2. Naming Conventions Protocol

**Canonical file:** [`../../reference/naming-conventions.md`](../../reference/naming-conventions.md)

### Precedence
1. **Project config** — `ba-pipeline-instructions.md` → "Naming Conventions — Code Layers" (injected). Single source of truth for the project.
2. **The reference file** — universal protocol + generic patterns, used when the config does not specify a value.
3. The two must never contradict; if they differ, the config wins.

### Scope
Defines generic patterns and the cross-check procedure for three layers:
- **Database (relational)** — type-based column prefixes, UPPER_CASE, code-language names; table PK = `table + _ID`; temporal (`T_ENTITY`) vs flat (`TXENTITY`) variants.
- **Database (MongoDB)** — collections, fields, `$jsonSchema` validators; no `ALTER TABLE` (schema is code).
- **Business Logic** — English class/method/field names; entities/translation from the document language.
- **User Interface** — English folder/route/class/file names; all user-visible text via i18n, never hardcoded.

### Language rule
DB/BL/UI identifiers are in the **code language** (typically English); CHR/UC text is in the **document language**. Translate the concept to the code language FIRST, then apply the naming pattern. Never derive an identifier directly from a document-language word (except documented Legacy Exceptions).

### Verification workflow
- **SQL/relational DB (db-guru):** verify a column does not exist (`db-find-column`); confirm a table's meaning via `db-table-comments` (comment is in the document language); check both temporal/flat variants (`db-find-table`).
- **MongoDB:** sample a real document (`findOne()`) to confirm field meaning; inspect indexes.

### Who applies it
Skills that propose or write technical names — `identify-impact-analysis`, `create-dev-assignment`, `create-solution-proposal` — use the injected "Naming Conventions — Code Layers" values together with this cross-check procedure. Injected config values come first; the reference supplies the generic patterns and verification steps.

---

## Related

- [`../../reference/config-injection.md`](../../reference/config-injection.md) — canonical injection protocol
- [`../../reference/naming-conventions.md`](../../reference/naming-conventions.md) — canonical naming protocol
- [`skills-reference.md`](skills-reference.md) — per-skill injected sections
- [`configuration-and-installation.md`](configuration-and-installation.md) — the config file these protocols read
- [`../../agents/primary/ba-orchestrator.md`](../../agents/primary/ba-orchestrator.md) — the injection procedure and hardening rules

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4.1-flash*
