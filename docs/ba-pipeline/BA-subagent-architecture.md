# BA Pipeline Subagent Architecture — Design Conclusion

**Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3**

---

## Context

This document captures the design analysis and conclusion from a conversation evaluating whether the BA pipeline (defined in `workflow/BA-workflow-complete-process-v2-en.md`) should be decomposed into subagents, and if so, how.

Two questions were evaluated:
1. Should the pipeline use subagents at all?
2. Should the `impact-analyst` subagent be split further — one agent per tool?

---

## 1. Problem Statement

The original `business-analyst` agent was a single monolithic agent executing an 11-step pipeline across 4 phases. It must:

- Load 5+ skills sequentially (pre-flight cost)
- Accumulate artifacts in one context window (BA Brief → FR/NFR → UC docs → architecture element lists → Impact Lists → Proposal)
- Handle 4 fundamentally different tool categories: document I/O, Mermaid diagram file I/O (analysis/edit), bash/DB CLI, browser automation
- Navigate iteration loops that cross phase boundaries
- Operate within a `steps: 80` budget covering the full complex path

This architecture creates **context pressure, tool sprawl, and fragility** — a failure in Step 7A (browser timeout) can kill the whole run including already-completed Steps 1–6.

---

## 2. Decomposition Principles Applied

Three criteria govern where to draw subagent boundaries:

| Criterion | Meaning |
|-----------|---------|
| **Responsibility boundary** | One coherent analytical goal per agent, not just one tool |
| **Failure domain isolation** | A tool failure should kill only the agent that uses it |
| **Iteration loop integrity** | Agents that iterate with each other must stay in the same context |

---

## 3. Full Tool & Coupling Map

```
PHASES 1+2 — Discovery & UC Design (Steps 1–5)
  Step 1: ana-doc-guard                    📄 File I/O only
  Step 2: read-change-request-specification 📄 File I/O only
  Step 3: elicit-requirements              📄 File I/O only
  Step 4: write-use-cases                  📄 File I/O + docx
  Step 5 (EXCLUSIVE by EA availability — one path only):
    EA Available: No (default) → create-diagrams-in-mermaid       📄 Mermaid markdown files (sole Step-5 path of the mode)
    EA Available: Yes → create-diagrams-in-ea (EA MCP server, delegated to impact-analyst;
        EA Test package, names UC_[ID] — …, BPMN_[ID] — …, SEQ_[ID] — …; no .md copies in this mode)
  Iteration: 4 ↔ 3 (requirements ↔ UC design)

PHASE 3 core — Impact Analysis (Steps 6, 7, 8)
  Step 6: analyze-mermaid-diagrams          📄 Mermaid diagram file analysis (read-only; default)
       (alternative: analyze-ea-model via the EA MCP server — only when EA Available: Yes, config-gated)
  Step 7: identify-impact-analysis          💻 bash/grep + 🗄 db-guru (SQL/relational DB) / mongo-guru (MongoDB) CLI, selected by Database type from config
  Step 8: propose-model-changes             📄 Applies changes to Mermaid diagram .md files (default)
       (alternative: EA apply path via ea_* MCP tools, baseline = ea_create_baseline — only when EA Available: Yes)
  Chain: 6 → 7 → 8 (one reasoning arc)

PHASE 3 optional — UI Verification (Step 7A)
  Step 7A: playwright-analysis             🌐 Browser MCP only
  Callable: pre-UC (before Step 4) OR post-impact (after Step 7)

PHASE 4 — Delivery (Steps 9–11)
  Step 9:  create-solution-proposal        📄 File I/O only
  Step 10: create-dev-assignment           📄 File I/O only
  Step 11: write-test-cases               📄 File I/O only
```

**Cross-phase iteration:** `7 → 4` — if impact analysis reveals new UC dependencies, orchestrator re-enters Phase 2.

**Step 0 — PROJECT INSTRUCTIONS (config injection, all agents):** every agent runs Step 0 before Step 1. The `ba-orchestrator` is the **sole reader** of `ba-pipeline-instructions.md` and injects the extracted config values (project name & document language, folders, step activation) into downstream contexts — inline skill preambles and subagent dispatch prompts — per [`reference/config-injection.md`](../../reference/config-injection.md). Subagents must **not** re-read the config file in pipeline mode; the injection IS the config.

