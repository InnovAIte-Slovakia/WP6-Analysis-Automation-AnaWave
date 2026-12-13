# Configuration & Installation

AnaWave is distributed as a Node CLI package (`package.json` → `bin: ./install/init.js`). This document describes the installer, the project configuration file (`ba-pipeline-instructions.md`), and the interactive configuration wizard.

---

## 1. Installation

Run the installer **from the root of the target project**. It copies the toolkit into the project (`--symlink` places it as relative symlinks instead, with a transparent fallback to regular copies when a symlink cannot be created) and generates the project config file if one does not already exist.

```bash
# From a published / Git source
npx github:InnovAIte-Slovakia/WP6-Analysis-Automation-AnaWave

# Or from a local checkout
npx $HOME/workspaces/anawave
```

### What the installer copies

`install/init.js` performs these copies:

| Source | Destination |
|--------|-------------|
| `skills/` | `.kilo/skills/anawave/` |
| `agents/` | `.kilo/agents/anawave/` |
| `rules/` | `.kilo/rules/` |
| `reference/` | `.kilo/reference/` |
| `.memory/anawave/` | `.memory/anawave/` |

Then it runs `install/generate-instructions.js` to create `ba-pipeline-instructions.md` **only if that file does not already exist**.

> `skills/` is copied with `dirsOnly: true`, so only skill directories and their contents are copied — top-level helper files such as `skills/memory.md` and `skills/whoami.md` are not installed.

---

## 2. The configuration file

`ba-pipeline-instructions.md` at the workspace root is the **single source of project values**. The `ba-orchestrator` is its sole reader; it injects the extracted values downstream per the config-injection protocol ([`reference-protocols.md`](reference-protocols.md)).

The file has no fallback defaults — if it is missing at the workspace root, every step **STOPs** and asks the user to generate it.

### Sections

| Section | Provides |
|---------|----------|
| Project Identity | Project name, description, document language, client, vendor, audience |
| Where Things Are | Folder layout (UC/CHR folder, analysis, diagrams, decisions, test cases, temp) |
| Codebase Locations | UI / BL / DB source paths used during impact analysis |
| Templates | Paths to UC, solution-proposal, BA-Brief, and test-case templates |
| Proposal Document Section Names | Localized names of the Implementation / System-impact sections |
| Naming Conventions | Output-file naming patterns and ID schemes |
| Naming Conventions — Code Layers | DB column prefixes, BL class/method suffixes, UI artifact conventions |
| Translation Rules | Document-language business terms → code (English) terms |
| Legacy Exceptions | Intentional exceptions that must NOT be used as patterns |
| Tools and Integrations | Architecture diagrams (Mermaid), Enterprise Architect (EA MCP — available, root package, model structure type, MCP server name, test package), Database Access (type, schema, CLI), Service Map, Playwright |
| Use Case Tracking / ID Scheme | UC list file location and ID/versioning scheme |
| Test Case Tracking / ID Scheme | TC list file location and ID/versioning scheme |
| Legal and Branding | Legal disclaimer for proposals |
| Pipeline Step Activation | Which workflow steps run always / conditionally / optionally |

---

## 3. The configuration wizard

To create or edit the config, run the generator directly:

```bash
node install/generate-instructions.js
```

The wizard is interactive (`readline`-based, one question at a time with defaults). It prompts for, among others:

- Project identity (name, description, language, client, vendor)
- Folder layout; proposal output subfolder pattern (e.g. `DOC_DODATOK9/PONUKY[YYYY]/[topic]/`)
- Codebase locations (UI / BL / DB)
- Output file patterns: UC, proposal, BA Brief, test case, developer assignment, impact analysis
- Mermaid diagram file patterns: UC diagram, BPMN process, sequence interaction
- UC ID pattern (e.g. `UC_####`) and versioning
- Naming conventions — code layers (BL/UI tech), translation rules, legacy exceptions
- Tools: architecture diagrams folder (default `01-analysis/mermaid/`), database type + access, Service Map, Playwright, Enterprise Architect (EA MCP) availability (default `no`; when `yes`, the wizard also asks for the EA root package, model structure type, MCP server name and **EA test package name** — the Test package is emitted as `- Test package:` in the Enterprise Architect (EA MCP) section and persisted as `eaTestPackage` in `ba-pipeline-answers.json`)

