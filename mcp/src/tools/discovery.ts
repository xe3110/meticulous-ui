import { z } from 'zod';
import { RequestError } from '../errors.ts';
import { bullets, componentMarkdown, fence, table } from '../format.ts';
import type { Hit } from '../knowledge/search.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import type { FunctionDoc } from '../knowledge/types.ts';
import { defineTool, limit, query, records, version, type Context } from './define.ts';

const firstSentence = (s: string) => /^.*?[.!?](?=\s|$)/.exec(s)?.[0] ?? s;
export const notFound = (name: string, store: KnowledgeStore): never => {
  const near = store.suggest(name);
  throw new RequestError(`meticulous-ui ${store.version} has no "${name}".${near.length ? ` Did you mean ${near.join(', ')}?` : ' Use search_library to look for something similar.'}`);
};
/** Version to check against, or undefined when it is the one the server describes. */
export const versionFor = (context: Context, given?: string) => {
  const v = given ?? context.project?.meticulousUi?.version;
  return v && v !== context.store.version ? v : undefined;
};

const searchFunctions = (args: { query: string; limit: number }, store: KnowledgeStore, kinds: FunctionDoc['kind'][]) => {
  const hits = store.functionIndex().search(args.query, 200).filter((h) => kinds.includes(h.item.kind)).slice(0, args.limit);
  const results = hits.map(({ item: f, matched }) => ({
    name: f.name, category: f.category, description: f.description, signature: f.signature, import: f.import.statement, since: f.since,
    why: `Matches ${matched.join(', ')}`, limitations: f.limitations.map((id) => store.limitations.get(id)!.title),
  }));
  const text = results.length
    ? results.map((r) => `### ${r.name} (${r.category})\n${r.description}\n${fence(`${r.import}\n${r.signature}`, 'ts')}${r.limitations.length ? `\n${bullets(r.limitations)}` : ''}`).join('\n\n')
    : `Nothing in meticulous-ui ${store.version} matches "${args.query}".`;
  return { text, data: { results } };
};

