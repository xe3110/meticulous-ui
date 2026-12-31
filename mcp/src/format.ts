/** Markdown rendering shared by tools and resources. */
import type { ComponentDoc, Example, FunctionDoc, Limitation, PropDoc } from './knowledge/types.ts';
import type { KnowledgeStore } from './knowledge/store.ts';

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
export const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');
export const fence = (code: string, lang = 'tsx') => `\`\`\`${lang}\n${code.trim()}\n\`\`\``;
export const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
export const section = (title: string, body: string | undefined | false, level = 2) => (body ? `\n${'#'.repeat(level)} ${title}\n\n${body}\n` : '');

const STATUS = { ok: '', ignored: '**Has no effect.** ', untyped: '**Missing from the types.** ' };
export const propsTable = (props: PropDoc[]) =>
  table(
    ['Prop', 'Type', 'Default', 'Notes'],
    props.map((p) => [
      `\`${p.name}\`${p.required ? ' (required)' : ''}`,
      `\`${p.type}\``,
      p.default ? `\`${p.default}\`` : '',
      `${STATUS[p.status]}${p.deprecated ? `Deprecated. ${p.deprecated} ` : ''}${p.description ?? ''}${p.since ? ` Since ${p.since}.` : ''}`.trim(),
    ])
  );

export const limitationText = (l: Limitation) => `**${l.title}.** ${l.detail} ${l.workaround}`;
export const verified = (examples: Example[]) => examples.filter((e) => e.verified);

export const componentMarkdown = (c: ComponentDoc, store: KnowledgeStore, examples = 2) => {
  const itemTypes = [...new Set(c.props.map((p) => p.itemType).filter((t) => !!t))].map((t) => store.knowledge.types[t!]);
  return [
    `# ${c.name}\n\n${c.description}`,
    `\n\n${fence([c.import.statement, c.import.rootStatement && `// or\n${c.import.rootStatement}`].filter(Boolean).join('\n'), 'ts')}\n`,
    section('Known problems', c.limitations.length > 0 && bullets(c.limitations.map((id) => limitationText(store.limitations.get(id)!)))),
    section('Props', c.props.length > 0 && propsTable(c.props)),
    c.extendsText ? `\nAlso accepts \`${c.extendsText}\`.${c.forwardsRef ? ' Forwards its ref.' : ''}\n` : '',
    ...itemTypes.map((t) => section(t.name, propsTable(t.props), 3)),
    section('Accessibility', c.accessibility.length > 0 && bullets(c.accessibility)),
    ...verified(c.examples).slice(0, examples).map((e) => section(`Example: ${e.title}`, fence(e.code))),
  ].join('');
};

export const functionMarkdown = (f: FunctionDoc, store: KnowledgeStore, examples = 1) =>
  [
    `# ${f.name}\n\n${f.description}\n\n${fence(`${f.import.statement}\n\n${f.signature}`, 'ts')}\n`,
    section('Parameters', f.params.length > 0 && table(['Name', 'Type', 'Default'], f.params.map((p) => [`${p.name}${p.optional ? '?' : ''}`, `\`${p.type}\``, p.default ? `\`${p.default}\`` : '']))),
    section('Known problems', f.limitations.length > 0 && bullets(f.limitations.map((id) => limitationText(store.limitations.get(id)!)))),
    ...verified(f.examples).slice(0, examples).map((e) => section(`Example: ${e.title}`, fence(e.code))),
  ].join('');
