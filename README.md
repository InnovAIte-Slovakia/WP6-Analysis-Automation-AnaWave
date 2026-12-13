# AnaWave — AI-Assisted Business Analysis Workflow

AnaWave is a reusable, project-agnostic toolkit for automating business analysis procedures with AI agents. It ships a set of composable skills, agent definitions, rules, reference protocols, and a project configuration wizard that together process a Change Request (CHR) end to end — from requirements elicitation through impact analysis, use cases and diagrams, to client-facing deliverables.

> **Status:** Prototype / toolkit. The pipeline is universalized (project-specific values live in `ba-pipeline-instructions.md`), but skills and integrations should still be reviewed and adapted to your project context before production reuse.

## Installation

AnaWave is distributed as a Node CLI package (`package.json` → `bin: ./install/init.js`). Run it from the root of the target project; it installs the toolkit as real copies beside the project's own Kilo configuration — or as relative symlinks with `--symlink` — and generates the project config file if one does not exist:

```bash
# From a published / Git source
npx github:InnovAIte-Slovakia/WP6-Analysis-Automation-AnaWave

# Or from a local checkout
npx $HOME/workspaces/anawave
```

The installer (`install/init.js`) places the toolkit as real copies by default; `--symlink` places it as relative symlinks instead (with a transparent fallback to regular copies when a symlink cannot be created). A regular file is always written for agent definitions that carry the renderable EA MCP permission block:

- Copies `skills/` → `.kilo/skills/anawave/` (skill directories only)
- Copies `agents/` → `.kilo/agents/anawave/` (EA-marker agent files are always rendered real copies)
- Copies `rules/` → `.kilo/rules/`, `reference/` → `.kilo/reference/`
- Copies `.memory/anawave/` → `.memory/anawave/` (per-skill skill memory)
- Runs `install/generate-instructions.js` to create `ba-pipeline-instructions.md` (interactive wizard) **only if that file does not already exist**. Re-run the generator directly to edit it: `node install/generate-instructions.js`.
- Renders the EA MCP permission block in the installed agent copies. Availability is resolved with this precedence: `--ea-available=yes|no` → an explicit `--ea-server=<name>` (treated as enabled) → `ba-pipeline-answers.json.eaAvailable` (`yes` = enabled, anything else = disabled) → disabled. `--ea-server=<name>` only selects the server name/prefix; when EA is disabled every `ea_*` entry (including `get_*`, `find_*`, `create_or_update_*`, `place_elements_on_diagram`, `layout_connectors`, `create_baseline`) is rendered as `deny` while the marker block stays present. When EA is enabled, the non-destructive operations are allowed and `clone_*`, `apply_baseline`, `export_element_linked_documents`, `import_element_linked_documents` are denied. When installing outside this repo with EA enabled, a soft check warns if the project `kilo.jsonc` has no matching `mcpServers` entry (the config is never modified automatically).

Flags:

- `--flat` — installs skills and agents directly into `.kilo/skills/` and `.kilo/agents/` instead of the `anawave/` subfolders.
- `--as-subfolders` — explicitly selects the default subfolder placement (`.kilo/skills/anawave/`, `.kilo/agents/anawave/`); kept for symmetry with `--flat`.
- `--copy` — explicitly selects the default real-copy placement (kept for symmetry; a no-op).
- `--symlink` — creates relative symlinks into the toolkit source instead of copying file content (the previous default behavior; falls back to regular copies when a symlink cannot be created).
- `--migrate` — migrates legacy `.anawave-memory/` skill-memory entries into the `.memory/anawave/` layout (run when adopting the current toolkit on a project that still holds the old layout).
- `--ea-server=<name>`, `--ea-available=yes|no` — EA MCP settings; see the EA bullet above.

> **Note on file links in `skills/` and `agents/`:** the relative links inside skill and agent files (e.g. `../../../reference/config-injection.md`, `../ana-doc-guard/SKILL.md`) are written for the **installed** layout under `.kilo/` (`.kilo/skills/anawave/...`, `.kilo/agents/anawave/...`), where they resolve against the linked `reference/`, `rules/`, and sibling skills. In this repository checkout they intentionally do **not** match the source layout (`skills/`, `agents/`, `reference/` at the repo root) — they only line up after installing the toolkit into a project with `npx`, which places everything in the `.kilo/` structure the links expect.

## What It Does

Given a change request, AnaWave processes it through an eleven-step workflow that produces:

- Requirements documentation (Business Analysis Brief, FR/NFR table)
- Use cases and Mermaid diagrams (Use Case, BPMN-style process, Sequence)
- Multi-layer impact analysis (UI, Business Logic, Database)
- Applied architecture model changes
- Solution proposals, developer assignments, and test cases

## How It Works

An **eleven-step** workflow across **four phases**, run by the `ba-orchestrator` primary agent (Phases 1–2 inline) which delegates Phase 3 and Phase 4 to subagents:

