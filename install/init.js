#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4-flash

const args = process.argv.slice(2);
const flat = args.includes('--flat');
const asSubfolders = args.includes('--as-subfolders') || !flat;
const migrate = args.includes('--migrate');
const copyMode = !args.includes('--symlink');
const subfoldered = new Set(['skills', 'agents', 'actions']);

const gp = require('./generate-permissions.js');

function argValue(flag) {
  const hit = args.find(a => a.startsWith(flag + '='));
  if (hit === undefined) return null;
  const value = hit.slice(flag.length + 1).trim();
  return value.length > 0 ? value : null;
}

function readAnswers() {
  const f = path.join(process.cwd(), 'ba-pipeline-answers.json');
  if (!fs.existsSync(f)) return null;
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (err) {
    console.warn(`warning: could not parse ba-pipeline-answers.json (${err.message}) — ignoring it`);
    return null;
  }
}

// Priority: --ea-server flag → ba-pipeline-answers.json (wizard answers) → default "ea".
function resolveEaServer(eaServerFlag, answers) {
  const name = eaServerFlag || (answers && answers.eaMcpServer) || gp.DEFAULT_SERVER_NAME;
  gp.validateServerName(name); // throws on invalid names → caller exits with error
  return name;
}

// Resolution is independent of the server name.
// Priority: --ea-available → explicit --ea-server (enabled intent) → answers.eaAvailable → disabled.
function resolveEaAvailability(eaAvailableFlag, eaServerFlag, answers) {
  if (eaAvailableFlag !== null) return gp.parseEaAvailability(eaAvailableFlag);
  if (eaServerFlag) return true;
  if (answers && answers.eaAvailable !== undefined && answers.eaAvailable !== null) {
    return String(answers.eaAvailable).trim().toLowerCase() === 'yes';
  }
  return false;
}

const eaServerFlag = argValue('--ea-server');
const eaAvailableFlag = argValue('--ea-available');
let eaServer;
let eaEnabled;
try {
  const answers = readAnswers();
  eaServer = resolveEaServer(eaServerFlag, answers);
  eaEnabled = resolveEaAvailability(eaAvailableFlag, eaServerFlag, answers);
} catch (err) {
  console.error(`error: ${err.message}`);
  process.exit(1);
}
console.log(
  `EA MCP: ${eaEnabled ? 'enabled' : 'disabled'} (server "${eaServer}")` +
    (eaEnabled ? '' : ' — ea_* permissions rendered as deny')
);
const eaAgentCtx = { serverName: eaServer, enabled: eaEnabled };

function destFor(kiloDir) {
  return asSubfolders && subfoldered.has(kiloDir)
    ? path.join('.kilo', kiloDir, 'anawave')
    : path.join('.kilo', kiloDir);
}

install('./skills', destFor('skills'), { dirsOnly: true });
install('./agents', destFor('agents'), undefined, eaAgentCtx);
install('./rules', destFor('rules'));
install('./reference', destFor('reference'));
install('.memory/anawave', '.memory/anawave');
if (migrate) migrateLegacyMemory();
if (!isRepoSelfInstall()) softCheckKiloJsonc(eaServer, eaEnabled);

function install(src, dest, opts, ea) {
  const root = path.join(__dirname, '..');
  const sourcePath = path.isAbsolute(src) ? src : path.join(root, src);
  if (!fs.existsSync(sourcePath)) {
    console.log(`install: skipped ${src} (source folder does not exist)`);
    return;
  }
  if (copyMode) return copy(src, dest, opts, ea);
  return link(src, dest, opts, ea);
}

function copy(src, dest, { dirsOnly = false } = {}, ea) {
  const root = path.join(__dirname, '..');
  if (!path.isAbsolute(src)) src = path.join(root, src);
  if (!path.isAbsolute(dest)) dest = path.join(process.cwd(), dest);
  if (path.resolve(src) === path.resolve(dest)) {
    console.log(`copy: skipped ${rel(dest)} (source and destination are the same folder)`);
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (dirsOnly && !e.isDirectory()) continue;
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isSymbolicLink() && (!fs.existsSync(s) || !fs.statSync(s).isFile())) continue;
    if (ea && e.isFile() && isEaMarkerFile(s)) {
      writeRenderedEaCopy(s, d, ea);
      continue;
    }
    e.isDirectory() ? copy(s, d, { dirsOnly }, ea) : fs.copyFileSync(s, d);
  }
}

