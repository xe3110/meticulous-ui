import { RequestError } from '../errors.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import { camel, Imports, indent, kebab, label as toLabel, pascal, str, tidy, type CodeOptions, type GeneratedCode } from './emit.ts';

export const FIELD_TYPES = [
  'text', 'email', 'password', 'phone', 'url', 'number', 'textarea', 'select', 'multiselect', 'radio', 'checkbox', 'switch', 'date', 'otp', 'file',
] as const;
export type FieldType = (typeof FIELD_TYPES)[number];

export interface FieldSpec {
  id: string;
  label?: string;
  type?: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: (string | { label: string; value: string | number })[];
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  /** Id of another field this one must equal, such as a password confirmation. */
  matches?: string;
  /** Requires `isPasswordStrong` for passwords. */
  strong?: boolean;
  /** Digits in an OTP. */
  length?: number;
  accept?: string;
  multiple?: boolean;
}

export interface FormSpec extends CodeOptions {
  name?: string;
  fields: FieldSpec[];
  submitLabel?: string;
}

interface Built {
  adapters: Map<string, string>;
  constants: string[];
  fields: string[];
  needsRef: boolean;
  valueTypes: string[];
}

const COMPONENT: Record<FieldType, string> = {
  text: 'Input', email: 'Input', password: 'Input', phone: 'Input', url: 'Input', number: 'Input', textarea: 'Textarea',
  select: 'Dropdown', multiselect: 'Selectbox', radio: 'RadioGroup', checkbox: 'Checkbox', switch: 'SwitchField', date: 'DateField', otp: 'OtpInput', file: 'FileField',
};

/** TypeScript type of the value a field really produces. Untouched fields are ''. */
const VALUE_TYPE: Record<FieldType, string> = {
  text: 'string', email: 'string', password: 'string', phone: 'string', url: 'string', number: 'string', textarea: 'string', otp: 'string',
  select: "string | number", multiselect: "Array<string | number> | ''", radio: 'string | number', checkbox: "boolean | ''", switch: "boolean | ''", date: "Date | null | ''", file: "File[] | ''",
};
const isTextual = (t: FieldType) => VALUE_TYPE[t] === 'string';

/** Guesses a type from an id such as `workEmail`, so callers can pass bare names. */
export const inferType = (f: FieldSpec): FieldType => {
  if (f.type) return f.type;
  const id = `${f.id} ${f.label ?? ''}`.toLowerCase();
  if (f.options) return 'select';
  if (/e-?mail/.test(id)) return 'email';
  if (/password|passcode/.test(id)) return 'password';
  if (/phone|mobile|tel\b/.test(id)) return 'phone';
  if (/\burl\b|website|link/.test(id)) return 'url';
  if (/message|comment|description|bio|notes|address/.test(id)) return 'textarea';
  if (/\bdate\b|birth|dob/.test(id)) return 'date';
  if (/otp|verification ?code/.test(id)) return 'otp';
  if (/agree|accept|consent|terms|subscribe|remember/.test(id)) return 'checkbox';
  if (/file|avatar|resume|attachment|photo/.test(id)) return 'file';
  if (/\bage\b|amount|quantity|count\b/.test(id)) return 'number';
  return 'text';
};

/**
 * Checks for the value of one field, as `[condition that is true when invalid, message]`.
 * Every condition is built from a real utility where the library has one.
 */
const rules = (f: FieldSpec, type: FieldType, label: string, imports: Imports, ids: Set<string>): { invalid: string; message: string; needsRef?: boolean }[] => {
  const out: { invalid: string; message: string; needsRef?: boolean }[] = [];
  const isRequired = f.required ?? false;
  const optional = (check: string) => (isRequired ? check : `value !== '' && ${check}`);

  if (isRequired) {
    if (type === 'checkbox' || type === 'switch') out.push({ invalid: 'value !== true', message: `${label} is required` });
    else if (type === 'date') out.push({ invalid: '!value', message: `${label} is required` });
    else {
      imports.use('isRequired');
      out.push({ invalid: '!isRequired(value)', message: `${label} is required` });
    }
  }
  if (type === 'email') {
    imports.use('isEmail');
    out.push({ invalid: optional('!isEmail(value)'), message: 'Enter a valid email address' });
  }
  if (type === 'phone') {
    imports.use('isPhone');
    out.push({ invalid: optional('!isPhone(value)'), message: 'Enter a valid phone number' });
  }
  if (type === 'url') {
    imports.use('isURL');
    out.push({ invalid: optional('!isURL(value)'), message: 'Enter a full URL, starting with https://' });
  }
  if (type === 'password' && f.strong) {
    imports.use('isPasswordStrong');
    out.push({ invalid: optional('!isPasswordStrong(value)'), message: 'Use 8 or more characters with upper and lower case letters, a number and a symbol' });
  }
  if (type === 'otp') out.push({ invalid: optional(`value.length !== ${f.length ?? 6}`), message: `Enter all ${f.length ?? 6} digits` });
  if (type === 'number') {
    out.push({ invalid: optional('Number.isNaN(Number(value))'), message: 'Enter a number' });
    if (f.min !== undefined) out.push({ invalid: optional(`Number(value) < ${f.min}`), message: `Enter ${f.min} or more` });
    if (f.max !== undefined) out.push({ invalid: optional(`Number(value) > ${f.max}`), message: `Enter ${f.max} or less` });
  }
  if (isTextual(type) && f.minLength !== undefined) {
    imports.use('minLength');
    out.push({ invalid: optional(`!minLength(value, ${f.minLength})`), message: `Use at least ${f.minLength} characters` });
  }
  if (isTextual(type) && f.maxLength !== undefined) {
    imports.use('maxLength');
    out.push({ invalid: `!maxLength(value, ${f.maxLength})`, message: `Use at most ${f.maxLength} characters` });
  }
  if (f.matches) {
    if (!ids.has(f.matches)) throw new RequestError(`Field "${f.id}" matches "${f.matches}", which is not a field of this form.`);
    out.push({ invalid: `value !== formRef.current?.getValues()[${str(f.matches)}]`, message: `Does not match ${(toLabel(f.matches)).toLowerCase()}`, needsRef: true });
  }
  return out;
};

