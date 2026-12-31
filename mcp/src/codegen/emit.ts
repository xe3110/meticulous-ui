import type { KnowledgeStore } from '../knowledge/store.ts';

export type Language = 'tsx' | 'jsx';
export type ImportStyle = 'modular' | 'root';

export interface CodeOptions {
  language?: Language;
  imports?: ImportStyle;
}

export interface GeneratedCode {
  code: string;
  language: Language;
  /** Library exports the code uses. */
  uses: string[];
  /** Parts the library does not provide, and why they are there. */
  customCode: string[];
  notes: string[];
}

/** Collects imports while code is generated. Refuses names the library does not export. */
export class Imports {
  private readonly names = new Set<string>();
  private readonly types = new Set<string>();
  private readonly other = new Map<string, Set<string>>();
  private readonly store: KnowledgeStore;
  private readonly style: ImportStyle;
  private readonly language: Language;

  constructor(store: KnowledgeStore, options: CodeOptions) {
    this.store = store;
    this.style = options.imports ?? 'modular';
    this.language = options.language ?? 'tsx';
  }

  use(...names: string[]) {
    for (const n of names) {
      if (!this.store.find(n)) throw new Error(`meticulous-ui has no export named ${n}`);
      this.names.add(n);
    }
    return this;
  }

  type(...names: string[]) {
    names.forEach((n) => this.types.add(n));
    return this;
  }

  from(source: string, ...names: string[]) {
    const set = this.other.get(source) ?? new Set();
    names.forEach((n) => set.add(n));
    this.other.set(source, set);
    return this;
  }

  get used() {
    return [...this.names].sort();
  }

  toString() {
    const lines: string[] = [];
    const isTs = this.language === 'tsx';
    for (const [source, names] of this.other) {
      const values = [...names].filter((n) => !n.startsWith('type ')).sort();
      const types = [...names].filter((n) => n.startsWith('type ')).map((n) => n.slice(5)).sort();
      if (values.length) lines.push(`import { ${values.join(', ')} } from '${source}';`);
      if (types.length && isTs) lines.push(`import type { ${types.join(', ')} } from '${source}';`);
    }
    if (this.types.size && isTs) lines.push(`import type { ${[...this.types].sort().join(', ')} } from 'meticulous-ui';`);

    const root = new Set<string>();
    const modules = new Map<string, { defaultName?: string; named: Set<string> }>();
    for (const n of this.names) {
      const item = this.store.find(n)!;
      const info = this.store.importFor(item);
      if (this.style === 'root' && info.rootStatement) {
        root.add(n);
        continue;
      }
      const mod = modules.get(info.path) ?? { named: new Set() };
      if (info.isDefault) mod.defaultName = n;
      else mod.named.add(n);
      modules.set(info.path, mod);
    }
    if (root.size) lines.push(`import { ${[...root].sort().join(', ')} } from 'meticulous-ui';`);
    for (const [path, m] of [...modules].sort(([a], [b]) => a.localeCompare(b))) {
      const named = m.named.size ? `{ ${[...m.named].sort().join(', ')} }` : '';
      lines.push(`import ${[m.defaultName, named].filter(Boolean).join(', ')} from '${path}';`);
    }
    return lines.join('\n');
  }
}

/** A JS string literal in the style of the library: single quotes. */
export const str = (value: string) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n')}'`;

/** A JSX attribute value. JSX strings have no escapes, so quotes and braces go in an expression. */
export const attr = (value: string) => (/['{}<>&\\\n]/.test(value) ? `{${str(value)}}` : `'${value}'`);

/** JSX text content. */
export const text = (value: string) => (/[{}<>&]/.test(value) || value !== value.trim() ? `{${str(value)}}` : value);

const RESERVED = new Set('break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with yield let static await async'.split(' '));

const wordsOf = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean);
export const camel = (value: string, fallback = 'field') => {
  const [first = fallback, ...rest] = wordsOf(value);
  const name = first.toLowerCase() + rest.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('');
  const safe = /^\d/.test(name) ? `${fallback}${name}` : name;
  return RESERVED.has(safe) ? `${safe}Value` : safe;
};
export const pascal = (value: string, fallback = 'Component') => {
  const name = wordsOf(value).map((w) => w[0].toUpperCase() + w.slice(1)).join('') || fallback;
  return /^\d/.test(name) ? `${fallback}${name}` : name;
};
export const kebab = (value: string) => wordsOf(value).join('-').toLowerCase() || 'field';
export const label = (id: string) => {
  const s = wordsOf(id).join(' ').toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
};
export const indent = (code: string, spaces: number) => code.split('\n').map((l) => (l ? ' '.repeat(spaces) + l : l)).join('\n');
/** Collapses the blank lines that optional blocks leave behind. */
export const tidy = (code: string) => `${code.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim()}\n`;
