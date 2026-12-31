/** Query expansion for search. Keys and values are single lowercase words. */
export const synonyms: Record<string, string[]> = {
  snackbar: ['toast'], notification: ['toast', 'bell'], notify: ['toast'], alert: ['toast', 'warning'], flash: ['toast'],
  dialog: ['modal'], popup: ['modal'], lightbox: ['modal'], confirm: ['modal'], confirmation: ['modal'],
  select: ['dropdown', 'selectbox'], combobox: ['dropdown'], picker: ['dropdown', 'datepicker'], autocomplete: ['dropdown', 'searchable'],
  multiselect: ['selectbox'], multi: ['selectbox', 'multiple'], calendar: ['datepicker', 'date'], range: ['datepicker', 'between'],
  toggle: ['switch', 'toggle'], skeleton: ['shimmer'], placeholder: ['shimmer'], loading: ['loader', 'spinner', 'shimmer'], progress: ['loader', 'pageloader'],
  nav: ['sidebar', 'tabs'], navigation: ['sidebar', 'tabs', 'pagination'], menu: ['sidebar', 'dropdown'], drawer: ['sidebar', 'modal'],
  collapse: ['accordion'], expand: ['accordion'], collapsible: ['accordion'], faq: ['accordion'], slider: ['carousel'], slideshow: ['carousel'], gallery: ['carousel', 'image'],
  datagrid: ['table'], grid: ['grid', 'table'], list: ['table'], sort: ['sort', 'table'], upload: ['fileuploader', 'file'], attachment: ['fileuploader'], file: ['fileuploader'],
  otp: ['otpinput'], pin: ['otpinput'], code: ['otpinput'], '2fa': ['otpinput'], verification: ['otpinput'],
  textfield: ['input'], textbox: ['input', 'textarea'], text: ['input', 'typography'], hint: ['tooltip'], heading: ['h1', 'typography'], title: ['h1'], paragraph: ['p'],
  layout: ['grid'], columns: ['grid'], responsive: ['grid', 'media', 'breakpoint'], dark: ['theme', 'dark'], theme: ['themeprovider'], clock: ['timer'], countdown: ['timer', 'countdown'], stopwatch: ['timer'],
  anchor: ['link'], cta: ['button'], video: ['videoplayer'], photo: ['image'], picture: ['image'], paginate: ['pagination', 'paginate'], paging: ['pagination'],
  clipboard: ['copy'], persist: ['storage'], remember: ['storage'], cookie: ['storage'], money: ['currency'], price: ['currency'], email: ['email'], mobile: ['phone', 'mobile'],
  viewport: ['window', 'media'], screen: ['window', 'media'], resize: ['window', 'size'], outside: ['outside', 'click'], shortcut: ['keyboard', 'event'], scroll: ['scroll', 'intersection'], lazy: ['lazy', 'intersection', 'suspense'],
  delay: ['debounce', 'timeout', 'sleep'], poll: ['interval'], polling: ['interval'], error: ['error', 'exception', 'danger'], crash: ['error'], url: ['url', 'query'], jwt: ['token'], auth: ['token', 'authenticated'], login: ['token', 'authenticated'],
  relative: ['ago'], unique: ['uniq', 'unique'], dedupe: ['unique'], clone: ['deep'], copy: ['copy', 'clone'], merge: ['deep'], random: ['random'], flag: ['feature'], experiment: ['variant'], offline: ['online'], network: ['online'],
};

/** Extra words for icons whose name contains the key. */
export const iconSynonyms: Record<string, string[]> = {
  add: ['plus', 'new', 'create'], arrow: ['direction', 'navigate'], bag: ['shopping', 'purchase'], bell: ['notification', 'alert', 'reminder'], bookmark: ['save', 'favorite'],
  box: ['package', 'product', 'inventory', 'parcel'], calendar: ['date', 'schedule', 'event'], cart: ['shopping', 'basket', 'checkout', 'ecommerce'], check: ['done', 'success', 'tick', 'confirm'],
  chevron: ['caret', 'expand', 'collapse'], clock: ['time', 'schedule', 'history'], close: ['cancel', 'dismiss', 'remove', 'x'], comment: ['message', 'chat', 'reply'], contact: ['profile', 'card', 'identity'],
  delivery: ['shipping', 'transport', 'logistics'], discord: ['social', 'chat', 'community'], door: ['login', 'logout', 'exit', 'enter'], dots: ['more', 'menu', 'options', 'overflow', 'kebab'],
  download: ['save', 'export'], upload: ['import'], edit: ['pencil', 'write', 'modify'], pen: ['edit', 'write'], email: ['mail', 'message', 'envelope'], eye: ['view', 'show', 'visible', 'password'],
  filter: ['refine', 'sort', 'funnel'], heart: ['like', 'love', 'favorite', 'wishlist'], home: ['house', 'dashboard', 'main'], info: ['help', 'details', 'about'], link: ['url', 'chain', 'attach'],
  lock: ['secure', 'password', 'private', 'security'], unlock: ['open', 'access'], money: ['cash', 'finance', 'payment', 'revenue'], payment: ['card', 'credit', 'billing', 'checkout'], wallet: ['payment', 'money', 'balance'],
  phone: ['call', 'contact', 'mobile'], play: ['video', 'start', 'media'], pause: ['media', 'stop'], search: ['find', 'magnifier', 'lookup'], setting: ['gear', 'cog', 'preferences', 'config'],
  share: ['send', 'social'], shield: ['security', 'protect', 'safe', 'verified'], star: ['rating', 'favorite', 'review'], thumbs: ['like', 'vote', 'feedback'], trash: ['delete', 'remove', 'bin'], delete: ['trash', 'remove', 'bin'],
  user: ['person', 'profile', 'account', 'avatar'], users: ['people', 'team', 'group'], people: ['users', 'team'], video: ['media', 'film', 'camera'], volume: ['sound', 'audio', 'speaker'], warning: ['alert', 'danger', 'caution'],
  graph: ['chart', 'analytics', 'stats'], chart: ['graph', 'analytics', 'stats', 'report'], sun: ['light', 'theme', 'day'], moon: ['dark', 'theme', 'night'], logout: ['signout', 'exit'], refresh: ['reload', 'sync', 'retry'],
  location: ['map', 'pin', 'place', 'address'], map: ['location', 'place'], globe: ['world', 'language', 'web'], tag: ['label', 'price', 'category'], store: ['shop', 'market'], image: ['photo', 'picture'], camera: ['photo'],
};

