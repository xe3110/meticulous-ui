import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inspectPackageJson } from '../src/analysis/project.ts';
import { validateUsage } from '../src/analysis/validate.ts';
import { tools } from '../src/tools/index.ts';
import { connect, store } from './client.ts';

const { client, call } = await connect();
const ok = async (name: string, args: Record<string, unknown> = {}) => {
  const r = await call(name, args);
  assert.equal(r.isError, false, r.text);
  assert.ok(r.text.length > 0);
  return r;
};

/** One valid call for every tool. The next test fails when a new tool is missing here. */
const CALLS: Record<string, Record<string, unknown>> = {
  search_library: { query: 'table' }, list_components: {}, get_component_details: { name: 'Table' }, search_hooks: { query: 'debounce' },
  search_utilities: { query: 'format currency' }, search_icons: { query: 'delete' }, get_color_palette: { name: 'teal' },
  get_usage_example: { name: 'Modal' }, generate_component_usage: { component: 'Button' }, generate_form: { fields: [{ id: 'email' }] },
  generate_page: { type: 'dashboard' }, recommend_components: { requirement: 'login page' }, get_design_tokens: {},
  recommend_design_tokens: { requirement: 'card shadow' }, get_component_composition: { goal: 'confirm dialog' }, find_similar_components: { name: 'Modal' },
  validate_component_usage: { code: "import Button from 'meticulous-ui/components/Button';" }, troubleshoot_issue: { problem: 'toast not showing' },
  suggest_optimization: { code: 'const a = <button>Hi</button>;' }, get_package_info: {}, get_migration_guide: { from: '3.12.4' },
  get_import_path: { names: ['Input'] }, inspect_project: { packageJson: '{"dependencies":{"react":"^18.0.0"}}' },
};

test('every tool is listed, documented, read-only and answers', async () => {
  const listed = (await client.listTools()).tools;
  assert.deepEqual(listed.map((t) => t.name).sort(), Object.keys(CALLS).sort());
  assert.equal(listed.length, tools.length);
  for (const t of listed) {
    assert.ok(t.description!.length > 60, `${t.name} needs a description`);
    assert.equal(t.annotations?.readOnlyHint, true);
    assert.equal(t.inputSchema.type, 'object');
    assert.ok(t.outputSchema);
    await ok(t.name, CALLS[t.name]);
  }
});

test('details are exact for every component', async () => {
  for (const c of store.knowledge.components) {
    const { data } = await ok('get_component_details', { name: c.name });
    assert.deepEqual(data.props.map((p: any) => p.name), c.props.map((p) => p.name));
    assert.equal(data.import, c.import.statement);
  }
});

test('usage examples exist for every export kind', async () => {
  for (const name of ['Button', 'useDebounce', 'formatDate', 'Search', 'teal', 'white', 'spacing', 'media'].filter((n) => store.find(n))) {
    const { data } = await ok('get_usage_example', { name });
    for (const e of data.examples) assert.deepEqual(validateUsage(e.code, store, { snippet: true }).issues.filter((i) => i.severity === 'error'), [], `${name}: ${e.title}`);
  }
});

test('unknown names get suggestions, not inventions', async () => {
  for (const [tool, args] of [
    ['get_component_details', { name: 'Buton' }], ['get_usage_example', { name: 'Buton' }], ['generate_component_usage', { component: 'Buton' }],
    ['get_import_path', { names: ['Buton'] }], ['find_similar_components', { name: 'Buton' }],
  ] as const) {
    const r = await call(tool, args);
    assert.equal(r.isError, true, tool);
    assert.match(r.text, /Button/);
  }
  const mixed = await ok('get_import_path', { names: ['Input', 'Buton'] });
  assert.equal(mixed.data.imports.length, 1);
  assert.equal(mixed.data.unknown[0].name, 'Buton');
});

