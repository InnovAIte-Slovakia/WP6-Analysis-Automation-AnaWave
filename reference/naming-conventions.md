# Naming Conventions — Universal Protocol (Canonical Reference)

This is the **universal naming protocol** for Database (DB), Business Logic (BL), and User Interface (UI) in the BA pipeline. It defines the *generic patterns* and the *cross-check procedure* that every agent and skill MUST follow when proposing or writing technical names. It does **not** define project-specific values — those live in the project config.

> **Priority / precedence:**
> 1. **Project config** — `ba-pipeline-instructions.md` → "Naming Conventions — Code Layers" section (injected by `ba-orchestrator` per the [Config Injection Protocol](config-injection.md)). These values are the **single source of truth** for the configured project.
> 2. **This file** — universal protocol + generic patterns, used when the config does not specify a value.
> 3. The two must never contradict. If they differ, the config wins.

---

## 1. Database (generic)

### 1.1 Column names — type-based prefixes, UPPER_CASE, code language

Column names use a **type-based prefix** in **UPPER_CASE**, in the **code language** (typically English). The concrete prefix table is defined in the project config ("Naming Conventions — Code Layers" → Database). Generic pattern:

| Column aspect | Generic pattern |
|---------------|-----------------|
| Prefix | `[TYPE_PREFIX]` — one per database type, defined in config |
| Name case | `UPPER_CASE` |
| Language | code language (typically English) — NEVER derived from the document language |
| Example | `[TYPE_PREFIX]_[CODE_CONCEPT]` |

- **Table names:** UPPER_CASE, usually in the code language (English).
- **Primary key:** table name + `[PK_SUFFIX]` (surrogate key suffix from config; commonly `_ID`).
- **Temporal/flat variants:** only where the configured schema defines them (variant naming from config). Every existing variant may need a schema migration (DDL). Verify with `db-find-table <name>` — all variants will appear.
- **Always verify** a proposed column does not already exist: `db-find-column <CODE_NAME>`.
- **Always confirm** a table's meaning with `db-table-comments <TABLE_NAME>` (the comment is in the document language) before concluding it is correct.

### 1.2 Language rule

DB objects are in the **code language**; CHR/UC text is in the **document language**. Translate the concept to the code language FIRST, then apply the type prefix. **Never derive a column name directly from a document-language word.** New objects are named in the code language — they are never derived from the document language.

### 1.3 Document store (MongoDB)

The relational rules above (type prefixes, UPPER_CASE, temporal/flat variants, DDL migrations) apply **only when the configured `Database type` is relational**. When it is **MongoDB**, use these patterns instead:

| Document-store aspect | Convention |
|-----------------------|-----------|
| Collection names | English, plural, lowercase, snake_case (e.g. `customers`, `order_lines`) |
| Field names | English camelCase (e.g. `customerId`, `orderStatus`) |
| Related data | Embed subdocuments/arrays for containment; reference by `_id` and join with `$lookup` for shared/aggregate data |
| Keys / constraints | unique/compound indexes; `$jsonSchema` validators for document shape |
| Procedures | none — data logic lives in aggregation pipelines, `$function`, or the application layer (data-access/service layer) |
| Schema evolution | code, not DDL — new fields/collections, validators, backfill/migration. **No table migrations** |

Verification commands (via `mongo-guru` / `mongosh`):
- Enumerate collections: `getCollectionNames()`
- Describe a collection: `findOne()` + `getIndexes()`
- Check non-existence of a name: field discovery across a sampled document set (see `mongo-guru` skill)

---

## 2. Business Logic (generic)

All class, method, and field names are in the **code language** (typically English). Translate document-language concepts to the code language first. Layer suffixes and the source-file extension come from the project config.

| BL object type | Generic pattern | Notes |
|----------------|-----------------|-------|
| Controller class | `[Verb][Entity][ControllerSuffix].[ext]` | suffix from config |
| Data-access class | `[Entity][DataAccessSuffix].[ext]` | suffix from config |
| Service class | `[Domain][ServiceSuffix].[ext]` | suffix from config |
| Method names | code-language camelCase | |
| Local variables | code-language camelCase | |
| Data-access fields | Mirror DB column names exactly (case/prefix per the DB convention) | |
| DTO fields | code-language camelCase | |

