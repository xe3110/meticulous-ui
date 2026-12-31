/** Generated code must type-check in strict mode, pass the validator, and parse as plain JS. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateUsage } from '../src/analysis/validate.ts';
import { generateComponent } from '../src/codegen/component.ts';
import { generateForm } from '../src/codegen/form.ts';
import { generatePage, PAGE_TYPES } from '../src/codegen/page.ts';
import { ALL_FIELDS, cases, store } from './cases.ts';
import { typecheck } from './typecheck.ts';

test('every generated file type-checks in strict mode', () => {
  const problems = Object.entries(typecheck(cases)).filter(([, p]) => p.length);
  assert.deepEqual(problems, []);
});

test('every generated file passes the validator with no errors or warnings', () => {
  for (const [name, code] of Object.entries(cases)) {
    const issues = validateUsage(code, store).issues.filter((i) => i.severity !== 'info');
    assert.deepEqual(issues, [], name);
  }
});

test('JavaScript output has no TypeScript in it', async () => {
  const { parse } = await import('@babel/parser');
  const js = [
    ...store.knowledge.components.map((c) => generateComponent({ component: c.name, language: 'jsx' }, store).code),
    ...PAGE_TYPES.map((type) => generatePage({ type, language: 'jsx' }, store).code),
    generateForm({ fields: ALL_FIELDS, language: 'jsx' }, store).code,
    generateForm({ language: 'jsx', fields: [{ id: 'a' }, { id: 'b', matches: 'a' }] }, store).code,
  ];
  for (const code of js) assert.doesNotThrow(() => parse(code, { sourceType: 'module', plugins: ['jsx'] }), code);
});
