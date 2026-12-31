# meticulous-ui

[![npm version](https://img.shields.io/npm/v/meticulous-ui)](https://www.npmjs.com/package/meticulous-ui)
[![npm downloads](https://img.shields.io/npm/dm/meticulous-ui)](https://www.npmjs.com/package/meticulous-ui)
[![license](https://img.shields.io/npm/l/meticulous-ui)](https://www.npmjs.com/package/meticulous-ui)
[![Socket](https://socket.dev/api/badge/npm/package/meticulous-ui)](https://socket.dev/npm/package/meticulous-ui)

[![meticulous-ui](https://raw.githubusercontent.com/xe3110/meticulous-ui/main/assets/readme_banner.png)](https://meticulous-ui.vercel.app/)

<p align="center">
  <a href="https://meticulous-ui.vercel.app/">Documentation</a> •
  <a href="https://bundlephobia.com/package/meticulous-ui">Bundle Size</a> •
  <a href="https://github.com/xe3110/meticulous-ui">GitHub</a>
</p>

An engineering-first React ecosystem — components, hooks, utilities, tokens, and icons unified in a single tree-shakeable package.  
Built for scalable, production-grade applications.

⚡ Fully tree-shakeable  
🪶 Side-effect free  
🎯 TypeScript-first  
♿ Accessible by default  
💅 styled-components

---

## Why meticulous-ui?

Modern frontends rely on fragmented ecosystems:

- 🧩 One package for components
- 🪝 Another for hooks
- 🔧 Another for utilities
- 🎨 Another for icons
- 🎯 Another for tokens

This leads to:

- 📦 Dependency bloat
- ⚠️ Inconsistent APIs
- 🏋️ Larger bundles
- 🔧 Growing maintenance overhead

meticulous-ui consolidates all of it into **one install** while staying fully tree-shakeable — you only pay for what you import.

### Why not multiple packages?

Most frontend ecosystems force developers to combine disconnected packages — each with its own API conventions, versioning, peer dependency conflicts, and documentation. The result is a fragmented developer experience that compounds over time.

meticulous-ui treats components, hooks, utilities, tokens, and foundations as a **single cohesive system** — designed together, versioned together, and documented together. One mental model. One import. One upgrade.

### Best suited for

- Enterprise dashboards and internal tools
- Design system foundations
- Frontend platform teams
- TypeScript-heavy projects
- Performance-sensitive applications

---

## Installation

```bash
npm install meticulous-ui
# or
yarn add meticulous-ui
```

### Peer dependencies

```bash
npm install react@^18 react-dom@^18 styled-components@^6
```

---

## Quick Start

```tsx
import { useState } from 'react';
import {
  Button,
  Input,
  RootComponent,
  ToastContainer,
  isEmail,
  useLocalStorage,
  type ToastItem,
} from 'meticulous-ui';
import blue from 'meticulous-ui/colors/blue';

export default function App() {
  const [email, setEmail] = useLocalStorage<string>('email', '');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = (toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}`;
    const onExpire = () => setToasts((list) => list.filter((t) => t.id !== id));
    setToasts((list) => [...list, { ...toast, id, onExpire }]);
  };

  const handleSubmit = () => {
    if (!isEmail(email)) {
      notify({ type: 'error', title: 'Invalid email' });
      return;
    }
    notify({ type: 'success', title: 'Submitted successfully' });
  };

  // RootComponent goes around the app once. It sets the font size that every size depends on.
  return (
    <RootComponent>
      <ToastContainer toasts={toasts} />
      <Input label='Email' theme='blue' value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button theme={blue} onClick={handleSubmit}>
        Submit
      </Button>
    </RootComponent>
  );
}
```

For minimal bundle size, import directly from component paths:

```ts
import Button from 'meticulous-ui/components/Button';
import blue from 'meticulous-ui/colors/blue';
```

meticulous-ui is fully tree-shakeable and side-effect free — optimized for Vite, Webpack, Rollup, and Next.js.

---

## Documentation & Storybook

Full interactive docs: [https://meticulous-ui.vercel.app/](https://meticulous-ui.vercel.app/)

- Colors → [Tokens: Colors](https://meticulous-ui.vercel.app/?path=/story/tokens-colors--default)
- Icons → [Tokens: Icons](https://meticulous-ui.vercel.app/?path=/story/tokens-icons--default)
- Hooks → [Custom Hooks](https://meticulous-ui.vercel.app/?path=/story/hooks-custom-hooks)
- Utilities → [Engineering Utilities](https://meticulous-ui.vercel.app/?path=/story/utilities-api-utilities--retry)
- React helpers → [React Utilities](https://meticulous-ui.vercel.app/?path=/story/react-utilities-react-helper-functions)

---

## AI Tools (MCP)

The package includes an [MCP](https://modelcontextprotocol.io) server. It gives AI coding tools the actual API of the library: they can look up props and icons, generate forms and pages, and check code against the version you use. It needs no API key and makes no outgoing connections.

```bash
# Claude Code
claude mcp add meticulous-ui -- npx -y meticulous-ui@latest mcp
```

```json
{
  "mcpServers": {
    "meticulous-ui": { "command": "npx", "args": ["-y", "meticulous-ui@latest", "mcp"] }
  }
}
```

Setup for Cursor, Codex, Antigravity, VS Code and remote servers: [MCP guide](https://github.com/xe3110/meticulous-ui/blob/main/mcp/README.md).

For tools without MCP: [llms.txt](https://meticulous-ui.vercel.app/llms.txt) and [llms-full.txt](https://meticulous-ui.vercel.app/llms-full.txt).

---

## Ecosystem Architecture

meticulous-ui is organized into layered abstractions. Higher layers build on lower ones; you can use any layer independently.

```
┌─────────────────────────────────────────────────┐
│                   Organisms                     │  Complex production-ready UI systems
│         Toast · Pagination · VideoPlayer        │
├─────────────────────────────────────────────────┤
│                   Molecules                     │  Composed interactive components
│      Dropdown · DatePicker · OtpInput           │
├─────────────────────────────────────────────────┤
│                    Atoms                        │  Basic UI building blocks
│       Button · Input · Checkbox · Switch        │
├─────────────────────────────────────────────────┤
│                  Foundations                    │  Layout & application primitives
│              Grid · RootComponent               │
├──────────────────┬──────────────────────────────┤
│      Hooks       │       Utilities              │  Reusable logic, framework-agnostic
│  useLocalStorage │  isEmail · formatDate        │
├──────────────────┴──────────────────────────────┤
│                   Tokens                        │  Design primitives
│       23 color palettes · 240+ SVG icons        │
└─────────────────────────────────────────────────┘
```

---

## Components

### Core UI

Button · Input · Textarea · Checkbox · RadioGroup · Dropdown · Selectbox · Switch · Link

### Feedback & Loading

Toast · ToastContainer · Spinner · Loader · PageLoader · Shimmer

### Overlays & Navigation

Modal · Tooltip · Sidebar · Tabs · Accordion · Pagination · Carousel

### Forms & Productivity

Form · OtpInput · FileUploader · DatePicker

### Media

Image · VideoPlayer

### Typography

H1–H6 · P

### Data Display

Table

### Layout

Grid · GridItem

### Utility

Timer · RootComponent · ThemeProvider

---

## Tokens

### Colors

23 production-ready palettes (blue, red, green, amber, grey, cider, and more) with multiple shades each.  
→ [Explore colors](https://meticulous-ui.vercel.app/?path=/story/tokens-colors--default)

### Theme prop

Themeable components take a `theme` prop: a palette name or a palette object.

```tsx
import teal from 'meticulous-ui/colors/teal';

<Input theme='teal' label='Name' />
<Modal theme={teal} title='Edit' isOpen={isOpen} onClose={close} />
```

### Dark mode

One boolean, `isDark`, switches between light and dark. Set it on `RootComponent` for the whole app:

```tsx
import RootComponent from 'meticulous-ui/components/RootComponent';
import Switch from 'meticulous-ui/components/Switch';

const App = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <RootComponent isDark={isDark}>
      <Switch checked={isDark} onChange={setIsDark} label='Dark mode' />
      <Page />
    </RootComponent>
  );
};
```

Components with their own background, such as `DatePicker`, `Modal` and `Table`, also take `isDark`, which overrides the app. Components inside them follow:

```tsx
<DatePicker isDark />

<Modal isDark title='Edit' isOpen={isOpen} onClose={close}>
  <Input name='title' label='Title' />
</Modal>
```

`Button`, `Checkbox`, `RadioGroup`, `Link`, `Form`, `Pagination`, loaders and text have no background, so they have no `isDark` prop. They follow the component or app around them.

`theme` works in both modes. Components are light when `isDark` is not set anywhere.

Use `ThemeProvider` instead of the `isDark` prop on `RootComponent` to follow the operating system or to change the colors:

```tsx
import ThemeProvider, { useTheme } from 'meticulous-ui/components/ThemeProvider';

<ThemeProvider defaultMode='system' dark={{ primary: teal.m200 }}>
  <RootComponent>
    <Page />
  </RootComponent>
</ThemeProvider>;

// In any component inside it
const { isDark, toggleMode } = useTheme();
```

### Design tokens

Spacing, radii, shadows, typography, breakpoints, z-index and motion scales, plus semantic light and dark colors.

```tsx
import { spacing, media, themeVars } from 'meticulous-ui/tokens';

const Card = styled.div`
  padding: ${spacing.lg};
  background: ${themeVars.surface};

  @media ${media.up('md')} {
    padding: ${spacing.xl};
  }
`;
```

`themeVars` follow `isDark`, so your own components can switch with the rest of the app.

### Icons

240+ SVG icons across categories: arrows, commerce, social, media, security, UI controls.  
→ [Explore icons](https://meticulous-ui.vercel.app/?path=/story/tokens-icons--default)

---

## Hooks

Custom hooks organized by purpose:

| Category    | Examples                               |
| ----------- | -------------------------------------- |
| State       | `useToggle`, `useDisclosure`           |
| Lifecycle   | `useFirstRender`, `useUnmount`         |
| Storage     | `useLocalStorage`, `useSessionStorage` |
| DOM/Browser | `useMediaQuery`, `useOutsideClick`     |
| Overlays    | `useFocusTrap`, `useScrollLock`        |
| Utility     | `useDebounce`, `useThrottle`           |

---

## Engineering Utilities

Production-focused utility functions organized by domain:

| Category       | Examples                             |
| -------------- | ------------------------------------ |
| Validation     | `isEmail`, `isURL`                   |
| String         | `truncate`, `slugify`                |
| Number         | `clamp`, `formatCurrency`            |
| Date-time      | `formatDate`, `timeAgo`              |
| Async          | `retry`, `withTimeout`               |
| Auth           | token helpers                        |
| Feature flags  | `isFeatureEnabled`                   |
| Accessibility  | `trapFocus`, `generateAriaId`        |
| Performance    | `memoize`, `measurePerformance`      |
| Error handling | `safeAsync`, `safeJSONParse`         |
| Storage        | `getLocalStorage`, `setLocalStorage` |

---

## React Utilities

Helper functions for scalable React patterns:

- `lazyImport` — code-split any module with a consistent API
- `composeProviders` — flatten deeply nested providers
- `withSuspense` — wrap any component with a Suspense boundary
- `memoCompare` — custom comparator for `React.memo`

---

## Performance

meticulous-ui is built to have zero performance cost at the bundler level.

- ⚡ **Fully tree-shakeable** — unused code is eliminated at build time
- 🪶 **Side-effect free** — safe for aggressive dead code elimination
- 📦 **Import only what you use** — one component, one hook, or the whole library
- 🔀 **ESM** — native ES modules, consumed by any modern bundler
- 🚀 **Optimized for Vite, Webpack, Rollup, and Next.js** — no config needed

```ts
// pays for Button only — nothing else ships
import Button from 'meticulous-ui/components/Button';

// or use named imports — tree-shaking handles the rest
import { Button, useLocalStorage } from 'meticulous-ui';
```

Bundle size: [bundlephobia.com/package/meticulous-ui](https://bundlephobia.com/package/meticulous-ui)

---

## Philosophy

- **Minimal dependencies** — no opinion on state management or routing
- **Consistent developer experience** — predictable APIs across all layers
- **Accessibility by default** — ARIA + semantic HTML throughout
- **Performance-first** — tree-shakeable, side-effect free, zero external CSS
- **Scalable architecture** — layered design you can adopt incrementally

---

## Development Setup

```bash
npm install      # install dependencies
npm run dev      # start Storybook dev server
npm run build    # build the library
```

---

## Contributing

Contributions, bug reports, and feature requests are welcome.

**Adding a component**

1. Create the component under `src/components/<ComponentName>/`
2. Export it from the component's `index.js` and from the root `src/index.js`, and add its types to `index.d.ts`
3. Add a Storybook story under `stories/`
4. Use color tokens from `src/colors/` — never hardcode hex values

**Adding a hook or utility**

1. Add the function to the appropriate file under `src/hooks/` or `src/utils/`
2. Export it from `src/hooks/index.js` or `src/utils/index.js`, and add its types to `index.d.ts`
3. Add a Storybook story or docs entry if it has non-obvious usage

**General guidelines**

- All public APIs must be typed — no `any`
- Stories act as documentation; write them for the consumer, not the implementer
- Open an issue or discussion first for significant changes

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for release history and migration guides between major versions.

---

## License

ISC
