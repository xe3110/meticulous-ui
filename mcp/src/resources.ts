import { ResourceTemplate, type McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { bullets, componentMarkdown, fence, functionMarkdown, limitationText, table, verified } from './format.ts';
import type { KnowledgeStore } from './knowledge/store.ts';
import type { FunctionDoc } from './knowledge/types.ts';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'text/markdown' | 'application/json';
  read: (store: KnowledgeStore) => string;
}

const functionIndex = (store: KnowledgeStore, title: string, kinds: FunctionDoc['kind'][]) => {
  const byCategory = new Map<string, FunctionDoc[]>();
  for (const f of store.knowledge.functions) if (kinds.includes(f.kind)) byCategory.set(f.category, [...(byCategory.get(f.category) ?? []), f]);
  return `# ${title}\n\n${[...byCategory].map(([c, list]) => `## ${c}\n\n${bullets(list.map((f) => `\`${f.signature}\`: ${f.description} \`${f.import.statement}\``))}`).join('\n\n')}`;
};

export const resources: Resource[] = [
  {
    id: 'documentation', title: 'Overview', type: 'text/markdown', description: 'What the library contains, how to set it up, and the confirmed problems to know before writing code.',
    read: (s) => {
      const { library: l } = s.knowledge;
      return `# ${l.name} ${l.version}\n\n${l.description}\n\nInstall: \`npm install meticulous-ui styled-components@^6\` (React 18 or later).\n\nWrap the app once in \`RootComponent\`: it sets the root font size that every size depends on.\n\n## Resources\n\n${bullets(resources.slice(1).map((r) => `meticulous://${r.id}: ${r.description}`))}\n- meticulous://components/{name}, meticulous://functions/{name}, meticulous://guides/{id}: one item\n\n## Known problems\n\n${bullets(s.knowledge.limitations.map(limitationText))}`;
    },
  },
  {
    id: 'components', title: 'Components', type: 'text/markdown', description: 'Every component with its props.',
    read: (s) => `# Components\n\n${s.knowledge.components.map((c) => `## ${c.name}\n\n${c.description}\n\n\`${c.import.statement}\`\n\nProps: ${c.props.filter((p) => p.status !== 'ignored').map((p) => `\`${p.name}${p.required ? '' : '?'}: ${p.type}\``).join(', ') || 'none of its own'}`).join('\n\n')}`,
  },
  { id: 'hooks', title: 'Hooks', type: 'text/markdown', description: 'Every hook with its signature.', read: (s) => functionIndex(s, 'Hooks', ['hook', 'provider-hook']) },
  { id: 'utilities', title: 'Utilities', type: 'text/markdown', description: 'Every utility and React helper with its signature.', read: (s) => functionIndex(s, 'Utilities', ['utility', 'react-utility']) },
  {
    id: 'icons', title: 'Icons', type: 'application/json', description: 'Every icon name with its keywords. Import from meticulous-ui/components/Icons/{name}.',
    read: (s) => JSON.stringify({ importPattern: "import Name from 'meticulous-ui/components/Icons/Name';", props: { size: 'number', color: 'string' }, icons: s.knowledge.icons.map(({ name, style, keywords }) => ({ name, style, keywords })) }),
  },
  {
    id: 'colors', title: 'Color palettes', type: 'application/json', description: 'Every palette with its shades.',
    read: (s) => JSON.stringify({ importPattern: "import name from 'meticulous-ui/colors/name';", palettes: Object.fromEntries(s.knowledge.palettes.map((p) => [p.name, p.shades ?? p.value])) }),
  },
  {
    id: 'design-system', title: 'Design system', type: 'text/markdown', description: 'Tokens, theming and dark mode.',
    read: (s) => `# Design system\n\n\`import { ${[...s.tokenGroups.keys()].join(', ')} } from 'meticulous-ui/tokens';\`\n\n${[...s.tokenGroups].map(([n, t]) => `## ${n}\n\n${table(['Token', 'Value', 'Use for'], t.map((x) => [`\`${x.group}.${x.name}\``, `\`${x.value}\``, x.usage]))}`).join('\n\n')}\n\n${s.knowledge.guides.filter((g) => ['theming', 'dark-mode'].includes(g.id)).map((g) => g.body).join('\n\n')}`,
  },
  {
    id: 'examples', title: 'Examples', type: 'text/markdown', description: 'Tested compositions, and one checked example per component.',
    read: (s) => `# Compositions\n\n${s.knowledge.compositions.map((c) => `## ${c.title}\n\n${c.explanation}\n\n${fence(c.code)}`).join('\n\n')}\n\n# Components\n\n${s.knowledge.components.flatMap((c) => verified(c.examples).slice(0, 1).map((e) => `## ${c.name}\n\n${fence(e.code)}`)).join('\n\n')}`,
  },
  {
    id: 'changelog', title: 'Changelog', type: 'application/json', description: 'Release notes, and when each export first shipped.',
    read: (s) => JSON.stringify({ current: s.version, entries: s.knowledge.changelog, firstShipped: Object.fromEntries(Object.entries(s.knowledge.history.exports).map(([n, [v]]) => [n, v])), historyStartsAt: s.knowledge.history.versions[0] }),
  },
];

export const registerResources = (server: McpServer, store: KnowledgeStore, cache: Map<string, string>) => {
  for (const r of resources) {
    const uri = `meticulous://${r.id}`;
    server.registerResource(r.id, uri, { title: r.title, description: r.description, mimeType: r.type }, () => {
      if (!cache.has(uri)) cache.set(uri, r.read(store));
      return { contents: [{ uri, mimeType: r.type, text: cache.get(uri)! }] };
    });
  }

  const single = (id: string, title: string, names: () => string[], read: (name: string) => string | undefined) =>
    server.registerResource(
      `${id}-by-name`, new ResourceTemplate(`meticulous://${id}/{name}`, { list: undefined, complete: { name: (v) => names().filter((n) => n.toLowerCase().startsWith(v.toLowerCase())).slice(0, 100) } }),
      { title, description: `One entry from ${id}.`, mimeType: 'text/markdown' },
      (uri, variables) => {
        const name = decodeURIComponent(String(variables.name));
        const text = read(name);
        if (text === undefined) throw new Error(`No ${id} entry named "${name}".${store.suggest(name).length ? ` Did you mean ${store.suggest(name).join(', ')}?` : ''}`);
        return { contents: [{ uri: uri.href, mimeType: 'text/markdown', text }] };
      }
    );
  single('components', 'Component', () => [...store.components.keys()], (n) => {
    const item = store.find(n);
    return item?.kind === 'component' ? componentMarkdown(item, store, 5) : undefined;
  });
  single('functions', 'Hook or utility', () => [...store.functions.keys()], (n) => {
    const f = store.functions.get(n);
    return f && functionMarkdown(f, store, 3);
  });
  single('guides', 'Guide', () => store.knowledge.guides.map((g) => g.id), (n) => store.knowledge.guides.find((g) => g.id === n)?.body);
};
