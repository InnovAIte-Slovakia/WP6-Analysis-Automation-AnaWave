const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFileSync } = require('child_process');

// Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question, defaultVal = null) {
  return new Promise(resolve => {
    const prompt = defaultVal ? `${question} [${defaultVal}]: ` : `${question}: `;
    rl.question(prompt, answer => {
      resolve(answer.trim() || defaultVal);
    });
  });
}

// True when the string looks like a URI with inline userinfo, i.e. a scheme followed by
// username[:password]@ before the first '/'. Scheme-agnostic (mongodb://, postgres://, ...).
// '@' inside a query string comes after the first '/', so credential-free URIs do not match.
function uriContainsCredentials(uri) {
  return typeof uri === 'string' && /^[a-z][a-z0-9+.\-]*:\/\/[^/@]+@/i.test(uri);
}

// Defense-in-depth only: append ba-pipeline-answers.json to .gitignore in the current
// directory so the saved answers (which may contain the connection URI) are not committed.
// Never blocks the wizard: any failure (git missing, not a repo, fs error) is swallowed.
function ensureAnswersIgnored() {
  const fileName = 'ba-pipeline-answers.json';
  try {
    execFileSync('git', ['check-ignore', '-q', fileName], { cwd: process.cwd(), stdio: 'ignore' });
    return; // exit code 0 — already ignored
  } catch (err) {
    // exit code 1 = not ignored (proceed and add the rule); anything else (not a repo,
    // git missing, spawn failure) = skip silently
    if (err.status !== 1) return;
  }
  try {
    const gitignorePath = path.join(process.cwd(), '.gitignore');
    let content = fs.existsSync(gitignorePath) ? fs.readFileSync(gitignorePath, 'utf8') : '';
    const needsNewline = content.length > 0 && !content.endsWith('\n');
    fs.appendFileSync(gitignorePath, `${needsNewline ? '\n' : ''}${fileName}\n`, 'utf8');
    console.log(`✓ Added ${fileName} to .gitignore`);
  } catch (err) {
    // ignore — the warning is the primary defense
  }
}

