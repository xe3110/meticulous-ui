import type { KnowledgeStore, LibraryItem } from '../knowledge/store.ts';
import { parseCode } from './ast.ts';
import { isEntryPoint } from './validate.ts';

const PKG = 'meticulous-ui';

/** Finds a name, preferring icons when the import came from the icon folder. */
const lookup = (name: string, source: string, store: KnowledgeStore): LibraryItem | undefined => {
  const icon = source.startsWith(`${PKG}/components/Icons`) ? store.icons.get(name) : undefined;
  return icon ? { kind: 'icon', name, icon } : store.find(name);
};

/**
 * Rewrites import statements that name real exports but use a wrong path or form.
 * Everything else is left alone. Returns undefined when there was nothing to fix.
 */
export function fixImports(code: string, store: KnowledgeStore): string | undefined {
  const { body } = parseCode(code);
  if (body?.type !== 'Program') return undefined;
  let out = code;
  for (const n of [...body.body].reverse()) {
    if (n.type !== 'ImportDeclaration' || n.importKind === 'type') continue;
    const source = n.source.value;
    if (source !== PKG && !source.startsWith(`${PKG}/`)) continue;
    const lines: string[] = [];
    let isChanged = false;
    let canFix = true;
    for (const s of n.specifiers) {
      const imported = s.type === 'ImportSpecifier' ? (s.imported.type === 'Identifier' ? s.imported.name : s.imported.value) : 'default';
      const isDefault = s.type === 'ImportDefaultSpecifier';
      if (s.type === 'ImportNamespaceSpecifier' || (s.type === 'ImportSpecifier' && s.importKind === 'type') || (!isDefault && store.typeExports().has(imported))) {
        canFix = false;
        break;
      }
      const local = s.local.name;
      if (isEntryPoint(source, isDefault ? 'default' : imported, store)) {
        lines.push(isDefault ? `import ${local} from '${source}';` : `import { ${imported === local ? local : `${imported} as ${local}`} } from '${source}';`);
        continue;
      }
      const item = lookup(isDefault ? local : imported, source, store);
      // Case-insensitive matches are suggestions, not safe rewrites.
      if (!item || item.name !== (isDefault ? local : imported)) {
        canFix = false;
        break;
      }
      const info = store.importFor(item);
      lines.push(info.isDefault ? `import ${local} from '${info.path}';` : `import { ${item.name === local ? local : `${item.name} as ${local}`} } from '${info.path}';`);
      isChanged = true;
    }
    if (canFix && isChanged) out = out.slice(0, n.start!) + lines.join('\n') + out.slice(n.end!);
  }
  return out === code ? undefined : out;
}