const ADAPTERS: Record<string, (ts: boolean) => { code: string; uses: string[]; why: string }> = {
  SwitchField: (ts) => ({
    uses: ['Switch'],
    why: '`SwitchField` maps the `value` that Form passes to the `checked` that Switch reads.',
    code: `const SwitchField = ({ value, onChange, label }${ts ? ": { value: boolean | ''; onChange: (value: boolean) => void; label: string }" : ''}) => (
  <Switch checked={value === true} onChange={onChange} label={label} />
);`,
  }),
  DateField: (ts) => ({
    uses: ['DatePicker'],
    why: "`DateField` turns Form's empty value into null and reports each picked day at once.",
    code: `const DateField = ({ value, onChange }${ts ? ": { value: Date | null | ''; onChange: (value: Date | null) => void }" : ''}) => (
  <DatePicker value={value || null} onChange={onChange} showFooter={false} showModeToggle={false} />
);`,
  }),
  FileField: (ts) => ({
    uses: ['FileUploader', 'P'],
    why: '`FileField` hands Form the chosen files. Without it, Form reads the input value, which is a fake path.',
    code: `const FileField = ({ value, onChange, label, accept, isMultiple }${ts ? ": {\n  value: File[] | '';\n  onChange: (value: File[]) => void;\n  label: string;\n  accept?: string;\n  isMultiple?: boolean;\n}" : ''}) => (
  <>
    <FileUploader
      label={label}
      accept={accept}
      isMultiple={isMultiple}
      width={18}
      onChange={(e) => onChange(Array.from(e.target.files ?? []))}
    />
    {value && <P size='1.4rem'>{value.map((file) => file.name).join(', ')}</P>}
  </>
);`,
  }),
};

const build = (spec: FormSpec, name: string, imports: Imports, isTs: boolean, customCode: string[]): Built => {
  const out: Built = { adapters: new Map(), constants: [], fields: [], needsRef: false, valueTypes: [] };
  const ids = new Set<string>();
  for (const f of spec.fields) {
    if (ids.has(f.id)) throw new RequestError(`Two fields have the id "${f.id}".`);
    ids.add(f.id);
  }
  for (const f of spec.fields) {
    const type = inferType(f);
    const label = f.label ?? toLabel(f.id);
    const component = COMPONENT[type];
    const props: string[] = [];
    const aria = `'aria-label': ${str(label)}`;

    if (ADAPTERS[component]) {
      const adapter = ADAPTERS[component](isTs);
      if (!out.adapters.has(component)) customCode.push(adapter.why);
      out.adapters.set(component, adapter.code);
      imports.use(...adapter.uses);
    } else imports.use(component);

    if (type === 'select' || type === 'multiselect' || type === 'radio') {
      if (!f.options?.length) throw new RequestError(`Field "${f.id}" is a ${type}, so it needs options.`);
      const constant = `${camel(f.id).replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`;
      const rows = f.options.map((o) => (typeof o === 'string' ? { label: o, value: kebab(o) } : o));
      out.constants.push(`const ${constant} = [\n${rows.map((o) => `  { label: ${str(o.label)}, value: ${typeof o.value === 'number' ? o.value : str(o.value)} },`).join('\n')}\n];`);
      props.push(`options: ${constant}`);
    }
    if (component === 'Input' || component === 'Textarea') {
      props.push(`name: ${str(`${kebab(name)}-${kebab(f.id)}`)}`);
      const inputType = { email: 'email', password: 'password', phone: 'tel', url: 'url', number: 'number' }[type as string];
      if (inputType) props.push(`type: ${str(inputType)}`);
    }
    if (type === 'radio') props.push(`name: ${str(`${kebab(name)}-${kebab(f.id)}`)}`, `ariaLabel: ${str(label)}`);
    else if (type === 'switch' || type === 'file') props.push(`label: ${str(type === 'file' ? 'Choose' : label)}`);
    else if (type === 'checkbox') props.push(`label: ${str(label)}`);
    else if (type !== 'date') props.push(aria);
    if (type === 'otp') props.push(`length: ${f.length ?? 6}`);
    if (type === 'file' && f.accept) props.push(`accept: ${str(f.accept)}`);
    if (type === 'file' && f.multiple) props.push('isMultiple: true');
    const placeholder = f.placeholder ?? (type === 'select' || type === 'multiselect' ? 'Select…' : undefined);
    if (placeholder && !['checkbox', 'switch', 'radio', 'date', 'otp', 'file'].includes(type)) props.push(`placeholder: ${str(placeholder)}`);

    const checks = rules(f, type, label, imports, ids);
    out.needsRef ||= checks.some((c) => c.needsRef);
    let validate = '';
    if (checks.length) {
      // Form types every value as a string. Fields that hold something else say so here.
      const param = isTs && !isTextual(type) ? 'raw' : 'value';
      const cast = param === 'raw' ? `const value = raw as unknown as ${VALUE_TYPE[type]};\n` : '';
      validate = !cast && checks.length === 1
        ? `validate: (value) => (${checks[0].invalid} ? ${str(checks[0].message)} : null),`
        : `validate: (${param}) => {\n${indent(`${cast}${checks.map((c) => `if (${c.invalid}) return ${str(c.message)};`).join('\n')}\nreturn null;`, 2)}\n},`;
    }
    out.valueTypes.push(`${/^[A-Za-z_$][\w$]*$/.test(f.id) ? f.id : str(f.id)}: ${VALUE_TYPE[type]};`);
    // A checkbox already shows its own label.
    const lines = [
      `id: ${str(f.id)},`,
      `label: ${str(type === 'checkbox' ? '' : label)},`,
      `component: ${component},`,
      f.required && type !== 'checkbox' && 'isMandatory: true,',
      `compProps: { ${props.join(', ')} },`,
      validate,
    ].filter(Boolean).join('\n');
    out.fields.push(`{\n${indent(lines, 2)}\n},`);
  }
  return out;
};

