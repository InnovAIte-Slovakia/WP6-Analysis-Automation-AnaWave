---
operation: fix-t6-1-workflow-diagram-3-mapping-box-width
file: docs/AnaVawe/media/T6-1-workflow-diagram-3.svg
date: 2026-10-21
ai: litellm/glm-5.3
prompt: "fix size of current v2.0 mapping box, the text overflow it docs/AnaVawe/media/T6-1-workflow-diagram-3.svg\ncheck other sizes of boxes if the text inside them doesnt overflow"
---

## Prompt

User reported text overflowing the "Current v2.0 Mapping" summary box in `docs/AnaVawe/media/T6-1-workflow-diagram-3.svg` and asked to fix the box size; follow-up: check all other boxes in the figure for text overflow.

## Solution

1. Measured every label against its box using Arial/Helvetica AFM advance widths (units/1000 × font-size; regular and bold tables) — exact, renderer-independent.
2. Mapping box: the Phase 3/4 line is ~511px at 12px vs the 500px box (2026-10-20 enlargement raised height 60→95 but kept width). Fix: rect `x=200 width=500` → `x=30 width=840`, edges aligned with the four phase containers; center stays 450 so all centered lines remain correct, no text edits.
3. Full-audit findings and fixes:
   - Step 5 label "5. Create Diagrams (Mermaid — EA No)" = ~197px at 11px vs 170px box (real overflow, ~14px/side). Fix: box height 25→40, label on TWO lines ("5. Create Diagrams" 95px / "(Mermaid — EA No)" 99px), canon wording preserved verbatim — shortening was already rejected in the 2026-10-20 canon alignment.
   - Phase 2 title "Phase 2: Use Case Design" = ~199px at 16px bold vs 200px container (touches/overlaps the 2px border stroke). Fix: wrapped to two lines like Phase 1's precedent ("Phase 2:" / "Use Case Design").
   - Tolerated tight fits left as delivered: 7A label (2.2px/side clear), Phase 3 title (4.4px/side clear).
4. Doc-side records (referencing doc = D6.1 study, NOT D6.1-Overview.md which embeds Figure 1 only): 2026-10-21 Update line in the Figure-2 blockquote + dated tail comment amended to cover the full audit; dated SVG header comment. XML validated; post-fix re-measurement: ALL LABELS FIT.

## Pitfalls