function link(src, dest, { dirsOnly = false } = {}, ea) {
  const root = path.join(__dirname, '..');
  if (!path.isAbsolute(src)) src = path.join(root, src);
  if (!path.isAbsolute(dest)) dest = path.join(process.cwd(), dest);
  if (path.resolve(src) === path.resolve(dest)) {
    console.log(`link: skipped ${rel(dest)} (source and destination are the same folder)`);
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (dirsOnly && !e.isDirectory()) continue;
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (path.resolve(s) === path.resolve(d)) continue;
    if (e.isSymbolicLink() && (!fs.existsSync(s) || !fs.statSync(s).isFile())) continue;
    if (ea && e.isDirectory() && dirHasEaMarker(s)) {
      materializeEaDir(s, d, ea);
      continue;
    }
    if (ea && e.isFile() && isEaMarkerFile(s)) {
      writeRenderedEaCopy(s, d, ea);
      continue;
    }
    linkEntry(s, d, e);
  }
}

// EA marker materialization — agent .md files whose frontmatter carries the
// "# BEGIN EA MCP ... # END EA MCP" region must land as real files (never symlinks), rendered for the
// configured EA MCP server name. Directories holding such files become real folders; every other
// entry keeps the normal per-entry copy/link behavior.
function materializeEaDir(s, d, ea) {
  // Self-install guard: a destination resolving to the template folder itself is never rewritten.
  if (resolvesToSameRealPath(d, s)) {
    console.log(`ea: skipped ${rel(d)} (self-install: destination resolves to the same template folder; template left intact)`);
    return;
  }
  if (fs.lstatSync(d, { throwIfNoEntry: false })) fs.rmSync(d, { recursive: true, force: true });
  fs.mkdirSync(d, { recursive: true });
  for (const e of fs.readdirSync(s, { withFileTypes: true })) {
    const ss = path.join(s, e.name);
    const dd = path.join(d, e.name);
    if (e.isDirectory()) {
      if (dirHasEaMarker(ss)) materializeEaDir(ss, dd, ea);
      else linkEntry(ss, dd, e);
      continue;
    }
    if (e.isFile() && isEaMarkerFile(ss)) {
      writeRenderedEaCopy(ss, dd, ea);
      continue;
    }
    linkEntry(ss, dd, e);
  }
  console.log(`ea: materialized ${rel(d)} (real folder; EA files are rendered real copies, siblings keep symlink behavior)`);
}

function writeRenderedEaCopy(s, d, ea) {
  // Self-install guard: a destination resolving to the template file itself is never rewritten.
  if (resolvesToSameRealPath(d, s)) {
    console.log(`ea: skipped ${rel(d)} (self-install: destination resolves to the same template file; template left intact)`);
    return;
  }
  if (fs.lstatSync(d, { throwIfNoEntry: false })) fs.rmSync(d, { recursive: true, force: true });
  // Pass the resolved state so a disabled project renders an all-deny ea_* block while keeping
  // the marker region.
  const rendered = gp.applyToAgentFile(fs.readFileSync(s, 'utf8'), ea.serverName, { enabled: ea.enabled });
  fs.writeFileSync(d, rendered, 'utf8');
  console.log(
    `ea: wrote ${rel(d)} (real copy, EA MCP server "${ea.serverName}", EA ${ea.enabled ? 'enabled' : 'disabled'}, not a symlink)`
  );
}

function isEaMarkerFile(file) {
  try {
    return gp.hasEaMarkers(fs.readFileSync(file, 'utf8'));
  } catch {
    return false;
  }
}

function dirHasEaMarker(dir) {
  let found = false;
  const visit = p => {
    for (const e of fs.readdirSync(p, { withFileTypes: true })) {
      if (found) return;
      const q = path.join(p, e.name);
      if (e.isDirectory()) visit(q);
      else if (e.isFile() && isEaMarkerFile(q)) found = true;
    }
  };
  try {
    visit(dir);
  } catch {
    return false;
  }
  return found;
}

function resolvesToSameRealPath(d, s) {
  try {
    if (!fs.existsSync(d)) return false;
    return fs.realpathSync(d) === fs.realpathSync(s);
  } catch {
    return false;
  }
}

function isRepoSelfInstall() {
  return path.resolve(process.cwd()) === path.resolve(__dirname, '..');
}