async function main() {
  console.log('=== BA Pipeline Instructions Generator ===\n');
  console.log('This wizard will create ba-pipeline-instructions.md for your project.\n');

  const projectName = await ask('Project name');
  const projectDesc = await ask('Project description (1-2 sentences)');
  const docLanguage = await ask('Document language (e.g., Slovak, English)', 'English');
  const clientName = await ask('Client organization');
  const vendorName = await ask('Vendor/Developer company');

  console.log('\n--- Folder Structure ---');
  const ucFolder = await ask('Use cases and change requests folder', '06-change-proposals/');
  const analysisFolder = await ask('Analysis folder (models/diagrams, vocabulary)', '01-analysis/');
  const mermaidFolder = await ask('Architecture diagrams folder (Mermaid)', '01-analysis/mermaid/');
  const integrationFolder = await ask('Integration specifications folder', '01-analysis/integrations/');
  const vocabFolder = await ask('Business vocabulary folder', '01-analysis/vocabulary/');
  const decisionFolder = await ask('Decision templates folder', '07-decisions/');
  const tcFolder = await ask('Test cases folder', '00-manuals/test_cases/');
  const udFolder = await ask('User documentation folder', '00-manuals/user/');
  const baFolder = await ask('BA pipeline working files folder', 'docs/ba-pipeline/');
  const tempFolder = await ask('Temporary files folder', '99-Temp/');
  const pmFolder = await ask('Project management folder', '05-PM-office/');
  const proposalSubfolder = await ask('Proposal output subfolder pattern (relative to CR/UC folder, use [YYYY] and [topic] placeholders)', 'proposals/[YYYY]/[topic]/');

  console.log('\n--- Codebase Locations ---');
  const blPath = await ask('Backend (Business Logic) path', '.');
  const blDesc = await ask('Backend description', 'Backend code');
  const uiPath = await ask('Frontend (User Interface) path', '.');
  // After getting both paths
  if (blPath === uiPath) {
    console.log('\n⚠️  Warning: BL and UI paths are the same. These should typically be separate folders.');
    const confirmSame = await ask('Continue anyway? (yes/no)', 'no');
    if (confirmSame.toLowerCase() !== 'yes') {
      process.exit(0);
    }
  }
  const uiDesc = await ask('Frontend description', 'Frontend code');
  const dbPath = await ask('Database objects path', '');
  const dbDesc = await ask('Database description', 'Database schema');

  console.log('\n--- Templates ---');
  const ucTemplate = await ask('Use case template path', '06-change-proposals/UC-TEMPLATE.docx');
  const proposalTemplate = await ask('Solution proposal template path', '06-change-proposals/CHANGE-PROPOSAL-TEMPLATE.md');
  const briefTemplate = await ask('BA Brief template path', '06-change-proposals/BA-BRIEF-TEMPLATE.md');
  const tcTemplate = await ask('Test cases template path', '00-manuals/test_cases/TC_TEMPLATE.md');

  console.log('\n--- Proposal Document Section Names ---');
  const implSectionName = await ask('Implementation section name in proposal template', 'Implementation');
  const systemImpactSectionName = await ask('System impact section name in proposal template', 'System Impact');

  console.log('\n--- Naming Conventions ---');
  const ucPattern = await ask('Use case file pattern', 'UC-[ID]-[kebab-case-name].docx');
  const proposalPattern = await ask('Solution proposal pattern', 'CHANGE-PROPOSAL-[topic]-v[X.X].md');
  const briefPattern = await ask('BA Brief pattern', 'BA-Brief-CHR-[ID]-[name].md');
  const tcPattern = await ask('Test case pattern', 'TC-[ID]-[kebab-case-name].md');
  const devPattern = await ask('Developer assignment pattern', 'DEV-[ID]-[kebab-case-name].md');
  const impactPattern = await ask('Impact analysis pattern', 'IMPACT-ANALYSIS-[ID]-[name].md');
  const requirementsCatalogPattern = await ask('Requirements catalog pattern', 'TOGAF-9.2-requirements-catalog.csv');
  const ucDiagramPattern = await ask('UC diagram file pattern (Mermaid, Step 5)', 'UC-[ID]-diagram.md');
  const bpmnProcessPattern = await ask('BPMN process file pattern (Mermaid, Step 5)', 'BPMN-[ID]-process.md');
  const seqInteractionPattern = await ask('Sequence interaction file pattern (Mermaid, Step 5)', 'SEQ-[ID]-interaction.md');

  console.log('\n--- Code Layer Naming ---');
  const dbType = await ask('Database type (e.g., Oracle, PostgreSQL, MongoDB)', 'Oracle');
  const isMongo = /mongo/i.test(dbType);
  let dbSchema = '';
  let dbConnectionUri = '';
  let dbNames = '';
  if (isMongo) {
    let credentialRefusals = 0;
    while (true) {
      dbConnectionUri = await ask('MongoDB connection URI (e.g., mongodb://user:pass@host:27017/?authSource=admin)');
      if (!uriContainsCredentials(dbConnectionUri)) break;
      if (credentialRefusals >= 3) {
        // Cap the re-ask cycle (non-interactive stdin): keep the last entered value and proceed.
        break;
      }
      console.log('\n⚠️  Warning: the URI contains inline credentials (user:password@...).');
      console.log('It will be persisted plain-text in ba-pipeline-answers.json and ba-pipeline-instructions.md.');
      console.log('These files live in the repo root and can be accidentally committed, exposing the credentials.');
      console.log('Consider using an environment variable (e.g., BA_DB_URI) instead of a hardcoded secret.');
      const keepUri = await ask('Continue anyway? (yes/no)', 'no');
      if (keepUri.toLowerCase() === 'yes') break;
      credentialRefusals++;
      // refused — re-ask the URI
    }
    dbNames = await ask('MongoDB database name(s), comma-separated (a server hosts many databases)');
  } else {
    dbSchema = await ask('Database schema name', '');
  }
  const blTech = await ask('Business Logic tech (e.g., Java, C#)', 'Java');
  const blBasePackage = await ask('BL base package/namespace', '');
  const uiTech = await ask('UI tech (e.g., Angular, React)', 'Angular');

  console.log('\n--- Tools ---');
  const dbAvailable = await ask('Database access available? (yes/no)', 'no');
  const serviceMapAvailable = await ask('Service Map (UI->BL mapping) available? (yes/no)', 'no');
  let serviceMapPath = 'N/A';
  if (serviceMapAvailable.toLowerCase() === 'yes') {
    serviceMapPath = await ask('Service', '');
  }
  const playwrightAvailable = await ask('Playwright available? (yes/no)', 'no');
  const eaAvailable = await ask('Enterprise Architect (EA MCP) available? (yes/no)', 'no');
  let eaRootPackage = 'N/A';
  let eaModelType = 'N/A';
  let eaMcpServer = 'ea';
  let eaTestPackage = 'N/A';
  if (eaAvailable.toLowerCase() === 'yes') {
    eaRootPackage = await ask('EA root package (GUID or name)', '');
    eaModelType = await ask('Model structure type (e.g., UML 2.x)', 'UML 2.x');
    eaMcpServer = await ask('EA MCP server name', 'ea');
    eaTestPackage = await ask('EA test package name', '');
  }

  console.log('\n--- Use Case Tracking ---');
  const ucListXlsx = await ask('UC list file (Excel)', '06-change-proposals/uc-list.xlsx');
  const ucListCsv = await ask('UC list file (CSV)', '06-change-proposals/uc-list.csv');

  console.log('\n--- Use Case ID Scheme ---');
  const ucIdPattern = await ask('UC ID pattern (e.g., UC_#### or a regex)', 'UC_####');
  const ucVersioning = await ask('Enable UC versioning (e.g., UC_0002_21)? (yes/no)', 'yes');
  let ucVersionSeparator = 'N/A';
  let ucLetterVariants = 'no';
  if (ucVersioning.toLowerCase() === 'yes') {
    ucVersionSeparator = await ask('Version separator (e.g., _)', '_');
    ucLetterVariants = await ask('Allow letter variants (e.g., UC_0002_10a)? (yes/no)', 'yes');
  }

  console.log('\n--- Legal ---');
  const legalDisclaimer = await ask('Legal disclaimer text for proposals', '');

  const today = new Date().toISOString().split('T')[0];

  // Persist every wizard answer so later install steps (install/init.js --ea-server fallback,
  // EA permission rendering) can read the configured EA MCP server name without re-asking.
  const answersPath = path.join(process.cwd(), 'ba-pipeline-answers.json');
  const answers = {
    projectName,
    projectDesc,
    docLanguage,
    clientName,
    vendorName,
    ucFolder,
    analysisFolder,
    mermaidFolder,
    integrationFolder,
    vocabFolder,
    decisionFolder,
    tcFolder,
    udFolder,
    baFolder,
    tempFolder,
    pmFolder,
    proposalSubfolder,
    blPath,
    blDesc,
    uiPath,
    uiDesc,
    dbPath,
    dbDesc,
    ucTemplate,
    proposalTemplate,
    briefTemplate,
    tcTemplate,
    implSectionName,
    systemImpactSectionName,
    ucPattern,
    proposalPattern,
    briefPattern,
    tcPattern,
    devPattern,
    impactPattern,
    requirementsCatalogPattern,
    ucDiagramPattern,
    bpmnProcessPattern,
    seqInteractionPattern,
    dbType,
    dbSchema,
    dbConnectionUri,
    dbNames,
    blTech,
    blBasePackage,
    uiTech,
    dbAvailable,
    serviceMapAvailable,
    serviceMapPath,
    playwrightAvailable,
    eaAvailable,
    eaRootPackage,
    eaModelType,
    eaMcpServer,
    eaTestPackage,
    ucListXlsx,
    ucListCsv,
    ucIdPattern,
    ucVersioning,
    ucVersionSeparator,
    ucLetterVariants,
    legalDisclaimer
  };
  try {
    fs.writeFileSync(answersPath, JSON.stringify(answers, null, 2) + '\n', 'utf8');
    console.log(`\n✓ Saved answers: ${answersPath} (install/init.js reads eaMcpServer from here)`);
  } catch (err) {
    console.warn(`\n⚠️  Warning: could not save answers to ${answersPath}: ${err.message}`);
  }
  ensureAnswersIgnored();

  const dbNamingSection = isMongo
    ? `### Database (${dbType})

- Collections: English, plural, lowercase, snake_case (e.g., \`customers\`, \`order_lines\`)
- Fields: English camelCase (e.g., \`customerId\`, \`orderStatus\`)
- Related data: embed subdocuments/arrays for containment; reference by \`_id\` and join with \`$lookup\` for shared/aggregate data
- Keys/constraints: unique/compound indexes (via \`getIndexes()\`); \`$jsonSchema\` validators for document shape
- Procedures: none — data logic lives in aggregation pipelines, \`$function\`, or the application layer (DAC/DAO)
- Schema evolution: code, not DDL — new fields/collections, validators, backfill/migration. **No ALTER TABLE**
- Language: English (code language)`
    : `### Database (${dbType})

- ${dbSchema ? `Schema: ${dbSchema}` : 'Schema: [specify]'}
- Column naming: type-based prefix in UPPER_CASE (new column names must be English, never derived directly from document-language words)

| Prefix | Type | ✅ Correct (English) | ❌ Wrong |
|--------|------|----------------------|----------|
| [PREFIX] | [TYPE] | [EXAMPLE] | [WRONG EXAMPLE] |
| [PREFIX] | [TYPE] | [EXAMPLE] | [WRONG EXAMPLE] |

- Table naming: [specify] (e.g., UPPER_CASE English terms)
- Primary key convention: [specify] (e.g., table name + \`_ID\`)
- Temporal/flat variants: [specify] (e.g., core tables have \`T_ENTITY\` and \`TXENTITY\` variants; both may need ALTER)
- Language: [specify]`;

  const dbAccessSection = isMongo
    ? `- **Available:** ${dbAvailable.toLowerCase() === 'yes' ? 'Yes' : 'No'}
- Database type: ${dbType}
- Connection URI: \`${dbConnectionUri || '[specify]'}\`
- Database name(s): \`${dbNames || '[specify]'}\` (a MongoDB server hosts many databases)
- CLI tool: \`mongosh\` (via the \`mongo-guru\` skill: list collections, sample documents, list indexes, run aggregation pipelines)`
    : `- **Available:** ${dbAvailable.toLowerCase() === 'yes' ? 'Yes' : 'No'}
- Database type: ${dbType}
- Schema: ${dbSchema || '[specify]'}
- CLI tool: [specify] (commands: [specify])`;

  const instructions = `# BA Pipeline Configuration: ${projectName}

This configuration file defines how the BA pipeline operates for this project.
The orchestrator reads this file once and injects relevant sections into all downstream contexts (inline skills + subagents). All skills use injected values.

---

## Project Identity

- **Project name:** ${projectName}
- **Project description:** ${projectDesc}
- **Document language:** ${docLanguage} — all deliverables (use cases, proposals, test cases) must be written in ${docLanguage}
- **Client organization:** ${clientName}
- **Vendor/Developer:** ${vendorName}
- **Audience:**
  - Solution proposals: Client stakeholders (${clientName})
  - Developer assignments: Internal development team

---

## Where Things Are (Folder Structure)

Use these folders for reading and writing pipeline artifacts:

| What | Folder |
|------|--------|
| Use cases and change requests | \`${ucFolder}\` |
| Proposal output subfolder | \`${proposalSubfolder}\` |
| Analysis (models/diagrams, vocabulary, integrations) | \`${analysisFolder}\` |
| Architecture diagrams (Mermaid) | \`${mermaidFolder}\` |
| Integration specifications | \`${integrationFolder}\` |
| Business vocabulary | \`${vocabFolder}\` |
| Decision templates and resolutions | \`${decisionFolder}\` |
| Test cases | \`${tcFolder}\` |
| User documentation | \`${udFolder}\` |
| BA pipeline working files | \`${baFolder}\` |
| Project management (meeting minutes, status) | \`${pmFolder}\` |
| Temporary files (screenshots, drafts) | \`${tempFolder}\` |

---

## Codebase Locations

These are the source code repositories used during Impact Analysis:

| Layer | Path | Description |
|-------|------|-------------|
| Backend (Business Logic) | \`${blPath}\` | ${blDesc} |
| Frontend (User Interface) | \`${uiPath}\` | ${uiDesc} |
| Database objects | \`${dbPath}\` | ${dbDesc} |

---

## Templates

Use these templates when creating new artifacts:

| Artifact | Template |
|----------|----------|
| Use case document | \`${ucTemplate}\` |
| Solution proposal | \`${proposalTemplate}\` |
| Business Analysis Brief | \`${briefTemplate}\` |
| Test cases | \`${tcTemplate}\` |

### Proposal Document Section Names

| Section | Name |
|---------|------|
| Implementation | \`${implSectionName}\` |
| System Impact | \`${systemImpactSectionName}\` |

---

## Naming Conventions

Follow these naming patterns for output files:

| Artifact | Pattern | Example |
|----------|---------|---------|
| Use case file | \`${ucPattern}\` | ${ucPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Solution proposal | \`${proposalPattern}\` | ${proposalPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| BA Brief | \`${briefPattern}\` | ${briefPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Test case | \`${tcPattern}\` | ${tcPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Developer assignment | \`${devPattern}\` | ${devPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Impact analysis | \`${impactPattern}\` | ${impactPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Requirements catalog | \`${requirementsCatalogPattern}\` | ${requirementsCatalogPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| UC diagram file (Mermaid) | \`${ucDiagramPattern}\` | ${ucDiagramPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| BPMN process file (Mermaid) | \`${bpmnProcessPattern}\` | ${bpmnProcessPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |
| Sequence interaction file (Mermaid) | \`${seqInteractionPattern}\` | ${seqInteractionPattern.replace(/\[.*?\]/g, m => m.toLowerCase().replace(/[^\[\]]/g, ''))} |

---

## Naming Conventions — Code Layers

${dbNamingSection}

### Business Logic (${blTech})

- ${blBasePackage ? `Base package: ${blBasePackage}` : 'Base package: [specify]'}
- Class naming suffixes: [specify] (e.g., \`<Name>Dac\`, \`<Name>Service\`, controller \`[Verb][Entity].java\`)
- Method naming: [specify] (e.g., English camelCase)
- Method action patterns:

| UI Action | BL Method Pattern (English) |
|-----------|----------------------------|
| Get/load | \`Find*\`, \`Get*\`, \`Load*\` |
| Create | \`Create*\`, \`Insert*\`, \`Add*\` |
| Update/save | \`Update*\`, \`Save*\`, \`Edit*\` |
| Delete | \`Delete*\`, \`Remove*\`, \`Cancel*\` |
| Assign | \`Assign*\`, \`Link*\`, \`Set*\` |
| Validate | \`Validate*\`, \`Check*\`, \`Verify*\` |

- DAC/DTO field naming: [specify] (e.g., DAC fields mirror DB column names; DTO fields English camelCase)
- Translation examples (document-language → English): [add]
- Language: [specify]

### User Interface (${uiTech})

- [Add component naming convention]
- [Add file naming convention]
- [Add i18n/key format if applicable]

| UI artifact | Convention | ✅ Example | ❌ Wrong |
|-------------|------------|------------|----------|
| Folder / route segment | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| Component file | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| TypeScript class | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| Store file / class | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| Module file | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| Service file | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| Method names | [specify] | [EXAMPLE] | [WRONG EXAMPLE] |
| HTML labels | [specify] (e.g., i18n translate pipe, never hardcoded) | [EXAMPLE] | [WRONG EXAMPLE] |

---

## Translation Rules (${docLanguage} → [code language])

Business terms in ${docLanguage} (used in UI and documentation) must be translated to [code language] when referencing code objects. Key mappings:

| ${docLanguage} term | [Code language] term | Layer |
|---------------------|----------------------|-------|
| [TERM] | [TRANSLATION] | [LAYER] |
| [TERM] | [TRANSLATION] | [LAYER] |

For the complete list of business term translations, refer to the business vocabulary file at \`${vocabFolder}\`.

---

## Legacy Exceptions

Legacy names that intentionally do NOT follow the conventions above. Do NOT use these as patterns for new objects.

| Area | Legacy pattern | Reason / Notes |
|------|----------------|----------------|
| [Layer] | [LEGACY NAMING] | [Why it exists — e.g., legacy parsing package] |
| [Layer] | [LEGACY NAMING] | [Why it exists — e.g., no natural equivalent term] |

---

## Tools and Integrations

### Architecture Diagrams (Mermaid)

- **Architecture source of truth:** Mermaid fenced blocks in \`.md\` diagram files (element identity: \`filepath#nodeID\`)
- Diagram files live in \`${mermaidFolder}\` (patterns: \`UC-[ID]-diagram.md\`, \`BPMN-[ID]-process.md\`, \`SEQ-[ID]-interaction.md\`)
- Used by Step 6 (\`analyze-mermaid-diagrams\`) and Step 8 (\`propose-model-changes\`); applied changes are committed to git as the baseline before Phase-3 delegation

### Enterprise Architect (EA MCP)

<!-- Deployment concern: requires the EA MCP server to be configured in the project's .kilo/kilo.jsonc. -->
- **Available:** ${eaAvailable.toLowerCase() === 'yes' ? 'Yes' : 'No'}
- Root package: ${eaRootPackage || '[specify]'}
- Model structure type: ${eaModelType}
- MCP server name: ${eaMcpServer}
- Test package: ${eaTestPackage || '[specify]'}
- When **Available:** Yes, Step 5 creates the three diagrams in EA (Test package) via \`create-diagrams-in-ea\` — that is the ONLY Step-5 path in EA mode; NO Mermaid \`.md\` copies are produced and \`create-diagrams-in-mermaid\` is NOT run. Steps 6/8 use \`analyze-ea-model\` / EA apply (\`ea_create_or_update_*\`). When **Available:** No (default), Step 5 is Mermaid-only via \`create-diagrams-in-mermaid\` and \`ea_*\`/\`create-diagrams-in-ea\` are never invoked; Steps 6/8 use the Mermaid file path (\`analyze-mermaid-diagrams\` / \`propose-model-changes\` on diagram \`.md\` files keyed by \`filepath#nodeID\`). An unreachable EA MCP in EA mode STOPs Step 5 (check \`.kilo/kilo.jsonc\`) — never fall back to Mermaid and never emit a markdown "manual creation" document.

### Database Access

${dbAccessSection}

### Service Map (UI → BL mapping)

- **Available:** ${serviceMapAvailable.toLowerCase() === 'yes' ? 'Yes' : 'No'}
- Location: \`${serviceMapPath || '[specify]'}\`
- Format: [specify] — maps UI screen/route to corresponding BL methods

### Playwright (UI Testing)

- **Available:** ${playwrightAvailable.toLowerCase() === 'yes' ? 'Yes' : 'No'}
- If available, remember to set the runtime environment variables: \`APP_URL\`, \`USERNAME\`, and \`PASSWORD\` (required). Optional: \`LOGIN_URL\`, \`PLAYWRIGHT_ROLE\` (role to select after login), and custom login selectors (\`LOGIN_USERNAME_FIELD\`, \`LOGIN_PASSWORD_FIELD\`, \`LOGIN_SUBMIT_BUTTON\`, \`LOGIN_ROLE_COMBO\`, \`LOGIN_ROLE_CONFIRM_BUTTON\`, \`ALERT_DISMISS_BUTTON\`). The \`playwright-analysis\` skill script is the reference for the full contract.

---

## Use Case Tracking

- **UC list file (Excel):** \`${ucListXlsx}\`
- **UC list file (CSV):** \`${ucListCsv}\`

When creating a new use case, check the list for the next available ID and register the new UC in the appropriate format.

---

## Use Case ID Scheme

- **UC ID pattern:** \`${ucIdPattern}\`
- **Versioning:** ${ucVersioning.toLowerCase() === 'yes' ? 'Yes' : 'No'}
${ucVersioning.toLowerCase() === 'yes' ? `  - Separator between base ID and version: \`${ucVersionSeparator}\` (e.g., \`UC_0002_21\`)
  - Letter variants supported for version suffixes (e.g., \`UC_0002_10a\`, \`UC_0002_10b\`): ${ucLetterVariants.toLowerCase() === 'yes' ? 'Yes' : 'No'}` : ''}
