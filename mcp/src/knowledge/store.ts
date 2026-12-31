import type {
  ComponentDoc, Composition, Concept, FunctionDoc, IconDoc, ImportInfo, Knowledge, Limitation, PaletteDoc, TokenDoc,
} from './types.ts';
import { closest, SearchIndex, type SearchField } from './search.ts';
import { compareVersions, normalizeVersion } from './semver.ts';

export type LibraryItem =
  | ComponentDoc
  | FunctionDoc
  | { kind: 'icon'; name: string; icon: IconDoc }
  | { kind: 'palette'; name: string; palette: PaletteDoc }
  | { kind: 'token'; name: string; tokens: TokenDoc[] };

/** Lazily builds a value once. */
const once = <T>(make: () => T) => {
  let value: T | undefined;
  return () => (value ??= make());
};

/** Read access to the knowledge base: lookups, search and version checks. Indexes are built on first use. */
export class KnowledgeStore {
  readonly knowledge: Knowledge;
  readonly components: Map<string, ComponentDoc>;
  readonly functions: Map<string, FunctionDoc>;
  readonly icons: Map<string, IconDoc>;
  readonly palettes: Map<string, PaletteDoc>;
  readonly tokenGroups: Map<string, TokenDoc[]>;
  readonly limitations: Map<string, Limitation>;

  constructor(knowledge: Knowledge) {
    this.knowledge = knowledge;
    const byName = <T extends { name: string }>(items: T[]) => new Map(items.map((i) => [i.name, i]));
    this.components = byName(knowledge.components);
    this.functions = byName(knowledge.functions);
    this.icons = byName(knowledge.icons);
    this.palettes = byName(knowledge.palettes);
    this.limitations = new Map([...knowledge.limitations, ...knowledge.fixedLimitations].map((l) => [l.id, l]));
    this.tokenGroups = new Map();
    for (const t of knowledge.tokens) {
      const root = t.group.split('.')[0];
      this.tokenGroups.set(root, [...(this.tokenGroups.get(root) ?? []), t]);
    }
  }

  get version() {
    return this.knowledge.library.version;
  }

  /** Exact name first, then case-insensitive. */
  find(name: string): LibraryItem | undefined {
    const pick = (n: string): LibraryItem | undefined => {
      const doc = this.components.get(n) ?? this.functions.get(n);
      if (doc) return doc;
      const tokens = this.tokenGroups.get(n);
      if (tokens) return { kind: 'token', name: n, tokens };
      const palette = this.palettes.get(n);
      if (palette) return { kind: 'palette', name: n, palette };
      const icon = this.icons.get(n);
      return icon && { kind: 'icon', name: n, icon };
    };
    const exact = pick(name.trim());
    if (exact) return exact;
    const lower = name.trim().toLowerCase();
    const match = this.allNames().find((n) => n.toLowerCase() === lower);
    return match ? pick(match) : undefined;
  }

  readonly allNames = once(() => [
    ...this.components.keys(), ...this.functions.keys(), ...this.tokenGroups.keys(), ...this.palettes.keys(), ...this.icons.keys(),
  ]);

  suggest(name: string, max = 3) {
    return closest(name, this.allNames(), max);
  }

  importFor(item: LibraryItem): ImportInfo {
    switch (item.kind) {
      case 'icon':
        return { path: item.icon.importPath, isDefault: true, statement: `import ${item.name} from '${item.icon.importPath}';` };
      case 'palette':
        return { path: item.palette.importPath, isDefault: true, statement: `import ${item.name} from '${item.palette.importPath}';` };
      case 'token':
        return {
          path: 'meticulous-ui/tokens', isDefault: false,
          statement: `import { ${item.name} } from 'meticulous-ui/tokens';`, rootStatement: `import { ${item.name} } from 'meticulous-ui';`,
        };
      default:
        return item.import;
    }
  }

  /** Names exported from the package root at runtime. */
  readonly rootExports = once(
    () => new Set([...this.components.keys(), ...this.functions.keys(), ...this.tokenGroups.keys()])
  );

  readonly typeExports = once(() => {
    const names = new Set(['ThemeColor', 'ColorShades', 'ComponentSize', 'Theme', 'ThemeMode', 'Breakpoint', 'IconProps', 'ToastType', 'DatePickerMode', 'QrSource', 'QrDecodeSource', 'JsonQrResult', 'QrJsonResult', 'LoaderTheme', ...Object.keys(this.knowledge.types)]);
    for (const c of this.components.values()) if (c.propsType) names.add(c.propsType);
    return names;
  });