// Soft check — prints a warning only; never modifies kilo.jsonc.
// When EA is disabled there is no MCP server to verify, so the missing-server warning is skipped
// (an informational line is printed instead).
function softCheckKiloJsonc(serverName, enabled = true) {
  if (!enabled) {
    console.log(`info: EA MCP disabled — not checking .kilo/kilo.jsonc for server "${serverName}"`);
    return;
  }
  const f = path.join(process.cwd(), '.kilo', 'kilo.jsonc');
  let text;
  try {
    text = fs.readFileSync(f, 'utf8');
  } catch {
    return;
  }
  let cfg;
  try {
    cfg = JSON.parse(stripJsonComments(text).replace(/,([ \t\r\n]*[}\]])/g, '$1'));
  } catch {
    console.warn(`⚠️  warning: could not parse ${rel(f)} to verify the EA MCP server name "${serverName}" (config left untouched)`);
    return;
  }
  const servers =
    cfg && typeof cfg === 'object'
      ? (cfg.mcpServers && typeof cfg.mcpServers === 'object' ? cfg.mcpServers : (cfg.mcp && typeof cfg.mcp === 'object' ? cfg.mcp : null))
      : null;
  if (!servers || !Object.prototype.hasOwnProperty.call(servers, serverName)) {
    console.warn(
      `⚠️  warning: ${rel(f)} has no mcpServers entry named "${serverName}" — add it or EA MCP tool calls will be blocked by the deny-all permission baseline (config was NOT modified).`
    );
  }
}