- **Discovery:** next available UC ID = highest existing UC number + 1. For a new version of an existing activity, next version = highest version of that activity + 1. Numbering ranges (addenda/phase) are project-specific and do NOT influence ID discovery.

When creating a new use case, derive the UC ID from this scheme (see Use Case Tracking for the UC list file).

---

## Legal and Branding

When creating solution proposals, include this legal disclaimer:
"${legalDisclaimer || '[Add legal disclaimer text]'}"

---

## Pipeline Step Activation

The following steps are active for this project:

- **Always run:** Steps 1 (Start), 2 (Read CHR), 3 (Requirements), 4 (Use Cases), 7 (Impact Analysis)
- **Conditional:** Steps 5 (Diagrams), 6 (Architecture Analysis) and 8 (Model Changes) branch on EA availability. Step 5 runs for complex CHRs, EXCLUSIVELY by EA availability (never both): EA Available Yes → \`create-diagrams-in-ea\` only (EA diagrams in the Test package, delegated to impact-analyst — no \`create-diagrams-in-mermaid\` \`.md\` copies in that mode); No (default) → \`create-diagrams-in-mermaid\` only. Steps 6/8: EA Available Yes → \`analyze-ea-model\` / EA apply path; No (default) → \`analyze-mermaid-diagrams\` / \`propose-model-changes\` on Mermaid diagram files when diagram files exist. Step 7A (Playwright) — run when Playwright is enabled.
- **Optional:** Steps 9 (Proposal), 10 (Dev Assignment), 11 (Test Cases) — run as requested by user

---

*This configuration was last updated: ${today}*

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/glm-5.3-flash*
`;

  const outputPath = path.join(process.cwd(), 'ba-pipeline-instructions.md');
  fs.writeFileSync(outputPath, instructions, 'utf8');
  console.log(`\n✓ Created: ${outputPath}`);
  console.log('✓ File size:', (instructions.length / 1024).toFixed(1), 'KB');
  console.log('\nNote: Review and fill in any remaining [specify] placeholders.\n');

  rl.close();
}

main().catch(err => {
  console.error('Error:', err);
  rl.close();
  process.exit(1);
});
