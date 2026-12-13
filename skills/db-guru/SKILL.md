---
name: db-guru
description: "Access to the project SQL/relational database via CLI commands. Works for any SQL DB: Oracle uses the db-* commands (sqlplus), PostgreSQL uses the psql-* commands, and other DBs (MySQL, MSSQL, ...) use their native client with standard SQL. DB availability, type, and schema come from ba-pipeline-instructions.md."
---
# Skill: Database Guru (db-guru)

> Universal SQL/relational DB skill (Oracle, PostgreSQL, MySQL, MSSQL, ...) — the concrete DB type, availability, and schema are read from the config, never hardcoded here. Command availability depends on the DB type: the `db-*` commands are the **Oracle** implementation (they run through `sqlplus` and query Oracle data-dictionary views), **PostgreSQL** is served by the `psql-*` commands, and other DBs use their native client (`mysql`, `sqlcmd`, ...) with standard SQL. MongoDB is handled by the separate `mongo-guru` skill.

## Step 0: PROJECT INSTRUCTIONS

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

If config indicates Database Access is **not available**, or the client for the configured DB type is not on PATH (`db-*`/`sql-json` for Oracle, `psql-*`/`psql` for PostgreSQL, `mysql`/`sqlcmd`/... for others), do not run queries — report that DB tooling is unavailable rather than guessing object or schema names.

You may use command line bash commands to access the project database.

Examples:
```bash
sql-json 'select * from [SCHEMA from config].[TABLE]'
```
`sql-json`/`sql-xml` are Oracle-only (they use `dbms_xmlgen`). For PostgreSQL/other DBs, use the native client instead (see the sections below).

## Oracle Commands (`db-*`)

> These commands are **Oracle-specific**: they execute via `sqlplus` and query Oracle data-dictionary views (`DBA_*`, `ALL_*`, `V$`/`GV$`) plus `VCS.VCS_OBJECT` for `db-who`. Do not use them against PostgreSQL/MySQL/MSSQL.

| Command | Description |
|---------|-------------|
| `db-data-last-modified` | Show last data modification |
| `db-describe-table` | Describe table structure |
| `db-find-column` | Find column in database |
| `db-find-mview` | Find materialized view |
| `db-find-table` | Find table (no wildcards needed in param) |
| `db-find-view` | Find view |
| `db-packages` | List database packages |
| `db-procedures` | List database procedures |
| `db-roles` | List database roles |
| `db-schemas` | List database schemas |
| `db-services` | List database services |
| `db-sessions` | List database sessions |
| `db-source` | Show source code |
| `db-table-comments` | Show table comments |
| `db-timestamp-to-milis` | Convert timestamp to milliseconds |
| `db-type` | Show database type |
| `db-users` | List database users |
| `db-version` | Show database version |
| `db-who` | Show current user sessions |

---

## PostgreSQL Commands (`psql-*`)

> These commands execute via `psql` and query `information_schema` (or use psql meta-commands). Use them instead of the Oracle `db-*` commands when the configured DB type is PostgreSQL.

| Command | Description |
|---------|-------------|
| `psql-describe <table>` | Describe table structure (psql `\d`) |
| `psql-find-table [regex]` | List base tables, optionally filtered |
| `psql-find-view [regex]` | List views, optionally filtered |

Only this subset has dedicated PostgreSQL wrappers. For anything else (columns, procedures, schemas, users, sessions, source, comments, version, ...) run native SQL through `psql`, e.g.:

```bash
psql -P pager=off -c "select table_schema, table_name from information_schema.columns where column_name ilike '%partner%';"
```

---

## Other SQL Databases (MySQL, MSSQL, ...)

No dedicated wrappers exist. Use the database's native client (`mysql`, `sqlcmd`, ...) with the credentials from the config, and query the DB's own catalog (`information_schema` for MySQL, `sys`/`INFORMATION_SCHEMA` for MSSQL). The `db-*` commands are Oracle-only and must not be used here.

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
