<!-- Generated/modified by AI Kilo Code 7.8.18-gratex-024, used model gti-litellm/deepseek-v4.1-flash -->

# AnaWave Documentation Index

This folder contains the AnaWave reference documentation, organized into two areas: the current BA-pipeline reference and the AnaWave deliverables.

> **Accuracy note:** `docs/ba-pipeline/` is maintained reference documentation derived from the live repo (`skills/`, `agents/`, `reference/`, `install/`); if they disagree, the repo is authoritative. `docs/AnaWave/` is the project deliverable set documenting the tool's development and its full creation history. Assets kept aligned with the current pipeline are marked **Current**.

---

## Areas

| Area | Path | Status | Purpose |
|------|------|--------|---------|
| **BA Pipeline reference** | `ba-pipeline/` | Current | Workflow, subagent architecture, skills, configuration, protocols |
| **AnaWave deliverables** | `AnaWave/` | Deliverables | D6.1 / D6.2 research deliverables + figures |

---

## BA Pipeline reference (`ba-pipeline/`)

| Document | Description |
|----------|-------------|
| [`workflow/BA-workflow-complete-process-v2-en.md`](ba-pipeline/workflow/BA-workflow-complete-process-v2-en.md) | The canonical 11-step / 4-phase workflow, all steps, iterations, Simple vs Complex paths |
| [`workflow/workflow-diagram.md`](ba-pipeline/workflow/workflow-diagram.md) | Mermaid flowchart of the end-to-end pipeline — orchestrator, subagents, inline skills, human approval gates, feedback loops (rendered as [`workflow-diagram.svg`](ba-pipeline/workflow/workflow-diagram.svg)) |
| [`BA-subagent-architecture.md`](ba-pipeline/BA-subagent-architecture.md) | Why the pipeline is split into 1 orchestrator + 3 subagents, step budgets, models, review gates |
| [`skills-reference.md`](ba-pipeline/skills-reference.md) | Catalog of all 16 skills and which workflow step each serves |
| [`configuration-and-installation.md`](ba-pipeline/configuration-and-installation.md) | Installer, `ba-pipeline-instructions.md` config file, and the interactive wizard |
| [`reference-protocols.md`](ba-pipeline/reference-protocols.md) | Config-injection protocol and naming-conventions cross-check protocol |
| [`skill-memory.md`](ba-pipeline/skill-memory.md) | `.memory/anawave/<skill>/` — per-skill persistent operation memory |
| [`diagram-conventions.md`](ba-pipeline/diagram-conventions.md) | Mermaid diagram file naming, `filepath#nodeID` element identity, sandbox rules |

### Architecture source of truth

Architecture is expressed as **Mermaid fenced blocks in `.md` diagram files**, with element identity `filepath#nodeID` (default mode). Enterprise Architect is an **optional, config-gated integration (default off)**: when EA Available: Yes, Step 5 selects the diagram path **exclusively** — the diagrams live in the EA model only (no Mermaid `.md` copies) and Steps 6/8 use the EA model. See [`diagram-conventions.md`](ba-pipeline/diagram-conventions.md) and the workflow Step 5/6/8.

---

## AnaWave deliverables (`AnaWave/`)

| Document | Description |
|----------|-------------|
| [`D6.1-Overview.md`](AnaWave/D6.1-Overview.md) | Overview and links to the full D6.1 study |
| [`references/D6.1-Formalized-Approach-Automated-Processing-v5-study.md`](AnaWave/references/D6.1-Formalized-Approach-Automated-Processing-v5-study.md) | Full D6.1 study v5 — current (baseline study with nine experiments, current-state progress, AnaWave toolkit) |
| [`references/D6.1-Business-Analysis-Publications.md`](AnaWave/references/D6.1-Business-Analysis-Publications.md) | Supporting publication references |
| [`D6.2-Overview.md`](AnaWave/D6.2-Overview.md) | Overview and links to the current D6.2 v2.0 study |
| [`references/D6.2-Software-Tools-Software-Models-v2.md`](AnaWave/references/D6.2-Software-Tools-Software-Models-v2.md) | **Current** D6.2 v2.0 — current-state revision: T6.2 tools, workflow, agents, skills, model layer, multi-database impact, configuration and memory |
| [`media/MERMAID-INTEGRATION-diagram.md`](AnaWave/media/MERMAID-INTEGRATION-diagram.md) | **Current** Mermaid integration diagram (documents the EA Available: No default mode) |

---

## Related (outside `docs/`)

- [`../README.md`](../README.md) — project overview, installation, reusable components
- [`../install/generate-instructions.js`](../install/generate-instructions.js) — generates `ba-pipeline-instructions.md`, the per-project configuration file (single source of project values)
- [`../reference/config-injection.md`](../reference/config-injection.md) — canonical config-injection protocol
- [`../reference/naming-conventions.md`](../reference/naming-conventions.md) — canonical naming cross-check protocol

---

*Generated/modified by AI Kilo Code 7.8.18-gratex-024, used model gti-litellm/deepseek-v4.1-flash*
