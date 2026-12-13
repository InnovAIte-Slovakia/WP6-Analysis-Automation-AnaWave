---
file: docs/AnaVawe/media/repository-integration.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "docs/AnaVawe/media/repository-integration.svg (analyze; up to date with repo? fix if not)"
---

## Prompt

User asked whether Figure 5 (`repository-integration.svg`) is up to date with the repo, and to fix it if not.

## Solution

1. Compared the figure against the canon: `skills/mongo-guru/SKILL.md` (collections/documents/fields/indexes), `skills/identify-impact-analysis/SKILL.md` Step 7 ("Identify Tables / Collections"), and the dual-DB treatment applied to Figure 6 in commit `a725556` ("DB layer covers SQL and MongoDB objects").
2. Found the residual staleness: DB layer sublabel read "Tables, Views, Procedures" — SQL-only terms, missing MongoDB Collections even though the skill box above it already lists `db-guru / mongo-guru`. Same gap that was fixed for Figures 3/6 in `a725556`. The figure was NOT touched by `a725556` (last changed 13.10).
3. Fixed the SVG (validated XML): sublabel → "Tables, Views, Procedures, Collections" (37 chars, fits the 220px box); added a dated comment (the file previously carried no in-file refresh comment, unlike sibling figures).
4. Confirmed the rest is current: BL "Service Classes, DAC Methods" (project `Dac` convention), UI "Angular Components, Screens" (frontend Angular), `playwright-analysis` skill, CHR fan-out + convergence arrows, legend. The figure has no Architecture-source element, so the Step-5 EA/Mermaid exclusivity is out of its scope.
5. Added matching records per repo convention: follow-up blockquote after the Figure 5 caption in both `D6.2-Overview.md` and `references/D6.2-Software-Tools-Software-Models.md` (link targets mirroring each file's existing 13.10 note); new Figure-5 Change Log row in Overview; follow-up tail comments in both docs.

## Pitfalls

- Text-width budget: DB sublabel centered in a 220px box — 37 chars at 10px ≈ 190px is the safe ceiling; longer strings overflow into the neighbouring box gutter (same trap as the 13.10 external-box fix recorded in memory).
- This figure is about the three impact-analysis repositories; do NOT add Step-5/EA-mode elements here — those belong to Figures 3 and 6.
- The study doc has no Change Log table — records go as dated `<comment>` annotations only; the Overview carries both the blockquote, the tail comment, and the table row.
