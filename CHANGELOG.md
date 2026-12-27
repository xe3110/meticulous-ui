# Changelog

All notable changes to meticulous-ui are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

### Added

- Design tokens at `meticulous-ui/tokens`: `spacing`, `radii`, `shadows`, `typography`, `breakpoints`, `media`, `zIndex`, `motion`, and semantic `lightTheme`, `darkTheme` and `themeVars`
- `ThemeProvider` and `useTheme` — light, dark and system modes
- `isDark` prop on `RootComponent`, `ThemeProvider` and components with their own background, such as `DatePicker`, `Modal` and `Table`. Other components, such as `Button`, follow the component or app around them
- `Tabs`, `Tooltip` and `Table` components
- `useControlledState`, `useDisclosure`, `useFocusTrap` and `useScrollLock` hooks
- Root exports for `Grid`, `GridItem`, `H1`–`H6` and `getQrAsJsonContent`

### Changed

- Sidebar: `theme` takes a palette name or object, like every other component. Light and dark moved to the new `isDark` prop; `theme='light'` and `theme='dark'` still work but are deprecated
- `theme` prop on `Input`, `Textarea`, `Checkbox`, `RadioGroup`, `OtpInput`, `Modal`, `Timer` and `Spinner`. `color` still works where it existed
- `theme` accepts a palette object as well as a palette name on every themeable component, and `Loader`, `PageLoader` and `Timer` accept every palette
- Every component follows the `ThemeProvider` mode; colors are unchanged without `isDark` or a provider

### Fixed

- DatePicker: the selected date box overflowed the card
- Dropdown and Selectbox: the field was wider than the space it reserved, so it overlapped the next field in a row, overflowed its container with `width='100%'`, and grew by 2px on focus
- Button: palette objects passed to `theme` were ignored and always rendered blue
- Pagination: extra props such as `style` were dropped on the middle pages of 10 or more
- Spinner: raw color values were ignored and always rendered green
- `meticulous-ui/colors` could not be imported because its index file was missing from the build
- Type declarations for `Accordion`, `Toast` and the `components/Input/*` subpaths
- Modal and `trapFocus`: focus could escape when the last button had `tabindex="-1"`

---

## [3.9.3] — 2026-05-10, [3.9.4] — 2026-05-10

### Added

- Sidebar: `hoverExpand` prop — sidebar stays collapsed and expands on hover; collapses again after any nav action or mouse leave
- Sidebar: `showStoreInfo` prop — when `false` (default) the header renders a large hamburger beside the logo only; when `true` renders the full logo + store name + store URL + small hamburger layout
- Sidebar: store name rendered beside the logo in expanded state when `showStoreInfo` is false
- Sidebar: `aria-label` on the logo wrapper set to `storeName` when provided
- Sidebar: rest props (`...rest`) spread onto the root element

### Changed

- Sidebar: all inline styles migrated to styled-components with transient `$`-prefixed props
- Sidebar: all inline JSX callbacks extracted as named arrow functions
- Sidebar: bottom items hidden when sidebar is collapsed
- Sidebar: company logo hidden when manually collapsed; visible during hover-expanded state and when `hoverExpand` is true
- Sidebar: hamburger icon remains visible in collapsed state as the sole expand trigger; company logo hidden to reduce visual noise
- Sidebar: hamburger icon size reduced and stroke thinned for a lighter visual weight
- `index.d.ts`: `SidebarProps` extended with `hoverExpand`, `showStoreInfo`, and `React.HTMLAttributes<HTMLDivElement>`

---

## [3.9.2] — 2026-05-10

### Added

- Sidebar component (`src/components/Sidebar/Sidebar.jsx`) — minimal sidebar navigation with light/dark themes, collapsed icon-only mode, collapsible nested nav sections, numeric badges, pinned bottom actions, and store switcher
- Sidebar story (`stories/Sidebar.stories.jsx`) — light/dark × expanded/collapsed variants plus interactive toggle story
- Sidebar docs (`stories/docs/Sidebar.mdx`) — prop table, `NavItem` and `BottomItem` type shapes, usage example

