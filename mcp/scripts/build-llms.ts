/**
 * Writes `public/llms.txt` (an index) and `public/llms-full.txt` (the whole API) from the
 * knowledge base. Storybook serves them from the docs site, and Vite copies them into the
 * npm package. `--check` fails when the committed files are out of date.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Knowledge } from '../src/knowledge/types.ts';
import { KnowledgeStore } from '../src/knowledge/store.ts';
import { bullets, componentMarkdown, fence, limitationText, table } from '../src/format.ts';

export const renderLlms = (knowledge: Knowledge): Record<string, string> => {
  const store = new KnowledgeStore(knowledge);
  const { library: lib } = knowledge;
  const site = lib.documentation.replace(/\/$/, '');
  const oneLine = (s: string) => (/^.*?[.!?](?=\s|$)/.exec(s)?.[0] ?? s).replace(/\s+/g, ' ');
  const setup = `${fence('npm install meticulous-ui react react-dom styled-components@^6', 'sh')}

Wrap the app once in \`RootComponent\`. It sets the root font size that every size depends on.

${fence(`import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';

export default function App() {
  return (
    <RootComponent>
      <Button theme='teal'>Save</Button>
    </RootComponent>
  );
}`)}`;
  const mcp = `An MCP server ships in the package: \`npx -y meticulous-ui mcp\`. It searches the API, generates code and validates usage.`;

  const index = `# ${lib.name}

> ${lib.description} Version ${lib.version}. React 18 or later, styled-components 6, ESM only.

Import each item from its own path, such as \`meticulous-ui/components/Button\`, or by name from \`meticulous-ui\`. Icons are not exported from the root: use \`meticulous-ui/components/Icons/<Name>\`. Toasts are rendered with \`ToastContainer\`. There is no \`Toast.success()\`.

${mcp}

## Docs

- [Full API reference](${site}/llms-full.txt): every component, hook, utility, token, palette and icon in one file
- [Storybook](${lib.documentation}): live examples
- [Changelog](${lib.repository}/blob/main/CHANGELOG.md): release notes

## Components

${bullets(knowledge.components.map((c) => `[${c.name}](${c.storyUrl ?? lib.documentation}): ${oneLine(c.description)}`))}

## Optional

- [Repository](${lib.repository}): source code
- [npm](${lib.npm}): published package
`;

  const functions = (title: string, kinds: string[]) => `# ${title}\n\n${knowledge.functions.filter((f) => kinds.includes(f.kind)).map((f) => `- \`${f.signature}\`: ${f.description} \`${f.import.statement}\``).join('\n')}`;
  const deeper = (md: string) => md.replace(/^(#+) /gm, '#$1 ');
  const full = [
    `# ${lib.name} ${lib.version}: full API reference\n\n${lib.description}\n\n${mcp}\n\n## Setup\n\n${setup}\n\n## Known problems\n\n${bullets(knowledge.limitations.map(limitationText))}`,
    `# Components\n\n${knowledge.components.map((c) => deeper(componentMarkdown(c, store, 1)).trim()).join('\n\n')}`,
    functions('Hooks', ['hook', 'provider-hook']),
    functions('Utilities', ['utility']),
    functions('React helpers', ['react-utility']),
    `# Tokens\n\n\`import { ${[...store.tokenGroups.keys()].join(', ')} } from 'meticulous-ui/tokens';\`\n\n${[...store.tokenGroups].map(([n, t]) => `## ${n}\n\n${table(['Token', 'Value', 'Use for'], t.map((x) => [`\`${x.group}.${x.name}\``, `\`${x.value}\``, x.usage]))}`).join('\n\n')}`,
    `# Palettes\n\nImport one with \`import blue from 'meticulous-ui/colors/blue';\`, or pass its name as \`theme\`.\n\n${knowledge.palettes.map((p) => `- ${p.name}: ${p.shades ? Object.entries(p.shades).map(([k, v]) => `${k} ${v}`).join(', ') : `${p.value} (a plain string)`}`).join('\n')}`,
    `# Icons\n\nImport one with \`import Search from 'meticulous-ui/components/Icons/Search';\`. Props: \`size\`, \`color\`.\n\n${knowledge.icons.map((i) => i.name).join(', ')}`,
    `# Compositions\n\n${knowledge.compositions.map((c) => `## ${c.title}\n\n${c.explanation}\n\n${fence(c.code)}`).join('\n\n')}`,
  ].join('\n\n');
  return { 'llms.txt': index, 'llms-full.txt': `${full}\n` };
};

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const root = path.resolve(import.meta.dirname, '../..');
  const files = renderLlms(JSON.parse(fs.readFileSync(path.join(root, 'mcp/generated/knowledge.json'), 'utf8')));
  const dir = path.join(root, 'public');
  fs.mkdirSync(dir, { recursive: true });
  let isStale = false;
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(dir, name);
    if (process.argv.includes('--check')) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) {
        console.error(`public/${name} is out of date. Run \`npm run mcp:llms\` and commit it.`);
        isStale = true;
      }
    } else fs.writeFileSync(file, text);
    console.log(`${name}: ${(text.length / 1024).toFixed(0)} KB`);
  }
  if (isStale) process.exit(1);
}