test('bad arguments are errors with a useful message', async () => {
  for (const [tool, args, message] of [
    ['get_component_details', { name: 'useDebounce' }, /not a component/], ['get_color_palette', { name: 'mauve' }, /Palettes:/],
    ['get_design_tokens', { group: 'nope' }, /Groups:/], ['list_components', { category: 'nope' }, /Categories:/],
    ['find_similar_components', {}, /Pass a description/], ['inspect_project', {}, /packageJson/], ['inspect_project', { packageJson: '{oops' }, /JSON/],
    ['get_migration_guide', { from: 'banana' }, /version/i], ['suggest_optimization', { code: 'const = <' }, /does not parse/],
    ['generate_page', { type: 'spaceship' }, /type/], ['generate_form', { fields: [] }, /fields/], ['search_library', {}, /query/],
    ['generate_form', { fields: [{ id: 'a' }, { id: 'a' }] }, /a/],
  ] as const) {
    const r = await call(tool, args as never);
    assert.equal(r.isError, true, `${tool} ${JSON.stringify(args)}`);
    assert.match(r.text, message);
    assert.doesNotMatch(r.text, /failed unexpectedly/, tool);
  }
});

test('generated code is valid through the tools, in both languages and import styles', async () => {
  for (const language of ['tsx', 'jsx'])
    for (const imports of ['modular', 'root'])
      for (const [tool, args] of [
        ['generate_page', { type: 'dashboard' }], ['generate_form', { fields: [{ id: 'email' }, { id: 'avatar', type: 'file' }] }], ['generate_component_usage', { component: 'Table' }],
      ] as const) {
        const { data } = await ok(tool, { ...args, language, imports });
        const checked = await ok('validate_component_usage', { code: data.code });
        assert.equal(checked.data.isValid, true, checked.text);
      }
});

test('generate_component_usage reports unknown props', async () => {
  const r = await ok('generate_component_usage', { component: 'Button', props: { colour: 'red' } });
  assert.match(r.text, /colour/);
  assert.ok(r.data.issues.length > 0);
});

test('validation finds the mistakes models make', async () => {
  const r = await ok('validate_component_usage', {
    code: `import { Button, Toast, DataGrid, Search } from 'meticulous-ui';
import Grid from 'meticulous-ui/components/Grids';
const A = () => { Toast.success('hi'); return <Button iconLeft={<i />} variant='nope'>x</Button>; };`,
  });
  assert.equal(r.data.isValid, false);
  for (const word of [/DataGrid/, /Search/, /components\/Grids/, /success/, /iconLeft/]) assert.match(r.text, word);
});

test('corrected imports pass validation', async () => {
  const { data } = await ok('validate_component_usage', { code: "import { Button, Search } from 'meticulous-ui';\nexport const A = () => <Button><Search /></Button>;" });
  assert.ok(data.fixedCode);
  assert.equal((await ok('validate_component_usage', { code: data.fixedCode })).data.isValid, true);
});

test('answers follow the project version', async () => {
  const old = store.knowledge.history.versions[0];
  const newer = store.knowledge.components.find((c) => store.availableIn('export', c.name, old) === false)!;
  const code = `${newer.import.statement}\nexport const A = () => <${newer.name} />;`;
  const direct = await ok('validate_component_usage', { code, version: old });
  assert.ok(direct.data.issues.some((i: any) => i.code === 'version'), direct.text);
  assert.match((await ok('get_component_details', { name: newer.name, version: old })).text, /not in/);

  const project = inspectPackageJson(JSON.stringify({ dependencies: { 'meticulous-ui': old, react: '^18.0.0', 'styled-components': '^6.0.0' } }), store, old);
  const scoped = await connect({ project });
  const implied = await scoped.call('validate_component_usage', { code });
  assert.equal(implied.data.checkedAgainst, old);
  assert.ok(implied.data.issues.some((i: any) => i.code === 'version'));
  assert.equal((await scoped.call('inspect_project')).data.project.meticulousUi.version, old);
});