  // ── Search ─────────────────────────────────────────────────────────────────
  readonly componentIndex = once(() => new SearchIndex(this.knowledge.components, componentFields));
  readonly functionIndex = once(() => new SearchIndex(this.knowledge.functions, functionFields));
  readonly iconIndex = once(() =>
    new SearchIndex(this.knowledge.icons, (i) => [{ text: i.name, weight: 4, isName: true }, { text: i.keywords.join(' '), weight: 2 }])
  );
  readonly conceptIndex = once(() =>
    new SearchIndex<Concept>(this.knowledge.concepts, (c) => [
      { text: c.title, weight: 3, isName: true }, { text: c.terms.join(' '), weight: 3 }, { text: c.guidance, weight: 0.3 },
    ])
  );
  readonly compositionIndex = once(() =>
    new SearchIndex<Composition>(this.knowledge.compositions, (c) => [
      { text: c.title, weight: 3 }, { text: c.terms.join(' '), weight: 3 }, { text: c.uses.join(' '), weight: 1, isName: true },
    ])
  );
  readonly limitationIndex = once(() =>
    new SearchIndex<Limitation>([...this.limitations.values()], (l) => [
      { text: l.title, weight: 2 }, { text: l.symptoms.join(' '), weight: 3 }, { text: l.detail, weight: 1 },
      { text: l.affects.map((a) => `${a.export ?? ''} ${a.prop ?? ''}`).join(' '), weight: 2, isName: true },
    ])
  );
  readonly tokenIndex = once(() =>
    new SearchIndex<TokenDoc>(
      this.knowledge.tokens.filter((t) => !/^(lightTheme|darkTheme)$/.test(t.group)),
      (t) => [{ text: `${t.group} ${t.name}`, weight: 2 }, { text: t.usage, weight: 3 }, { text: this.knowledge.tokens.find((g) => g.group === t.group)?.usage ?? '', weight: 0.5 }]
    )
  );
  readonly guideIndex = once(() =>
    new SearchIndex(this.knowledge.guides, (g) => [{ text: g.title, weight: 4 }, { text: g.body, weight: 1 }])
  );

  /** Concepts whose terms appear in the text as whole phrases, longest match first. */
  conceptsIn(text: string): Concept[] {
    const haystack = ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `;
    const found: { concept: Concept; term: string; at: number }[] = [];
    for (const concept of this.knowledge.concepts) {
      const term = concept.terms
        .filter((t) => [t, `${t}s`, `${t}es`].some((v) => haystack.includes(` ${v} `)))
        .sort((a, b) => b.length - a.length)[0];
      if (term) found.push({ concept, term, at: haystack.indexOf(` ${term}`) });
    }
    // "date field" should not also report "field", and "range slider" should not report "slider".
    return found
      .filter((f) => !found.some((g) => g !== f && g.term.length > f.term.length && ` ${g.term} `.includes(` ${f.term} `) && f.at >= g.at && f.at < g.at + g.term.length + 1))
      .sort((a, b) => a.at - b.at)
      .map((f) => f.concept);
  }

  /** Fixed problems that a project on this version still has. */
  fixedLimitationsIn(version: string): Limitation[] {
    return this.knowledge.fixedLimitations.filter((l) => compareVersions(version, l.lastAffected!) <= 0);
  }

  limitationsFor(name: string, prop?: string): Limitation[] {
    return this.knowledge.limitations.filter((l) => l.affects.some((a) => a.export === name && (prop === undefined || a.prop === prop)));
  }

  // ── Versions ───────────────────────────────────────────────────────────────
  /** Undefined when the version is unknown or outside the recorded history. */
  availableIn(kind: 'export' | 'icon', name: string, version: string): boolean | undefined {
    const span = (kind === 'icon' ? this.knowledge.history.icons : this.knowledge.history.exports)[name];
    return this.inSpan(span, version);
  }

  propAvailableIn(component: string, prop: string, version: string): boolean | undefined {
    return this.inSpan(this.knowledge.history.props[component]?.[prop], version);
  }

  private inSpan(span: [string, string?] | undefined, version: string): boolean | undefined {
    const v = normalizeVersion(version);
    const { versions } = this.knowledge.history;
    if (!v || !span || compareVersions(v, versions[0]) < 0) return undefined;
    return compareVersions(v, span[0]) >= 0 && (!span[1] || compareVersions(v, span[1]) < 0);
  }
}

const componentFields = (c: ComponentDoc): SearchField[] => [
  { text: c.name, weight: 6, isName: true },
  { text: `${c.category} ${c.layer}`, weight: 1 },
  { text: c.description, weight: 2 },
  { text: c.props.map((p) => p.name).join(' '), weight: 1 },
  { text: c.props.map((p) => p.description ?? '').join(' '), weight: 0.3 },
];
const functionFields = (f: FunctionDoc): SearchField[] => [
  { text: f.name, weight: 6, isName: true },
  { text: `${f.category} ${f.kind}`, weight: 1 },
  { text: f.description, weight: 2 },
];
