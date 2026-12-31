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

const labelledText = (el: Element) => (el.getAttribute('aria-labelledby') ?? '').split(' ').map((id) => document.getElementById(id)?.textContent ?? '').join(' ');

test('Form labels name every kind of control, and clicking one focuses it', async () => {
  const v = await mount(`
    import * as M from 'meticulous-ui';
    const options = [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }];
    const kinds = { Input: {}, Textarea: {}, Checkbox: { label: 'Own' }, RadioGroup: { options, name: 'r' }, Switch: {}, Dropdown: { options }, Selectbox: { options }, OtpInput: { length: 4 }, DatePicker: {}, FileUploader: { label: 'Choose' } };
    const fields = Object.entries(kinds).map(([k, compProps]) => ({ id: k, label: 'L-' + k, component: M[k], compProps, ...(k === 'Selectbox' && { defaultValue: [] }) }));
    export default () => <M.Form fields={fields} />;`);
  for (const k of ['Input', 'Textarea', 'Checkbox', 'RadioGroup', 'Switch', 'Dropdown', 'Selectbox', 'OtpInput', 'DatePicker', 'FileUploader']) {
    const label = [...v.host.querySelectorAll('label')].find((l) => l.textContent === `L-${k}`)!;
    (document.activeElement as HTMLElement)?.blur();
    await v.click(label);
    const active = document.activeElement!;
    assert.ok(active !== document.body, `${k} takes focus`);
    assert.ok(label.parentElement!.parentElement!.contains(active), `${k}: focus is in its own field`);
    const named = active.closest('[aria-labelledby]');
    assert.ok(named, `${k} is named`);
    assert.match(labelledText(named!), new RegExp(`L-${k}`), k);
  }
  await v.unmount();
});

test('Form keeps a name given in compProps', async () => {
  const v = await mount(FORM('', `[{ id: 'a', label: 'A', component: Input, compProps: { id: 'mine', 'aria-label': 'Mine' } }]`));
  const input = v.host.querySelector('input')!;
  assert.equal(input.getAttribute('aria-labelledby'), null);
  assert.equal(v.host.querySelector('label')!.htmlFor, input.id);
  await v.unmount();
});

const press = (v: any, el: Element, key: string) => v.act(async () => void el.dispatchEvent(new (window as any).KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })));
const later = (v: any, ms: number) => v.act(() => new Promise((r) => setTimeout(r, ms)));
const TOASTS = `
  import { useState } from 'react';
  import Modal from 'meticulous-ui/components/Modal';
  import { ToastContainer } from 'meticulous-ui/components/Toast';
  export const api = {}; export const expired = [];
  export default () => {
    const [toasts, setToasts] = useState([]); const [isOpen, setOpen] = useState(false);
    api.add = (...ids) => setToasts((t) => [...t, ...ids.map((id) => ({ id, title: id, duration: 60, onExpire: () => { expired.push(id); setToasts((l) => l.filter((x) => x.id !== id)); } }))]);
    api.setOpen = setOpen;
    return <><button id='opener'>o</button><input id='other' /><Modal isOpen={isOpen} onClose={() => setOpen(false)} title='M'><input id='inside' /></Modal><ToastContainer toasts={toasts} /></>;
  };`;
const focusedToast = () => document.activeElement!.closest('[role=status]')?.textContent;

test('Toast takes focus, Escape closes one at a time, and focus goes back', async () => {
  const v = await mount(TOASTS);
  const other = v.host.querySelector<HTMLElement>('#other')!;
  other.focus();
  await v.act(async () => v.mod.api.add('one', 'two'));
  assert.equal(focusedToast(), 'two', 'newest of two added together');
  await v.act(async () => v.mod.api.add('three'));
  assert.equal(focusedToast(), 'three');
  await press(v, document.activeElement!, 'Escape');
  assert.equal(focusedToast(), 'two');
  await press(v, document.activeElement!, 'Escape');
  assert.equal(focusedToast(), 'one');
  await v.click(document.activeElement!.querySelector('button')!);
  assert.ok(document.activeElement === other);
  await later(v, 550);
  assert.deepEqual([...v.mod.expired].sort(), ['one', 'three', 'two']);
  assert.ok(!document.querySelector('[role=status]'));
  await v.unmount();
});

test('Toast leaves focus alone once the user has moved it, and Escape still works', async () => {
  const v = await mount(TOASTS);
  v.host.querySelector<HTMLElement>('#opener')!.focus();
  await v.act(async () => v.mod.api.add('one'));
  const other = v.host.querySelector<HTMLElement>('#other')!;
  other.focus();
  await press(v, other, 'Escape');
  assert.ok(document.activeElement === other);
  await later(v, 550);
  assert.deepEqual(v.mod.expired, ['one']);
  await v.unmount();
});

