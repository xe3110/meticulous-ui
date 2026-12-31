/**
 * Proves that each behavioural limitation in `curated/limitations.ts` still exists in the
 * built library. When one of these fails because the library was fixed, delete the entry.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { before, test } from 'node:test';
import { bundle, evaluate, installDom, mount, ROOT } from './dom.ts';

before(() => void installDom());

const styleOf = (el: Element) => getComputedStyle(el);

test('toast-no-imperative-api: Toast has no static methods', async () => {
  const { default: Toast } = evaluate(await bundle(`import Toast from 'meticulous-ui/components/Toast'; export default Toast;`));
  for (const m of ['success', 'error', 'info', 'warning', 'show']) assert.equal(typeof Toast[m], 'undefined');
});

test('input-icon-type: a component works, a string becomes an unknown element', async () => {
  const v = await mount(`
    import Input from 'meticulous-ui/components/Input/Input';
    import Search from 'meticulous-ui/components/Icons/Search';
    export default () => <><Input name='a' leftIcon={Search} /><Input name='b' leftIcon='Search' /></>;`);
  assert.ok(v.host.querySelector('svg'));
  assert.ok(v.host.querySelector('search'));
  await v.unmount();
});

test('width-in-rem: Button and FileUploader append rem to width', async () => {
  const v = await mount(`
    import Button from 'meticulous-ui/components/Button';
    export default () => <><Button width={20}>A</Button><Button width='100%'>B</Button></>;`);
  const [a, b] = v.host.querySelectorAll('button');
  assert.equal(styleOf(a).width, '320px'); // jsdom resolves 20rem at a 16px root
  assert.notEqual(styleOf(b).width, '100%');
  await v.unmount();
});

test('datepicker-initial-value: later value changes are ignored', async () => {
  const v = await mount(`
    import { useState } from 'react';
    import DatePicker from 'meticulous-ui/components/DatePicker';
    export default () => {
      const [d, set] = useState(new Date(2020, 0, 5));
      return <><button id='go' onClick={() => set(new Date(2021, 6, 9))}>x</button><div id='p'><DatePicker value={d} showSelectedDisplay /></div></>;
    };`);
  const before = v.host.querySelector('#p')!.textContent;
  await v.click(v.host.querySelector('#go')!);
  assert.equal(v.host.querySelector('#p')!.textContent, before);
  await v.unmount();
});

test('white-palette-is-string: white has no shades at runtime', async () => {
  const { default: white } = evaluate(await bundle(`import white from 'meticulous-ui/colors/white'; export default white;`));
  assert.equal(typeof white, 'string');
});

test('icons-not-in-root: the root entry does not export icons', async () => {
  const root = evaluate(await bundle(`export * from 'meticulous-ui';`));
  assert.equal(root.Search, undefined);
  assert.equal(root.ChevronDown, undefined);
});

test('no-use-client: the build has no "use client" directive', () => {
  for (const f of ['index.js', 'components/Button/Button.js', 'components/Modal/Modal.js'])
    assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'dist', f), 'utf8'), /['"]use client['"]/);
});

test('form-field-values: a FileUploader field yields a path string, not a File', async () => {
  const v = await mount(`
    import { useRef } from 'react';
    import Form from 'meticulous-ui/components/Form';
    import FileUploader from 'meticulous-ui/components/Input/FileUploader';
    export const ref = { current: null };
    const fields = [{ id: 'f', label: 'File', component: FileUploader }];
    export default () => <Form ref={ref} fields={fields} />;`);
  const input = v.host.querySelector('input[type=file]')!;
  await v.act(async () => input.dispatchEvent(new (window as any).Event('change', { bubbles: true })));
  assert.equal(typeof v.mod.ref.current.getValues().f, 'string');
  await v.unmount();
});

test('form-label-not-associated and input-ids-from-name', async () => {
  const v = await mount(`
    import Form from 'meticulous-ui/components/Form';
    import Input from 'meticulous-ui/components/Input/Input';
    const fields = [{ id: 'a', label: 'A', component: Input }, { id: 'b', label: 'B', component: Input }];
    export default () => <Form fields={fields} />;`);
  assert.ok([...v.host.querySelectorAll('label')].every((l) => !l.htmlFor));
  const ids = [...v.host.querySelectorAll('input')].map((i) => i.id);
  assert.equal(ids[0], ids[1]);
  await v.unmount();
});

test('form-switch-field: Switch ignores the value Form passes', async () => {
  const v = await mount(`
    import Form from 'meticulous-ui/components/Form';
    import Switch from 'meticulous-ui/components/Switch';
    const fields = [{ id: 's', label: 'S', component: Switch, compProps: { defaultValue: true } }];
    export default () => <Form fields={fields} />;`);
  assert.equal(v.host.querySelector('[role=switch]')!.getAttribute('aria-checked'), 'false');
  await v.unmount();
});

test('toast-list-not-pruned: ToastContainer has no way to report dismissal except onExpire', async () => {
  const source = fs.readFileSync(path.join(ROOT, 'src/components/Toast/Toast.jsx'), 'utf8');
  const container = /export const ToastContainer = [\s\S]*?\n};/.exec(source)![0];
  assert.doesNotMatch(container, /setToasts/);
  assert.match(source, /duration - 0\.5\) \* 1000/); // seconds
});

test('file-uploader-label-color: the color passed is not the one used', async () => {
  const v = await mount(`
    import FileUploader from 'meticulous-ui/components/Input/FileUploader';
    export default () => <FileUploader label='Up' labelColor='rgb(1, 2, 3)' />;`);
  assert.ok([...v.host.querySelectorAll('*')].every((el) => styleOf(el).color !== 'rgb(1, 2, 3)'));
  await v.unmount();
});

test('media-query-ssr: useMediaQuery and useWindowSize throw without window', async () => {
  const mod = evaluate(await bundle(`
    import useMediaQuery from 'meticulous-ui/hooks/useMediaQuery';
    import useWindowSize from 'meticulous-ui/hooks/useWindowSize';
    import { renderToString } from 'react-dom/server';
    const A = () => String(useMediaQuery('(min-width: 1px)'));
    const B = () => String(useWindowSize().width);
    export const media = () => renderToString(<A />);
    export const size = () => renderToString(<B />);`));
  const g = globalThis as any;
  const saved = g.window;
  g.window = undefined;
  try {
    assert.throws(() => mod.media());
    assert.throws(() => mod.size());
  } finally {
    g.window = saved;
  }
});
