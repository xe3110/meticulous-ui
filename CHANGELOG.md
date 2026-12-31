# Changelog

All notable changes to meticulous-ui are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [4.1.1] — 2026-12-31

### Added

- Toast and ToastContainer: `hasFocusRing` shows an outline around the focused toast. Off by default

### Changed

- Toast: takes focus while it is open. When it closes, focus returns to the element that visibly had it, so a button clicked with the mouse does not get an outline. Escape closes it, and the close icon is a button that Tab reaches

### Fixed

- Form: labels name their controls for screen readers, and clicking one focuses its control
- `useMediaQuery` and `useWindowSize` threw during server rendering. They now start as `false` and `0`, and take the real value after hydration
- `leftIcon` and `rightIcon` on Input and Textarea were typed as `string`. They take an icon component, so remove casts such as `Search as unknown as string`
- `IconProps` was used by the types of every icon but never declared
- Checkbox, FileUploader and Selectbox: `aria-label` and `aria-labelledby` reach the element that takes focus
- Toast: `onExpire` could run twice when a toast was closed just before its time ran out

---

## [4.1.0] — 2026-12-31

### Added

- MCP server: `npx -y meticulous-ui mcp` gives AI coding tools the library's API, code generation and validation. See the [guide](./mcp/README.md)
- `llms.txt` and `llms-full.txt`, in the package and on the docs site
- `meticulous-ui/components/Input` and `meticulous-ui/components/Typography` entry points

### Fixed

- Form: `disableUntilValid` kept the submit button disabled for good when a field started out invalid
- Button: `leftIcon` and `rightIcon` rendered nothing. They take an icon component or an element, and the button grows to fit when `width` is not set
- README quick start used `Toast.success()` and `Toast.error()`, which do not exist
- Toast docs listed a `setToasts` prop that does not exist, and Storybook snippets for Accordion, DatePicker, Grid, Modal, Selectbox, VideoPlayer and two utilities had syntax errors

---

## [4.0.0] — 2026-12-27, [4.0.1] — 2026-12-27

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

## [3.12.4] — 2026-12-25

### Added

- `Input` and `Textarea`: `defaultValue`, and `onChange` is now optional
- `Link`: `children`

### Changed

- `prop-types` is no longer a peer dependency

---

## [3.12.3] — 2026-12-25

Published without JavaScript files. Use 3.12.4.

---

## [3.12.2] — 2026-06-08

### Fixed

- Accordion: headers are inside `<h3>` elements, and panels have `role="region"` with a label

---

## [3.12.1] — 2026-06-08

### Changed

- `recognizeImageContent`: images are enlarged and get more contrast before recognition, and separate text blocks on one line are split

---

## [3.12.0] — 2026-06-06

### Added

- `Accordion` component

---

## [3.11.7] — 2026-05-31, [3.11.8] — 2026-06-02

### Changed

- Timer: digit and colon animations when the countdown ends

---

## [3.11.6] — 2026-05-31

### Removed

- CommonJS build. The package is ESM only, so `require('meticulous-ui')` no longer works

---

## [3.11.4] — 2026-05-28, [3.11.5] — 2026-05-29

### Added

- Button: `style` prop

### Fixed

- Toast: the whole close button is clickable, not only the icon
- Button, FileUploader and Pagination: the ripple follows the rounded corners

---

## [3.11.1] — 2026-05-28, [3.11.2] — 2026-05-28, [3.11.3] — 2026-05-28

### Added

- `getQrAsJsonContent`

### Changed

- `getJsonContentAsQr` loads its QR engine from esm.sh on first use, instead of including one

---

## [3.11.0] — 2026-05-26

### Fixed

- Pagination: page buttons have a transparent background

---

## [3.10.8] — 2026-05-26

### Added

- `getJsonContentAsQr`

---

## [3.10.6] — 2026-05-25, [3.10.7] — 2026-05-25

### Added

- Image: `aspectRatio` and `minHeight` props

### Fixed

- Image: `height="auto"` keeps the image's proportions

---

## [3.10.4] — 2026-05-25, [3.10.5] — 2026-05-25

### Added

- Type declarations for the whole package, including its subpaths

---

## [3.10.2] — 2026-05-25, [3.10.3] — 2026-05-25

### Added

- `fileToBase64` and `recognizeImageContent`. From 3.10.3, Tesseract.js loads from esm.sh on first use and is not a dependency

---

## [3.10.1] — 2026-05-23

### Fixed

- Ripple: styles are added after mount, so server rendering works

---

## [3.9.5] — 2026-05-13, [3.10.0] — 2026-05-13

### Changed

- RootComponent: sets the root font size to 62.5% and the body font size to 1.6rem on the document itself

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
