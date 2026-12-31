import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { renderLlms } from '../scripts/build-llms.ts';
import { tools } from '../src/tools/index.ts';
import { connect, store } from './client.ts';

const { client } = await connect();
const read = async (uri: string) => (await client.readResource({ uri })).contents[0] as { text: string; mimeType: string };

test('all nine resources read and have content', async () => {
  const { resources } = await client.listResources();
  assert.deepEqual(resources.map((r) => r.uri).sort(), ['changelog', 'colors', 'components', 'design-system', 'documentation', 'examples', 'hooks', 'icons', 'utilities'].map((r) => `meticulous://${r}`));
  for (const r of resources) {
    const { text, mimeType } = await read(r.uri);
    assert.ok(text.length > 500, r.uri);
    assert.doesNotMatch(text, /import undefined|: undefined$|\[object Object\]/m, r.uri);
    if (mimeType === 'application/json') JSON.parse(text);
  }
});

test('resources are complete', async () => {
  const components = (await read('meticulous://components')).text;
  for (const c of store.knowledge.components) assert.ok(components.includes(`## ${c.name}\n`), c.name);
  assert.equal(JSON.parse((await read('meticulous://icons')).text).icons.length, store.icons.size);
  assert.equal(Object.keys(JSON.parse((await read('meticulous://colors')).text).palettes).length, store.palettes.size);
});

test('single entries read, complete and reject unknown names', async () => {
  assert.match((await read('meticulous://components/Table')).text, /# Table/);
  assert.match((await read('meticulous://functions/useDebounce')).text, /# useDebounce/);
  for (const g of store.knowledge.guides) assert.ok((await read(`meticulous://guides/${g.id}`)).text.length > 50);
  await assert.rejects(read('meticulous://components/Tabel'), /Table/);
  const done = await client.complete({ ref: { type: 'ref/resource', uri: 'meticulous://components/{name}' }, argument: { name: 'name', value: 'da' } });
  assert.ok(done.completion.values.includes('DatePicker'));
});

test('prompts render, name only real tools, and require their arguments', async () => {
  const { prompts } = await client.listPrompts();
  assert.equal(prompts.length, 6);
  const names = new Set(tools.map((t) => t.name));
  for (const p of prompts) {
    const args = Object.fromEntries((p.arguments ?? []).map((a) => [a.name, `value-of-${a.name}`]));
    const text = ((await client.getPrompt({ name: p.name, arguments: args })).messages[0].content as { text: string }).text;
    for (const v of Object.values(args)) assert.ok(text.includes(v), `${p.name} drops ${v}`);
    assert.doesNotMatch(text, /undefined/);
    for (const [word] of text.matchAll(/\b(?:search|list|get|generate|recommend|find|validate|troubleshoot|suggest|inspect)_[a-z_]+/g)) assert.ok(names.has(word), `${p.name} mentions ${word}`);
    if (p.arguments?.some((a) => a.required)) await assert.rejects(client.getPrompt({ name: p.name, arguments: {} }));
  }
  const done = await client.complete({ ref: { type: 'ref/prompt', name: 'build_page' }, argument: { name: 'theme', value: 'te' } });
  assert.deepEqual(done.completion.values, ['teal']);
});

test('curated content refers only to exports that exist', () => {
  for (const c of [...store.knowledge.concepts, ...store.knowledge.compositions]) for (const u of c.uses) assert.ok(store.find(u), `${c.title} uses ${u}`);
});

test('committed llms files are current', () => {
  for (const [name, text] of Object.entries(renderLlms(store.knowledge)))
    assert.ok(fs.readFileSync(path.resolve(import.meta.dirname, '../../public', name), 'utf8') === text, `${name} is out of date: run npm run mcp:llms`);
});

test('advice names only exports and props that exist', () => {
  const props = new Set([...store.knowledge.components, ...Object.values(store.knowledge.types)].flatMap((c) => c.props.map((p) => p.name)));
  // Names from HTML, React and the advice itself.
  const other = new Set(['value', 'options', 'e', 'children', 'width', 'locale']);
  for (const c of store.knowledge.concepts)
    for (const [, word] of c.guidance.matchAll(/`([A-Za-z]+)`/g))
      assert.ok(store.find(word) || props.has(word) || other.has(word) || /^(div|span|header|nav)$/.test(word), `${c.id}: ${word}`);
});

test('the Storybook page and the guide list every tool, and no others', () => {
  const root = path.resolve(import.meta.dirname, '../..');
  const names = tools.map((t) => t.name).sort();
  for (const file of ['stories/docs/McpServer.mdx', 'mcp/README.md']) {
    const rows = fs.readFileSync(path.join(root, file), 'utf8').split('## Tools')[1].split('\n## ')[0].split('\n').filter((l) => /^(\| |- )`/.test(l));
    assert.deepEqual(rows.flatMap((l) => [...l.replace(/^\| /, '').split(/ \||: /)[0].matchAll(/`(\w+)`/g)].map((m) => m[1])).sort(), names, file);
  }
});
