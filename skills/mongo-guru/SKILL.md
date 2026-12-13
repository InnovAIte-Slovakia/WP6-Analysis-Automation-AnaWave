---
name: mongo-guru
description: "Access to the project MongoDB via the mongosh CLI. Use whenever you need to identify MongoDB collections, documents, fields, indexes, or views — e.g. for database impact analysis on a project that uses MongoDB, or whenever the user mentions mongosh, collections, aggregation pipelines, NoSQL, or a document store, even if they don't explicitly name the skill. Also use when a DB-guru style query is needed but the database is MongoDB rather than a relational DB."
---
# Skill: MongoDB Guru (mongo-guru)

## Step 0: PROJECT INSTRUCTIONS

In the BA pipeline this skill is selected automatically when the configured `Database type` is **MongoDB** (impact-analyst Step 7.3 / identify-impact-analysis Step 5); for any SQL/relational DB the pipeline uses `db-guru` instead. If invoked directly, you may be handed the config yourself.

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

The config supplies:
- **MongoDB availability** (yes/no)
- **Connection URI** (e.g. `mongodb://user:pass@host:27017/?authSource=admin`) or host/port + credentials
- **Database name(s)** — a MongoDB server hosts many databases. Never assume; always target the database(s) named in config.

If config indicates MongoDB access is **not available**, or `mongosh` is not on PATH, do not run queries — report that MongoDB tooling is unavailable rather than guessing collection or field names.

You may use `mongosh` from the command line to access the project database.

## Object model: how MongoDB differs from a relational DB

MongoDB stores **documents** (BSON) in **collections** inside **databases**. Before querying, internalize these differences — they change what "impact analysis" means:

1. **No enforced schema.** Documents in one collection can have different fields. There is no `DESCRIBE`-style column list. To understand a collection you sample real documents and read its indexes. Never assume a field exists in every document.
2. **No joins.** Related data is either embedded (subdocument / array) or referenced by `_id` and linked at query time with `$lookup`. Impact analysis traces references and lookup paths, not foreign keys.
3. **No stored procedures / packages.** Business data logic lives in aggregation pipelines, `$function` (server-side JS), or the application layer (DAC/DAO classes). Trace those instead — don't ask for a stored procedure that cannot exist.
4. **No materialized views.** Read-only views exist, but snapshot/denormalized copies are made by `$merge` / `$out` into real collections.
5. **No ALTER TABLE.** Schema evolution is code (new fields, new collections, `$jsonSchema` validators). Flag schema-validation and backfill/migration needs instead of proposing a DDL change.

## Available mongosh commands

Run from bash. `$MONGO_URI` and `$DB` come from config. Always use `--quiet` and `printjson` for parseable output, and wrap the `--eval` script in quotes.

| Task | Command |
|------|---------|
| List databases | `mongosh "$MONGO_URI" --quiet --eval "db.adminCommand('listDatabases').databases.forEach(d=>print(d.name))"` |
| List collections in a DB | `mongosh "$MONGO_URI" --quiet --eval "db.getSiblingDB('$DB').getCollectionNames().forEach(print)"` |
| Count documents in a collection | `mongosh "$MONGO_URI" --quiet --eval "print(db.getSiblingDB('$DB').getCollection('$COLL').countDocuments())"` |
| Sample one document (≈ describe) | `mongosh "$MONGO_URI" --quiet --eval "printjson(db.getSiblingDB('$DB').getCollection('$COLL').findOne())"` |
| List indexes (≈ constraints) | `mongosh "$MONGO_URI" --quiet --eval "printjson(db.getSiblingDB('$DB').getCollection('$COLL').getIndexes())"` |
| List views | `mongosh "$MONGO_URI" --quiet --eval "db.getSiblingDB('$DB').getCollectionInfos({type:'view'}).forEach(v=>print(v.name))"` |
| Run an aggregation pipeline | `mongosh "$MONGO_URI" --quiet --eval "printjson(db.getSiblingDB('$DB').getCollection('$COLL').aggregate([...]).toArray())"` |

### Discovering fields across a collection

Because documents are schemaless, a single `findOne()` misses fields present only in other documents. To enumerate the union of field names across a sample:

```bash
mongosh "$MONGO_URI" --quiet --eval "
const c = db.getSiblingDB('$DB').getCollection('$COLL');
const keys = new Set();
c.aggregate([
  { $sample: { size: 200 } },
  { $project: { a: { $objectToArray: '$$ROOT' } } },
  { $unwind: '$a' }
]).forEach(d => keys.add(d.a.k));
printjson([...keys].sort());
"
```

This samples only 200 documents — other documents may still hold fields not listed. Treat the result as "what is known", not an exhaustive schema.

## Rules of engagement

- **Do not guess collection or field names.** `mongosh` is the only authoritative source — verify existence before proposing new objects, exactly as `db-guru` does for tables.
- **Naming:** collections are English, plural, lowercase (e.g. `customers`, `order_lines`); fields are English camelCase (e.g. `customerId`, `orderStatus`). Use the project Translation Rules to convert document-language terms to English before searching.
- **New field naming:** translate the concept to English, apply camelCase, then verify with a field search that it does not already exist.
- **Stored-procedure questions:** there are none — identify the aggregation pipeline or application-layer method that performs the logic and trace its data access.
- **Impact reporting:** say what the change affects (collections, fields, indexes, lookups, validators) rather than emitting DDL.

---

## Skill Memory

**MUST load before starting any operation**: [`references/memory.md`](references/memory.md)

## Who Am I

Load and use instructions in [`references/whoami.md`](references/whoami.md) when the user asks any of:
- *"who are you"*, *"what can you do"*, *"what can you really do"*
- *"tell me about yourself"*, *"what is your experience"*, *"what have you done before"*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4-flash*
