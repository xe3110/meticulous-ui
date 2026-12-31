/** Shared by the `render-*.test.ts` files, which run in parallel processes. */
import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { cases } from './cases.ts';
import { bundle, installDom, mount } from './dom.ts';

/** Generated code must render from the built library without React errors. */
export const renderCases = async (include: (name: string) => boolean) => {
  const selected = Object.entries(cases).filter(([name]) => include(name));
  assert.ok(selected.length > 0);
  // esbuild bundles these in parallel.
  const bundles = await Promise.all(selected.map(async ([name, code]) => [name, await bundle(code)] as const));
  before(() => void installDom());
  for (const [name, js] of bundles)
    test(`renders: ${name}`, async () => {
      const view = await mount(js, { isBundled: true });
      const isEmpty = !view.host.innerHTML && !document.body.textContent?.trim();
      const errors = view.errors.filter((e) => !/not implemented|not wrapped in act/i.test(e));
      await view.unmount();
      assert.ok(!isEmpty, 'rendered nothing');
      assert.deepEqual(errors, []);
    });
};