---

## [3.9.1] — 2026-05-09

### Fixed

- Form: errors clear immediately on any field value change instead of waiting for re-validation (`src/components/Form/FormField.jsx`)
- Form: invalid field shakes after scroll-into-view on submit, sequenced so the animation fires once the viewport shift settles (`src/components/Form/FormField.jsx`, `src/components/Form/Form.jsx`)
- Form: browser-native validation tooltip suppressed via `noValidate` so custom field errors always take precedence (`src/components/Form/Form.jsx`)

---

## [3.9.0] — 2026-05-09

### Added

- Form component (`src/components/Form/`, `src/index.js`) — field-level validation, imperative `getValues` ref, `disableUntilValid` support
- `Form` and `FormHandle` types added to `index.d.ts`
- `showSelectedDisplay` prop added to `DatePicker` and `index.d.ts`

### Fixed

- Form validation and layout shift now only trigger on submit button click, not on every field change (`src/components/Form/FormField.jsx`)
- DatePicker buttons inside a `<form>` no longer trigger form submission — all buttons now carry `type="button"` (`src/components/DatePicker/DatePicker.jsx`)
- OtpInput Tab key now exits the component in one press instead of cycling through each cell; only the active cell (first empty / last filled) is in the tab order (`src/components/OtpInput/OtpInput.jsx`)

---

## [3.8.6] — 2026-05-08

### Added

- Grid component (`src/components/Grid/`)
- Switch component key press handling (`src/components/Switch/Switch.jsx`)

---

## [3.8.5] — 2026-05-08

### Changed

- Storybook layout order (`stories/Grid.stories.jsx`, `.storybook/preview.js`)
- Grid stories expanded

---

## [3.8.4] — 2026-05-08

### Fixed

- Switch glass mode transition (`src/components/Switch/Switch.jsx`)
- Switch story and docs updated (`stories/Switch.stories.jsx`, `stories/docs/Switch.mdx`)

---

## [3.8.3] — 2026-05-08

### Fixed

- Switch glass transition fix (`src/components/Switch/Switch.jsx`)

---

## [3.8.2] — 2026-05-07

### Added

- Switch `isGlass` prop (`src/components/Switch/Switch.jsx`)

---

## [3.8.1] — 2026-05-07

### Added

- Switch component (`src/components/Switch/`, `src/index.js`)
- Switch story and docs (`stories/Switch.stories.jsx`, `stories/docs/Switch.mdx`)

---

## [3.8.0] — 2026-05-06

### Added

- Link component (`src/components/Link/`, `src/index.js`)
- Link story and docs (`stories/Link.stories.jsx`, `stories/docs/Link.mdx`)
- Improved tree-shaking
- Optimized icon loading

---

## [3.7.13] — 2026-05-05

### Changed

- Reverted vite config changes (`vite.config.js`)

---

## [3.7.12] — 2026-05-05

### Changed

- Re-enabled minification (`vite.config.js`)

---

## [3.7.11] — 2026-05-05

### Changed

- Disabled minification for debugging (`vite.config.js`)

---

## [3.7.10] — 2026-05-04

### Changed

- Build target set to `es2018` (`vite.config.js`)

---

## [3.7.9] — 2026-05-04

### Fixed

- Tree-shaking not working correctly (`package.json`)

---

## [3.7.8] — 2026-05-04

### Changed

- All icons now exposed in dist output (`vite.config.js`)

---

## [3.7.7] — 2026-05-04

### Fixed

- Icon rendering inside Input and Textarea (`src/components/Input/Input/Input.jsx`, `src/components/Input/Textarea/Textarea.jsx`)
- Input and Textarea stories and docs updated

---

## [3.7.6] — 2026-05-04

### Changed

- Icons lazy loaded via `iconsMap.js` (`src/components/Icons/iconsMap.js`)

---

## [3.7.5] — 2026-05-04

### Fixed

- Icon resolution fix
