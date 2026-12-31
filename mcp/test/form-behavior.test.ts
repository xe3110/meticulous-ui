import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { generateForm } from '../src/codegen/form.ts';
import { installDom, mount } from './dom.ts';
import { loadStore } from './store.ts';

const store = loadStore();
before(() => void installDom());

test('a generated form blocks invalid input, then submits typed values', async () => {
  const { code } = generateForm({ name: 'signup', fields: [
    { id: 'email', type: 'email', required: true },
    { id: 'password', type: 'password', required: true, strong: true },
    { id: 'confirm', type: 'password', required: true, matches: 'password' },
    { id: 'terms', type: 'checkbox', required: true },
  ] }, store);
  const view = await mount(`${code.replace('export default function', 'function')}
    export const calls: unknown[] = [];
    export default () => <SignupHost />;
    function SignupHost() { return <Signup onSubmit={(v) => { calls.push(v); throw new Error('Taken'); }} />; }`);
  const submit = () => view.click(view.host.querySelector('button[type=submit]')!);
  const alerts = () => [...view.host.querySelectorAll('[role=alert]')].map((a) => a.textContent);
  await submit();
  assert.equal(view.mod.calls.length, 0);
  assert.equal(alerts().length, 4);

  const [email, password, confirm] = view.host.querySelectorAll('input');
  await view.type(email, 'a@b.co');
  await view.type(password, 'Str0ng!pass');
  await view.type(confirm, 'different');
  await view.click(view.host.querySelector('input[type=checkbox]')!);
  await submit();
  assert.deepEqual(alerts(), ['Does not match password']);

  await view.type(confirm, 'Str0ng!pass');
  await submit();
  assert.deepEqual(view.mod.calls, [{ email: 'a@b.co', password: 'Str0ng!pass', confirm: 'Str0ng!pass', terms: true }]);
  assert.deepEqual(alerts(), ['Taken']);
  await view.unmount();
});
