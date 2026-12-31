import { z } from 'zod';
import { migrationGuide } from '../analysis/migration.ts';
import { inspectPackageJson } from '../analysis/project.ts';
import { RequestError } from '../errors.ts';
import { bullets, fence, section, table } from '../format.ts';
import { defineTool, records } from './define.ts';
import { notFound } from './discovery.ts';

export const packageTools = [
  defineTool({
    name: 'get_package_info',
    title: 'Package information',
    description: 'Get the version this server describes, install commands, peer dependencies, setup steps and entry points.',
    input: { packageManager: z.enum(['npm', 'yarn', 'pnpm', 'bun']).default('npm') },
    output: { name: z.string(), version: z.string(), install: z.string(), peerDependencies: z.record(z.string(), z.string()), setup: z.string(), entryPoints: z.array(z.string()), links: z.record(z.string(), z.string()), contents: z.record(z.string(), z.number()) },
    run: ({ packageManager }, { store }) => {
      const { library: lib } = store.knowledge;
      const add = { npm: 'npm install', yarn: 'yarn add', pnpm: 'pnpm add', bun: 'bun add' }[packageManager];
      const install = `${add} meticulous-ui react react-dom styled-components@^6`;
      const setup = "import RootComponent from 'meticulous-ui/components/RootComponent';\n\nexport default function App() {\n  return <RootComponent>{/* your app */}</RootComponent>;\n}";
      const entryPoints = lib.subpaths.map((s) => s.replace(/^\./, 'meticulous-ui'));
      const contents = { components: store.components.size, hooks: store.knowledge.functions.filter((f) => /hook/.test(f.kind)).length, utilities: store.knowledge.functions.filter((f) => /utility/.test(f.kind)).length, icons: store.icons.size, palettes: store.palettes.size };
      const links = { documentation: lib.documentation, repository: lib.repository, npm: lib.npm };
      const text = `# ${lib.name} ${lib.version}\n\n${lib.description}\n\n${fence(install, 'sh')}\n\nWrap the app once. Sizes depend on it:\n\n${fence(setup)}\n${section('Peer dependencies', table(['Package', 'Range'], Object.entries(lib.peerDependencies)))}${section('Entry points', bullets(entryPoints.map((e) => `\`${e}\``)))}${section('Contents', bullets(Object.entries(contents).map(([k, v]) => `${v} ${k}`)))}\nESM only. ${lib.license} license. Docs: ${lib.documentation}`;
      return { text, data: { name: lib.name, version: lib.version, install, peerDependencies: lib.peerDependencies, setup, entryPoints, links, contents } };
    },
  }),

  defineTool({
    name: 'get_migration_guide',
    title: 'Migration guide',
    description: 'Get upgrade steps between two versions. Based on a comparison of the published packages plus the changelog, and lists the releases that the changelog does not cover.',
    input: { from: z.string().max(40).describe('Current version, such as "3.12.4".'), to: z.string().max(40).optional().describe('Target version. Defaults to the one this server describes.') },
    output: { from: z.string(), to: z.string(), steps: z.array(z.string()), breaking: z.array(z.string()), deprecated: z.array(z.string()), addedExports: z.array(z.string()), addedProps: z.record(z.string(), z.array(z.string())), typeChanges: records, addedIcons: z.number(), changelog: records, undocumented: z.array(z.string()) },
    run: ({ from, to }, { store }) => {
      const m = migrationGuide(from, to, store);
      const text = [
        `# meticulous-ui ${m.from} to ${m.to}\n\n${m.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n`,
        section('Breaking changes', m.breaking.length ? bullets(m.breaking) : 'None found in the exports, typed props, module formats or peer dependencies.'),
        section('Deprecated', m.deprecated.length > 0 && bullets(m.deprecated)),
        section('New exports', m.addedExports.length > 0 && m.addedExports.join(', ')),
        section('New typed props', Object.keys(m.addedProps).length > 0 && bullets(Object.entries(m.addedProps).map(([c, p]) => `${c}: ${p.join(', ')}`))),
        section('Changed prop types', m.typeChanges.length > 0 && bullets(m.typeChanges.map((t) => `\`${t.component}.${t.prop}\` in ${t.version}: \`${t.from}\` became \`${t.to}\``))),
        m.addedIcons ? `\n${m.addedIcons} icons were added.\n` : '',
        section('Changelog', m.changelog.length > 0 && m.changelog.map((e) => `### ${e.versions.join(', ')}${e.date ? ` (${e.date})` : ''}\n${e.note ? `${e.note}\n` : ''}${Object.entries(e.sections).map(([k, l]) => `**${k}**\n${bullets(l)}`).join('\n')}`).join('\n\n')),
        m.undocumented.length ? `\nThe changelog has no entry for: ${m.undocumented.join(', ')}. For those, only API differences are known, not changes in behaviour or appearance.` : '',
      ].join('');
      return { text, data: { ...m } };
    },
  }),

  defineTool({
    name: 'get_import_path',
    title: 'Import path',
    description: 'Get the correct import for one or more exports: components, hooks, utilities, icons, palettes or tokens.',
    input: { names: z.array(z.string().trim().min(1).max(80)).min(1).max(50).describe('Export names, such as ["Input", "useDebounce", "teal"].') },
    output: { imports: records, unknown: records },
    run: ({ names }, { store }) => {
      if (names.length === 1 && !store.find(names[0])) return notFound(names[0], store);
      const imports: Record<string, unknown>[] = [];
      const unknown: { name: string; suggestions: string[] }[] = [];
      for (const name of new Set(names)) {
        const item = store.find(name);
        if (!item) {
          unknown.push({ name, suggestions: store.suggest(name) });
          continue;
        }
        const info = store.importFor(item);
        // `Link` is both a component and an icon.
        const icon = item.kind !== 'icon' && store.icons.get(item.name);
        imports.push({ name: item.name, kind: item.kind, statement: info.statement, rootStatement: info.rootStatement, ...(icon && { iconStatement: `import ${icon.name}Icon from '${icon.importPath}';` }) });
      }
      if (!imports.length) throw new RequestError(`None of these exist: ${names.join(', ')}. Use search_library.`);
      const text = [
        fence(imports.map((i) => i.statement).join('\n'), 'ts'),
        imports.some((i) => i.rootStatement) ? `From the root instead:\n${fence(imports.map((i) => i.rootStatement ?? `// ${i.name} is not exported from the root`).join('\n'), 'ts')}` : '',
        ...imports.filter((i) => i.iconStatement).map((i) => `There is also an icon with this name: \`${i.iconStatement}\``),
        unknown.length ? `Not found:\n${bullets(unknown.map((u) => `${u.name}${u.suggestions.length ? ` (did you mean ${u.suggestions.join(', ')}?)` : ''}`))}` : '',
      ].filter(Boolean).join('\n\n');
      return { text, data: { imports, unknown } };
    },
  }),

  defineTool({
    name: 'inspect_project',
    title: 'Inspect project',
    description: 'Check a project against meticulous-ui: installed version, React, TypeScript, styled-components, framework, missing peer dependencies and compatibility notes. Pass the text of package.json. This server does not read files unless it was started with --project.',
    input: { packageJson: z.string().max(200_000).optional().describe('Full text of package.json.'), installedVersion: z.string().max(40).optional().describe('Version from node_modules/meticulous-ui/package.json, if known.') },
    output: { serverVersion: z.string(), project: z.record(z.string(), z.any()) },
    run: ({ packageJson, installedVersion }, { store, project: configured }) => {
      const project = packageJson ? inspectPackageJson(packageJson, store, installedVersion) : configured;
      if (!project) throw new RequestError('Pass the text of package.json as `packageJson`, or start the server with `--project <folder>`.');
      const rows = [
        ['meticulous-ui', project.meticulousUi ? `${project.meticulousUi.version} (${project.meticulousUi.source})` : 'not installed'],
        ['React', project.react ?? 'missing'], ['styled-components', project.styledComponents ?? 'missing'],
        ['TypeScript', project.typescript ?? 'not used: pass `language: "jsx"` to the generators'], ['Framework', project.framework ?? 'unknown'],
      ];
      return {
        text: [table(['Package', 'Version'], rows), project.problems.length ? `## Problems\n${bullets(project.problems)}` : 'No compatibility problems found.', project.notes.length ? `## Notes\n${bullets(project.notes)}` : ''].filter(Boolean).join('\n\n'),
        data: { serverVersion: store.version, project: { ...project } },
      };
    },
  }),
];
