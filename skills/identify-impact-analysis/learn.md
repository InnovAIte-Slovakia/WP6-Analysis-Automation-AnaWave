# How to Extract Real BL Methods from UI Screens

This guide explains how to identify real Business Logic (BL) methods from a UI screen for change request analysis.

> **All project-specific values** (codebase paths, Service Map location and file, DB tool, naming conventions, translation rules, legacy exceptions, document language) come from `ba-pipeline-instructions.md` (injected by the orchestrator, or read at the workspace root when running standalone). This guide contains **generic methodology only**.

---

## Method 1: Service Map ([Service Map file from config])

The most reliable source is the **Service Map** Excel file.

**Location:** `[Service Map path from config]` (from `ba-pipeline-instructions.md` — "Tools and Integrations" section → Service Map → Location).

### Steps:

1. **Convert `[Service Map file from config]` to CSV** *(mandatory first step)*
   - Use Python (`pandas` or `openpyxl`), Node.js (`xlsx` package), or export from Excel.
   - Example with Python:
     ```python
     import pandas as pd
     df = pd.read_excel(r'[Service Map path from config]')
     df.to_csv('[Service Map CSV path from config]', index=False)
     ```
   - Example with Node.js:
     ```javascript
     const XLSX = require('xlsx');
     const wb = XLSX.readFile('[Service Map path from config]');
     XLSX.writeFile(wb, '[Service Map CSV path from config]', { bookType: 'csv' });
     ```

2. **Search the CSV** for the screen you want to analyze.
   - Look for the screen route (e.g., `[route]`) or the document-language screen name.

3. **Extract BL methods** from the CSV columns
   - The CSV contains `service` and `method` columns.

4. **Identify method names**
   - Format: `service.method`
   - Example: `[Namespace].[Service].[method]`

---

## Method 2: Search in UI Repository

### Steps:

1. **Find the screen component**
   - Search for the screen route in the UI repo (`[Frontend repo path from config]`):
   ```bash
   grep -r "[route]" "[Frontend repo path from config]"
   ```

2. **Analyze the component code**
   - Look for:
     - State/store dispatch calls
     - Service method calls
     - API endpoint references

3. **Extract method names**
   - Follow the dispatch/service calls found in the component to the API endpoints, e.g.:
   ```text
   dispatch('[module]/[method]', params)
   ```

---

## Method 3: Search in BL Repository

### Steps:

1. **Use the extracted method names**
   - Search in the BL repo (`[Backend repo path from config]`):
   ```bash
   grep -r "[method]" "[Backend repo path from config]"
   ```

2. **Find the service class**
   - The search will show you which class contains the method.

3. **Analyze related methods**
   - Look for:
     - `assign*()` — assignment methods
     - `remove*()` — removal methods
     - `validate*()` — validation methods

---

## Quick Reference: Common Patterns

| UI Action | BL Method Pattern |
|-----------|-------------------|
| Get list | `Find*`, `Get*`, `Load*` |
| Create | `Create*`, `Insert*`, `Add*` |
| Update | `Update*`, `Edit*`, `Modify*` |
| Delete | `Delete*`, `Remove*`, `Unlink*` |
| Assign | `Assign*`, `Link*`, `Set*` |
| Validate | `Validate*`, `Check*`, `Verify*` |

---

## Worked Example (Illustrative — invented data, not from any real project)

> This example uses **fictional names** to walk through the full workflow end to end. Replace every `[placeholder]` with values from `ba-pipeline-instructions.md`.

### From the Service Map ([Service Map file from config] → CSV):

1. **Screen**: `/customer-orders`
2. **Component**: `customer-orders` page component

3. **BL Methods identified**:
   | Service | Method | Purpose |
   |---------|--------|---------|
   | `[Namespace].[Service]` | `FindOrders` | Find orders |
   | `[Namespace].[Service]` | `GetCustomerOrders` | Get customer order list |
   | `[Namespace].[Service]` | `SetOrderStatus` | Update order status |

### From the UI Repository:

1. Search for the route in the UI repo:
   ```bash
   grep -r "customer-orders" "[Frontend repo path from config]"
   ```
2. Follow the state/store dispatch or service calls found in the component to the API endpoints.

### From the BL Repository:

1. Search for the extracted method names in the BL repo:
   ```bash
   grep -r "GetCustomerOrders" "[Backend repo path from config]"
   ```
2. Analyze the service class that contains the method and its related methods.

### Correlate with the Database:

