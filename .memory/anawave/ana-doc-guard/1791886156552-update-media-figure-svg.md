---
operation: update-media-figure-svg
file: docs/AnaVawe/media/T6-1-workflow-diagram-v2.svg
date: 2026-10-13
ai: litellm/glm-5.3-flash
prompt: "analyze repo, analyze docs/AnaVawe/media and compare it against repo; if the file in docs/AnaVawe/media isnt up to date with repo, fix it"
---

## Prompt

User asked to analyze the repo, analyze `docs/AnaVawe/media`, compare it against the repo, and fix any file that is not up to date.

## Solution

1. Classified all media files: `T6-1-workflow-diagram-v2.svg` (Figure 1 of D6.1, redrew 2026-10-12 to v2.0 mapping) and `MERMAID-INTEGRATION-diagram.md` are the **maintained current-state figures**; the remaining 8 EA-era SVGs + `T6-1-workflow-diagram-3.svg` are delivered archival artifacts (annotated, preserved as delivered — per `docs/README.md`).
2. Verified `MERMAID-INTEGRATION-diagram.md` against the repo (Mermaid-only, `filepath#nodeID`, no MCP, impact-analyst/delivery-agent, db-guru/mongo-guru by config, Service Map CSV, orchestrator baseline commit) — current, no change.
3. Compared `T6-1-workflow-diagram-v2.svg` against `README.md`, `docs/AnaVawe/D6.1-Overview.md` mapping note, and `docs/ba-pipeline/workflow/BA-workflow-complete-process-v2-en.md` summary table: figure shaded only 1/4/7 as mandatory while the current mandatory set is **1, 2, 3, 4, 7** (Steps 2–3 were left white).
4. Fix: flipped Steps 2–3 rects to `step-rect-mandatory` (kept original label text — shading carries the semantics, per figure caption "mandatory steps are shaded"); added dated AI-marking comment; appended change-log row in `D6.1-Overview.md`; added a dated "Update" line inside the existing Figure-updated blockquote in `D6.1-Formalized-Approach-Automated-Processing-v4-study.md`.
5. Validated: XML parse, `url(#…)` marker refs resolve, mandatory/optional rect counts.

## Pitfalls

- Mandatory sets differ per workflow version: v1.0 = 1,2,3,5,7; v2.0 = 1,2,3,4,7 — when checking a figure against the repo, use the v2.0 sources (`README.md`, ba-pipeline workflow summary table), never the delivered D6.1 text.
- Longer step labels with `(MANDATORY)` suffix overflow the 170px step rects (the existing figure already tolerates ~11px centered overflow on steps 4/7;Steps 2–3 text would exceed the phase box) — prefer updating only the fill/shading, label text stays as delivered.
- `docs/README.md` says all `AnaVawe/media/*.svg` are archival, which understates the T6-1-v2 figure that IS deliberately maintained (redraw logged in D6.1-Overview change log) — classify by *who references the figure as "current"*, not by the wildcard statement.