export const discoveryTools = [
  defineTool({
    name: 'search_library',
    title: 'Search the library',
    description: 'Search everything in meticulous-ui (components, hooks, utilities, React helpers, icons, palettes, guides) with a plain-language query. Start here when you do not know the name of something. Results have import statements and say why they matched. Also says when the library does not cover the need.',
    input: { query: query.describe('What you need, such as "sortable data table" or "copy text to clipboard".'), limit: limit(8, 30) },
    output: { results: records, coverage: records },
    run: ({ query, limit }, { store }) => {
      const typed = <T extends { name: string }>(hits: Hit<T>[], kind: string, weight: number, describe: (t: T) => string) =>
        hits.map((h) => ({ kind, name: h.item.name, description: describe(h.item), import: store.importFor(store.find(h.item.name)!).statement, score: h.score * weight, why: `Matches ${h.matched.join(', ')}` }));
      const results = [
        ...typed(store.componentIndex().search(query, limit), 'component', 1.25, (c) => firstSentence(c.description)),
        ...store.functionIndex().search(query, limit).map((h) => ({ kind: h.item.kind as string, name: h.item.name, description: firstSentence(h.item.description), import: h.item.import.statement, score: h.score, why: `Matches ${h.matched.join(', ')}` })),
        ...store.iconIndex().search(query, 3).map((h) => ({ kind: 'icon', name: h.item.name, description: `Icon: ${h.item.keywords.join(', ')}`, import: `import ${h.item.name} from '${h.item.importPath}';`, score: h.score * (/\bicons?\b/i.test(query) ? 2 : 0.45), why: `Matches ${h.matched.join(', ')}` })),
      ];
      const concepts = store.conceptsIn(query);
      // A known requirement names its parts, which beats word matching.
      for (const c of concepts)
        c.uses.forEach((name, i) => {
          const item = store.find(name);
          if (!item || c.support === 'unsupported') return;
          const found = results.find((r) => r.name === name);
          const bonus = 12 - i;
          if (found) Object.assign(found, { score: found.score + bonus, why: `Used for: ${c.title.toLowerCase()}` });
          else if (item.kind !== 'palette' && item.kind !== 'token')
            results.push({ kind: item.kind, name, description: 'description' in item ? firstSentence(item.description) : '', import: store.importFor(item).statement, score: bonus, why: `Used for: ${c.title.toLowerCase()}` });
        });
      for (const p of store.knowledge.palettes)
        if (new RegExp(`\\b${p.name}\\b`, 'i').test(query)) results.push({ kind: 'palette', name: p.name, description: p.shades ? `Color palette: ${Object.keys(p.shades).join(', ')}` : `Color ${p.value}`, import: `import ${p.name} from '${p.importPath}';`, score: 6, why: 'Palette name' });
      const top = results.sort((a, b) => b.score - a.score).slice(0, limit).map(({ score, ...r }) => ({ ...r, relevance: Number(score.toFixed(1)) }));
      const guides = store.guideIndex().search(query, 2).filter((h) => h.score > 3).map((h) => `meticulous://guides/${h.item.id}`);
      const coverage = concepts.map((c) => ({ need: c.title, support: c.support, guidance: c.guidance }));
      const text = [
        coverage.length ? bullets(coverage.map((c) => `**${c.need}** (${c.support}): ${c.guidance}`)) : '',
        top.length ? table(['Name', 'Kind', 'What it does', 'Import'], top.map((r) => [r.name, r.kind, r.description, `\`${r.import}\``])) : `Nothing in meticulous-ui ${store.version} matches "${query}".`,
        guides.length ? `Guides: ${guides.join(', ')}` : '',
      ].filter(Boolean).join('\n\n');
      return { text, data: { results: top, coverage } };
    },
  }),

  defineTool({
    name: 'list_components',
    title: 'List components',
    description: 'List every meticulous-ui component by category, optionally filtered. Only components in the list exist.',
    input: {
      category: z.string().max(60).optional().describe('Category such as "Core UI", "Overlays & Navigation" or "Forms & Productivity". Leave out for all.'),
      keyword: z.string().max(100).optional().describe('Keeps components whose name or description contains this text.'),
    },
    output: { total: z.number(), categories: z.record(z.string(), z.array(z.object({ name: z.string(), description: z.string(), import: z.string() }))) },
    run: ({ category, keyword }, { store }) => {
      const all = [...new Set(store.knowledge.components.map((c) => c.category))];
      if (category && !all.some((c) => c.toLowerCase() === category.toLowerCase())) throw new RequestError(`No category "${category}". Categories: ${all.join(', ')}.`);
      const word = keyword?.toLowerCase();
      const matches = store.knowledge.components.filter((c) =>
        (!category || c.category.toLowerCase() === category.toLowerCase()) && (!word || `${c.name} ${c.description}`.toLowerCase().includes(word)));
      const categories: Record<string, { name: string; description: string; import: string }[]> = {};
      for (const c of matches) (categories[c.category] ??= []).push({ name: c.name, description: firstSentence(c.description), import: c.import.statement });
      const text = Object.entries(categories).map(([n, list]) => `## ${n}\n${bullets(list.map((c) => `**${c.name}**: ${c.description}`))}`).join('\n\n') || 'No component matches.';
      return { text, data: { total: matches.length, categories } };
    },
  }),

  defineTool({
    name: 'get_component_details',
    title: 'Component details',
    description: 'Get the exact API of one component: import, every prop with its type and real default, variants, item types, accessibility, known problems and checked examples. Call this before writing code with a component.',
    input: { name: z.string().max(80).describe('Component name, such as "Table".'), version },
    output: { name: z.string(), import: z.string(), category: z.string(), description: z.string(), props: records, itemTypes: z.record(z.string(), z.any()), acceptsHtmlAttributes: z.string().optional(), forwardsRef: z.boolean(), limitations: records, accessibility: z.array(z.string()), examples: records, documentation: z.string().optional(), versionWarning: z.string().optional() },
    run: ({ name, version }, context) => {
      const { store } = context;
      const item = store.find(name);
      if (!item) return notFound(name, store);
      if (item.kind !== 'component') throw new RequestError(`"${item.name}" is a ${item.kind}, not a component. Use get_usage_example or get_import_path for it.`);
      const target = versionFor(context, version);
      const missing = target ? item.props.filter((p) => store.propAvailableIn(item.name, p.name, target) === false).map((p) => p.name) : [];
      const versionWarning = !target ? undefined
        : store.availableIn('export', item.name, target) === false ? `${item.name} is not in ${target}. It was added in ${item.since}.`
        : missing.length ? `Not typed in ${target}: ${missing.join(', ')}.` : undefined;
      const itemTypes = Object.fromEntries(item.props.flatMap((p) => (p.itemType ? [[p.itemType, store.knowledge.types[p.itemType].props]] : [])));
      return {
        text: `${versionWarning ? `> ${versionWarning}\n\n` : ''}${componentMarkdown(item, store)}`,
        data: {
          name: item.name, import: item.import.statement, category: item.category, description: item.description, props: item.props, itemTypes,
          acceptsHtmlAttributes: item.extendsText, forwardsRef: item.forwardsRef, limitations: item.limitations.map((id) => store.limitations.get(id)),
          accessibility: item.accessibility, examples: item.examples.filter((e) => e.verified).slice(0, 2), documentation: item.storyUrl, versionWarning,
        },
      };
    },
  }),

  defineTool({
    name: 'search_hooks',
    title: 'Search hooks',
    description: 'Find meticulous-ui hooks by what they do, such as "close menu when clicking outside".',
    input: { query, limit: limit(5, 30) },
    output: { results: records },
    run: (args, { store }) => searchFunctions(args, store, ['hook', 'provider-hook']),
  }),

  defineTool({
    name: 'search_utilities',
    title: 'Search utilities',
    description: 'Find meticulous-ui utility functions and React helpers by what they do, such as "format money" or "retry a request".',
    input: { query, limit: limit(6, 40) },
    output: { results: records },
    run: (args, { store }) => searchFunctions(args, store, ['utility', 'react-utility']),
  }),

  defineTool({
    name: 'search_icons',
    title: 'Search icons',
    description: 'Find icons by keyword or meaning, such as "delete" or "shopping". Returns exact names and import statements. Never guess an icon name.',
    input: { query, style: z.enum(['filled', 'outline', 'any']).default('any'), limit: limit(12, 60) },
    output: { results: records, usage: z.string() },
    run: ({ query, style, limit }, { store }) => {
      const results = store.iconIndex().search(query.replace(/\bicons?\b/gi, ' '), 300)
        .filter((h) => style === 'any' || h.item.style === style || h.item.style === 'default').slice(0, limit)
        .map(({ item: i }) => ({ name: i.name, style: i.style, keywords: i.keywords, import: `import ${i.name} from '${i.importPath}';` }));
      const usage = results.length ? `<${results[0].name} size={24} color='currentColor' />` : '';
      return {
        text: results.length ? `${table(['Icon', 'Style', 'Import'], results.map((r) => [r.name, r.style, `\`${r.import}\``]))}\n\nUsage: \`${usage}\`` : `No icon matches "${query}". The library has ${store.icons.size} icons, listed in meticulous://icons.`,
        data: { results, usage },
      };
    },
  }),

  defineTool({
    name: 'get_color_palette',
    title: 'Color palettes',
    description: 'Get palette shades and hex values. Pass a name for one palette, or nothing for the list.',
    input: { name: z.string().max(40).optional().describe('Palette name, such as "teal".') },
    output: { palettes: records },
    run: ({ name }, { store }) => {
      const palettes = name ? store.knowledge.palettes.filter((p) => p.name.toLowerCase() === name.toLowerCase().replace(/[\s-]/g, '')) : store.knowledge.palettes;
      if (!palettes.length) throw new RequestError(`No palette "${name}". Palettes: ${[...store.palettes.keys()].join(', ')}.`);
      const data = palettes.map((p) => ({ ...p, import: `import ${p.name} from '${p.importPath}';` }));
      const text = name
        ? palettes.map((p) => `# ${p.name}\n\n\`${`import ${p.name} from '${p.importPath}';`}\`\n\n${p.shades ? table(['Shade', 'Value'], Object.entries(p.shades).map(([k, v]) => [`\`${p.name}.${k}\``, v])) : `\`${p.name}\` is the string ${p.value}. It has no shades.`}`).join('\n')
        : table(['Palette', 'm100', 'm500', 'm900'], palettes.map((p) => [p.name, ...(p.shades ? ['m100', 'm500', 'm900'].map((s) => p.shades![s] ?? '') : [p.value!, '', ''])]));
      return { text: `${text}\n\nPass a palette name or object as \`theme\`: \`<Button theme='teal'>\`.`, data: { palettes: data } };
    },
  }),
];