| Phase | Steps | Activity |
|-------|-------|----------|
| **1. Discovery & Analysis** | 1–3 | `ana-doc-guard` → `read-change-request-specification` → `elicit-requirements` |
| **2. Use Case Design** | 4–5 | `write-use-cases` → Step 5 diagrams: `create-diagrams-in-mermaid` (EA Available: No) or `create-diagrams-in-ea` in the EA Test package (EA Available: Yes, delegated to `impact-analyst`) — exclusive by EA availability |
| **3. Impact Analysis** | 6–8 | `analyze-mermaid-diagrams` → `identify-impact-analysis` → (`playwright-analysis` 7A) → `propose-model-changes` |
| **4. Delivery** | 9–11 | `create-solution-proposal` → `create-dev-assignment` → `write-test-cases` |

- **Mandatory steps:** 1, 2, 3, 4, 7 (always run).
- **Conditional:** Steps 5 (diagrams), 6 (architecture analysis) and 8 (model changes) — run for complex CHRs and branch on EA availability. Step 5 creates the diagrams via Mermaid or EA, **exclusively**, based on EA availability: EA Available: No (default) → `create-diagrams-in-mermaid` (Mermaid `.md` copies); EA Available: Yes → `create-diagrams-in-ea` in the EA Test package (delegated to `impact-analyst`; no `.md` copies in that mode). Step 7A (Playwright) — runs when Playwright is enabled.
- **Auto by complexity (Steps 9–11):** solution proposal and developer assignment run for both Simple and Complex CHRs; test cases on the Complex path (optional for Simple).

Human review gates sit between phases: after Phase 1 (BA Brief + FR/NFR), after Phase 2 (UC docs + diagrams), and before Phase 4 (before delivery delegation).

## Architecture

- **Orchestration** — `agents/primary/ba-orchestrator.md` runs Phases 1–2 inline, classifies each CHR as **Simple** or **Complex**, enforces review gates, and delegates.
- **Subagents** — `agents/ba-pipeline/`:
  - `impact-analyst` — Phase 3 (Steps 6–8), including architecture, code/DB impact, and diagram changes.
  - `ui-verifier` — Step 7A Playwright screen verification.
  - `delivery-agent` — Phase 4 (Steps 9–11) deliverables.
- **Configuration** — `ba-pipeline-instructions.md` at the workspace root is the single source of project values (identity, folder layout, code locations, templates, naming conventions, tools). The orchestrator is its sole reader and injects values downstream per `reference/config-injection.md`.
- **Architecture source of truth** — Mermaid fenced blocks in `.md` diagram files, with element identity `filepath#nodeID`. Enterprise Architect is an optional, config-gated integration (default off): when enabled, Step 5 authors the diagrams in the EA Test package **exclusively** (no Mermaid `.md` copies) and Steps 6/8 use the EA model (identity = EA GUID). Mermaid remains the default and the source of truth when EA is not configured.

## Reusable Components

| Component | Location | Purpose |
|-----------|----------|---------|
| Skills | `skills/` | Automation units, one per workflow step |
| Agents | `agents/` | Orchestrator + Phase 3/4 subagents |
| Rules | `rules/` | Conventions (e.g. AI marking / EU AI Act Article 50) |
| Reference | `reference/` | Canonical protocols (config injection, naming conventions) |
| Docs | `docs/` | Workflow reference, subagent architecture, study material |
| Installer | `install/` | CLI bootstrap + config wizard |
| Skill memory | `.memory/anawave/<skill>/` | Curated past-session knowledge, shared as copies by default (relative symlinks with `--symlink`) |

### Skills

`ana-doc-guard`, `read-change-request-specification`, `elicit-requirements`, `write-use-cases`, `create-diagrams-in-mermaid` (Step 5, EA Available: No), `create-diagrams-in-ea` (Step 5 EA-mode path when EA Available: Yes — the sole Step-5 path in that mode), `analyze-mermaid-diagrams`, `analyze-ea-model` (optional EA path of Step 6), `identify-impact-analysis`, `playwright-analysis`, `propose-model-changes`, `create-solution-proposal`, `create-dev-assignment`, `write-test-cases`, plus database skills `db-guru` (any SQL/relational DB, e.g. Oracle) and `mongo-guru` (MongoDB).

## Adapting to Your Project

To reuse this toolkit:

1. **Configure** — Run `node install/generate-instructions.js` and fill in `ba-pipeline-instructions.md` (project identity, folders, codebase locations, templates, naming conventions, database/Playwright availability).
2. **Generalize skills** — Remove any residual project-specific references; everything project-specific belongs in the config file.
3. **Set up integrations** — Configure the MCP connectors your toolchain needs (databases, browser, Git) in `.kilo/kilo.jsonc`.
4. **Adjust templates** — Point template paths in the config to your organization's document templates.
5. **Define conventions** — Adapt naming, language, and quality-gate policies; add skill memory over time.

---

## License

Unless otherwise indicated, the original project materials in this package are licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).

Third-party materials and externally linked datasets, models and dependencies remain subject to their respective licences and notices.

## Use and responsibility

The materials are provided "AS IS", without warranties or conditions of any kind, to the extent permitted by applicable law. They do not constitute legal advice, certification or assurance of compliance.

Users are responsible for their own due diligence, assessing suitability, validating any adaptations and ensuring that their use complies with applicable laws and third-party rights.

The warranty disclaimer and limitation of liability in Sections 7 and 8 of the Apache License 2.0 apply. This guidance does not modify the licence or impose additional restrictions.

## Funding

Funded by the EU NextGenerationEU through the Recovery and Resilience Plan for Slovakia under the project No. 09I02-03-V01-00029.
