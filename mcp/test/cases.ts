/** Every kind of code the server can produce or show as verified, by name. */
import { generateComponent } from '../src/codegen/component.ts';
import { FIELD_TYPES, generateForm, type FieldSpec } from '../src/codegen/form.ts';
import { generatePage, PAGE_TYPES } from '../src/codegen/page.ts';
import { loadStore } from './store.ts';
import { compositions, extraExamples } from '../curated/compositions.ts';

export const store = loadStore();
const options = ['One', 'Two'];
export const ALL_FIELDS: FieldSpec[] = FIELD_TYPES.flatMap((type) => [
  { id: `${type}Required`, type, required: true, options, minLength: 2, maxLength: 50, min: 1, max: 9 },
  { id: `${type}Optional`, type, options },
]);

export const cases: Record<string, string> = {};
for (const c of store.knowledge.components) cases[`component ${c.name}`] = generateComponent({ component: c.name }, store).code;
cases['component root imports'] = generateComponent({ component: 'Sidebar', imports: 'root' }, store).code;
cases['component with props'] = generateComponent({ component: 'Button', props: { theme: 'teal', size: 'large', title: `It's "quoted" {here}` }, children: 'A & B {c}' }, store).code;
for (const type of PAGE_TYPES) {
  cases[`page ${type}`] = generatePage({ type }, store).code;
  cases[`page ${type} themed`] = generatePage({ type, theme: 'teal', title: `Tom's <{Page}> & more`, imports: 'root', withRoot: false }, store).code;
}
cases['page table columns'] = generatePage({ type: 'table', columns: ['ID', "Owner's name", '2nd contact'] }, store).code;
cases['form every field'] = generateForm({ name: 'everything', fields: ALL_FIELDS }, store).code;
cases['form signup'] = generateForm({ fields: [{ id: 'password', type: 'password', strong: true }, { id: 'confirm', type: 'password', matches: 'password' }] }, store).code;
cases['form odd ids'] = generateForm({ name: '2 fast', submitLabel: "Let's go", fields: [{ id: 'first-name', label: "Name (it's required)", required: true }, { id: 'class' }] }, store).code;
for (const c of compositions) cases[`composition ${c.id}`] = c.code;
for (const [name, list] of Object.entries(extraExamples)) list.forEach((e, i) => (cases[`example ${name} ${i}`] = e.code));
