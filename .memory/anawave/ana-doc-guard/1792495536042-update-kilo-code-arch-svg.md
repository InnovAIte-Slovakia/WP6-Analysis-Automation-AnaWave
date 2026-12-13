---
operation: update-kilo-code-arch-svg
file: docs/AnaVawe/media/kilo-code-architecture.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "analyze repo, analyze docs/AnaVawe/media/kilo-code-architecture.svg it is up to date with repo; if not fix it"
---

## Prompt

User asked whether `docs/AnaVawe/media/kilo-code-architecture.svg` (Figure 4 of D6.2) is up to date with the repo, and to fix it if not.

## Solution

1. Classified the figure: Figure 4 is embedded by both `docs/AnaVawe/D6.2-Overview.md` (§Architecture) and `docs/AnaVawe/references/D6.2-Software-Tools-Software-Models.md` (§4.3). Git showed it untouched since 2026-07-20 while sibling D6.2 figures (2, 3, 5, 6, 7) were regenerated 2026-10-13/20 → stale, same treatment as siblings.
2. Compared against current sources of truth: `README.md` (Architecture/sections), `docs/ba-pipeline/BA-subagent-architecture.md`, `.kilo/agents/anawave/` and `.kilo/kilo.jsonc`. Stale points: Agent Core lacked `ba-orchestrator` + delegated phase subagents (`impact-analyst` Steps 6–8, `ui-verifier` Step 7A, `delivery-agent` Steps 9–11); "MCP EA Client" unconditional (now optional/config-gated, default off); "Database & Browser — Oracle, Playwright" did not reflect `db-guru`/`mongo-guru` by config; EA Repository ext box showed unconditional Read/Write instead of optional with Mermaid `.md` as default source of truth; template set missed BA Brief/developer assignment; no mention of `.anawave-memory` or `ba-pipeline-instructions.md`.
3. Regenerated the SVG preserving visual identity (palette, four layers, LLM box, QA loop, legend): canvas 900x700, Agent Core keeps Workflow Orchestrator/Skills Manager/Context Manager boxes (delivered semantics) but names `ba-orchestrator`, adds a "Phase Subagents (delegated)" strip, skill-memory and config-injection sublabels; Integration Layer gains a 4th box; QA loop sublabel now "3 phase gates" with the green feedback arrow rerouted to actually land on the Agent Core left edge; AI marking comment + visible 8px label added.
4. Added identical `> **Figure updated (2026-10-20):**` blockquotes after the Figure 4 caption in both docs (payload explains deltas; caption/body text preserved) + top change-log row in D6.2-Overview.md + dated HTML comment annotation in the detailed study tail.
5. Validated: XML parse, `url(#…)` marker refs resolve, viewBox, and that both embeds/notes exist. Wrote this memory.

## Pitfalls

- Geometric trap in the delivered layout: External-Systems box notes were LEFT-anchored at x=135 inside a 170px box starting at x=50 — any note longer than ~19 chars overflows into the neighbouring box gutter. Fix: `text-anchor="middle"` on every line in the four ext boxes.
- The delivered QA-loop green arrow (`M160 340 L160 310`) pointed into empty canvas — the loop must re-enter the Agent Core; reroute with an L-bend to the layer's left edge instead of keeping the blind vertical.
- Delivered concepts (Skills Manager, Context Manager, ~1,130-term vocabulary, Angular/Java-C# stack) belong to the preserved EA-era text — keep them in the figure, add the current names alongside rather than replacing them.
- The detailed study in `references/` has no Change Log table (only dated `<comment>` annotations at the tail); the Overview doc has the table — update-note goes to both, the row only to the Overview.
