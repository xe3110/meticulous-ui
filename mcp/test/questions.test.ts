/** Questions developers ask, and what a correct answer must contain. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connect } from './client.ts';

const { call } = await connect();
const CASES: [question: string, tool: string, args: Record<string, unknown>, expected: RegExp[]][] = [
  ['How do I show a success message?', 'search_library', { query: 'show a success message' }, [/ToastContainer/]],
  ['Which component for picking a date range?', 'search_library', { query: 'pick a date range' }, [/DatePicker/]],
  ['Data table with sorting?', 'search_library', { query: 'sortable data table' }, [/\bTable\b/]],
  ['Is there a chart component?', 'recommend_components', { requirement: 'line chart of revenue' }, [/custom|not supported/i]],
  ['Upload files with drag and drop?', 'recommend_components', { requirement: 'drag and drop file upload' }, [/FileUploader/]],
  ['Multi-select dropdown?', 'search_library', { query: 'dropdown to select multiple options' }, [/Selectbox/]],
  ['Skeleton while loading?', 'search_library', { query: 'skeleton loading placeholder' }, [/Shimmer/]],
  ['Close on outside click?', 'search_hooks', { query: 'detect click outside element' }, [/useClickOutside|useOutsideClick|useOnClickOutside/]],
  ['Debounce search input?', 'search_hooks', { query: 'debounce search input' }, [/useDebounce/]],
  ['Trash icon?', 'search_icons', { query: 'trash' }, [/Delete|Trash/]],
  ['Admin dashboard parts?', 'recommend_components', { requirement: 'admin dashboard with sidebar, table with pagination and tabs' }, [/Table/, /Pagination/, /Tabs/]],
  ['Why does Toast.success crash?', 'troubleshoot_issue', { problem: 'toast crashes', errorMessage: 'TypeError: Toast.success is not a function' }, [/ToastContainer/, /strong match/]],
  ['Next.js app router error?', 'troubleshoot_issue', { problem: 'Next.js app router page fails', errorMessage: 'createContext only works in Client Components. Add the "use client" directive' }, [/use client/]],
  ['Everything is too large?', 'troubleshoot_issue', { problem: 'all components look too big, sizes are wrong' }, [/RootComponent/]],
  ['Button icon missing?', 'troubleshoot_issue', { problem: 'button leftIcon is not showing' }, [/leftIcon/]],
  ['Jest cannot import?', 'troubleshoot_issue', { problem: 'jest fails', errorMessage: 'SyntaxError: Cannot use import statement outside a module' }, [/ESM/]],
  ['Submit stays disabled?', 'troubleshoot_issue', { problem: 'form submit button stays disabled with disableUntilValid' }, [/disableUntilValid/]],
  ['Token for a modal shadow?', 'recommend_design_tokens', { requirement: 'modal shadow' }, [/shadows\./]],
  ['Token for muted text in dark mode?', 'recommend_design_tokens', { requirement: 'muted secondary text that works in dark mode' }, [/themeVars/]],
  ['Color for an error?', 'recommend_design_tokens', { requirement: 'error message text color' }, [/red\.m/]],
  ['Confirm before delete?', 'get_component_composition', { goal: 'confirm before deleting' }, [/Modal/]],
  ['Replace my custom popup?', 'find_similar_components', { description: 'popup dialog with backdrop that closes on escape' }, [/Modal/]],
  ['Replace a custom component from source?', 'find_similar_components', { code: 'export function LoadingSpinner() { return <div className="spin" role="status" />; }' }, [/Spinner/]],
  ['Phone field?', 'recommend_components', { requirement: 'phone number input' }, [/\*\*Available/, /components\/Input/]],
  ['Gallery slider?', 'search_library', { query: 'image gallery slider' }, [/Carousel/]],
  ['Light and dark switch?', 'recommend_components', { requirement: 'switch between light and dark' }, [/ThemeProvider/]],
  ['Virtual scrolling?', 'recommend_components', { requirement: 'data grid with virtual scrolling' }, [/custom/i, /renders every row/]],
  ['Data fetching?', 'search_library', { query: 'fetch data' }, [/unsupported/]],
  ['Dark mode?', 'search_library', { query: 'dark mode toggle' }, [/theme/i]],
  ['Format currency?', 'search_utilities', { query: 'format a number as currency' }, [/[cC]urrency/]],
];
for (const [question, tool, args, expected] of CASES)
  test(question, async () => {
    const { isError, text } = await call(tool, args);
    assert.equal(isError, false, text);
    for (const e of expected) assert.match(text, e);
  });