---

## 4. Why NOT Split Per Tool

Splitting at the tool level would yield 4–5 micro-agents. This fails for three concrete reasons:

### Reason 1 — Steps 6→7→8 are one reasoning chain, not three tasks

Step 6 finds architecture elements (the `filepath#nodeID` Element Registry from the Mermaid diagram `.md` files). Step 7 uses those to confirm BL/DB objects are architecturally consistent. Step 8 applies the changes to the same diagram files based on what Steps 6+7 found. Splitting this chain means passing a large element registry across agent boundaries — the receiving agent has no context for *why* those elements were selected, leading to shallow, disconnected change application.

### Reason 2 — Step 8 (`propose-model-changes`) has no standalone value

Its skill file is 9 lines. It is a capstone synthesis of the preceding analysis, not an independent capability. Making it a separate agent introduces orchestration overhead for zero benefit.

### Reason 3 — db-guru/mongo-guru are sub-skills, not an agent

`db-guru` (SQL/relational DB) and `mongo-guru` (MongoDB) are already correctly modeled as **skills** (CLI tool invocations inside Step 7, selected by the Database type from config), not agents. Elevating them to an agent would mean an agent that does nothing but run `db-find-table` / `mongosh` commands and return results — the wrong abstraction level.

---

## 5. Why Step 7A IS the Right Boundary

`playwright-analysis` is architecturally different from Steps 6/7/8 on every dimension:

| Dimension | Steps 6+7+8 | Step 7A |
|-----------|-------------|---------|
| Tool set | Mermaid diagram file tools + bash + DB CLI | Browser MCP exclusively |
| Optionality | Step 7 mandatory; 6+8 optional | Always optional |
| Invocation point | Fixed position in pipeline | Callable at Step 3 (pre-UC) OR Step 7 (post-impact) |
| Failure mode | DB timeout, malformed diagram file | Browser crash, network, login failure |
| Output coupling | Element Registry (`filepath#nodeID`) feeds directly forward | Screen evidence is verification only — does not change Impact Lists |
| Blast radius of failure | Kills architecture-analysis work | Kills only visual verification |

Step 7A is already "the right shape" for a subagent — independently callable, clean input/output contract (screen name → analysis file + screenshots), and its failure does not compromise any mandatory step.

---

## 6. Final Recommended Architecture: 4 Agents

```
┌─────────────────────────────────────────────────────────────────────┐
│  ba-orchestrator  (replaces the original business-analyst)          │
│  • Runs Phases 1+2 inline (Steps 1–5)                               │
│  • Handles 3↔4 iteration loop natively                              │
│  • Decides Simple vs Complex path                                    │
│  • Delegates to subagents; waits for file artifacts                 │
│  • Handles 7→4 loop: re-runs Phase 2 if impact reveals new UC deps  │
│  • Owns all human review gates (Phases 1, 2, 3)                     │
│  • steps: 60                                                         │
└──────────────┬──────────────────────────────────────┬───────────────┘
               │                                      │
               ▼  (delegates after Phase 2
                   human review gate)          ▼  (optional, on-demand)
┌──────────────────────────────┐    ┌──────────────────────────────────┐
│  impact-analyst  (subagent)  │    │  ui-verifier  (subagent)         │
│  • Step 6: analyze-mermaid-  │    │  • Step 7A: playwright-analysis  │
│    diagrams (file tools)     │◄──►│  • Browser MCP exclusively       │
│  • Step 7: identify-impact   │    │  • Input: screen name/route      │
│    (bash + db-guru/          │    │  • Output: analysis .md +        │
│    mongo-guru CLI)           │    │    screenshots in Temp/          │
│  • Step 8: propose-model-    │    │  • Callable pre-UC OR post-      │
│    changes (applies edits to │    │    impact — NOT strictly         │
│    diagram .md files)        │    │    sequential                    │
│  • steps: 70                 │    │  • steps: 30                     │
│  • Output: Impact Lists +    │    │                                  │
│    applied-changes report    │    │                                  │
└──────────────────────────────┘    └──────────────────────────────────┘
               │
               ▼  (delegates after human review of Impact Lists)
┌──────────────────────────────┐
│  delivery-agent  (subagent)  │
│  • Step 9: solution-proposal │
│  • Step 10: dev-assignment   │
│  • Step 11: write-test-cases │
│  • Pure file I/O — no MCP   │
│  • Invoked after approval    │
│    gate (human review)       │
│  • steps: 40                 │
└──────────────────────────────┘
```

