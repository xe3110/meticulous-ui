import { z } from 'zod';
import { fixImports } from '../analysis/fix.ts';
import { suggestOptimizations } from '../analysis/optimize.ts';
import { inspectPackageJson } from '../analysis/project.ts';
import { validateUsage, type Issue } from '../analysis/validate.ts';
import { RequestError } from '../errors.ts';
import { bullets, fence } from '../format.ts';
import { code, defineTool, records, version } from './define.ts';
import { versionFor } from './discovery.ts';

const issueText = (i: Issue) => `${i.line ? `Line ${i.line}: ` : ''}${i.message}${i.suggestion ? ` ${i.suggestion.includes('\n') ? `\n${i.suggestion}` : i.suggestion}` : ''}`;
const report = (issues: Issue[]) =>
  (['error', 'warning', 'info'] as const).map((s) => [s, issues.filter((i) => i.severity === s)] as const).filter(([, l]) => l.length)
    .map(([s, l]) => `## ${{ error: 'Errors', warning: 'Warnings', info: 'Notes' }[s]}\n${bullets(l.map(issueText))}`).join('\n\n');

export const qualityTools = [
  defineTool({
    name: 'validate_component_usage',
    title: 'Validate code',
    description: 'Check code that uses meticulous-ui: imports, component names, props, prop values, item fields, palette shades, tokens, and hook arguments. Run it on code you wrote before you hand it over. It reads the code and never runs it. Type errors in the rest of the code are left to TypeScript.',
    input: { code: code.describe('JS, JSX, TS or TSX source.'), version },
    output: { isValid: z.boolean(), issues: records, used: z.record(z.string(), z.number()), fixedCode: z.string().optional(), checkedAgainst: z.string() },
    run: ({ code, version }, context) => {
      const target = versionFor(context, version);
      const { isValid, issues, used } = validateUsage(code, context.store, { version: target });
      const fixedCode = issues.some((i) => /import/.test(i.code)) ? fixImports(code, context.store) : undefined;
      const names = Object.keys(used);
      const checkedAgainst = target ?? context.store.version;
      const text = [
        isValid ? `Valid against meticulous-ui ${checkedAgainst}.` : `Found ${issues.filter((i) => i.severity === 'error').length} error(s) against meticulous-ui ${checkedAgainst}.`,
        report(issues),
        names.length ? `Checked: ${names.join(', ')}.` : issues.length ? '' : 'The code does not use anything from meticulous-ui.',
        fixedCode ? `## Imports corrected\n${fence(fixedCode)}` : '',
      ].filter(Boolean).join('\n\n');
      return { text, data: { isValid, issues, used, fixedCode, checkedAgainst } };
    },
  }),

  defineTool({
    name: 'troubleshoot_issue',
    title: 'Troubleshoot',
    description: 'Diagnose a problem with meticulous-ui: rendering, styling, TypeScript, or integration (Next.js, Jest, bundlers). Matches the symptoms against confirmed problems, and checks the code and package.json if you pass them. Says so when it has no confirmed cause.',
    input: {
      problem: z.string().trim().min(1).max(4000).describe('What happens, and what you expected.'),
      errorMessage: z.string().max(8000).optional().describe('Exact error text.'),
      code: z.string().max(200_000).optional(),
      packageJson: z.string().max(200_000).optional().describe('Text of package.json.'),
      version,
    },
    output: { causes: records, codeIssues: records, projectProblems: z.array(z.string()), isConfirmed: z.boolean() },
    run: ({ problem, errorMessage, code, packageJson, version }, context) => {
      const { store } = context;
      const target = versionFor(context, version);
      const codeIssues = code ? validateUsage(code, store, { version: target, snippet: true }).issues : [];
      const project = packageJson ? inspectPackageJson(packageJson, store) : context.project;
      const projectProblems = [...(project?.problems ?? [])];

      const text = `${problem} ${errorMessage ?? ''}`;
      const plain = ` ${text.toLowerCase().replace(/[^a-z0-9.]+/g, ' ')} `;
      const scored = new Map<string, { score: number; why: string }>();
      const raise = (id: string, score: number, why: string) => {
        const prev = scored.get(id);
        if (!prev || prev.score < score) scored.set(id, { score, why });
      };
      for (const i of codeIssues) if (i.limitation) raise(i.limitation, 100, `Found in your code${i.line ? ` on line ${i.line}` : ''}`);
      const hits = store.limitationIndex().search(text, 6);
      for (const h of hits) if (h.matched.length >= 2 && h.score > 6 && h.score > hits[0].score * 0.55) raise(h.item.id, h.score, `Matches ${h.matched.join(', ')}`);
      for (const l of store.limitations.values())
        for (const s of l.symptoms) {
          const phrase = s.toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();
          if (phrase.split(' ').length > 1 ? plain.includes(` ${phrase} `) : phrase.length > 5 && plain.includes(` ${phrase} `)) raise(l.id, 80 + phrase.length, `Matches the symptom "${s}"`);
        }
      // Without a known version, a fixed problem is still a candidate.
      const known = version ?? context.project?.meticulousUi?.version;
      for (const l of store.knowledge.fixedLimitations) if (known && !store.fixedLimitationsIn(known).includes(l)) scored.delete(l.id);
      const causes = [...scored].sort((a, b) => b[1].score - a[1].score).slice(0, 4).map(([id, { why, score }]) => {
        const l = store.limitations.get(id)!;
        return { id, title: l.title, area: l.area, detail: l.detail, solution: l.lastAffected ? `Upgrade: this was fixed after ${l.lastAffected}. On older versions: ${l.workaround}` : l.workaround, why, confidence: score >= 80 ? 'high' : 'possible' };
      });
      const blocking = codeIssues.filter((i) => i.severity === 'error');
      const isConfirmed = causes.some((c) => c.confidence === 'high') || blocking.length > 0 || projectProblems.length > 0;
      const out = [
        projectProblems.length ? `## Project setup\n${bullets(projectProblems)}` : '',
        causes.length ? `## Likely causes\n${causes.map((c, i) => `${i + 1}. **${c.title}** (${c.confidence === 'high' ? 'strong match' : 'possible'})\n   ${c.detail}\n   **Fix:** ${c.solution}`).join('\n')}` : '',
        codeIssues.length ? `## Problems in the code\n${bullets(codeIssues.map(issueText))}` : '',
        !isConfirmed ? `No confirmed cause in meticulous-ui ${store.version}.${causes.length ? ' The causes above are only possible matches.' : ''} To narrow it down: pass the code, the exact error and package.json; check that RootComponent wraps the app; run \`npm ls styled-components react\` and look for duplicates. If it still fails, report it at ${store.knowledge.library.repository}/issues.` : '',
      ].filter(Boolean).join('\n\n');
      return { text: out, data: { causes, codeIssues, projectProblems, isConfirmed } };
    },
  }),

  defineTool({
    name: 'suggest_optimization',
    title: 'Suggest improvements',
    description: 'Review React code for ways to use meticulous-ui better: elements, packages and helpers it can replace, accessibility gaps, hard-coded colors, re-renders and bundle size.',
    input: { code: code.describe('JS, JSX, TS or TSX source.'), focus: z.enum(['all', 'reuse', 'accessibility', 'design-tokens', 'performance', 'bundle-size']).default('all') },
    output: { suggestions: records, total: z.number() },
    run: ({ code, focus }, { store }) => {
      const { error, suggestions: all } = suggestOptimizations(code, store);
      if (error) throw new RequestError(`The code does not parse: ${error}`);
      const suggestions = all.filter((s) => focus === 'all' || s.category === focus);
      const text = suggestions.length
        ? (['high', 'medium', 'low'] as const).map((impact) => [impact, suggestions.filter((s) => s.impact === impact)] as const).filter(([, l]) => l.length)
            .map(([impact, l]) => `## ${impact[0].toUpperCase()}${impact.slice(1)} impact\n${bullets(l.map((s) => `${s.line ? `Line ${s.line}: ` : ''}${s.message}${s.importStatement ? ` \`${s.importStatement}\`` : ''}`))}`).join('\n\n')
        : 'Nothing to suggest from the library. This checks known patterns only, so it is not a full review.';
      return { text, data: { suggestions, total: suggestions.length } };
    },
  }),
];
