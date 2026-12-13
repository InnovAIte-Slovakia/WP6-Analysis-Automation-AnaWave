# Discover ID: Procedure for Finding UC Number

This document describes the optimal procedure for finding the correct number for a new Use Case.

## Overview

When creating a new UC, there are two scenarios:

| Scenario | Example | Procedure |
|----------|---------|-----------|
| **New activity** | UC for new functionality | Find highest number → add 1 |
| **Existing activity** | New version of an existing activity | Find last version → add 1 |

---

## Project Instructions

Config is injected by the invoking agent per the [Config Injection Protocol](../../../reference/config-injection.md). Use injected values; do **not** re-read the config file in pipeline mode. If invoked standalone, follow the fallback and per-skill injection map in that reference.

---

## Step 1: Load CSV Source

Use the UC list CSV file from the instructions file ("Use Case Tracking" section — UC list file (CSV)). The CSV is the source of truth for ID discovery and registration.

**If the CSV does not exist:** If only the Excel file exists, ask the user to export/supply the UC list as CSV before continuing. The CSV is required for discovery and registration; the Excel file remains a manual registration target only (see Step 3).

---

## Step 2: Determine UC Type

### Question: Is this for an existing activity?

**Yes** → Scenario A: Version of existing activity  
**No** → Scenario B: Completely new activity

---

## Scenario A: Version of Existing Activity

Example: Creating a new version for an existing activity (e.g., activity `UC_0002`)

### Steps:

1. **Find all UC for the activity**:
   ```bash
   grep "UC_0002" [UC list CSV from instructions]
   ```

2. **Extract version numbers**:
   - Look for the version pattern from the Use Case ID Scheme config (separator + numeric version, e.g., `UC_0002_XX`)
   - Example output: `UC_0002_01`, `UC_0002_02`, ... `UC_0002_21`

3. **Find highest number**:
   - Last version: `UC_0002_21`
   - New version: `UC_0002_22`

### Command for automatic discovery:

```bash
node -e "
const fs = require('fs');
const data = fs.readFileSync('[UC list CSV from instructions]', 'utf8');
const lines = data.split('\n');
const activity = 'UC_0002';
const matches = lines.filter(l => l.includes(activity + '_'));
const versions = matches.map(l => {
  const m = l.match(/UC_\d+_(\d+)/);
  return m ? parseInt(m[1]) : 0;
}).filter(n => n > 0);
console.log('Highest version:', Math.max(...versions));
"
```

Note: If letter variants are enabled (per Use Case ID Scheme), a variant takes the highest numeric version and appends the next letter (e.g., after `UC_0002_10` comes `UC_0002_10a`, then `UC_0002_10b`).

---

## Scenario B: New Activity

Example: Creating UC for completely new functionality

### Steps:

1. **Find highest UC number**:
   ```bash
   node -e "const fs = require('fs'); const data = fs.readFileSync('[UC list CSV from instructions]', 'utf8'); const lines = data.split('\n'); const ucNumbers = lines.slice(1).map(l => { const m = l.match(/UC_(\d+)/); return m ? parseInt(m[1]) : 0; }).filter(n => n > 0); console.log('Max:', Math.max(...ucNumbers));"
   ```

2. **Determine new number**:
   - Current max: `6016`
   - New UC: `UC_6017`

### Numbering Notes

Use the pattern from the Use Case ID Scheme config section. The next available number is always the current highest number + 1; numbering ranges (addenda/phase) do NOT influence discovery.

---

## Scenario C: Sub-activity (Suffix / Variant)

Some UC have a special structure (only when letter variants are enabled in the Use Case ID Scheme config):
- `UC_0002_10a` - variant (letter)
- `UC_0002_10b` - another variant

When creating a variant:
1. Find last variant (e.g., `UC_0002_10`)
2. Add letter: `UC_0002_10a`

---

## File Name Format

Use the naming convention from the instructions file ("Naming Conventions" section — Use case file row). The table below is illustrative only — the configured pattern governs.

| Type | Format (illustrative) | Example (illustrative) |
|------|------------------------|------------------------|
| Version of existing activity | `UC_[ID]_[version]_[description]` | `UC_0002_22_new-function.md` |
| New activity | `UC_[ID]_[description]` | `UC_43_new-functionality.md` |

---

## Troubleshooting

### CSV file doesn't exist
- The UC list CSV (from "Use Case Tracking") is the source of truth for discovery and registration.
- If only the Excel file exists, ask the user to export/supply the UC list as CSV before continuing.

### Excel file is locked
- Close Excel
- Try again

### Ambiguous activity
- Open the UC list file from instructions manually
- Check the activity/name column for the activity name

---

## Step 3: Add New UC to List

After creating a new UC, add a record to the UC list CSV file from instructions.

### Record Format

Columns are project-defined — use the header row of the UC list CSV from instructions. Common columns include:

| Column | Example | Note |
|--------|---------|------|
| uc_number | UC_43 | New UC number |
| app name | Activity name | Activity name |
| file_name | UC_43_new-function.md | File name |
| file_analysis | path/to/file | Relative path |
| note | description | Note |

### Command to add record

```bash
# Add new row to CSV (adjust to the actual CSV columns)
echo "UC_43,Activity name,UC_43_new-function.md,path/to/file,description" >> [UC list CSV from instructions]
```

### Or manually

1. Open the UC list CSV file from instructions in Excel
2. Add new row at the end
3. Fill columns according to the CSV header row
4. Save

### Update XLSX

After modifying the CSV, also update the original Excel file:

**Note**: Currently need to manually add a record to the UC list Excel file from instructions.

---

## Workflow Summary

```
┌─────────────────────────────────────────────────────────────┐
│  Creating new UC                                           │
├─────────────────────────────────────────────────────────────┤
│  1. Read config (injected or ba-pipeline-instructions.md)  │
│  2. Load UC list CSV (from Use Case Tracking)              │
│  3. Find ID using DISCOVER-ID.md procedures                │
│  4. Create UC document                                     │
│  5. Add record to UC list CSV                              │
│  6. Add record to UC list XLSX (manually)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## AI-Assisted Discovery (Future Enhancement)

For automation, a script can be created:

```javascript
// Pseudo-code for future script
function discoverUCId(activityName) {
  const csvPath = getFromInstructions('Use Case Tracking', 'UC list CSV');
  const csv = readCSV(csvPath);
  
  if (activityName) {
    // Scenario A: Version of existing activity
    const matches = csv.filter(row => row.app_name === activityName);
    const versions = matches.map(row => extractVersion(row.uc_number));
    return nextVersion(versions);
  } else {
    // Scenario B: New activity
    const maxNumber = findMaxUcNumber(csv);
    return `UC_${maxNumber + 1}`;
  }
}
```

---

*Generated/modified by AI Kilo Code 7.4.17-gratex-009, used model litellm/deepseek-v4-flash*
