---
name: identify-impact-analysis
description: Identifies the detailed impact of a change request on the UI, Business Logic (BL), and Database (DB) layers. When identifying DB objects, you MUST use the configured DB skill — db-guru for any SQL/relational database, mongo-guru for a MongoDB (document) database.
---
# Skill: Identify Change Request Impact

This skill guides the analysis of a change request to determine its specific impact across the application stack: User Interface (UI), Business Logic (BL), and Database (DB).

## When to Use
- When the user asks to "analyze the impact of a change."
- When you need to identify which specific code methods, database tables, or UI screens need modification.
- Before creating a solution proposal, to understand the scope of work.

> **Important:** Before starting, invoke [`ana-doc-guard`](../ana-doc-guard/SKILL.md) to identify task parameters and understand documentation structure. This skill is the Impact Analysis step of the BA pipeline workflow.

## Instructions

### Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

### Step 1: Analyze the Change Request Text
1.  Read the full text of the Change Request (CHR) document.
2.  Identify key business terms, features, and requirements.
3.  Note any mentions of:
    - Specific screens or activities
    - User actions (create, update, delete, etc.)
    - Data fields or entities involved
    - Business rules or validations

### Step 2: Identify Affected Screen/Activity
1.  From the CHR text, identify the name of the affected screen or activity.
2.  Look for:
    - Screen names in the document language (from config Project Identity; e.g., `[document-language screen name]`)
    - Screen routes (e.g., `[route]`)
    - Activity or process names (e.g., `[document-language activity name]`)
3.  If the screen name is not explicitly mentioned, infer it from the business requirement.

### Step 3: Search Service Map - **MANDATORY**

> **⚠️ MUST USE THIS STEP**: You MUST search the service map to find actual BL methods. Do NOT assume or guess BL method names.

The Service Map is the **only** authoritative source for finding BL methods for a screen.

**Location**: `[Service Map path from config]` (from the instructions file — "Tools and Integrations" section → Service Map → Location).

**How to Use**:
1.  **Search the CSV** for the screen by:
    - Screen route (e.g., `[route]`, a kebab-case URL segment)
    - Document-language screen name (e.g., `[document-language screen name]`)
2.  Extract BL methods from the `service` and `method` columns
3.  Method format: `service.method`

**Example**:
```
Search: "[document-language screen name]"
Route: [route]
BL Methods found:
- [Namespace].[Service].[method]
- [Namespace].[Service].[method]
```

**Example**:
```
Screen: [route]
BL Methods:
- [Namespace].[Service].[method]
- [Namespace].[Service].[method]
```

### Step 4: Propose BL Method Modifications
Based on the BL methods identified:

1.  **Methods to Modify**:
    - Identify existing methods that need logic changes
    - Note the service class and method name
    - Describe the required change

2.  **Methods to Create**:
    - If CHR requires new functionality not covered by existing methods
    - Propose new service.method names following naming conventions

#### ⚠️ BL Naming Convention — ALL in English

The project BL codebase uses **English** for all class names, method names, and local variables. The CHR is in the document language — you MUST translate to English before proposing any BL object names.

Follow the **BL naming conventions** from the config (injected, or "Naming Conventions — Code Layers" → Business Logic in `ba-pipeline-instructions.md`): controller, DAC, and service class patterns; DAC fields mirror DB column names; DTO fields code-language camelCase.

Use the **Translation Rules** from the config (injected, or "Translation Rules" section) to translate document-language CHR terms to English before proposing any new BL object names.

**Naming Patterns for new methods** (generic English patterns):
| UI Action | BL Method Pattern (English) |
|-----------|----------------------------|
| Get/load | `Find*`, `Get*`, `Load*` |
| Create | `Create*`, `Insert*`, `Add*` |
| Update/save | `Update*`, `Save*`, `Edit*` |
| Delete | `Delete*`, `Remove*`, `Cancel*` |
| Assign | `Assign*`, `Link*`, `Set*` |
| Validate | `Validate*`, `Check*`, `Verify*` |

> **Exception:** Legacy-named packages/objects are listed in **Legacy Exceptions** from the config — do NOT follow them for new objects.

### Step 5: Determine DB Impact - **MANDATORY: use the configured DB skill**

> **⚠️ MUST USE THE CONFIGURED DB SKILL**: You MUST use the DB skill matching the configured `Database type` (Tools and Integrations → Database Access) to identify database objects: **`db-guru` for any SQL/relational DB (Oracle, PostgreSQL, MySQL, MSSQL, and other SQL dialects)**, **`mongo-guru` for MongoDB**. Do NOT assume or guess table/collection, procedure, or view names.

**Command selection is dialect-specific** — the `db-*` commands are the **Oracle** implementation only; do not use them on other databases. Always use the command family that matches the configured DB type (see `db-guru` for the authoritative list):