export function generateForm(spec: FormSpec, store: KnowledgeStore): GeneratedCode {
  if (!spec.fields.length) throw new RequestError('A form needs at least one field.');
  const language = spec.language ?? 'tsx';
  const isTs = language === 'tsx';
  const name = pascal(spec.name ?? 'Form').replace(/^Form$/, 'MyForm');
  const imports = new Imports(store, spec).use('Form', 'P', 'themeVars').from('react', 'useState');
  const customCode: string[] = [];
  const b = build(spec, name, imports, isTs, customCode);
  if (isTs) imports.type('FormFieldDef');
  if (b.needsRef) {
    imports.from('react', 'useMemo', 'useRef');
    if (isTs) imports.type('FormHandle');
  }
  const values = `${name}Values`;
  const isPlain = b.valueTypes.every((t) => t.endsWith(': string;'));
  const submitValues = isTs ? `values as unknown as ${values}` : 'values';
  const fieldList = `[\n${indent(b.fields.join('\n'), 2)}\n]`;
  const fieldsType = isTs ? ': FormFieldDef[]' : '';

  const code = `${imports}

${isTs ? `export interface ${values} {\n${indent(b.valueTypes.join('\n'), 2)}\n}\n` : ''}
${b.constants.join('\n\n')}

${[...b.adapters.values()].join('\n\n')}

${b.needsRef ? '' : `const FIELDS${fieldsType} = ${fieldList};`}

export default function ${name}({ onSubmit }${isTs ? `: { onSubmit: (values: ${values}) => void | Promise<void> }` : ''}) {
  const [error, setError] = useState('');
${b.needsRef ? `  const formRef = useRef${isTs ? '<FormHandle>' : ''}(null);
  // Built once: a field is compared with another through the form's ref.
  const fields = useMemo${isTs ? '<FormFieldDef[]>' : ''}(
    () => ${indent(fieldList, 4).trimStart()},
    []
  );
` : ''}
  const handleSubmit = async (values${isTs ? ': Record<string, string>' : ''}) => {
    setError('');
    try {
      await onSubmit(${submitValues});
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong. Try again.');
    }
  };

  return (
    <>
      <Form ${b.needsRef ? 'ref={formRef} fields={fields}' : 'fields={FIELDS}'} submitLabel=${'{'}${str(spec.submitLabel ?? 'Submit')}${'}'} onSubmit={handleSubmit} />
      {error && (
        <P role='alert' size='1.4rem' color={themeVars.danger}>
          {error}
        </P>
      )}
    </>
  );
}`.replace(/submitLabel=\{('[^'\\{}<>&]*')\}/, 'submitLabel=$1');

  const notes = [
    'Form checks every field on submit, shows each error under its field, scrolls to the first one, and calls `onSubmit` only when all pass.',
    'Every field has its own `aria-label` or label, because Form ties its labels to the controls only since 4.1.1.',
  ];
  if (!isPlain) notes.push('Form types its values as strings. The casts give each field the type it really has at runtime; a field the user never touched is an empty string.');
  if (customCode.length) notes.push('Small adapter components are included for fields that do not follow the `value` and `onChange` contract of Form.');
  return {
    code: tidy(code),
    language, uses: imports.used, customCode, notes,
  };
}