1. Translate the business term to an English fragment (use the config Translation Rules).
2. Find the tables (command depends on the configured DB type — see [Database Correlation](#database-correlation)):
   ```bash
   [DB client command from config] "[english-fragment]"
   ```
3. Confirm the match with the table comment (the comment itself or the equivalent catalog query is DB-type specific):
   ```bash
   [DB table-comment command from config] [TABLE_NAME]
   ```

---

## ⚠️ UI Naming Convention — Code language throughout

All `[Frontend framework from config]` UI code artifacts use the **code language** (typically English) for code — folder names, file names, class names, method names, and fields. User-visible text is always via the i18n mechanism (e.g. `| translate` pipe) — document language at runtime, never hardcoded.

**Single source:** The exact naming conventions are defined in `ba-pipeline-instructions.md` → "Naming Conventions — Code Layers" → User Interface. Follow that config for the exact patterns; this guide only describes the generic workflow.

**Folder names = route segments: code-language kebab-case (majority)** — the rare legacy exceptions are listed in **Legacy Exceptions** from the config.

**File and class naming pattern (always code language):**
```
[feature]-page.component.[ext]  →  class [Feature]PageComponent
[feature]-page.store.[ext]      →  class [Feature]PageStore
[feature].service.[ext]         →  class [Feature]Service
[feature]-page.module.[ext]     →  class [Feature]PageModule
```

**HTML labels: always i18n, never hardcoded:**
```html
{{ '[ModuleNamespace],[type]_[concept]' | translate }}
```

### Translation workflow for new UI objects

| Step | Action | Example |
|------|--------|---------|
| 1 | CHR activity name (document language) | `[document-language activity name]` |
| 2 | Translate domain concept to the code language (kebab-case) | `order-change` |
| 3 | Derive route segment | `order-change` |
| 4 | Apply file patterns from the config | `order-change-page.component.[ext]` |
| 5 | Apply class patterns from the config | `OrderChangePageComponent`, `OrderChangePageStore` |

### Legacy folder/route exceptions — see config

Allowed legacy folder/route names are listed in `ba-pipeline-instructions.md` → **Legacy Exceptions** → User Interface. Do not create new legacy exceptions without strong justification.

---

## ⚠️ BL Naming Convention — Code language throughout

All `[Backend language from config]` BL class names, method names, and local variables are in the **code language** (typically English). The CHR is in the document language — you MUST translate before proposing any new BL object name.

**Single source:** The exact naming conventions are defined in `ba-pipeline-instructions.md` → "Naming Conventions — Code Layers" → Business Logic. Follow that config for the exact patterns; this guide only describes the generic workflow.

### BL package structure (`[Backend repo path from config]`)

| Package | Content | Naming pattern |
|---------|---------|---------------|
| `controllers/` | REST action controllers (1 class = 1 operation) | `[Verb][Entity]` |
| `dac/` | Data Access Classes (DAO equivalent) | `[Entity]Dac` |
| `services/` | Background services | `[Domain]Service` |
| `enums/` | Enumerations | `[Entity][Type/State]` |
| legacy packages | Legacy DTOs — may keep document-language names (exception) | see **Legacy Exceptions** from the config |

### Translation rule for new BL objects

Translation examples (document-language CHR concept → code-language BL name) live in `ba-pipeline-instructions.md` → **Translation Rules**. Always translate the document-language CHR concept to the code language before proposing any new BL object name.

### DAC field names — mirror DB column names exactly

DAC class fields mirror DB column names directly in snake_case (prefix per config prefix table — "Naming Conventions — Code Layers" → Database). The examples below are illustrative only; the real prefixes come from the config:
```text
[prefix]_order_id     // mirrors DB column [PREFIX]_ORDER_ID
[prefix]_change_date  // mirrors DB column [PREFIX]_CHANGE_DATE
```
→ New DAC fields for new DB columns must also mirror the code-language column name:
```text
[prefix]_[new_term]   // mirrors [PREFIX]_[NEW_TERM]
```

---

## Database Correlation

After identifying BL methods, correlate with DB using the DB tool from the config ("Tools and Integrations" → Database Access). The **workflow is DB-agnostic**; only the commands differ by DB type. Read the `Database type` from the config and use the matching command set — never assume Oracle.

| DB type (from config) | Catalog lookup | Client |
|-----------------------|----------------|--------|
| Oracle | `db-find-table`, `db-find-column`, `db-procedures`, `db-table-comments`, `db-describe-table` | `sqlplus` (via `db-*` wrappers) |
| PostgreSQL | `psql-find-table`, `psql-find-view`, `psql-describe`; other lookups via native SQL on `information_schema` | `psql` |
| MySQL | No wrappers — query `information_schema` (`tables`, `columns`, `routines`) | `mysql` |
| MSSQL | No wrappers — query `INFORMATION_SCHEMA` / `sys` (`sys.tables`, `sys.columns`, `sys.procedures`) | `sqlcmd` |
| MongoDB | Separate skill — use `mongo-guru` (collections, not tables) | `mongosh` |

The same lookup expressed per DB type:

1. **Find table names** (`[english-fragment]` = translated fragment)
   ```bash
   # Oracle
   db-find-table "[english-fragment]"
   # PostgreSQL
   psql-find-table "[english-fragment]"
   # MySQL
   mysql -e "select table_schema, table_name from information_schema.tables where table_name like '%[english-fragment]%';"
   # MSSQL
   sqlcmd -Q "select s.name, t.name from sys.tables t join sys.schemas s on s.schema_id = t.schema_id where t.name like '%[english-fragment]%';"
   ```

2. **Find relevant columns**
   ```bash
   # Oracle
   db-find-column "[english-fragment]"
   # PostgreSQL / MySQL (information_schema is the same shape)
   psql -P pager=off -c "select table_schema, table_name, column_name from information_schema.columns where column_name ilike '%[english-fragment]%';"
   mysql -e "select table_schema, table_name, column_name from information_schema.columns where column_name like '%[english-fragment]%';"
   # MSSQL
   sqlcmd -Q "select object_schema_name(object_id), object_name(object_id), name from sys.columns where name like '%[english-fragment]%';"
   ```

3. **Find procedures / routines** — naming differs by DB, so do not expect a 1:1 mapping:
   - Oracle: `db-procedures | grep -i "[english-fragment]"` (packages + standalone procedures)
   - PostgreSQL: functions and procedures → `information_schema.routines` (or `psql -c "\df"`)
   - MySQL: `information_schema.routines`
   - MSSQL: `sys.procedures` (`sqlcmd -Q "select name from sys.procedures where name like '%[english-fragment]%';"`)

---

## ⚠️ Lesson Learned: Document-language CHR → English DB Name Translation

**Context:** CHR text and UC documents are always written in the **document language**. Database table names, column names, and all DB object names are always in **English**. This mismatch causes incorrect table identification if not handled explicitly.

**Root cause example:** The CHR mentions a business concept in the document language → the agent searched for the untranslated term instead of the correct English table fragment. Similar-looking tables often exist for related concepts (e.g., the table for *applications/requests* for a benefit vs. the table for *individual benefit records*), so always confirm with the table comment.

### Mandatory Translation Step Before Any DB Search

Before running any table-search command (whatever the DB type — `db-find-table`, `psql-find-table`, or a native `information_schema` query), translate the document-language business term from the CHR/UC into an English DB fragment. Use the **Translation Rules** from the config (`ba-pipeline-instructions.md` → "Translation Rules"):

| Document-language term (from CHR/UC) | English DB fragment to search |
|--------------------------------------|-------------------------------|
| `[document-language term]` | `[english-fragment]` |

### Confirmation Protocol

After finding a candidate table, **always confirm** with the table comment. The command or catalog query depends on the DB type — the goal is the same: read the object's description and check it matches the CHR business term.

```bash
# Oracle
db-table-comments [TABLE_NAME]

# PostgreSQL
psql -P pager=off -c "select obj_description('[schema].[table]'::regclass, 'pg_class');"

# MySQL
mysql -e "select table_comment from information_schema.tables where table_name = '[TABLE_NAME]';"

# MSSQL
sqlcmd -Q "select cast(ep.value as nvarchar(max)) from sys.extended_properties ep where ep.major_id = object_id('[schema].[TABLE_NAME]') and ep.minor_id = 0;"
```

### Column Naming Convention — English names mandatory

> ⚠️ **New column names must be in English** — all existing DB columns are in English, new ones must be consistent.  
> Do NOT derive column names directly from document-language CHR text.  
> Translate the business concept to English first, then apply the type prefix (per config prefix table).

**Workflow:**
1. Identify the business concept from CHR (in the document language)
2. Translate to English
3. Apply the prefix from the config prefix table → `[PREFIX]_[TERM]` (the concrete prefix values are in the config, not here)
4. Verify non-existence with the configured DB lookup for columns (see [Database Correlation](#database-correlation))

### Temporal / History Table Pattern (project-specific — confirm in config/schema)

Temporal modelling is **not portable across DB engines** and is defined by the project schema, not by this guide. Never assume a naming convention or a temporal mechanism.

1. **Check the config first** — "Naming Conventions — Code Layers" → Database, and the schema notes for the configured DB type.
2. **Look for the project's own pattern** — e.g. a temporal base table plus a flat/non-temporal view of the same entity, or `[temporal-suffix]` / `[view-prefix]` naming. Always search for **both** variants when the pattern exists in the project.
3. **Recognise engine capabilities** (informational only — the project may not use them):
   - Oracle: no native temporal tables; usually implemented with validity columns + triggers/views.
   - PostgreSQL: no native temporal tables; `temporal_tables` extension or validity columns/triggers.
   - MySQL: no native temporal tables; validity columns/triggers.
   - MSSQL: native system-versioned temporal tables (`PERIOD FOR SYSTEM_TIME`, `ValidFrom`/`ValidTo`) when enabled for the table.
4. **Why it matters:** ALTER TABLE on a temporal/history table can break the temporal model (period columns, history table, triggers). Flag it explicitly in the impact list and consult the DB admin before proposing schema changes.

---

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
