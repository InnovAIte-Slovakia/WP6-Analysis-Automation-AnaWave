---
operation: align-t6-1-workflow-diagram-v2-svg
file: docs/AnaVawe/media/T6-1-workflow-diagram-v2.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "is docs/AnaVawe/media/T6-1-workflow-diagram-v2.svg up to date ? / fix it so its up to date"
---

## Prompt

User asked whether `docs/AnaVawe/media/T6-1-workflow-diagram-v2.svg` (Figure 1 of D6.1, embedded in BOTH `D6.1-Overview.md` and the detailed study) is up to date, then requested the fix.

## Solution

1. Verdict: ONE stale point — Step-5 box still `5. Create Diagrams (Mermaid)`, pre-dating the 2026-10-20 exclusive-by-EA-availability canon (`a725556`). Everything else current: mandatory shading 1,2,3,4,7 matches the workflow v2.0 summary table; no "Mermaid-only" subtitle claim (v2.svg has no subtitle); Phase 4 ends at step 11.
2. Fixed the SVG (validated XML): Step-5 label → `5. Create Diagrams (Mermaid — EA No)` — verbatim same label as processing-pipeline.svg box 5 and Figure 2 (T6-1-workflow-diagram-3.svg) from the same canon; added `.note-text` class; TWO note lines below the legend (y=345/361, centered) carrying the exclusivity rule + EA-Yes path with wording identical to Figure 2's mapping box; dated comment added.
3. Dual doc-side records (Figure 1 is embedded in two documents): (a) detailed study — `Update (2026-10-20)` line appended as a second blockquote line to the 2026-10-12 Figure-updated blockquote + new tail comment; (b) `D6.1-Overview.md` — new `20.10.2026` change-log row (per docs/README.md: updates noted in referencing documents; Overview change-log rows were the established pattern for Figure 1, study tail comments for both figures).

## Pitfalls

- **Single-source-of-change trap**: unlike Figure 2 (referenced only by the study), Figure 1 lives in two documents — fix needs BOTH the Overview change-log row AND the study blockquote/tail comment; forgetting either leaves docs inconsistent.
- Mandatory-rect count sanity check: the legend swatch shares the `step-rect-mandatory` class, so grep counts 6 for the 5 mandatory steps (1,2,3,4,7) — don't misread the extra match as an error.
- Note-line placement: legend row ends at y≈315, Total-time block at x=780 y≤280; note lines at y=345/361 centered (width ≤ ~525px for the 87-char line at 12px) clear both.
- Wording parity across figures matters: reuse Figure 2's mapping-box sentences verbatim ("Step 5: Mermaid (EA No, default) OR EA (EA Yes) — exclusive, never both") rather than paraphrasing — auditors diff sibling figures.
- No Step-0 box added: both T6-1 figures intentionally skip cross-cutting Step 0 (Config Injection) — consistency with each other beats exhaustive step enumeration here.
