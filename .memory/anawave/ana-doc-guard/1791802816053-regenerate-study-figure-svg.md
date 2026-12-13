---
operation: regenerate-study-figure-svg
file: docs/subagents-ba-pipline-study/media/Figure2-production-pipeline-configuration.svg
date: 2026-10-12
ai: litellm/glm-5.3-flash
prompt: "is docs/subagents-ba-pipline-study/media/Figure2-production-pipeline-configuration.svg up to date with repo? if not fix it"
---

## Prompt

User asked whether the Figure 2 SVG (production pipeline configuration) in the subagent BA pipeline study doc folder is up to date with the repo, and to fix it if not.

## Solution

1. Read both figure SVGs in `docs/subagents-ba-pipline-study/media/` and grep the study markdown for figure references.
2. Compared Figure 2 against the current sources of truth: `docs/ba-pipeline/BA-subagent-architecture.md` and `.kilo/agents/anawave/` (4 agents, 3 review gates, Mermaid-only Steps 6/8, db-guru/mongo-guru by config).
3. Found Figure 2 outdated (study-time architecture). Figure 1 had already been regenerated 2026-10-12 with an update-note blockquote pattern in the markdown — reused that exact pattern for consistency.
4. Regenerated Figure 2 SVG: `ba-orchestrator` Steps 0–5 inline (loops 3↔4 / 7→4, 3 gates, steps:60), `impact-analyst` Steps 6→7→8 with db-guru|mongo-guru by config (steps:70), new `ui-verifier` dashed optional box Step 7A Browser MCP (steps:30) wired pre-UC (from orchestrator) and post-impact (from impact-analyst), Approval Gate labeled "3 of 3" with Gates 1&2 note, delivery-agent Steps 9–11 (steps:40), Final Review optional, corrections feedback path gate→orchestrator, 7→4 loop path with NEW_UC_DEPENDENCY label, updated caption "(updated 2026-10-12 to the current repo architecture)". Added AI marking comment + `<metadata>` per repo rule.
5. Added matching update-note blockquote after the Figure 2 caption line in `SUBAGENT-PIPELINE-STUDY-v1.md` (mirroring the Figure 1 note at its figure).
6. Validated: XML parse + all `url(#id)` references resolve (python script).

## Pitfalls

- The study markdown body is preserved as delivered — do NOT rewrite body text; add an update-note blockquote under the figure instead.
- Keep Figure 2's original visual identity (tagged box themes, arrow colors) rather than copying Figure 1's tier layout; the figures serve different purposes.
- `writing-mode="tb"` vertical labels sit on the glyph baseline column — place them ≥ 10px away from path lines to avoid visual collisions.
- Original Figure 2 had a caption text inside the title box area (y=50 overlapping box y=15..55); render captions at the canvas bottom like Figure 1 does.
