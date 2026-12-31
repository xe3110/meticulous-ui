/** A browser-like environment for rendering the built library (`dist/`) in tests. */
// @ts-expect-error jsdom ships no types
import { JSDOM } from 'jsdom';
import path from 'node:path';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import vm from 'node:vm';

export const ROOT = path.resolve(import.meta.dirname, '../..');
const DIST = path.join(ROOT, 'dist');

const toDist = (id: string) => {
  const sub = id.replace(/^meticulous-ui\/?/, '');
  if (!sub) return 'index.js';
  if (/^components\/Icons\/./.test(sub) || /^(hooks|utils|reactUtils|colors)\/./.test(sub)) return `${sub}.js`;
  return `${sub}/index.js`;
};

/** Bundles TSX against `dist/`, using the same subpath rules as package.json `exports`. */
export const bundle = async (code: string) => {
  const { outputFiles } = await build({
    stdin: { contents: code, loader: 'tsx', resolveDir: ROOT },
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    logLevel: 'silent',
    external: ['react', 'react-dom', 'react-dom/*', 'react/jsx-runtime', 'styled-components'],
    plugins: [{
      name: 'meticulous-ui-dist',
      setup: (b) => b.onResolve({ filter: /^meticulous-ui/ }, (a) => ({ path: path.join(DIST, toDist(a.path)) })),
    }],
  });
  return outputFiles[0].text;
};

const require = createRequire(import.meta.url);

/** Must run before React DOM is loaded. */
export const installDom = () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
  const w = dom.window as any;
  w.matchMedia = (media: string) => ({ media, matches: false, addEventListener() {}, removeEventListener() {} });
  w.ResizeObserver = w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  w.Element.prototype.scrollIntoView = () => {};
  w.HTMLMediaElement.prototype.load = () => {};
  const g = globalThis as any;
  for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'localStorage', 'sessionStorage', 'ResizeObserver', 'IntersectionObserver', 'getComputedStyle', 'MutationObserver', 'requestAnimationFrame', 'cancelAnimationFrame'])
    Object.defineProperty(g, key, { value: key === 'window' ? w : w[key], configurable: true, writable: true });
  g.IS_REACT_ACT_ENVIRONMENT = true;
  return dom;
};

export const evaluate = (js: string): any => {
  const module = { exports: {} as any };
  vm.runInThisContext(`(function(module,exports,require){${js}\n})`)(module, module.exports, require);
  return module.exports;
};

/** Renders the default export and returns helpers. Call `installDom` first. */
export const mount = async (code: string, options: { isBundled?: boolean } = {}) => {
  const React = require('react');
  const { createRoot } = require('react-dom/client');
  const mod = evaluate(options.isBundled ? code : await bundle(code));
  const host = document.createElement('div');
  document.body.append(host);
  const errors: string[] = [];
  const original = console.error;
  console.error = (...a: unknown[]) => void errors.push(a.map(String).join(' '));
  const root = createRoot(host);
  await React.act(async () => root.render(React.createElement(mod.default)));
  return {
    host,
    mod,
    errors,
    act: React.act as (fn: () => unknown) => Promise<void>,
    type: (el: Element, value: string) =>
      React.act(async () => {
        const proto = el.tagName === 'TEXTAREA' ? (window as any).HTMLTextAreaElement : (window as any).HTMLInputElement;
        Object.getOwnPropertyDescriptor(proto.prototype, 'value')!.set!.call(el, value);
        el.dispatchEvent(new (window as any).Event('input', { bubbles: true }));
      }),
    click: (el: Element) => React.act(async () => el.dispatchEvent(new (window as any).MouseEvent('click', { bubbles: true, cancelable: true }))),
    unmount: async () => {
      await React.act(async () => root.unmount());
      host.remove();
      console.error = original;
    },
  };
};
