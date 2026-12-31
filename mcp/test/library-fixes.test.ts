/** Library behaviour that used to be broken. Users on older versions are told so through `fixedLimitations`. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { before, test } from 'node:test';
import { FAMILIES } from '../src/analysis/validate.ts';
import { bundle, evaluate, installDom, mount, ROOT } from './dom.ts';
import { typecheck } from './typecheck.ts';

before(() => void installDom());

test('components/Input and components/Typography export what the validator accepts', async () => {
  for (const [entry, { defaultName, named }] of Object.entries(FAMILIES)) {
    const mod = evaluate(await bundle(`import * as m from 'meticulous-ui/${entry}'; export const names = Object.keys(m); export const main = m['default']; export const all = m;`));
    assert.deepEqual([...mod.names].sort(), [...named, ...(defaultName ? ['default'] : [])].sort());
    if (defaultName) assert.equal(mod.main, mod.all[defaultName]);
    assert.ok(fs.existsSync(path.join(ROOT, 'dist', entry, 'index.d.ts')));
  }
});

const FORM = (props: string, fields: string) => `
  import Form from 'meticulous-ui/components/Form';
  import Input from 'meticulous-ui/components/Input';
  export const seen = { values: null, renders: 0 };
  const form = { current: null };
  const fields = ${fields};
  export default () => <Form ref={form} fields={fields} onSubmit={(v) => { seen.values = v; }} ${props} />;`;

test('Form disableUntilValid follows validity in both directions, and submits', async () => {
  const v = await mount(FORM('disableUntilValid', `[{ id: 'a', label: 'A', component: Input, validate: (v) => (v.length > 2 ? null : 'short') }, { id: 'b', label: 'B', component: Input }]`));
  const button = v.host.querySelector('button')!;
  const [a] = v.host.querySelectorAll('input');
  assert.equal(button.disabled, true);
  await v.type(a, 'valid');
  assert.equal(button.disabled, false);
  assert.equal(v.host.querySelector('[role=alert]'), null, 'no error is shown while typing');
  await v.type(a, 'x');
  assert.equal(button.disabled, true);
  await v.type(a, 'valid again');
  await v.click(button);
  assert.equal(v.mod.seen.values.a, 'valid again');
  await v.unmount();
});

test('Form disableUntilValid: rules that read another field stay current', async () => {
  const v = await mount(FORM('disableUntilValid', `[{ id: 'a', label: 'A', component: Input }, { id: 'b', label: 'B', component: Input, validate: (v) => (v === (form.current?.getValues().a ?? '') ? null : 'differs') }]`));
  const button = v.host.querySelector('button')!;
  const [a, b] = v.host.querySelectorAll('input');
  assert.equal(button.disabled, false);
  await v.type(a, 'one');
  assert.equal(button.disabled, true);
  await v.type(b, 'one');
  assert.equal(button.disabled, false);
  await v.unmount();
});

test('Form without disableUntilValid: submit shows errors, typing clears them', async () => {
  const v = await mount(FORM('', `[{ id: 'a', label: 'A', component: Input, validate: (v) => (v ? null : 'needed') }]`));
  const button = v.host.querySelector('button')!;
  assert.equal(button.disabled, false);
  await v.click(button);
  assert.equal(v.host.querySelector('[role=alert]')!.textContent, 'needed');
  assert.equal(v.mod.seen.values, null);
  await v.type(v.host.querySelector('input')!, 'x');
  assert.equal(v.host.querySelector('[role=alert]'), null);
  await v.unmount();
});

test('Button renders icons given as components or elements, in order', async () => {
  const v = await mount(`
    import { forwardRef, memo } from 'react';
    import Button from 'meticulous-ui/components/Button';
    import Search from 'meticulous-ui/components/Icons/Search';
    const Ref = forwardRef((p, r) => <i ref={r} data-size={p.size} />);
    const Memo = memo((p) => <b data-color={p.color} />);
    export default () => <>
      <Button leftIcon={Search} rightIcon={<em>r</em>}>Go</Button>
      <Button leftIcon={Ref} rightIcon={Memo} textColor='red' size='small'>Go</Button>
      <Button>Plain</Button>
      <Button leftIcon={Search} width={20}>Sized</Button>
      <Button leftIcon={Search} isLoading>Busy</Button>
    </>;`);
  const [one, two, plain, sized, busy] = v.host.querySelectorAll('button');
  assert.ok(one.querySelector('svg')!.compareDocumentPosition(one.querySelector('em')!) & 4);
  assert.equal(two.querySelector('i')!.dataset.size, '16');
  assert.equal(two.querySelector('b')!.dataset.color, 'red');
  assert.equal(plain.querySelector('[aria-hidden]'), null);
  assert.equal(getComputedStyle(plain).minWidth, 'auto');
  assert.notEqual(getComputedStyle(plain).width, '');
  assert.equal(getComputedStyle(one).minWidth, '153.6px'); // 9.6rem at a 16px root
  assert.equal(getComputedStyle(sized).width, '320px');
  assert.ok(busy.querySelector('svg'));
  await v.unmount();
});

test('the README quick start and the new types compile in strict mode', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const quickStart = /## Quick Start\s+```tsx\n([\s\S]*?)```/.exec(readme)![1];
  const result = typecheck({
    readme: quickStart,
    icons: `import Button from 'meticulous-ui/components/Button';\nimport Search from 'meticulous-ui/components/Icons/Search';\nexport const A = () => <Button leftIcon={Search} rightIcon={<Search size={16} />}>Go</Button>;`,
    families: `import Input, { Textarea } from 'meticulous-ui/components/Input';\nimport { H1, P } from 'meticulous-ui/components/Typography';\nexport const A = () => <><H1>a</H1><P>b</P><Input value='' /><Textarea value='' /></>;`,
  });
  assert.deepEqual(Object.entries(result).filter(([, p]) => p.length), []);
});
