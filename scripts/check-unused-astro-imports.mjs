import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(astro|ts|js|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function importedNames(line) {
  const match = line.match(/^import\s+([\s\S]+?)\s+from\s+['"][^'"]+['"];?\s*$/);
  if (!match) return [];

  let clause = match[1].trim();
  if (clause.startsWith('type ')) clause = clause.slice(5).trim();

  const names = [];
  const brace = clause.match(/\{([^}]*)\}/);
  if (brace) {
    for (const part of brace[1].split(',')) {
      const bit = part.trim().replace(/^type\s+/, '');
      if (!bit) continue;
      names.push(bit.split(/\s+as\s+/).pop().trim());
    }
    clause = clause.replace(/\{[^}]*\}/, '').replace(/,/g, '').trim();
  }

  if (clause) {
    const star = clause.match(/\*\s+as\s+(\w+)/);
    if (star) names.push(star[1]);
    else if (/^[A-Za-z_$][\w$]*$/.test(clause)) names.push(clause);
  }

  return names;
}

const problems = [];

for (const file of walk(srcDir)) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const sourceWithoutImports = lines.filter((line) => !line.startsWith('import ')).join('\n');
  const rel = path.relative(root, file);

  for (const line of lines) {
    if (!line.startsWith('import ')) continue;
    for (const name of importedNames(line)) {
      if (!new RegExp(`\\b${name}\\b`).test(sourceWithoutImports)) {
        problems.push(`${rel}: unused import \`${name}\`. Remove this import.`);
      }
    }
  }
}

if (problems.length) {
  console.error(`Unused imports (${problems.length}):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log('No unused imports in src.');
