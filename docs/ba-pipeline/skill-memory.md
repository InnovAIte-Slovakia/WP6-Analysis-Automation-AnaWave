# Skill Memory (`.memory/anawave/`)

AnaWave carries **persistent per-skill operation memory** so that successful transformations and lessons learned survive across sessions and worktrees. Memory is not inter-agent state — it is a durable knowledge base keyed by skill.

---

## Location & layout

Memory lives **outside** the `.kilo/` permission-protected area and is committed to git:

```
.memory/anawave/
└── <skill>/
    ├── .gitkeep
    └── <ms-timestamp>-<operation>.md
```

- One directory per skill (e.g. `.memory/anawave/create-solution-proposal/`), with the entries stored **directly** in that directory — there is no `memory/` subfolder.
- Each entry filename is `<13-digit-millisecond-timestamp>-<operation>.md` (e.g. `1792500271227-fix-repository-integration-svg.md`), so entries sort newest-first.
- Every skill directory contains a `.gitkeep` so the folder survives in git even while it has no entries.
- Generated with: `python3 -c "import time; print(int(time.time() * 1000))"`.

---

## Reading from memory (MUST)

After loading the relevant reference file and analysing the task, grep the memory files for relevant past sessions:

```bash
# Use find -L to follow symlinks: shared memories are symlinked across skills,
# and BSD grep (macOS) ignores file symlinks even with -R, silently hiding them!
find -L ".memory/anawave/<skill>/" -type f -name '*.md' -exec grep -Hn "^prompt:" {} + | sort -r

# example
find -L ".memory/anawave/create-solution-proposal/" -type f -name '*.md' -exec grep -Hn "^prompt:" {} + | sort -r
```

Analyse (do not merely grep) the previous prompts, read the matching files, and pick the best memories for the task. If `prompt:` is empty (`prompt: ""`), use the filename as the operation hint — filenames encode the operation name and context. If still unsure, read the full file. Consult memory for multiple files — there may be several relevant entries. When suitable memory files are identified, state: `Found suitable memory files, using memory1, memory2 etc`. Always consult skill memory when encountering errors.

Memory files contain the process a previous task was solved with; follow it, and especially mine the **Pitfalls** and **Lessons learned** sections. Turn those into rules for the current process and add them to your checklists.

---

## Writing to memory

Each finished, user-approved transformation is stored in memory **unless trivial**. Write when any of these apply: skipped files, warnings, significant scope (multiple files/operations), errors (even resolved), user-specific guidance, or no prior record of this transformation type. When in doubt, write.

### File format

Required YAML front matter:

```yaml
---
operation: format-multiline
file: path/to/file.yaml
date: 2026-07-01
ai: model-name
prompt: "copy-paste the exact user message that triggered this operation"
---
```

- `prompt:` is a plain quoted single-line YAML string (grepable). Represent newlines as `\n`; do NOT use `|` or `>` block scalars.
- `operation:` matches a supported operation name.
- `file:` is the transformed file (omit if not applicable).

Required body after the front matter:

```markdown
## Prompt

Include `rephrased_prompt`, then the relevant user messages driving the task.

## Solution

The exact command(s) run and the result (e.g. converted output, before/after snippet).

## Pitfalls

Lessons learned, edge cases, or mistakes. Write `none` if everything went smoothly.
```

A memory file with only front matter and no body is incomplete and must not be committed.

---

## Sharing memory across skills

When a session uses multiple skills and the memory entry is relevant to more than one, write the canonical file into the skill that contributed most, then create a **relative symlink** in each other skill's memory folder:

```bash
# canonical file already written to ana-doc-guard memory
cd .memory/anawave/create-diagrams-in-mermaid
ln -s ../ana-doc-guard/1791802816053-regenerate-study-figure-svg.md 1792800000001-regenerate-study-figure-svg.md
```

Result:

```
.memory/anawave/ana-doc-guard/
└── 1791802816053-regenerate-study-figure-svg.md          ← canonical file
.memory/anawave/create-diagrams-in-mermaid/
└── 1792800000001-regenerate-study-figure-svg.md -> ../ana-doc-guard/1791802816053-regenerate-study-figure-svg.md
```

Rules: always **relative** symlink paths (never absolute); the symlink gets its own fresh timestamp and a descriptive name; the symlink counts as a memory entry (found via `find -L … -exec grep`; plain `grep -r`/`-R` on macOS silently skips file symlinks).

---

## Portability guard rails

Memory files are shared across users, machines, agents, and repos — they must stay portable:

- **No absolute paths** — not in front matter, commands, or prose.
- **Never embed a real username** (`/Users/<name>/`, `/home/<name>/`).
- **User-home paths → `$HOME`**; **repo-internal paths → repo-relative**.
- **Portable temp paths** (`/tmp/`, `/var/tmp/`) are allowed.
- **Symlinked shared memories use relative symlink paths only.**

Verify before committing:

```bash
grep -rn -E '/Users/[A-Za-z]|/home/[A-Za-z]' .memory/anawave/
```

---

## Who owns git

Subagents (`impact-analyst`, `ui-verifier`, `delivery-agent`) write memory files but have **no git permissions**. The `ba-orchestrator` is the **single git owner**: after each subagent returns, it checks `.memory/anawave/` for new entries and commits them (issue reference `#NNN` in the first line). It does not push.

---

## Related

- [`../../rules/ai-generated-content.md`](../../rules/ai-generated-content.md) — AI content marking (applies to memory files too)
- [`skills-reference.md`](skills-reference.md) — the skills that write memory
- [`BA-subagent-architecture.md`](BA-subagent-architecture.md) — why memory is not inter-agent state
- Each skill's `references/memory.md` — a relative symlink to the canonical [`skills/memory.md`](../../skills/memory.md)

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4.1-flash*
