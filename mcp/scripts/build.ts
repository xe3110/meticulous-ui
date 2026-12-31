/**
 * Builds the published server into `dist/mcp/`: one bundled file plus the knowledge base.
 * Bundling keeps the MCP SDK and its dependencies out of what library users install.
 * Run after `vite build`, which empties `dist/`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, 'dist/mcp');
/** Everyone who installs the library downloads this. */
const MAX_TOTAL_KB = 2048;

const knowledge = path.join(root, 'mcp/generated/knowledge.json');
if (!fs.existsSync(knowledge)) throw new Error('Run `npm run mcp:knowledge` first.');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const { metafile } = await build({
  entryPoints: [path.join(root, 'mcp/src/cli.ts')],
  outfile: path.join(out, 'cli.js'),
  bundle: true,
  minify: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  metafile: true,
  legalComments: 'none',
  plugins: [{
    name: 'zod-english-only',
    setup: (b) => b.onLoad({ filter: /zod\/v4\/locales\/index\.js$/ }, () => ({ contents: "export { default as en } from './en.js';", loader: 'js' })),
  }],
  // Some bundled packages are CommonJS and call require().
  banner: { js: "#!/usr/bin/env node\nimport{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);" },
});
fs.chmodSync(path.join(out, 'cli.js'), 0o755);
fs.copyFileSync(knowledge, path.join(out, 'knowledge.json'));

// The licenses of bundled packages require their notices to travel along.
const packages = new Set(Object.keys(metafile.inputs).map((f) => /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(f)?.[1]).filter((p) => !!p));
const notices = [...packages].sort().map((dir) => {
  const full = path.resolve(process.cwd(), dir!);
  const pkg = JSON.parse(fs.readFileSync(path.join(full, 'package.json'), 'utf8'));
  const file = fs.readdirSync(full).find((f) => /^licen[cs]e/i.test(f));
  return `${pkg.name} ${pkg.version} (${pkg.license})\n\n${file ? fs.readFileSync(path.join(full, file), 'utf8').trim() : 'No license file in the package.'}`;
});
fs.writeFileSync(path.join(out, 'THIRD_PARTY_LICENSES.txt'), `mcp/cli.js contains code from these packages.\n\n${notices.join(`\n\n${'-'.repeat(80)}\n\n`)}\n`);

const kb = (f: string) => fs.statSync(path.join(out, f)).size / 1024;
const files = fs.readdirSync(out);
const total = files.reduce((n, f) => n + kb(f), 0);
console.log(files.map((f) => `${f} ${kb(f).toFixed(0)} KB`).join(', '), `| total ${total.toFixed(0)} KB, ${packages.size} packages bundled`);
if (total > MAX_TOTAL_KB) throw new Error(`dist/mcp is ${total.toFixed(0)} KB. The limit is ${MAX_TOTAL_KB} KB.`);