| DB type | Object discovery | Structure / comments | Procedures | Views |
|---------|------------------|----------------------|------------|-------|
| Oracle | `db-find-table`, `db-find-column` | `db-describe-table`, `db-table-comments` | `db-procedures` | `db-find-view`, `db-find-mview` |
| PostgreSQL | `psql-find-table` | `psql-describe` | native `psql` (`pg_proc` / `information_schema.routines`) | `psql-find-view` |
| MySQL / MSSQL / other SQL | native client (`mysql`, `sqlcmd`, ...) | native client (`information_schema` / `sys`) | native client | native client |
| MongoDB | `mongo-guru` `getCollectionNames()` | `findOne()`, `getIndexes()` | none (aggregation/DAC) | `getCollectionInfos({type:'view'})` |

#### ⚠️ CRITICAL: DB vs CHR Language Mismatch

**CHR/UC text is in the document language, while DB object names (tables/columns for SQL DBs; collections/fields for MongoDB) are usually in the schema's naming language (commonly English).**  
You MUST translate document-language business terms from the CHR into the schema's naming language before searching.

Use the **Translation Rules** from the config (injected, or "Translation Rules" section) to map document-language business terms to DB search fragments.

**Always confirm an object's business meaning before concluding it is correct:**
- **SQL/relational DB:** query table/column comments with the dialect-appropriate command (Oracle `db-table-comments <TABLE_NAME>`; PostgreSQL, MySQL, MSSQL via their catalog/`information_schema`); if comments are missing or inconclusive, inspect sample rows.
- **MongoDB:** sample a real document (`mongosh ... findOne()`) — field names/values confirm or reject the match.

**New-object naming convention — FOLLOW THE SCHEMA'S NAMING LANGUAGE:**

> ⚠️ **New DB names must be consistent with the existing schema's naming language** (commonly English) — never derived from the CHR's document language.  
> Translate the business concept to the schema's naming language FIRST, then apply the naming convention for the configured DB type (see config "Naming Conventions — Code Layers" → Database).

**Naming + verification workflow for new names:**
1. Identify the business concept from the CHR
2. Translate to the schema's naming language
3. Apply the naming convention for the configured DB type:
   - **SQL/relational DB:** apply the prefix/naming convention from the config; if no convention is configured, follow the existing schema's convention
   - **MongoDB:** collections use the schema's naming language, plural lowercase by convention (e.g. `customers`); fields camelCase (e.g. `customerId`)
4. Verify the name does not already exist using the dialect-appropriate lookup (see the command table above): column search for SQL DBs, collection/field search via `mongo-guru` for MongoDB

**Always check new names don't already exist before proposing changes:**
```bash
# SQL/relational DB — pick the command for the configured dialect
# Oracle:
db-find-column <COLUMN_NAME_FRAGMENT>
# PostgreSQL / MySQL / MSSQL (native client), e.g. PostgreSQL:
psql -P pager=off -c "select table_schema, table_name from information_schema.columns where column_name ilike '%<fragment>%';"
# MongoDB
mongosh "$MONGO_URI" --quiet --eval "<field-discovery snippet from mongo-guru>"
```

From the BL methods identified in Step 4, trace to database objects using the configured DB skill (`db-guru` for SQL/relational DBs, `mongo-guru` for MongoDB):

1.  **Identify Tables / Collections**:
    - Translate business terms from CHR to the schema's naming language (see Translation Rules from config)
    - **SQL/relational DB:** run the configured dialect's table search (Oracle `db-find-table <name-fragment>`, PostgreSQL `psql-find-table <regex>`, other DBs a native `information_schema.tables` / `sys.tables` query) and confirm with that dialect's structure/comments lookup. If the schema keeps temporal/history or other variant copies of core tables (per config), check the applicable variants.
    - **MongoDB:** `mongosh ... getCollectionNames()` (match against existing collection names); describe a candidate with `findOne()` + `getIndexes()`.

2.  **Identify Procedures / Aggregation logic**:
    - **SQL/relational DB:** search the dialect's catalog for stored procedures/functions (Oracle `db-procedures`, PostgreSQL `pg_proc` / `information_schema.routines` via `psql`, other DBs their native catalog).
    - **MongoDB:** there are **no stored procedures**. Trace the BL methods to aggregation pipelines, `$function`, or application-layer DAC/DAO data access instead.

3.  **Identify Views**:
    - **SQL/relational DB:** check the dialect's views (Oracle `db-find-view`, PostgreSQL `psql-find-view`, other DBs native `information_schema.views`).
    - **MongoDB:** use `mongo-guru` (mongosh `getCollectionInfos({type:'view'})`) to check for views; note MongoDB has no materialized views.

4.  **Verify with the configured DB skill**: Always use the DB skill matching the configured database type for direct queries to verify object names and structures. This is the **only** authoritative source for DB object identification.

### Step 6: Propose New Objects (if needed)
If the CHR reveals need for new functionality:

1.  **New Screens**: Propose new UI screens/routes
2.  **New BL Methods**: Propose new service methods
3.  **New DB Objects** (per configured DB type):
    - **SQL/relational DB:** propose new tables, columns, procedures, or views (respect any variant rules from config)
    - **MongoDB:** propose new collections, fields, indexes, or views; flag `$jsonSchema` validators and backfill/migration needs — there is no ALTER TABLE

