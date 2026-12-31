import { renderCases } from './render-cases.ts';

await renderCases((n) => !/^(component|page) /.test(n));
