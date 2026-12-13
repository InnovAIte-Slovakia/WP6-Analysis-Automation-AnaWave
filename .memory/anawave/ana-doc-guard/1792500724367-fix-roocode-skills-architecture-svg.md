---
file: docs/AnaVawe/media/roocode-skills-architecture.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "docs/AnaVawe/media/roocode-skills-architecture.svg (analyze; up to date with repo? fix if not)"
---

## Prompt

User asked whether Figure 2 (`roocode-skills-architecture.svg`) is up to date with the repo, and to fix it if not.

## Solution

1. Compared the figure against the canon: `docs/ba-pipeline/skills-reference.md` v1.3 (step map rows 5b/6b: `create-diagrams-in-ea`, `analyze-ea-model` — optional/gated), `docs/ba-pipeline/diagram-conventions.md` v1.3 (Step 5 exclusive by EA availability), `agents/ba-pipeline/impact-analyst.md` pre-flight list. The figure was regenerated 13.10 for the "Mermaid-only skill set" and never reconciled with the 19/20.10 EA restoration (a725556 did not touch it — its media list covered Figures 3/4/6 only). The doc-side 13.10 blockquotes even claimed `analyze-ea-model` was "replaced", which skills-reference v1.1 (19.10) superseded.
2. Fixed the SVG using the chr-trace subline precedent (no geometry/box changes, no column re-pitch):
   - Step 5 box (`create-diagrams-in-mermaid`) gains subline `or create-diagrams-in-ea — EA Yes`
   - Step 6 box (`analyze-mermaid-diagrams`) gains subline `or analyze-ea-model — EA Yes`
   - Workflow bar grew 60→74px and gained the EA-Yes mode line: 5 = create-diagrams-in-ea (EA Test package, delegated to impact-analyst) and 6 = analyze-ea-model — exclusive, never both (orange #e65100 to match EA accents)
   - Dated follow-up comment added; historical 13.10 "removed" comment kept with supersession note
3. Confirmed the rest is current: Requirements/Delivery columns, db-guru/mongo-guru + playwright-analysis (7A) in Impact column, Integration hub (Mermaid .md via file tools), External Sources, legend, 4-column phase grouping per v2.0.
4. Added records per repo convention: follow-up blockquotes after the Figure 2 caption in `D6.2-Overview.md` and `references/D6.2-Software-Tools-Software-Models.md` (explicitly superseding the 13.10 "replaced" wording), new Overview Change Log row, tail comments in both docs.

## Pitfalls

- Avoided adding separate EA-skill boxes: a 6th impact box collides with the two hub arrows (zero-gap between column bottom and Integration hub), and compacting pitch shifts 10+ coordinates — subline annotation was the low-risk truthful rendering.
- Subline overflow tolerance: UC subline (33 chars ≈ 168px) exceeds its 140px box symmetrically into 40px gutters; verified no collision with neighboring columns (Requirement column right edge x=190, Impact column left x=410).
- Workflow-bar line 3 is the only place the delegation nuance (Step 5 EA path → `impact-analyst`) appears; the columns are phase-grouped and must not imply inline execution.
- `analyze-ea-model` box styling: no recolor — the "or … — EA Yes" wording + orange EA-mode bar line carry the exclusivity, matching the repo pattern (comments/notes carry mode semantics for visible "optional" wording).