/** What a token or token group is for. Keys are `group` or `group.name`. */
export const tokenUsage: Record<string, string> = {
  spacing: 'padding, margin and gap', 'spacing.xs': 'tight gap between an icon and its text', 'spacing.sm': 'compact gap or padding inside small controls', 'spacing.md': 'default gap between related items', 'spacing.lg': 'padding inside cards and gap between fields', 'spacing.xl': 'gap between cards, page padding on tablets', 'spacing.2xl': 'gap between page sections', 'spacing.3xl': 'large separation between sections, hero padding',
  radii: 'border-radius, rounded corners', 'radii.sm': 'subtle rounding for tags and small elements', 'radii.md': 'inputs and small cards', 'radii.lg': 'cards and panels', 'radii.xl': 'modals and large surfaces', 'radii.full': 'pills, badges, avatars, circles',
  shadows: 'box-shadow, elevation', 'shadows.xs': 'barely raised', 'shadows.sm': 'resting card', 'shadows.md': 'hovered card, dropdown menu', 'shadows.lg': 'popover', 'shadows.xl': 'modal dialog', 'shadows.2xl': 'highest elevation',
  'typography.fontFamily': 'font family', 'typography.fontSize': 'text size', 'typography.fontSize.xs': 'captions and badges', 'typography.fontSize.sm': 'helper text and labels', 'typography.fontSize.md': 'body text', 'typography.fontSize.lg': 'emphasised body text', 'typography.fontSize.xl': 'card title', 'typography.fontSize.2xl': 'section heading', 'typography.fontSize.3xl': 'page title', 'typography.fontSize.4xl': 'hero title, large metric',
  'typography.fontWeight': 'font weight, bold text', 'typography.lineHeight': 'line height', 'typography.letterSpacing': 'letter spacing',
  media: 'media query for responsive styles', 'media.up': 'styles from a breakpoint upwards', 'media.down': 'styles below a breakpoint', 'media.between': 'styles between two breakpoints',
  breakpoints: 'responsive breakpoint in pixels, use through media.up / media.down', zIndex: 'z-index, stacking order', 'motion.duration': 'transition and animation duration', 'motion.easing': 'transition timing function',
  lightTheme: 'light mode value', darkTheme: 'dark mode value', themeVars: 'semantic color that follows light and dark mode',
  'themeVars.background': 'page background', 'themeVars.surface': 'card, panel and modal background', 'themeVars.surfaceMuted': 'subtle background, hovered row, table header', 'themeVars.surfaceInverse': 'inverted background, tooltip',
  'themeVars.textPrimary': 'main text', 'themeVars.textSecondary': 'muted text, captions, helper text', 'themeVars.textDisabled': 'disabled text', 'themeVars.textInverse': 'text on an inverted background',
  'themeVars.border': 'border and divider', 'themeVars.borderStrong': 'emphasised border, input outline', 'themeVars.primary': 'brand accent, links, primary action', 'themeVars.primaryHover': 'hovered primary action', 'themeVars.primaryActive': 'pressed primary action', 'themeVars.onPrimary': 'text or icon on a primary background',
  'themeVars.danger': 'error, destructive action, delete, invalid', 'themeVars.success': 'success, positive change, confirmation', 'themeVars.warning': 'warning, caution, attention', 'themeVars.info': 'informational message', 'themeVars.focusRing': 'keyboard focus outline', 'themeVars.overlay': 'backdrop behind a modal',
};
