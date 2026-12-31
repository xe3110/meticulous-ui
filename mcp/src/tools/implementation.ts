import { z } from 'zod';
import { generateComponent } from '../codegen/component.ts';
import type { GeneratedCode } from '../codegen/emit.ts';
import { FIELD_TYPES, generateForm } from '../codegen/form.ts';
import { generatePage, PAGE_TYPES } from '../codegen/page.ts';
import { RequestError } from '../errors.ts';
import { bullets, fence, section } from '../format.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import type { Concept } from '../knowledge/types.ts';
import { validateUsage } from '../analysis/validate.ts';
import { defineTool, generatedOutput, imports, language, records, version, type Context } from './define.ts';
import { notFound, versionFor } from './discovery.ts';

const present = (g: GeneratedCode, context: Context, version?: string) => {
  const target = versionFor(context, version);
  // Generated code always fits the described version. An older project may lack parts of it.
  const versionIssues = target ? validateUsage(g.code, context.store, { version: target }).issues.filter((i) => i.code === 'version').map((i) => i.message) : [];
  return {
    text: [
      fence(g.code, g.language),
      section(`Not available in ${target}`, versionIssues.length > 0 && bullets(versionIssues)),
      section('Custom code', g.customCode.length > 0 && bullets(g.customCode)),
      section('Notes', g.notes.length > 0 && bullets(g.notes)),
    ].join('\n'),
    data: { code: g.code, language: g.language, uses: g.uses, customCode: g.customCode, notes: g.notes, versionIssues },
  };
};

const field = z.object({
  id: z.string().trim().min(1).max(60).describe('Key in the submitted values, such as "email".'),
  label: z.string().max(200).optional(),
  type: z.enum(FIELD_TYPES).optional().describe('Guessed from the id when left out.'),
  required: z.boolean().optional(),
  placeholder: z.string().max(200).optional(),
  options: z.array(z.union([z.string(), z.object({ label: z.string(), value: z.union([z.string(), z.number()]) })])).max(200).optional().describe('For select, multiselect and radio.'),
  minLength: z.number().int().min(0).optional(),
  maxLength: z.number().int().min(1).optional(),
  min: z.number().optional().describe('Lowest number.'),
  max: z.number().optional().describe('Highest number.'),
  matches: z.string().optional().describe('Id of a field this must equal, for password confirmation.'),
  strong: z.boolean().optional().describe('Password must have 8 characters, both cases, a digit and a symbol.'),
  length: z.number().int().min(1).max(12).optional().describe('Digits in an OTP.'),
  accept: z.string().max(200).optional(),
  multiple: z.boolean().optional(),
});

const describeConcept = (c: Concept, store: KnowledgeStore) => ({
  need: c.title, support: c.support, guidance: c.guidance,
  components: c.uses.map((name) => ({ name, import: store.importFor(store.find(name)!).statement })),
});

/** Splits a requirement into needs the library knows about, or falls back to search. */
export const recommend = (requirement: string, store: KnowledgeStore) => {
  const found = store.conceptsIn(requirement);
  const needs = found.map((c) => describeConcept(c, store));
  if (!needs.length) {
    const near = store.conceptIndex().search(requirement, 3).filter((h) => h.score > 4);
    needs.push(...near.map((h) => describeConcept(h.item, store)));
  }
  const named = new Set(needs.flatMap((n) => n.components.map((c) => c.name)));
  const related = store.componentIndex().search(requirement, 6).filter((h) => h.score > 3 && !named.has(h.item.name))
    .map((h) => ({ name: h.item.name, import: h.item.import.statement, why: `Matches ${h.matched.join(', ')}` }));
  const compositions = store.compositionIndex().search(requirement, 2).filter((h) => h.score > 4).map((h) => ({ id: h.item.id, title: h.item.title }));
  return { needs, related, compositions };
};

const LABEL = { available: 'Available', composable: 'Compose from existing parts', custom: 'Needs a custom component', unsupported: 'Not supported' };

