import { z } from 'zod';
import { parseCode, jsxName, walk } from '../analysis/ast.ts';
import { RequestError } from '../errors.ts';
import { bullets, fence, table } from '../format.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import type { TokenDoc } from '../knowledge/types.ts';
import { defineTool, limit, records } from './define.ts';
import { notFound } from './discovery.ts';
import { recommend } from './implementation.ts';

const reference = (t: TokenDoc) => `${t.group}${/^[A-Za-z_$][\w$]*$/.test(t.name) ? `.${t.name}` : `['${t.name}']`}`;
const present = (t: TokenDoc) => ({ token: reference(t), value: t.value, usage: t.usage, import: `import { ${t.group.split('.')[0]} } from 'meticulous-ui/tokens';` });

/** Palette advice by intent. The semantic tokens cover the rest. */
const INTENTS: [RegExp, string[]][] = [
  [/\b(error|danger|destructive|delete|invalid|negative)\b/i, ['red']],
  [/\b(success|positive|confirm|growth|profit)\b/i, ['green']],
  [/\b(warning|caution|pending|attention)\b/i, ['amber', 'orange']],
  [/\b(info|informational|primary|brand|trust)\b/i, ['blue', 'indigo']],
  [/\b(neutral|muted|subtle|disabled|grayscale|greyscale)\b/i, ['grey', 'blueGray']],
];
const colorAdvice = (text: string, store: KnowledgeStore) => {
  const named = [...store.palettes.values()].filter((p) => new RegExp(`\\b${p.name.replace(/([A-Z])/g, '[\\s-]?$1')}\\b`, 'i').test(text)).map((p) => p.name);
  const names = [...new Set([...named, ...INTENTS.filter(([r]) => r.test(text)).flatMap(([, p]) => p)])];
  return names.map((n) => store.palettes.get(n)!).filter((p) => p.shades).map((p) => ({
    palette: p.name, import: `import ${p.name} from '${p.importPath}';`,
    background: `${p.name}.m50 (${p.shades!.m50})`, accent: `${p.name}.m500 (${p.shades!.m500})`, text: `${p.name}.m900 (${p.shades!.m900})`,
  }));
};

