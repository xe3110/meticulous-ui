/** Reduces a Storybook MDX page to plain Markdown: no imports, no JSX blocks, HTML tables as pipes. */

const unwrap = (s: string) =>
  s
    .replace(/\{\s*(['"`])([\s\S]*?)\1\s*\}/g, '$2')
    .replace(/<code>\s*([\s\S]*?)\s*<\/code>/g, (_, c) => `\`${c.replace(/\s+/g, ' ')}\``)
    .replace(/<a href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<\/?(?:strong|b)>/g, '**')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<\/?[a-z][^<>`]*>(?![^`]*`(?:[^`]*`[^`]*`)*[^`]*$)/g, '')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const table = (html: string) => {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) =>
    [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => unwrap(c[1]).replace(/\|/g, '\\|'))
  );
  if (!rows.length) return '';
  const line = (cells: string[]) => `| ${cells.join(' | ')} |`;
  return [line(rows[0]), line(rows[0].map(() => '---')), ...rows.slice(1).map(line)].join('\n');
};

export const mdxToMarkdown = (mdx: string) => {
  // Fenced code stays as it is.
  const fences: string[] = [];
  return mdx
    .replace(/```[\s\S]*?```/g, (m) => `\u0000${fences.push(m) - 1}\u0000`)
    .replace(/^(?:import|export) [\s\S]*?;\s*$/gm, '')
    .replace(/<table[\s\S]*?<\/table>/g, table)
    .replace(/<(?:Meta|Canvas|Controls|Stories|Primary|ArgTypes|Source)\b[\s\S]*?\/>/g, '')
    .replace(/<WhatsNew version='([^']+)'>/g, '**New in $1**')
    .replace(/<\/WhatsNew>/g, '')
    .replace(/<\/?(?:div|section|br|p)\b[^>]*>/g, '')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => fences[Number(i)])
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};