### Model Assignments

Per-agent model assignments from the current agent definitions:

| Agent | Model |
|-------|-------|
| `ba-orchestrator` | `gti-litellm/glm-5.3-flash` |
| `impact-analyst` | `gti-litellm/deepseek-v4-flash` |
| `ui-verifier` | `gti-litellm/qwen3.6-35b-a3b` |
| `delivery-agent` | `gti-litellm/glm-5.3-flash` |

### Human Review Gates

There are **three** human review gates in the pipeline, all owned by `ba-orchestrator` (see [`agents/primary/ba-orchestrator.md`](../../agents/primary/ba-orchestrator.md)):

| # | Gate | After | Before | Artifacts presented to the user |
|---|------|-------|--------|---------------------------------|
| 1 | **Phase 1 Review Gate** | Steps 1–3 (Discovery) | Phase 2 (UC design) | BA Brief, FR/NFR table |
| 2 | **Phase 2 Review Gate** | Steps 4–5 (UC design + the one Step-5 diagram path: Mermaid `.md` when EA Available: No, EA diagrams when EA Available: Yes) | dispatching the Phase-3 chain (Steps 6–8) to `impact-analyst` | BA Brief (re-confirm), FR/NFR (re-confirm), UC docs, diagram deliverables of the active Step-5 path (Mermaid diagram files in Mermaid mode; EA diagrams in EA mode) |
| 3 | **Approval Gate** | Phase 3 (Impact Lists) | delegating to `delivery-agent` | Impact Lists, UC docs, flagged risks / new dependencies |

At each gate the orchestrator **STOPs and asks the user** and does not proceed until the user explicitly confirms (Phase 1 → Phase 2; Phase 2 → Phase 3 delegation; Impact Lists → Phase 4 delegation). The architecture diagram shows delivery gated on human review because that is the most consequential gate — but the same stop-and-confirm mechanism also protects the earlier phase boundaries.

---

## 7. State Handoff: What Crosses Agent Boundaries

All inter-agent state is **file-based** — consistent with how the pipeline already works:

| From | To | Artifact | Location |
|------|----|---------|----------|
| `ba-orchestrator` | `impact-analyst` | UC docs, FR/NFR table | `[CR/UC folder from config]/[UC pattern from config]` |
| `ba-orchestrator` | `ui-verifier` | Screen name/route (in prompt) | Inline context |
| `ui-verifier` | `impact-analyst` | Screen analysis .md + screenshots | `[Temp folder from config]/_work/playwright-files/` |
| `impact-analyst` | `ba-orchestrator` | Impact Lists | `[CR/UC folder from config]/[Impact analysis pattern from config]` |
| `impact-analyst` | `delivery-agent` | Impact Lists + applied model changes report | `[CR/UC folder from config]/[Impact analysis pattern from config]` |
| `ba-orchestrator` | `delivery-agent` | BA Brief, UC docs, FR/NFR | `[CR/UC folder from config]` |

No agent passes state via memory or context injection — only file paths. This is already the established pattern in the existing pipeline, making the transition low-risk.

### Skill Memory (persistent per-skill operation memory — not inter-agent state)

Separately from the file-based handoff above, every agent writes a per-skill memory entry to `.memory/anawave/<skill>/memory/` after each completed skill operation (filename `<ms-timestamp>-<operation>.md`, timestamp via `python3 -c "import time; print(int(time.time()*1000))"`; cross-skill sharing via relative `ln -s` symlinks), per each skill's `references/memory.md`. This is **persistent per-skill operation memory** for future sessions — it is NOT inter-agent state passing, so the "state is file-based artifacts" rule above is unaffected. Committing memory files remains the orchestrator's responsibility (subagents have no git permissions).

---

## 8. Step Budget Distribution