It writes the result to `ba-pipeline-instructions.md` (`fs.writeFileSync`). Regenerating preserves your values where you accept the shown defaults. When you enter a connection URI with inline credentials (`user:password@...`), the wizard warns that the URI is persisted plain-text in `ba-pipeline-answers.json` and `ba-pipeline-instructions.md` in the repo root — risking accidental commits — and recommends using an environment variable (e.g., `BA_DB_URI`) instead; it also appends `ba-pipeline-answers.json` to `.gitignore` when not already ignored.

> **Mermaid default; EA optional — Step 5 exclusive:** the wizard always asks for the **Architecture diagrams folder (Mermaid)** and the three Mermaid file patterns. Enterprise Architect prompts appear only when EA is enabled (`yes`). Step 5 selects ONE diagram path exclusively by EA availability: EA Available: No (default) → `create-diagrams-in-mermaid` only (Mermaid `.md` copies); EA Available: Yes → `create-diagrams-in-ea` only (EA diagrams in the EA Test package — no `.md` copies; delegated to `impact-analyst`). Steps 6 (`analyze-mermaid-diagrams` / `analyze-ea-model`) and 8 (`propose-model-changes`) run for complex CHRs and branch on EA availability.

### EA MCP availability and the installer

Enterprise Architect is an optional, config-gated integration. `install/init.js` resolves EA availability at install time and uses it to render the EA MCP permission block into the installed `ba-pipeline/impact-analyst` agent copy:

1. `--ea-available=yes|no` (case-insensitive) has the highest priority.
2. If `--ea-server=<name>` was passed explicitly and `--ea-available` was not, EA is treated as enabled (explicit CLI intent).
3. Otherwise `ba-pipeline-answers.json.eaAvailable` is used (`"yes"` case-insensitive = enabled; anything else = disabled).
4. Otherwise EA defaults to disabled (`no`).

`--ea-server=<name>` still only selects the MCP server name/prefix. Passing both `--ea-server=<name>` and `--ea-available=no` keeps the given server name but renders every EA permission as `deny`.

The EA **Test package** answer is written to the Enterprise Architect (EA MCP) section (`- Test package:`) and is used by `create-diagrams-in-ea` — it is resolved to a packageID at runtime with `ea_find_packages_by_name`, never hardcoded.

When EA is disabled, the `impact-analyst` marker region (`# BEGIN EA MCP ... # END EA MCP`) is still rendered and re-renderable, but every `ea_*` entry — including `get_*`, `find_*`, `create_or_update_*`, `place_elements_on_diagram`, `layout_connectors` and `create_baseline` — is `deny`. When EA is enabled, the non-destructive operations are allowed and `clone_*`, `apply_baseline`, `export_element_linked_documents`, `import_element_linked_documents` are denied. The orchestrator block is always all-deny. The installer logs the resolved mode (for example `EA MCP: disabled (server "ea") — ea_* permissions rendered as deny`), and when the wizard runs in the same invocation the answers it just wrote are re-read so both the server name and availability are reflected in the installed copies. A soft check for a matching `mcpServers` entry in `.kilo/kilo.jsonc` runs only when EA is enabled; it never modifies the config.

---

## 4. Post-install setup

1. **Configure** — run `node install/generate-instructions.js` and fill in `ba-pipeline-instructions.md`.
2. **Generalize skills** — remove residual project-specific references; everything project-specific belongs in the config.
3. **Set up integrations** — configure the MCP connectors your toolchain needs (databases, browser, Git) in `.kilo/kilo.jsonc`.
4. **Adjust templates** — point template paths in the config to your organization's templates. Templates referenced generically must exist at the configured paths.
5. **Define conventions** — adapt naming, language, and quality-gate policies; accumulate skill memory over time ([`skill-memory.md`](skill-memory.md)).

---

## Related

- [`../README.md`](../README.md) — project overview
- `../ba-pipeline-instructions.md` — the project config file (generated by the installer)
- [`reference-protocols.md`](reference-protocols.md) — how config reaches each skill/subagent
- [`skills-reference.md`](skills-reference.md) — which config sections each skill reads
- `install/init.js`, `install/generate-instructions.js` — installer and wizard

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4.1-flash*
