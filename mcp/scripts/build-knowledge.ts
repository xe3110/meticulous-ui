/** Writes `mcp/generated/knowledge.json`. `--report` prints what the audit found. */
import fs from 'node:fs';
import path from 'node:path';
import { extractKnowledge } from './extract.ts';

const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, 'mcp/generated/knowledge.json');
const k = await extractKnowledge(root);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(k));

const examples = [...k.components, ...k.functions].flatMap((c) => c.examples.map((e) => ({ name: c.name, ...e })));
console.log(
  `knowledge ${k.library.version}: ${k.components.length} components, ${k.functions.length} functions, ${k.icons.length} icons, ` +
    `${k.palettes.length} palettes, ${k.tokens.length} tokens, ${examples.filter((e) => e.verified).length}/${examples.length} examples verified, ` +
    `${(fs.statSync(out).size / 1024).toFixed(0)} KB`
);
if (process.argv.includes('--report')) {
  for (const c of k.components) {
    const odd = c.props.filter((p) => p.status !== 'ok');
    if (odd.length) console.log(`  ${c.name}: ${odd.map((p) => `${p.name} (${p.status})`).join(', ')}`);
    if (!c.description) console.log(`  ${c.name}: no description`);
    if (!c.examples.some((e) => e.verified)) console.log(`  ${c.name}: no verified example`);
    if (c.category === 'Other') console.log(`  ${c.name}: no category`);
  }
  for (const f of k.functions) if (!f.examples.some((e) => e.verified) || f.category === 'Other') console.log(`  ${f.name}: category ${f.category}, ${f.examples.length} examples`);
  for (const e of examples.filter((e) => !e.verified)) console.log(`  ✗ ${e.name} / ${e.title}: ${e.issues!.slice(0, 3).join(' | ')}`);
}