| Agent | Steps budget | Rationale |
|-------|-------------|-----------|
| `ba-orchestrator` | 60 | Phases 1+2: mostly document reads/writes, no slow MCP calls |
| `impact-analyst` | 70 | Diagram-file analysis/edit chains + DB queries add latency; may need multiple iterations tracing dependencies |
| `ui-verifier` | 30 | Browser automation: navigate → snapshot → screenshot, bounded set of actions |
| `delivery-agent` | 40 | 3 document generation steps, each substantial but no external MCP |
| **Total (sequential)** | **200** | vs the original single-agent **80** — the real budget available for complex CHRs |

---

## 9. Iteration Loop Handling

The two iteration loops require special attention in a multi-agent architecture:

### Loop `3↔4` (requirements ↔ UC design)

Stays entirely within `ba-orchestrator` — no cross-agent boundary. No change needed.

### Loop `7→4` (impact reveals new UC dependencies)

This crosses from `impact-analyst` back to `ba-orchestrator`. The mechanism:

1. `impact-analyst` writes Impact List with a flag: `⚠️ NEW_UC_DEPENDENCY: [description]`
2. `ba-orchestrator` reads the Impact List after handoff, detects the flag
3. `ba-orchestrator` re-enters Phase 2 (Step 4) to write the additional UC
4. `ba-orchestrator` re-delegates to `impact-analyst` with the updated UC set

This is clean — the loop is managed by the orchestrator reading file output, not by agents calling each other directly.

---

## 10. Summary Verdict

| Question | Answer |
|----------|--------|
| Should the pipeline use subagents? | **Yes** |
| Should it split per tool? | **No** — split per responsibility boundary |
| How many agents total? | **4** (orchestrator + 3 subagents) |
| Best boundary for subagent split? | Phase 1+2 inline / Phase 3 core inline / Phase 3 browser isolated / Phase 4 isolated |
| Is `playwright` its own agent? | **Yes** — unique tool set, optional, independently callable, different failure domain |
| Is `db-guru`/`mongo-guru` its own agent? | **No** — stay as skills invoked within `impact-analyst` (selected by the configured Database type) |
| Is `propose-model-changes` its own agent? | **No** — stays inline in `impact-analyst` as synthesis capstone |
| Are there human approval gates? | **Yes — three**, all owned by `ba-orchestrator`: after Phase 1 (BA Brief + FR/NFR), after Phase 2 (UC docs + diagrams), and after Phase 3 (Impact Lists, before `delivery-agent`) |

---

## 11. Agents to Create

Based on this conclusion, the following agent files implement the architecture:

| File | Replaces / New | Priority |
|------|---------------|----------|
| `agents/primary/ba-orchestrator.md` | Replaces the original `business-analyst` monolithic agent | High |
| `agents/ba-pipeline/impact-analyst.md` | New subagent | High |
| `agents/ba-pipeline/ui-verifier.md` | New subagent | Medium |
| `agents/ba-pipeline/delivery-agent.md` | New subagent | Medium |

For simple CHRs the orchestrator runs the simplified workflow (7 steps), so the full multi-agent overhead is only incurred on the complex path.

---

## Related Files

- [`workflow/BA-workflow-complete-process-v2-en.md`](workflow/BA-workflow-complete-process-v2-en.md) — Pipeline workflow reference (v2.0)
- [`agents/primary/ba-orchestrator.md`](../../agents/primary/ba-orchestrator.md) — Orchestrator agent (phases 1+2 inline, subagent dispatch)
- [`agents/ba-pipeline/impact-analyst.md`](../../agents/ba-pipeline/impact-analyst.md) — Impact analysis subagent (Steps 6–8)
- [`agents/ba-pipeline/ui-verifier.md`](../../agents/ba-pipeline/ui-verifier.md) — UI verification subagent (Step 7A)
- [`agents/ba-pipeline/delivery-agent.md`](../../agents/ba-pipeline/delivery-agent.md) — Delivery subagent (Steps 9–11)
- [`reference/config-injection.md`](../../reference/config-injection.md) — Config injection protocol + per-skill injection map
- `ba-pipeline-instructions.md` — Pipeline configuration (natural language config)

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3*
<!-- Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3 -->
