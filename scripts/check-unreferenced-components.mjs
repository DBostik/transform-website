import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const componentsDir = path.join(srcDir, 'components');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const sources = walk(srcDir).filter((file) => /\.(astro|ts|js|mjs)$/.test(file));
const problems = [];

for (const file of walk(componentsDir).filter((item) => item.endsWith('.astro'))) {
  const base = path.basename(file);
  const imported = sources.some((other) => other !== file && fs.readFileSync(other, 'utf8').includes(base));
  if (!imported) {
    const rel = path.relative(root, file);
    problems.push(`${rel} is never imported. Delete it, or import it from the page that should render it.`);
  }
}

if (problems.length) {
  console.error(`Unreferenced components (${problems.length}):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log('Every component under src/components is imported.');