- **When enlarging a text box for added lines, check BOTH dimensions.** The 2026-10-20 session budgeted height only; the longest line silently overflowed horizontally.
- **Char-count label budgets are unreliable — measure pixels.** The "37-char marginal fit" heuristic from memory 1792501126208 was derived for 220px boxes at 12px bold (processing-pipeline.svg) and wrongly reused for 170px/11px: 37 chars = 197px, a 27px overflow. Always compute AFM widths for the actual geometry.
- When a canon label physically cannot fit one line, **two-line it in a taller box (verbatim wording) rather than shorten** — preserves canon; the prior session had already rejected shortened variants ("lose the verb").
- Phase-title wrap precedent: Phase 1 is already two-line ("Phase 1: Discovery" / "& Analysis") — long titles wrap as "Phase N:" / "<full name>"; keeps 16px bold uniform.
- Tight-fit tolerance in this figure family: ≥2px/side clear of the stroke is "tolerated" (7A since delivery); <1px/side = touching = fix.
- **Sibling figures (user approved fixing Figure 1 in the same session):** `T6-1-workflow-diagram-v2.svg` fixed the same way — four labels wrapped to two lines within the same 28px boxes (Steps 1, 4, 5, 7; wording preserved), Phase-2 title wrapped to two lines at y=80/95 (raised 5px above the Phase-1 pattern's 85/100 because Phase-2 boxes start at y=100 — line 2 descenders clear the Step-4 box top by ~2.7px). Required records: study-doc Figure-1 blockquote line + tail comment AND a D6.1-Overview.md change-log row (Overview embeds Figure 1). `processing-pipeline.svg` (D6.2 Figure 3, 220px/12px bold): step-5 label 224.1px vs 220px box — marginal ~2px/side overflow, NOT fixed (user chose Figure 1 only); flag if D6.2 figures get a layout pass.
- v2.svg two-line treatment differs from diagram-3's by geometry: v2 keeps 28px boxes (rows 33px apart, 5px gaps — taller boxes would collide), baselines at box-top +12/+23 (11px leading); diagram-3's step 5 got a 40px box (+18/+30) because its column had free space. Each figure's geometry governs.
- Step 1 "…(MANDATORY)" in v2.svg (168.7px) technically fit but kissed the 1.5px stroke (inner clear 168.5px) — two-lined at first, then the suffix was removed at user request later the same day (see below).
- **Step-5 box label relabeled at user request (2026-10-21), superseding the a725556 default-state decision for the T6-1 figures:** second line is now "(Mermaid OR EA)" (was "(Mermaid — EA No)"). The box states the exclusive tool choice directly; the default-mode detail (Mermaid when EA Available = No) and the EA-Yes path stay in the note lines / mapping note / subtitle. Two-line structure stays — even the shortened one-line label is ~189px vs the 170px box. `processing-pipeline.svg` keeps its original 5/5b box labels (physical both-modes drawing). The 2026-10-20 Update lines in the study doc remain as historical records of the earlier wording.
- **Audit dimensions matter: text-in-box is not enough.** The first overflow pass measured only label-vs-box widths and missed that v2.svg's Phase-4 container (h=130, bottom y=190) was overflowed by the Step-11 box (y=166–194, 4px out) with the "~15 min (AI)" time label floating outside — pre-existing since the 2026-10-12 redraw. Fixed same day: container 130→160 (bottom 220 = 15px below the last time-label baseline, Phase-3's padding pattern). Always run a box-in-container containment check too.
- **2026-10-22, time-footer placement fixed in v2.svg at user request — content-fitted, NOT standardized:** the user explicitly rejected the same-day equal-height (205px) layout. Final design: containers keep per-phase heights (176/143/209/176 for 3/2/4/3 boxes) with UNIFORM offsets — time footer baselines at last-box-bottom +14/+27 (13px spacing), container bottom +15 below the last time baseline. Phase 4 kept its added "1.5-2.5h (Human)" line; Total restored to original y=260/280 (24px clear of Phase-4 bottom 236). Lesson: when the user says "fix placement", confirm whether they want uniform-anchored (equal containers) or uniform-relative (content-fitted) — this user wanted the same SPACE under the last step, not the same absolute position. Step rows stay aligned (first row y=100, pitch 33) — that part of the standardization was kept and not objected to.
- Delivered-number nuance (flagged, NOT fixed): figure Total says "6.5-14.5h (Human)" but the per-phase Human estimates sum to 7-14.5h (5.5-12 + 1.5-2.5). Delivered arithmetic inconsistency; do not silently change totals.
- Legend swatches at y=300 use step-rect* classes AND are followed by <text> — regex-based containment checks must exclude y≈300 or they false-positive (bit me twice now).
- **Coloring canon (workflow v2.0 summary table):** mandatory = 1,2,3,4,7 (yellow step-rect-mandatory); optional = 5,6,7A,8 (green step-rect-optional); auto = 9,10,11 (white step-rect). v2.svg verified correct and matches processing-pipeline.svg's scheme. The "(MANDATORY)" text-suffix inconsistency was RESOLVED at user request: suffixes removed from v2.svg Steps 1/4/7 (yellow fill + legend are the sole mandatory encoding), labels reverted to single lines (88/97/110px — supersedes the same day's two-line treatment of those boxes; Step 5 stays two-line). `processing-pipeline.svg` still carries "(MANDATORY)" suffixes on Steps 1/3/4/7 — remove there too only if the user asks (they previously scoped it out).
