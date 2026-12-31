import { RequestError } from '../errors.ts';
import { compareVersions, normalizeVersion } from '../knowledge/semver.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';

export interface ProjectInfo {
  /** `installed` comes from node_modules, `declared` from a version range. */
  meticulousUi?: { version: string; source: 'installed' | 'declared' };
  react?: string;
  styledComponents?: string;
  typescript?: string;
  framework?: string;
  packageManager?: string;
  dependencies: string[];
  problems: string[];
  notes: string[];
}

const FRAMEWORKS: [string, string][] = [['next', 'Next.js'], ['@remix-run/react', 'Remix'], ['gatsby', 'Gatsby'], ['astro', 'Astro'], ['react-scripts', 'Create React App'], ['vite', 'Vite']];

/** Reads versions and conventions from the text of a package.json. */
export function inspectPackageJson(text: string, store: KnowledgeStore, installed?: string): ProjectInfo {
  let pkg: any;
  try {
    pkg = JSON.parse(text);
  } catch {
    throw new RequestError('That is not valid JSON. Pass the full text of package.json.');
  }
  if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg)) throw new RequestError('Pass the full text of package.json.');
  const deps: Record<string, string> = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies };
  const problems: string[] = [];
  const notes: string[] = [];
  const range = typeof deps['meticulous-ui'] === 'string' ? deps['meticulous-ui'] : undefined;
  const declared = range && normalizeVersion(range);
  const version = installed ?? declared;
  const major = (name: string) => {
    const v = typeof deps[name] === 'string' ? normalizeVersion(deps[name]) : undefined;
    return v ? Number(v.split('.')[0]) : undefined;
  };

  if (!range) problems.push('meticulous-ui is not a dependency. Run `npm install meticulous-ui`.');
  if (!deps.react) problems.push('react is not a dependency. meticulous-ui needs React 18 or later.');
  else if ((major('react') ?? 18) < 18) problems.push(`React ${deps.react} is too old. meticulous-ui needs 18 or later.`);
  if (!deps['styled-components']) problems.push('styled-components is missing. Run `npm install styled-components@^6`.');
  else if ((major('styled-components') ?? 6) !== 6) problems.push(`styled-components ${deps['styled-components']} does not match the required ^6.0.0.`);

  if (version) {
    const { version: latest } = store;
    if (version === '3.12.3') problems.push('meticulous-ui 3.12.3 was published without its JavaScript. Install 3.12.4 or later.');
    const diff = compareVersions(version, latest);
    if (diff < 0) notes.push(`This server describes ${latest}, and the project uses ${version}. Pass \`version: "${version}"\` to tools that accept it, to catch newer APIs.`);
    if (diff > 0) notes.push(`The project uses ${version}, which is newer than the ${latest} this server describes. Update the server: \`npx -y meticulous-ui@${version} mcp\`.`);
    if (!installed) notes.push(`${version} is the lowest version that \`${range}\` allows. The installed one can be newer.`);
  }
  const framework = FRAMEWORKS.find(([name]) => deps[name])?.[1];
  if (framework === 'Next.js') notes.push("In the App Router, add `'use client'` to files that import meticulous-ui.");
  if (deps.jest) notes.push('meticulous-ui is ESM only since 3.11.6. Jest needs `transformIgnorePatterns` to let it through.');
  if (deps.tailwindcss) notes.push('RootComponent sets the root font size to 62.5%, which shrinks Tailwind sizes based on rem.');

  return {
    ...(version && { meticulousUi: { version, source: installed ? 'installed' : 'declared' } as const }),
    react: deps.react, styledComponents: deps['styled-components'], typescript: deps.typescript, framework,
    packageManager: typeof pkg.packageManager === 'string' ? pkg.packageManager.split('@')[0] : undefined,
    dependencies: Object.keys(deps).sort(), problems, notes,
  };
}