#### ⚠️ UI Naming Convention — Follow the config

All UI code identifiers use the **code language** (typically English) — folder names, file names, class names, method names, and fields. User-visible text is always via the i18n mechanism (e.g. `| translate` pipe) — never hardcoded.

Follow the **UI naming conventions** from the config (injected, or "Naming Conventions — Code Layers" → User Interface in `ba-pipeline-instructions.md`): folder/route segment code-language kebab-case, component/store/module/service file and class patterns, code-language camelCase methods, i18n keys for all labels.

**Legacy folder/route exceptions (rare):** Only for domain terms with no natural code-language equivalent — see **Legacy Exceptions** from the config.

**Translation workflow for new UI objects:**
1. Identify activity name from CHR (document language)
2. Translate domain concept to the code language (kebab-case)
3. Apply the file/class/store/module patterns from the config

**i18n key pattern for labels:**
```
'[ModuleNamespace],[type]_[concept]'
```

### Step 7: Analyze Integration Impact (Optional)
1.  Review the integration specs folder from the instructions file ("Where Things Are" section — Integration specifications row)
2.  Check if change affects external system integrations
3.  Identify XSD, API, or interface modifications needed

---

## Output

At the end of the analysis, produce a structured impact report in Markdown format. The report MUST contain the following sections:

### ⚠️ CRITICAL: BL Methods Must Come from Service Map

**You MUST use the service map (`[Service Map path from config]`) to identify BL methods.** Do NOT guess or assume BL method names.

The impact report MUST include:
- The exact service name (from the Service Map)
- The exact method name (from the Service Map)
- The route (from the Service Map)

Example of correct BL impact entry:
```
| Service | Method | Change Description |
|---------|--------|-------------------|
| [Namespace].[Service] | [method]() | [change description] |
```

### Mandatory: Save Results to File

**IMPORTANT:** After completing the impact analysis, you MUST save the results to a file. The file should be saved in the appropriate folder based on the change request context:

- **For test/development CHRs:** `[CR/UC folder from config]/TEST/`
- **For production CHRs:** `[CR/UC folder from config]/[Proposal output subfolder from config]` (from "Where Things Are" section — Proposal output subfolder row)

**File naming convention:**
- Format: `[Impact analysis pattern from config]` (from "Naming Conventions" section — Impact analysis row)

**File content:** Use the structured format defined in the Output section below.

This ensures the impact analysis is persisted and can be referenced by other skills (solution proposal, dev assignment) in the workflow.

### Impact Analysis Report for [Change Request Name/ID]

**1. UI Impact List**
*   **Screens to Modify**:
    *   `[UI file path]`: [Brief description of change]
*   **Components to Create/Modify**:
    *   `[UI file path]`: [Brief description of change]

**2. Business Logic (BL) Impact List**
*   **Classes to Modify**:
    *   `[Namespace].[Service]`:
        *   Modify method `[method]()`: [Description of logic change]
*   **Methods to Create**:
    *   `[Namespace].[Service]`:
        *   Create method `[method]()`: [Description of new data access logic]

**3. Database (DB) Impact List** (per configured DB type)
*   **SQL/relational DB**
    *   **Tables/Views to Modify**:
        *   `[TABLE_OR_VIEW_NAME]`: Add column `[NEW_COLUMN] [TYPE]`.
    *   **Procedures/Functions to Create/Modify**:
        *   `[PROCEDURE_NAME]`: [Description of change]
*   **MongoDB**
    *   **Collections/Views to Modify**:
        *   `[COLLECTION_NAME]`: Add field `[NEW_FIELD]` ([type]); impacted documents/backfill: [description]
    *   **Indexes to Create/Modify**:
        *   `[COLLECTION_NAME].[INDEX_NAME]`: [Description of change]

**4. Integration Impact List**
*   **Affected Interfaces**:
    *   `[Integration name]`: The `[INTERFACE].xsd` may need a new element for [feature].

---

## Reference: Service Map Structure

The service map CSV (converted from the source file) contains columns with this structure:

| Column | Description |
|--------|-------------|
| Screen name(s) | Document-language screen name(s), may contain multiple separated by delimiter |
| Route | URL route for the screen |
| Service | Full service class name (namespace.class) |
| Method | Method name to call |

**Mandatory Workflow for BL Extraction**:
1. **Step 1 — Convert to CSV**: Use Python (`openpyxl`/`pandas`), Node.js (`xlsx` package), or export from Excel
2. **Step 2 — Extract from CSV**: Search CSV rows for screen name or route, then read service/method columns

**Key Properties**:
- Screen name column: Document-language screen names
- Route column: URL route for the screen
- Service column: Full service class name (namespace.class)
- Method column: Method name to call

*Generated/modified by AI coding assistant, used model litellm/deepseek-v4-flash*

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI coding assistant, used model litellm/deepseek-v4-flash*