test('Toast and Modal: one Escape closes one of them, and the opener gets focus last', async () => {
  const v = await mount(TOASTS);
  const opener = v.host.querySelector<HTMLElement>('#opener')!;
  opener.focus();
  await v.act(async () => v.mod.api.setOpen(true));
  const inside = document.querySelector<HTMLElement>('#inside')!;
  inside.focus();
  await v.act(async () => v.mod.api.add('one'));
  await press(v, document.activeElement!, 'Escape');
  assert.ok(document.querySelector('[role=dialog]'));
  assert.ok(document.activeElement === inside, 'back in the dialog');
  // A dialog that closes as it shows a toast
  await v.act(async () => { v.mod.api.setOpen(false); v.mod.api.add('two'); });
  await later(v, 300);
  assert.ok(!document.querySelector('[role=dialog]'));
  assert.equal(focusedToast(), 'two');
  await press(v, document.activeElement!, 'Escape');
  assert.ok(document.activeElement === opener);
  // Focus in the dialog: the dialog closes and the toast stays
  await later(v, 550);
  await v.act(async () => v.mod.api.add('three'));
  await v.act(async () => v.mod.api.setOpen(true));
  document.querySelector<HTMLElement>('#inside')!.focus();
  await press(v, document.activeElement!, 'Escape');
  await later(v, 300);
  assert.ok(!document.querySelector('[role=dialog]'));
  assert.ok(document.querySelector('[role=status]'));
  assert.ok(document.activeElement === opener);
  await v.unmount();
});

test('useMediaQuery and useWindowSize render on the server and hydrate to real values', async () => {
  const mod = evaluate(await bundle(`
    import { act } from 'react';
    import useMediaQuery from 'meticulous-ui/hooks/useMediaQuery';
    import useWindowSize from 'meticulous-ui/hooks/useWindowSize';
    import { renderToString } from 'react-dom/server';
    import { hydrateRoot } from 'react-dom/client';
    const A = () => { const { width, height } = useWindowSize(); return <p>{String(useMediaQuery('(min-width: 1px)'))} {width} {height}</p>; };
    export const html = () => renderToString(<A />);
    export const hydrate = async (el, onRecoverableError) => { let root; await act(async () => { root = hydrateRoot(el, <A />, { onRecoverableError }); }); return () => act(async () => root.unmount()); };`));
  const g = globalThis as any;
  const w = g.window;
  let html: string;
  g.window = undefined;
  try { html = mod.html(); } finally { g.window = w; }
  const host = document.createElement('div');
  host.innerHTML = html;
  assert.equal(host.textContent, 'false 0 0');
  const saved = w.matchMedia;
  w.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
  const errors: unknown[] = [];
  const unmount = await mod.hydrate(host, (e: unknown) => errors.push(e));
  assert.equal(host.textContent, `true ${w.innerWidth} ${w.innerHeight}`);
  assert.deepEqual(errors, []);
  await unmount();
  w.matchMedia = saved;
});

test('Input and Textarea icons are typed as components', () => {
  const code = (icon: string) => `import Input, { Textarea } from 'meticulous-ui/components/Input';\nimport Search from 'meticulous-ui/components/Icons/Search';\nexport const A = () => <><Input leftIcon={${icon}} rightIcon={Search} /><Textarea leftIcon={Search} rightIcon={${icon}} /></>;`;
  const { good, bad } = typecheck({ good: code('Search'), bad: code('42') });
  assert.deepEqual(good, []);
  assert.ok(bad.length >= 2);
});

test('Toast shows an outline only with hasFocusRing', async () => {
  const v = await mount(`
    import Toast from 'meticulous-ui/components/Toast';
    export default () => <><Toast title='plain' /><Toast title='ring' hasFocusRing /></>;`);
  const [plain, ring] = v.host.querySelectorAll('[role=status]');
  // jsdom leaves `none` out of outlines, so read the stylesheet text
  const css = [...document.querySelectorAll('style')].map((el) => el.textContent).join('');
  const hidesOutline = (el: Element) => [...el.classList].some((name) => new RegExp(`\.${name}\{[^}]*outline:\s*none`).test(css));
  assert.equal(hidesOutline(plain), true);
  assert.equal(hidesOutline(ring), false);
  assert.ok(!v.errors.length, v.errors.join());
  await v.unmount();
});

test('Toast does not focus a button again whose focus was not visible', async () => {
  const v = await mount(TOASTS);
  const opener = v.host.querySelector<HTMLElement>('#opener')!;
  const matches = opener.matches.bind(opener);
  opener.matches = ((selector: string) => selector !== ':focus-visible' && matches(selector)) as typeof opener.matches; // as after a mouse click
  opener.focus();
  await v.act(async () => v.mod.api.add('one'));
  assert.equal(focusedToast(), 'one');
  await press(v, document.activeElement!, 'Escape');
  assert.ok(document.activeElement === document.body);
  await v.unmount();
});