export const implementationTools = [
  defineTool({
    name: 'get_usage_example',
    title: 'Usage examples',
    description: 'Get working examples for a component, hook, utility or helper. Every example was parsed and its imports, components and props were checked against this version. "Repaired" ones had their import path corrected.',
    input: { name: z.string().max(80).describe('Export name, such as "Modal" or "useDebounce".'), topic: z.string().max(100).optional().describe('Narrows the examples, such as "range" or "validation".'), limit: z.number().int().min(1).max(10).default(3) },
    output: { name: z.string(), examples: records, limitations: records },
    run: ({ name, topic, limit }, { store }) => {
      const item = store.find(name);
      if (!item) return notFound(name, store);
      const info = store.importFor(item);
      if (item.kind === 'icon' || item.kind === 'palette' || item.kind === 'token') {
        const usage = item.kind === 'icon' ? `<${item.name} size={24} color='currentColor' />`
          : item.kind === 'palette' ? (item.palette.shades ? `const accent = ${item.name}.m500;` : `const color = ${item.name};`)
          : item.name === 'media' ? "const query = media.up('md');"
          : `const value = ${item.name}${item.tokens[0].group === item.name ? '' : `.${item.tokens[0].group.split('.')[1]}`}${/^\d/.test(item.tokens[0].name) ? `['${item.tokens[0].name}']` : `.${item.tokens[0].name}`};`;
        const code = `${info.statement}\n\n${usage}`;
        return { text: fence(code), data: { name: item.name, examples: [{ title: 'Usage', code }], limitations: [] } };
      }
      let examples = item.examples.filter((e) => e.verified);
      if (topic) {
        const words = topic.toLowerCase().split(/\W+/).filter(Boolean);
        const score = (e: { title: string; code: string }) => words.reduce((n, w) => n + (e.title.toLowerCase().includes(w) ? 3 : 0) + (e.code.toLowerCase().includes(w) ? 1 : 0), 0);
        const matching = examples.filter((e) => score(e) > 0).sort((a, b) => score(b) - score(a));
        if (matching.length) examples = matching;
      }
      const chosen: { title: string; code: string; source?: string; repaired?: boolean }[] = examples.slice(0, limit).map(({ title, code, source, repaired }) => ({ title, code, source, repaired }));
      if (!chosen.length && item.kind === 'component') chosen.push({ title: 'Generated', code: generateComponent({ component: item.name }, store).code });
      const limitations = item.limitations.map((id) => store.limitations.get(id)!);
      return {
        text: [
          `# ${item.name}`,
          ...(chosen.length ? chosen.map((e) => `## ${e.title}\n${fence(e.code)}`) : [`No checked example exists for ${item.name}. Its signature:\n${fence(`${info.statement}\n\n${'signature' in item ? item.signature : ''}`, 'ts')}`]),
          limitations.length ? `## Watch out\n${bullets(limitations.map((l) => `${l.title}. ${l.workaround}`))}` : '',
        ].filter(Boolean).join('\n\n'),
        data: { name: item.name, examples: chosen, limitations },
      };
    },
  }),

  defineTool({
    name: 'generate_component_usage',
    title: 'Generate component code',
    description: 'Generate a complete React file that uses one component, with imports, state and required props filled in. The result is checked against the real API. Unknown props are reported, not silently kept.',
    input: {
      component: z.string().max(80),
      props: z.record(z.string(), z.any()).optional().describe('Prop values as JSON. Start a string with "=" to pass source code, such as "=() => save()".'),
      children: z.string().max(5000).optional().describe('Text, or JSX that starts with "<".'),
      name: z.string().max(80).optional().describe('Name of the generated component.'),
      language, imports, version,
    },
    output: { ...generatedOutput, versionIssues: z.array(z.string()), issues: records },
    run: (args, context) => {
      const item = context.store.find(args.component);
      if (!item) return notFound(args.component, context.store);
      if (item.kind !== 'component') throw new RequestError(`"${item.name}" is a ${item.kind}, not a component.`);
      const generated = generateComponent({ ...args, component: item.name }, context.store);
      const out = present(generated, context, args.version);
      const issues = generated.issues.filter((i) => i.severity !== 'info');
      return {
        text: issues.length ? `The props you passed have problems:\n${bullets(issues.map((i) => `${i.message} ${i.suggestion ?? ''}`.trim()))}\n\n${out.text}` : out.text,
        data: { ...out.data, issues },
      };
    },
  }),

  defineTool({
    name: 'generate_form',
    title: 'Generate a form',
    description: 'Generate a validated form with the library\'s Form component: typed values, inline errors, submit errors, and adapters for fields that need them. Handles text, email, password, phone, url, number, textarea, select, multiselect, radio, checkbox, switch, date, otp and file fields.',
    input: { name: z.string().max(80).optional().describe('Component name, such as "SignupForm".'), fields: z.array(field).min(1).max(60), submitLabel: z.string().max(80).optional(), language, imports, version },
    output: { ...generatedOutput, versionIssues: z.array(z.string()) },
    run: (args, context) => present(generateForm(args, context.store), context, args.version),
  }),

  defineTool({
    name: 'generate_page',
    title: 'Generate a page',
    description: 'Generate a complete, responsive React page: dashboard, login, signup, otp, settings, table, form, faq, gallery or blank. Uses library components first and lists every piece of custom code with the reason. Adapt the result to the project.',
    input: {
      type: z.enum(PAGE_TYPES), title: z.string().max(200).optional(), name: z.string().max(80).optional().describe('Component name.'),
      theme: z.string().max(40).optional().describe('Palette name for accents, such as "teal".'),
      fields: z.array(field).max(60).optional().describe('Replaces the default fields of login, signup, settings and form pages.'),
      columns: z.array(z.string().trim().min(1).max(80)).max(20).optional().describe('Column headings of table and dashboard pages.'),
      withRoot: z.boolean().default(true).describe('Wrap the page in RootComponent. Pass false when the app already has one.'),
      language, imports, version,
    },
    output: { ...generatedOutput, versionIssues: z.array(z.string()) },
    run: (args, context) => present(generatePage({ ...args, fields: args.fields?.length ? args.fields : undefined }, context.store), context, args.version),
  }),

  defineTool({
    name: 'recommend_components',
    title: 'Recommend components',
    description: 'Describe a screen or feature and get the components for each part. Says for each need whether it is available, can be composed, needs a custom component, or is not supported.',
    input: { requirement: z.string().trim().min(1).max(3000).describe('Such as "admin page with a sidebar, a chart and a table that can be filtered by date range".') },
    output: { needs: records, related: records, compositions: records },
    run: ({ requirement }, { store }) => {
      const { needs, related, compositions } = recommend(requirement, store);
      const text = [
        needs.length ? needs.map((n) => `## ${n.need}\n**${LABEL[n.support]}.** ${n.guidance}${n.components.length ? `\n${fence(n.components.map((c) => c.import).join('\n'), 'ts')}` : ''}`).join('\n\n') : 'No known UI need was recognised in this text.',
        related.length ? `## Also related\n${bullets(related.map((r) => `${r.name}: \`${r.import}\``))}` : '',
        compositions.length ? `## Worked examples\n${bullets(compositions.map((c) => `${c.title}: get_component_composition with "${c.id}"`))}` : '',
        !needs.length && !related.length ? 'The library may not cover this. Do not assume a component exists: check list_components.' : '',
      ].filter(Boolean).join('\n\n');
      return { text, data: { needs, related, compositions } };
    },
  }),
];
