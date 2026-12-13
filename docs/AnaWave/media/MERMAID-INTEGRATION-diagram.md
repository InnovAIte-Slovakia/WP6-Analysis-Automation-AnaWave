# Mermaid Integration Architecture Diagram

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*

Mermaid-based successor of `ea-integration-diagram.svg` (the delivered D6.2 figure; the original is no longer retained in this repository). Since 2026-09-30 the pipeline is Mermaid-only: architecture analysis and model changes work directly on Mermaid diagram `.md` files via file tools — no modeling MCP server.

> **Update (2026-10-23):** the "Since 2026-09-30 the pipeline is Mermaid-only … no modeling MCP server" statement is superseded — EA has been restored as an optional config-gated tool. This diagram documents the EA Available: No (default) mode. When EA Available: Yes, Step 5 runs `create-diagrams-in-ea` (delegated to `impact-analyst`, EA Test package) and Steps 6/8 run `analyze-ea-model` / the `ea_*` apply path — exclusive, never both. See [`../../ba-pipeline/BA-subagent-architecture.md`](../../ba-pipeline/BA-subagent-architecture.md).


| Property | Value |
|----------|-------|
| Diagram type | Flowchart (per `create-diagrams-in-mermaid` conventions: ASCII node IDs, quoted labels, one diagram type per fenced block) |
| Subject | BA pipeline architecture integration (Mermaid — EA Available: No default mode) |
| Superseded artifact | `ea-integration-diagram.svg` (no longer retained) |

```mermaid
flowchart LR
    orchestrator(["BA Orchestrator"]) -->|"baseline commit (git)"| repo["Git Repository"]
    orchestrator -->|"delegate Phase 3"| analyst["impact-analyst subagent"]
    analyst -->|"read + grep"| diagrams["Mermaid diagram files — UC-[ID]-diagram.md / BPMN-[ID]-process.md / SEQ-[ID]-interaction.md"]
    analyst -->|"apply changes via edit"| diagrams
    diagrams -->|"change baseline / diff review"| repo
    analyst -->|"DB queries"| db["DB CLI — db-guru / mongo-guru"]
    analyst -->|"trace UI to BL"| sm["Service Map CSV"]
    orchestrator -->|"delegate Phase 4"| delivery["delivery-agent subagent"]
    diagrams -->|"mermaid fenced blocks embedded"| delivery
```

- **Element identity:** `filepath#nodeID` (e.g. `UC-042-diagram.md#uc1`) — no GUIDs, no MCP
- **Analysis (Step 6):** `analyze-mermaid-diagrams` builds the Element Registry from the diagram files
- **Changes (Step 8):** `propose-model-changes` applies node/edge changes via the `edit` tool; the orchestrator's pre-Phase-3 git commit serves as the baseline
- **Creation (Step 5):** `create-diagrams-in-mermaid` produces/releases the diagram files
