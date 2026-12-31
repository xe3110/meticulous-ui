/** Shape of `knowledge.json`. Built by `mcp/scripts/build-knowledge.ts`, read by the server. */

export type ExportKind = 'component' | 'hook' | 'utility' | 'react-utility' | 'token' | 'provider-hook';

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  /** Source text of the default in the implementation, not in the docs. */
  default?: string;
  description?: string;
  deprecated?: string;
  /** Allowed string literals. Only set when the type accepts nothing else. */
  values?: string[];
  /** Named object type of the prop, or of its array items. Key into `Knowledge.types`. */
  itemType?: string;
  /**
   * - `ok`: declared in the types and read by the implementation
   * - `ignored`: declared in the types, but the implementation never uses it
   * - `untyped`: read by the implementation, missing from the types
   */
  status: 'ok' | 'ignored' | 'untyped';
  /** First published version whose types declare it. Absent when older than the recorded history. */
  since?: string;
}

export interface Example {
  title: string;
  code: string;
  source: string;
  /** Parsed, and every import, component, prop and helper checked against this version. */
  verified: boolean;
  /** Import paths were corrected: the original snippet does not resolve. */
  repaired?: boolean;
  issues?: string[];
}

export interface ImportInfo {
  /** Subpath import, e.g. `meticulous-ui/components/Button`. */
  path: string;
  isDefault: boolean;
  statement: string;
  rootStatement?: string;
}

export interface ComponentDoc {
  kind: 'component';
  name: string;
  category: string;
  layer: string;
  description: string;
  import: ImportInfo;
  propsType?: string;
  props: PropDoc[];
  /** HTML attributes accepted on top of `props`. Key into `Knowledge.nativeSets`. */
  nativeSet?: string;
  extendsText?: string;
  forwardsRef: boolean;
  examples: Example[];
  accessibility: string[];
  limitations: string[];
  since?: string;
  storyUrl?: string;
}

export interface ParamDoc {
  name: string;
  type: string;
  optional: boolean;
  default?: string;
}

export interface FunctionDoc {
  kind: 'hook' | 'utility' | 'react-utility' | 'provider-hook';
  name: string;
  category: string;
  description: string;
  signature: string;
  params: ParamDoc[];
  hasRestParam: boolean;
  returns: string;
  import: ImportInfo;
  examples: Example[];
  limitations: string[];
  since?: string;
}

export interface IconDoc {
  name: string;
  family: string;
  style: 'filled' | 'outline' | 'default';
  keywords: string[];
  importPath: string;
  since?: string;
}

export interface PaletteDoc {
  name: string;
  importPath: string;
  /** Null for palettes that are a plain color string at runtime. */
  shades: Record<string, string> | null;
  value?: string;
}

export interface TokenDoc {
  group: string;
  name: string;
  value: string | number;
  usage: string;
}

export interface Limitation {
  id: string;
  title: string;
  detail: string;
  workaround: string;
  symptoms: string[];
  area: 'rendering' | 'styling' | 'typescript' | 'integration' | 'accessibility' | 'behavior';
  affects: { export?: string; prop?: string; importPath?: string }[];
  /** Last version that has the problem. Left out while the current source still has it. */
  lastAffected?: string;
}

export type SupportLevel = 'available' | 'composable' | 'custom' | 'unsupported';

export interface Concept {
  id: string;
  title: string;
  terms: string[];
  support: SupportLevel;
  uses: string[];
  guidance: string;
}

export interface Composition {
  id: string;
  title: string;
  terms: string[];
  uses: string[];
  explanation: string;
  code: string;
}

export interface ChangelogEntry {
  versions: string[];
  date?: string;
  sections: Record<string, string[]>;
}

export interface History {
  /** Published versions covered, oldest first. */
  versions: string[];
  /** name → [first version, version it disappeared in] */
  exports: Record<string, [string, string?]>;
  props: Record<string, Record<string, [string, string?]>>;
  icons: Record<string, [string, string?]>;
  typeChanges: { version: string; component: string; prop: string; from: string; to: string }[];
  peerDependencies: { version: string; value: Record<string, string> }[];
  /** Each entry applies from its version until the next entry. */
  moduleFormats: { version: string; value: string[] }[];
}

export interface ObjectType {
  name: string;
  props: PropDoc[];
  text: string;
}

export interface Guide {
  id: string;
  title: string;
  body: string;
}

export interface Knowledge {
  schemaVersion: 1;
  library: {
    name: string;
    version: string;
    description: string;
    license: string;
    repository: string;
    documentation: string;
    npm: string;
    peerDependencies: Record<string, string>;
    engines: Record<string, string>;
    subpaths: string[];
  };
  components: ComponentDoc[];
  functions: FunctionDoc[];
  icons: IconDoc[];
  palettes: PaletteDoc[];
  tokens: TokenDoc[];
  types: Record<string, ObjectType>;
  nativeSets: Record<string, string[]>;
  guides: Guide[];
  limitations: Limitation[];
  /** Problems the current source no longer has, for projects on older versions. */
  fixedLimitations: Limitation[];
  concepts: Concept[];
  compositions: Composition[];
  changelog: ChangelogEntry[];
  history: History;
}
