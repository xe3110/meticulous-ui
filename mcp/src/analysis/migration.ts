import type { ChangelogEntry } from '../knowledge/types.ts';
import { RequestError } from '../errors.ts';
import { compareVersions, normalizeVersion } from '../knowledge/semver.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';

export interface Migration {
  from: string;
  to: string;
  breaking: string[];
  deprecated: string[];
  addedExports: string[];
  addedProps: Record<string, string[]>;
  typeChanges: { component: string; prop: string; from: string; to: string; version: string }[];
  addedIcons: number;
  changelog: (ChangelogEntry & { note?: string })[];
  /** Published versions in the range that the changelog does not mention. */
  undocumented: string[];
  steps: string[];
}

/** Compares two versions with the published API history first, and the changelog second. */
export function migrationGuide(fromInput: string, toInput: string | undefined, store: KnowledgeStore): Migration {
  const { history, changelog, library } = store.knowledge;
  const from = normalizeVersion(fromInput);
  const to = toInput ? normalizeVersion(toInput) : library.version;
  const [first] = history.versions;
  if (!from || !to) throw new RequestError('Pass versions such as 3.12.4.');
  if (compareVersions(from, to) >= 0) throw new RequestError(`${from} is not older than ${to}. This tool covers upgrades.`);
  if (compareVersions(to, library.version) > 0) throw new RequestError(`This server knows versions up to ${library.version}. For ${to}, run \`npx -y meticulous-ui@${to} mcp\`.`);
  if (compareVersions(from, first) < 0) throw new RequestError(`API history starts at ${first}, the first release with usable type declarations. There is no reliable record of what changed before it, so an upgrade from ${from} cannot be described.`);

  const inRange = (v?: string) => !!v && compareVersions(v, from) > 0 && compareVersions(v, to) <= 0;
  const added = (spans: Record<string, [string, string?]>) => Object.entries(spans).filter(([, s]) => inRange(s[0])).map(([n]) => n);
  const removed = (spans: Record<string, [string, string?]>) => Object.entries(spans).filter(([, s]) => inRange(s[1]) && !inRange(s[0])).map(([n]) => n);

  const breaking: string[] = [];
  for (const n of removed(history.exports)) breaking.push(`\`${n}\` was removed.`);
  for (const n of removed(history.icons)) breaking.push(`The \`${n}\` icon was removed.`);
  for (const [c, props] of Object.entries(history.props)) for (const p of removed(props)) breaking.push(`\`${c}\` no longer has \`${p}\`.`);
  const at = <T>(list: { version: string; value: T }[], v: string) => list.filter((x) => compareVersions(x.version, v) <= 0).at(-1)?.value;
  const [formatsBefore, formatsAfter] = [at(history.moduleFormats, from), at(history.moduleFormats, to)];
  if (formatsBefore?.includes('cjs') && !formatsAfter?.includes('cjs'))
    breaking.push('The CommonJS build was removed in 3.11.6. `require("meticulous-ui")` stops working, and Jest has to transform the package.');
  const [peersBefore, peersAfter] = [at(history.peerDependencies, from) ?? {}, at(history.peerDependencies, to) ?? {}];
  const peerSteps: string[] = [];
  for (const [name, range] of Object.entries(peersAfter)) if (peersBefore[name] !== range) breaking.push(`Peer dependency \`${name}\` is now \`${range}\`.`);
  for (const name of Object.keys(peersBefore)) if (!peersAfter[name]) peerSteps.push(`\`${name}\` is no longer a peer dependency. Remove it if nothing else uses it.`);

  const addedExports = added(history.exports);
  const addedProps: Record<string, string[]> = {};
  for (const [c, props] of Object.entries(history.props)) {
    if (addedExports.includes(c)) continue;
    const names = added(props);
    if (names.length) addedProps[c] = names;
  }

  const entries: Migration['changelog'] = [];
  const documented = new Set<string>();
  for (const e of changelog) {
    if (e.versions.some(inRange)) {
      e.versions.forEach((v) => documented.add(v));
      entries.push(e);
    }
  }

  const deprecated = store.knowledge.components.flatMap((c) => c.props.filter((p) => p.deprecated).map((p) => `\`${p.name}\` on \`${c.name}\`: ${p.deprecated}`));
  for (const e of entries) for (const line of Object.values(e.sections).flat()) if (/deprecated/i.test(line)) deprecated.push(line);

  return {
    from, to, breaking, deprecated, addedExports, addedProps,
    typeChanges: history.typeChanges.filter((t) => inRange(t.version)),
    addedIcons: added(history.icons).length,
    changelog: entries,
    undocumented: history.versions.filter((v) => inRange(v) && !documented.has(v)),
    steps: [
      `Run \`npm install meticulous-ui@${to}\`.`,
      ...peerSteps,
      ...(breaking.length ? ['Work through the breaking changes below.'] : ['No export or typed prop was removed in this range, so existing imports keep working.']),
      'Run your type checker, then check pages by eye: style changes do not show up in types.',
    ],
  };
}