// Minimal JSONC comment stripper (handles strings, // line comments and /* */ blocks).
function stripJsonComments(text) {
  let out = '';
  let i = 0;
  let inStr = false;
  let inLine = false;
  let inBlock = false;
  while (i < text.length) {
    const c = text[i];
    const n = text[i + 1];
    if (inLine) {
      if (c === '\n') {
        inLine = false;
        out += c;
      }
      i++;
      continue;
    }
    if (inBlock) {
      if (c === '*' && n === '/') {
        inBlock = false;
        i += 2;
        continue;
      }
      if (c === '\n') out += c;
      i++;
      continue;
    }
    if (inStr) {
      out += c;
      if (c === '\\' && n !== undefined) {
        out += n;
        i += 2;
        continue;
      }
      if (c === '"') inStr = false;
      i++;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i++;
      continue;
    }
    if (c === '/' && n === '/') {
      inLine = true;
      i += 2;
      continue;
    }
    if (c === '/' && n === '*') {
      inBlock = true;
      i += 2;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

function linkEntry(s, d, e) {
  const target = path.relative(path.dirname(d), s);
  const existing = fs.lstatSync(d, { throwIfNoEntry: false });
  if (existing) {
    if (
      existing.isSymbolicLink() &&
      path.resolve(path.dirname(d), fs.readlinkSync(d)) === path.resolve(s)
    ) return;
    fs.rmSync(d, { recursive: true, force: true });
  }
  try {
    fs.symlinkSync(target, d, e.isDirectory() ? 'dir' : 'file');
  } catch (err) {
    if (e.isDirectory()) fs.cpSync(s, d, { recursive: true });
    else fs.copyFileSync(s, d);
    console.log(`link: copied ${rel(d)} (symlink creation failed: ${err.code}; wrote a regular copy)`);
  }
}

function rel(p) {
  return path.relative(process.cwd(), p);
}

function migrateLegacyMemory() {
  const legacySkills = path.join(process.cwd(), '.anawave-memory', 'skills');
  if (!isRealDir(legacySkills)) {
    console.log('migration: no legacy .anawave-memory/skills folder found, nothing to migrate');
    return;
  }
  const memoryRoot = path.join(process.cwd(), '.memory', 'anawave');
  let copied = 0;
  let skippedPresent = 0;
  let skippedBroken = 0;
  for (const skill of fs.readdirSync(legacySkills, { withFileTypes: true })) {
    if (!skill.isDirectory()) continue;
    const memoryDir = path.join(legacySkills, skill.name, 'memory');
    if (!isRealDir(memoryDir)) {
      console.log(`migration: skipped ${skill.name} (memory is not a real folder)`);
      continue;
    }
    walk(memoryDir, path.join(memoryRoot, skill.name));
  }
  console.log(
    `migration: ${copied} file(s) copied from legacy .anawave-memory, ` +
    `${skippedPresent} skipped (already present in .memory), ` +
    `${skippedBroken} skipped (broken or out-of-tree symlink)`
  );

  function isRealDir(p) {
    const st = fs.lstatSync(p, { throwIfNoEntry: false });
    return st !== undefined && st.isDirectory();
  }

  function walk(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
      const src = path.join(srcDir, e.name);
      const dest = path.join(destDir, e.name);
      if (e.isDirectory()) {
        walk(src, dest);
        continue;
      }
      const destSt = fs.lstatSync(dest, { throwIfNoEntry: false });
      if (destSt) {
        if (destSt.isSymbolicLink() && !fs.existsSync(dest)) {
          fs.rmSync(dest);
          console.log(`migration: replaced ${rel(dest)} (stale dead link in .memory)`);
        } else {
          skippedPresent++;
          console.log(`migration: skipped ${rel(dest)} (already present in .memory)`);
          continue;
        }
      }
      if (e.isSymbolicLink()) {
        migrateLegacySymlink(src, dest);
        continue;
      }
      fs.copyFileSync(src, dest);
      copied++;
      console.log(`migration: copied ${rel(dest)}`);
    }
  }

  function legacyTargetOf(src) {
    return path.resolve(path.dirname(src), fs.readlinkSync(src));
  }

  function legacySymlinkDest(src) {
    const resolved = legacyTargetOf(src);
    if (!resolved.startsWith(legacySkills + path.sep)) return null;
    const fromSkills = path.relative(legacySkills, resolved).split(path.sep);
    if (fromSkills.length < 3 || fromSkills[1] !== 'memory') return null;
    if (fromSkills.slice(2).includes('memory')) return null;
    return path.join(memoryRoot, fromSkills[0], ...fromSkills.slice(2));
  }

  function migrateLegacySymlink(src, dest) {
    const destTarget = legacySymlinkDest(src);
    if (!destTarget) {
      skippedBroken++;
      console.log(`migration: skipped ${rel(dest)} (broken or out-of-tree symlink)`);
      return;
    }
    const legacyTarget = legacyTargetOf(src);
    const legacySt = fs.statSync(legacyTarget, { throwIfNoEntry: false });
    if (!legacySt) {
      skippedBroken++;
      console.log(`migration: skipped ${rel(dest)} (broken or out-of-tree symlink)`);
      return;
    }
    const linkTarget = path.relative(path.dirname(dest), destTarget);
    try {
      fs.symlinkSync(linkTarget, dest, legacySt.isDirectory() ? 'dir' : 'file');
      copied++;
      console.log(`migration: symlink ${rel(dest)} -> ${linkTarget}`);
    } catch (err) {
      if (legacySt.isDirectory()) fs.cpSync(legacyTarget, dest, { recursive: true });
      else fs.copyFileSync(legacyTarget, dest);
      copied++;
      console.log(`migration: copied ${rel(dest)} (symlink creation failed: ${err.code}; wrote target content as regular file)`);
    }
  }

  function rel(p) {
    return path.relative(process.cwd(), p);
  }
}

const { execFileSync } = require('child_process');
const instructionsFile = path.join(process.cwd(), 'ba-pipeline-instructions.md');

if (!fs.existsSync(instructionsFile)) {
  execFileSync(process.execPath, [path.join(__dirname, 'generate-instructions.js')], {
    stdio: 'inherit'
  });
  if (!fs.existsSync(instructionsFile)) {
    console.warn('warning: the config wizard exited without creating ba-pipeline-instructions.md (interrupted input?) — run it again to generate the project config.');
  }
  // The wizard just collected EA availability and the MCP server name (persisted to
  // ba-pipeline-answers.json). Recompute BOTH with the normal precedence and keep the installed
  // agent copies in sync when either value differs from what was rendered above.
  // The availability check is required so a same-run eaAvailable: "yes" answer upgrades the
  // pre-wizard (default-disabled) copies.
  const answers = readAnswers();
  const wizardServerRaw = answers && answers.eaMcpServer ? String(answers.eaMcpServer) : null;
  if (eaServerFlag && wizardServerRaw && wizardServerRaw !== eaServer) {
    console.log(`note: --ea-server=${eaServerFlag} wins over ba-pipeline-answers.json ("${wizardServerRaw}"); agent files keep "${eaServer}" — rerun without --ea-server to switch to the wizard answer.`);
  }
  let wizardServer = eaServer;
  let wizardEnabled = eaEnabled;
  try {
    wizardServer = resolveEaServer(eaServerFlag, answers);
    wizardEnabled = resolveEaAvailability(eaAvailableFlag, eaServerFlag, answers);
  } catch (err) {
    console.warn(`warning: could not resolve EA settings from ba-pipeline-answers.json: ${err.message}`);
  }
  if (wizardServer !== eaServer || wizardEnabled !== eaEnabled) {
    try {
      install('./agents', destFor('agents'), undefined, { serverName: wizardServer, enabled: wizardEnabled });
      console.log(
        `note: re-rendered agent EA blocks with EA MCP server "${wizardServer}" (EA ${wizardEnabled ? 'enabled' : 'disabled'}) from ba-pipeline-answers.json`
      );
    } catch (err) {
      console.warn(`warning: could not re-render agent EA blocks with "${wizardServer}": ${err.message}`);
    }
  }
}