export const designTools = [
  defineTool({
    name: 'get_design_tokens',
    title: 'Design tokens',
    description: 'Get design tokens with values and import paths: spacing, radii, shadows, typography, breakpoints, media, zIndex, motion, lightTheme, darkTheme, themeVars. For palettes use get_color_palette.',
    input: { group: z.string().max(60).optional().describe('Token group, such as "spacing" or "themeVars". Leave out for all.') },
    output: { groups: z.record(z.string(), records) },
    run: ({ group }, { store }) => {
      const names = [...store.tokenGroups.keys()];
      const match = group && names.find((n) => n.toLowerCase() === group.toLowerCase());
      if (group && !match) throw new RequestError(`No token group "${group}". Groups: ${names.join(', ')}.`);
      const groups = Object.fromEntries((match ? [match] : names).map((n) => [n, store.tokenGroups.get(n)!.map(present)]));
      const text = Object.entries(groups).map(([n, tokens]) => `## ${n}\n${table(['Token', 'Value', 'Use for'], tokens.map((t) => [`\`${t.token}\``, `\`${t.value}\``, t.usage]))}`).join('\n\n');
      return { text: `\`import { ${Object.keys(groups).join(', ')} } from 'meticulous-ui/tokens';\`\n\nrem values assume RootComponent, where 1rem is 10px.\n\n${text}`, data: { groups } };
    },
  }),

  defineTool({
    name: 'recommend_design_tokens',
    title: 'Recommend design tokens',
    description: 'Describe a styling need, such as "hovered card" or "error message text", and get existing tokens for it.',
    input: { requirement: z.string().trim().min(1).max(1000), limit: limit(8, 20) },
    output: { tokens: records, palettes: records },
    run: ({ requirement, limit }, { store }) => {
      const hits = store.tokenIndex().search(requirement, limit);
      const best = hits[0]?.score ?? 0;
      const tokens = hits.filter((h) => h.score > best * 0.35).map((h) => present(h.item));
      const palettes = colorAdvice(requirement, store);
      const text = [
        tokens.length ? table(['Token', 'Value', 'Use for'], tokens.map((t) => [`\`${t.token}\``, `\`${t.value}\``, t.usage])) : 'No token fits this description closely.',
        palettes.length ? `Palettes:\n${bullets(palettes.map((p) => `**${p.palette}**: background ${p.background}, accent ${p.accent}, text ${p.text}`))}` : '',
        'Prefer `themeVars` for text, borders and backgrounds: they follow dark mode, and palette shades do not.',
      ].filter(Boolean).join('\n\n');
      return { text, data: { tokens, palettes } };
    },
  }),

  defineTool({
    name: 'get_component_composition',
    title: 'Component composition',
    description: 'Learn how to combine components into something larger, such as a confirmation dialog, toast manager, date field, app shell, searchable table or multi-step form. Returns tested code with an explanation.',
    input: { goal: z.string().trim().min(1).max(500).describe('What you want to build, or a composition id.') },
    output: { matches: records, available: records },
    run: ({ goal }, { store }) => {
      const all = store.knowledge.compositions;
      const exact = all.find((c) => c.id === goal);
      const hits = exact ? [exact] : store.compositionIndex().search(goal, 2).filter((h, _, l) => h.score > 2 && h.score > l[0].score * 0.6).map((h) => h.item);
      const available = all.map((c) => ({ id: c.id, title: c.title }));
      const text = hits.length
        ? hits.map((c) => `# ${c.title}\n\n${c.explanation}\n\nUses: ${c.uses.join(', ')}\n\n${fence(c.code)}`).join('\n\n')
        : `No worked composition matches "${goal}". Available:\n${bullets(available.map((c) => `${c.id}: ${c.title}`))}\n\nUse recommend_components to find the parts.`;
      return { text, data: { matches: hits, available } };
    },
  }),

  defineTool({
    name: 'find_similar_components',
    title: 'Find similar components',
    description: 'Find library components that could replace a custom one, or that are close to a given component. Pass a description, a component name, or the source of the custom component.',
    input: {
      description: z.string().max(2000).optional().describe('What the component does.'),
      name: z.string().max(80).optional().describe('A library component to find neighbours of.'),
      code: z.string().max(100_000).optional().describe('Source of a custom component.'),
      limit: limit(5, 15),
    },
    output: { similar: records, needs: records },
    run: ({ description, name, code, limit }, { store }) => {
      if (!description && !name && !code) throw new RequestError('Pass a description, a name or code.');
      const parts = [description ?? ''];
      let self = '';
      if (name) {
        const item = store.find(name);
        if (item?.kind === 'component') {
          self = item.name;
          parts.push(`${item.description} ${item.category}`);
        } else if (!description && !code) return notFound(name, store);
        else parts.push(name);
      }
      if (code) {
        const { body, error } = parseCode(code);
        if (!body) throw new RequestError(`The code does not parse: ${error!.message}`);
        const names = new Set<string>();
        walk(body, (n) => {
          if (n.type === 'FunctionDeclaration' && n.id && /^[A-Z]/.test(n.id.name)) names.add(n.id.name);
          if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && /^[A-Z][a-z]/.test(n.id.name)) names.add(n.id.name);
          if (n.type === 'JSXOpeningElement' && /^(button|select|table|dialog|textarea|video|img|input|nav)$/.test(jsxName(n.name))) names.add(jsxName(n.name));
          if (n.type === 'JSXAttribute' && n.name.name === 'role' && n.value?.type === 'StringLiteral') names.add(n.value.value);
        });
        parts.push([...names].map((n) => n.replace(/([a-z])([A-Z])/g, '$1 $2')).join(' '));
      }
      const text = parts.join(' ');
      const { needs } = recommend(text, store);
      const byConcept = (self ? [] : needs).flatMap((n) => (n.support === 'available' ? n.components : []));
      const scored = store.componentIndex().search(text, limit + 4).filter((h) => h.item.name !== self && h.score > 2);
      const names = [...new Set([...byConcept.map((c) => c.name), ...scored.map((h) => h.item.name)])].filter((n) => store.components.has(n)).slice(0, limit);
      const similar = names.map((n) => {
        const c = store.components.get(n)!;
        return { name: n, description: c.description, import: c.import.statement, keyProps: c.props.slice(0, 8).map((p) => p.name) };
      });
      const gaps = needs.filter((n) => n.support === 'custom' || n.support === 'unsupported');
      return {
        text: [
          similar.length ? similar.map((s) => `**${s.name}**: ${s.description}\n\`${s.import}\`\nProps: ${s.keyProps.join(', ')}`).join('\n\n') : 'No library component is similar. A custom component is reasonable here.',
          gaps.length ? `Not covered by the library:\n${bullets(gaps.map((g) => `${g.need}: ${g.guidance}`))}` : '',
        ].filter(Boolean).join('\n\n'),
        data: { similar, needs },
      };
    },
  }),
];