### Naming patterns for new methods

Generic defaults — overridable by config:

| UI Action | BL Method Pattern |
|-----------|-------------------|
| Get/load | `Find*`, `Get*`, `Load*` |
| Create | `Create*`, `Insert*`, `Add*` |
| Update/save | `Update*`, `Save*`, `Edit*` |
| Delete | `Delete*`, `Remove*`, `Cancel*` |
| Assign | `Assign*`, `Link*`, `Set*` |
| Validate | `Validate*`, `Check*`, `Verify*` |

---

## 3. User Interface (generic)

All UI code identifiers are in the **code language** (typically English) — folders, files, classes, methods, fields. User-visible text always goes through the i18n mechanism configured for the project — never hardcoded.

| UI artifact role | Generic convention |
|------------------|--------------------|
| Folder name (= route segment) | code-language kebab-case |
| Route path string | code-language kebab-case |
| View component file | `[feature]-[view].[ext]` |
| View component class | `[Feature][ViewSuffix]` (PascalCase) |
| State store file | `[feature]-[store].[ext]` |
| State store class | `[Feature][StoreSuffix]` |
| UI service file | `[feature]-[service].[ext]` |
| Feature module file | `[feature]-[module].[ext]` |
| Method names | code-language camelCase |
| Fields | code-language camelCase (DB columns used as-is for bindings) |
| User-visible labels | via the configured i18n mechanism — **never hardcoded** |

**i18n key pattern:** `[I18N_KEY_PATTERN]` from config — generic shape `'[module],[type]_[concept]'`.

**Folder/route exceptions (rare):** only when the domain term has no natural code-language equivalent — see **Legacy Exceptions** in the project config. These are existing exceptions and are **not** patterns for new objects.

---

## 4. Translation workflow — document-language → code-language

1. **Translate** the document-language business concept to the code-language domain term.
2. **Apply** the relevant layer pattern: DB prefix + UPPER_CASE / BL class + method / UI folder + class + store + module.
3. **Verify** against the quick cross-check protocol (section 5) and the config's Translation Rules.

---

## 5. Quick cross-check protocol

Before writing any technical name (Impact Analysis, DEV document, solution proposal), verify:

1. **DB objects:** relational (`Database type` in config) → type prefix + UPPER_CASE + code language; document store (MongoDB) → plural lowercase collections + camelCase fields + code language.
2. **BL classes/methods:** code language; controller/data-access/service suffixes from config; camelCase methods.
3. **UI folders/classes:** code-language kebab-case folders; PascalCase classes; the configured i18n mechanism for all user-visible labels.

If a proposed name does not follow these conventions → **correct it** and note the correction.

---

## 6. Worked example (generic template)

> **Illustrative only.** Every bracketed `[PLACEHOLDER]` below is filled from the project config ("Naming Conventions — Code Layers" and "Translation Rules"). Nothing here is a default or a project value.

**Step-by-step walkthrough** — for the document-language concept `[BUSINESS_CONCEPT]`:

1. **Translate** to the code-language term `[CodeConcept]` using the config Translation Rules (never transliterate the document-language word).
2. **DB:** column `[TYPE_PREFIX]_[CODE_CONCEPT]` (UPPER_CASE, prefix from the config prefix table); verify it does not already exist with `db-find-column <CODE_NAME>`.
3. **BL:** service `[CodeConcept][ServiceSuffix].[ext]`, method `[verb][CodeConcept]()` (verb per the method-pattern table).
4. **UI:** folder `[code-concept]/`, class `[CodeConcept][ViewSuffix]`, store `[CodeConcept][StoreSuffix]`, module `[code-concept]-[module].[ext]`; user-visible labels via the configured i18n mechanism.

---

*Generated/modified by AI Kilo Code 7.4.17-gratex-009, used model litellm/deepseek-v4-flash*
<!-- Generated/modified by AI Kilo Code 7.4.17-gratex-009, used model litellm/deepseek-v4-flash -->