test('problems fixed since the project version are still reported to it', async () => {
  const code = `import Button from 'meticulous-ui/components/Button';
import { Input } from 'meticulous-ui/components/Input';
import Form from 'meticulous-ui/components/Form';
export const A = () => <><Button leftIcon={<i />}>x</Button><Input /><Form fields={[]} disableUntilValid /></>;`;
  const now = await ok('validate_component_usage', { code });
  assert.deepEqual(now.data.issues.filter((i: any) => i.severity !== 'info'), [], now.text);
  const before = await ok('validate_component_usage', { code, version: '4.0.0' });
  assert.deepEqual(before.data.issues.filter((i: any) => i.code === 'version').map((i: any) => i.limitation).sort(), ['button-icons-ignored', 'form-disable-until-valid', 'input-family-subpaths']);
  const ask = (version?: string) => ok('troubleshoot_issue', { problem: 'button icon not showing', version });
  assert.match((await ask('4.0.0')).text, /Upgrade: this was fixed after 4\.0\.1/);
  assert.match((await ask()).text, /Upgrade/);
  assert.doesNotMatch((await ask('99.0.0')).text, /button-icons-ignored|Upgrade: this was fixed/);
});

test('migration guide covers the range and rejects a downgrade', async () => {
  const { data, text } = await ok('get_migration_guide', { from: '3.10.0' });
  assert.equal(data.to, store.version);
  assert.ok(data.addedExports.length > 0, text);
  assert.ok(data.breaking.some((b: string) => /CommonJS|ESM|require/i.test(b)), 'losing the CommonJS build is breaking');
  assert.equal((await call('get_migration_guide', { from: store.version, to: '3.10.0' })).isError, true);
});

test('project inspection reports missing peers and leaks nothing else', async () => {
  const { data, text } = await ok('inspect_project', { packageJson: JSON.stringify({ name: 'secret-app', dependencies: { 'meticulous-ui': '^4.0.0', react: '^17.0.0', next: '15.0.0' } }) });
  assert.match(data.project.problems.join(' '), /styled-components/);
  assert.match(data.project.problems.join(' '), /React/i);
  assert.match(text, /next/i);
  assert.doesNotMatch(text, /secret-app/);
});

test('optimization suggestions name real exports', async () => {
  const { data } = await ok('suggest_optimization', {
    code: `import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
export const A = ({ q }) => { const [v, s] = useState(q); useEffect(() => { const t = setTimeout(() => s(q), 300); return () => clearTimeout(t); }, [q]);
return <div style={{ color: '#f44336' }}><img src='a.png' /><button onClick={() => navigator.clipboard.writeText(v)}>x</button><select><option>1</option></select></div>; };`,
  });
  assert.ok(data.total >= 3, JSON.stringify(data));
  for (const s of data.suggestions) if (s.importStatement) assert.equal(validateUsage(s.importStatement, store, { snippet: true }).isValid, true, s.importStatement);
  const only = await ok('suggest_optimization', { code: 'const a = <img src="x" />;', focus: 'accessibility' });
  assert.ok(only.data.suggestions.every((s: any) => s.category === 'accessibility'));
});

test('troubleshooting admits when nothing is known', async () => {
  const none = await ok('troubleshoot_issue', { problem: 'The kubernetes ingress returns 502' });
  assert.equal(none.data.isConfirmed, false, none.text);
  assert.match(none.text, /No confirmed cause/);
});

test('large and odd input is handled', async () => {
  assert.equal((await call('search_library', { query: 'x'.repeat(501) })).isError, true);
  await ok('search_library', { query: '((( .* [' });
  await ok('search_library', { query: '日本語 🎉' });
  const line = "export const A0 = () => <Button theme='teal'>x</Button>;\n";
  const big = `import Button from 'meticulous-ui/components/Button';\n${Array.from({ length: 2500 }, (_, i) => line.replace('A0', `A${i}`)).join('')}`;
  const started = performance.now();
  assert.equal((await ok('validate_component_usage', { code: big })).data.isValid, true);
  assert.ok(performance.now() - started < 3000);
  await ok('generate_form', { fields: Array.from({ length: 60 }, (_, i) => ({ id: `field${i}` })) });
  for (const name of ['__proto__', 'constructor', 'toString']) assert.equal((await call('get_component_details', { name })).isError, true, name);
});
