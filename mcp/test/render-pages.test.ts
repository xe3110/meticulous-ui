import { renderCases } from './render-cases.ts';

await renderCases((n) => n.startsWith('page ') && !n.endsWith('themed'));
