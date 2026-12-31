import { completable } from '@modelcontextprotocol/sdk/server/completable.js';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { KnowledgeStore } from './knowledge/store.ts';

const RULES = `Rules for meticulous-ui code:
- Use only exports, props and icon names that the tools return. If something is missing, say so. Do not guess.
- Follow the project's own conventions for language, imports and file layout. If you can read package.json, pass it to inspect_project first.
- Prefer library components. When you write a custom one, style it with the design tokens and say why it was needed.
- Before you finish, run validate_component_usage on every file you wrote and fix all errors.
- Do not overwrite existing files without asking.`;

interface Prompt {
  name: string;
  title: string;
  description: string;
  args: Record<string, z.ZodType<string | undefined>>;
  text: (a: Record<string, string | undefined>) => string;
}
const optional = (d: string) => z.string().max(4000).optional().describe(d);
const required = (d: string) => z.string().min(1).max(100_000).describe(d);

const prompts = (store: KnowledgeStore): Prompt[] => {
  const theme = completable(optional('Palette for accents, such as "teal".'), (v) => [...store.palettes.keys()].filter((p) => p.startsWith(v ?? ''))) as unknown as z.ZodType<string | undefined>;
  return [
    {
      name: 'build_page', title: 'Build a page', description: 'Generate a production-ready React page with meticulous-ui.',
      args: { description: required('What the page is for and what it contains.'), theme },
      text: (a) => `Build this React page with meticulous-ui: ${a.description}
${a.theme ? `Accent palette: ${a.theme}.\n` : ''}
1. Call recommend_components with the description. Note anything it marks as custom or unsupported.
2. If a generate_page type is close, start from it. Otherwise start from "blank".
3. Call get_component_details for each other component you add, and search_icons for icons.
4. Handle loading, empty and error states, and make the layout work on a phone.
5. Finish with a short list of custom code and gaps.

${RULES}`,
    },
    {
      name: 'build_form', title: 'Build a form', description: 'Create a validated form with meticulous-ui.',
      args: { fields: required('Fields and rules, such as "email, strong password with confirmation, plan (free or pro)".') },
      text: (a) => `Build a form with meticulous-ui for these fields: ${a.fields}

1. Call generate_form with one entry per field. Set types, options and rules explicitly.
2. Keep its adapters: they work around confirmed problems. Keep the aria-labels if the project uses a version before 4.1.1.
3. For a rule it cannot express, extend that field's validate function, and look for a helper with search_utilities.
4. Connect onSubmit to the project's own API code. Throw an Error to show a message under the form.

${RULES}`,
    },
    {
      name: 'build_dashboard', title: 'Build a dashboard', description: 'Generate a responsive dashboard with meticulous-ui.',
      args: { description: required('Metrics, tables and sections it needs.'), theme },
      text: (a) => `Build a responsive dashboard with meticulous-ui: ${a.description}

1. Call generate_page with type "dashboard"${a.theme ? ` and theme "${a.theme}"` : ''}, and columns that suit the data.
2. Replace the sample data. Use Table's isLoading and emptyMessage, and Shimmer for metrics that are loading.
3. Pick navigation icons with search_icons, and colors with recommend_design_tokens.
4. The library has no charts. If the dashboard needs them, ask which chart library to use.

${RULES}`,
    },
    {
      name: 'review_implementation', title: 'Review an implementation', description: 'Review code and recommend improvements with meticulous-ui.',
      args: { code: optional('Code to review. Leave out to review the open file.') },
      text: (a) => `Review this code's use of meticulous-ui.${a.code ? `\n\n\`\`\`tsx\n${a.code}\n\`\`\`` : ' Use the file I have open or the changes in progress.'}

1. Run validate_component_usage for mistakes and suggest_optimization for improvements.
2. Check each finding against the code. Drop those that do not apply here.
3. Report errors first, then accessibility, then reuse. Give the line and a corrected snippet for each.
Suggest changes only. Do not edit files until I agree.

${RULES}`,
    },
    {
      name: 'replace_custom_components', title: 'Replace custom components', description: 'Find custom React components that meticulous-ui can replace.',
      args: { code: optional('Component source. Leave out to look through the project.') },
      text: (a) => `Find custom components that meticulous-ui can replace.${a.code ? `\n\n\`\`\`tsx\n${a.code}\n\`\`\`` : ' Look through the components in this project that you can read.'}

1. Run find_similar_components with the source of each one.
2. For each match, call get_component_details and compare: which behaviour would be kept, lost or changed?
3. List the replacements by value and risk. Leave a component alone when the library would lose something it needs.
Wait for my choice before editing files.

${RULES}`,
    },
    {
      name: 'debug_implementation', title: 'Debug an implementation', description: 'Diagnose a problem that involves meticulous-ui.',
      args: { problem: required('What happens and what you expected.'), error: optional('Exact error text.'), code: optional('Related code.') },
      text: (a) => `Diagnose this meticulous-ui problem: ${a.problem}
${a.error ? `\nError:\n\`\`\`\n${a.error}\n\`\`\`\n` : ''}${a.code ? `\nCode:\n\`\`\`tsx\n${a.code}\n\`\`\`\n` : ''}
1. Call troubleshoot_issue with the problem, the error, the code, and package.json if you can read it.
2. Confirm the cause in the code before you suggest a fix. If the tool has no confirmed cause, say so and list what to check next.
3. Give the smallest fix, and say how to verify it.

${RULES}`,
    },
  ];
};

export const registerPrompts = (server: McpServer, store: KnowledgeStore) => {
  for (const p of prompts(store))
    server.registerPrompt(p.name, { title: p.title, description: p.description, argsSchema: p.args }, (args) => ({
      description: p.description,
      messages: [{ role: 'user' as const, content: { type: 'text' as const, text: p.text(args as Record<string, string | undefined>) } }],
    }));
};
