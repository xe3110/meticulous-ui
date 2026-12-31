/**
 * Records which published version first (and last) shipped each export, prop and icon, by
 * reading the npm tarballs. Run after publishing a release: `npm run mcp:history`.
 *
 * Only `mcp/curated/history.json` is written. Tarballs are cached outside the repository.
 */
import { execFile, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import type { History } from '../src/knowledge/types.ts';
import { compareVersions } from '../src/knowledge/semver.ts';
import { Dts, runtimeExports } from './dts.ts';

/** First version that shipped type declarations. */
const FIRST = '3.5.0';
const cache = process.env.MCP_HISTORY_CACHE ?? path.join(os.tmpdir(), 'meticulous-ui-history');
const out = path.resolve(import.meta.dirname, '../curated/history.json');

const versions = (JSON.parse(execFileSync('npm', ['view', 'meticulous-ui', 'versions', '--json'], { encoding: 'utf8' })) as string[])
  .filter((v) => !v.includes('-') && compareVersions(v, FIRST) >= 0)
  .sort(compareVersions);

const run = promisify(execFile);
const packageDir = (version: string) => path.join(cache, version, 'package');

const fetchVersion = async (version: string) => {
  const dir = path.join(cache, version);
  if (!fs.existsSync(path.join(dir, 'package/package.json'))) {
    fs.mkdirSync(dir, { recursive: true });
    await run('npm', ['pack', `meticulous-ui@${version}`, '--silent', '--pack-destination', dir]);
    const tgz = fs.readdirSync(dir).find((f) => f.endsWith('.tgz'))!;
    await run('tar', ['xzf', path.join(dir, tgz), '-C', dir]);
  }
};

// A few downloads at a time: quick, without hammering the registry.
const queue = [...versions];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let v = queue.shift(); v; v = queue.shift()) await fetchVersion(v);
  })
);

const history: History = { versions: [], exports: {}, props: {}, icons: {}, typeChanges: [], peerDependencies: [], moduleFormats: [] };
type Span = [string, string?];

const track = (spans: Record<string, Span>, present: Set<string>, version: string) => {
  for (const name of present) {
    const span = spans[name];
    if (!span) spans[name] = [version];
    else if (span[1]) spans[name] = [span[0]]; // came back
  }
  for (const [name, span] of Object.entries(spans)) if (!present.has(name) && !span[1]) span[1] = version;
};

const lastTypes = new Map<string, string>();
let lastPeers = '';

for (const version of versions) {
  const dir = packageDir(version);
  const dtsPath = path.join(dir, 'index.d.ts');
  const entry = path.join(dir, 'index.js');
  if (!fs.existsSync(dtsPath) || !fs.existsSync(entry)) {
    console.warn(`skip ${version}: no types or no ESM entry`);
    continue;
  }
  history.versions.push(version);
  const names = runtimeExports(fs.readFileSync(entry, 'utf8'));
  track(history.exports, new Set(names), version);

  const dts = new Dts(fs.readFileSync(dtsPath, 'utf8'));
  for (const name of names.filter((n) => /^[A-Z]/.test(n))) {
    const type = dts.propsTypeOf(name);
    if (!type) continue;
    const props = dts.ownProps(type);
    track((history.props[name] ??= {}), new Set(props.map((p) => p.name)), version);
    for (const p of props) {
      const key = `${name}.${p.name}`;
      const before = lastTypes.get(key);
      if (before && before !== p.type) history.typeChanges.push({ version, component: name, prop: p.name, from: before, to: p.type });
      lastTypes.set(key, p.type);
    }
  }

  const iconDir = path.join(dir, 'components/Icons');
  if (fs.existsSync(iconDir)) {
    const icons = fs.readdirSync(iconDir).filter((f) => /^[A-Z]\w*\.js$/.test(f)).map((f) => f.slice(0, -3));
    if (icons.length) track(history.icons, new Set(icons), version);
  }

  const formats = fs.existsSync(path.join(dir, 'cjs')) ? ['esm', 'cjs'] : ['esm'];
  if (formats.join() !== history.moduleFormats.at(-1)?.value.join())
    history.moduleFormats.push({ version, value: formats });

  const peers = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).peerDependencies ?? {};
  if (JSON.stringify(peers) !== lastPeers) {
    lastPeers = JSON.stringify(peers);
    history.peerDependencies.push({ version, value: peers });
  }
}

fs.writeFileSync(out, JSON.stringify(history, null, 1) + '\n');
console.log(`history: ${history.versions.length} versions, ${Object.keys(history.exports).length} exports → ${out}`);
