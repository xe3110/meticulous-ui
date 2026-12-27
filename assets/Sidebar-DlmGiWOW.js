import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as o,C as d,a as c}from"./blocks-xFL6qVdi.js";import{S as l,L as h,D as a,a as x,b as j,T as m,c as p,d as i}from"./Sidebar.stories-tu3f-4B2.js";import{useMDXComponents as r}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./Sidebar-DO42m_xX.js";import"./index-DhQtspSP.js";import"./getPalette-vIhtmEoo.js";import"./themes-CWwJna3A.js";function t(s){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Navigation/Sidebar",of:l}),`
`,e.jsx(n.h1,{id:"sidebar",children:"Sidebar"}),`
`,e.jsxs(n.p,{children:["A minimal sidebar navigation component. Supports palette themes, light and dark modes, collapsible icon-only mode, nested nav sections with badges, and pinned bottom actions. Can be imported as ",e.jsx(n.code,{children:"meticulous-ui/components/Sidebar"}),"."]}),`
`,e.jsx(n.h2,{id:"light--expanded",children:"Light – Expanded"}),`
`,e.jsx(d,{of:h}),`
`,e.jsx(n.h2,{id:"dark--expanded",children:"Dark – Expanded"}),`
`,e.jsx(d,{of:a}),`
`,e.jsx(n.h2,{id:"light--collapsed",children:"Light – Collapsed"}),`
`,e.jsxs(n.p,{children:["Icon-only mode. Pass ",e.jsx(n.code,{children:"collapsed={true}"})," to render a narrow sidebar showing only icons."]}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(n.h2,{id:"dark--collapsed",children:"Dark – Collapsed"}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(n.h2,{id:"themes",children:"Themes"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"theme"})," takes the same palettes as every other component. It colors the active item, badges and dividers, and works in both modes."]}),`
`,e.jsx(d,{of:m}),`
`,e.jsx(d,{of:p}),`
`,e.jsx(n.h2,{id:"interactive-toggle-mode--collapse",children:"Interactive (toggle mode + collapse)"}),`
`,e.jsx(d,{of:i}),`
`,e.jsx(c,{of:i}),`
`,e.jsxs(n.h2,{id:"migrating-from-themedark",children:["Migrating from ",e.jsx(n.code,{children:"theme='dark'"})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"theme"})," used to be ",e.jsx(n.code,{children:"'light'"})," or ",e.jsx(n.code,{children:"'dark'"}),". Those values still work, but use ",e.jsx(n.code,{children:"isDark"})," instead."]}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"logo"})}),e.jsx("td",{children:e.jsx("code",{children:"ReactNode"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Logo rendered at the top of the sidebar"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"storeName"})}),e.jsx("td",{children:e.jsx("code",{children:"string"})}),e.jsx("td",{children:e.jsx("code",{children:"'Untitled UI'"})}),e.jsx("td",{children:"Primary store or app name shown next to the logo"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"storeUrl"})}),e.jsx("td",{children:e.jsx("code",{children:"string"})}),e.jsx("td",{children:e.jsx("code",{children:"'store.untitleui.com'"})}),e.jsx("td",{children:"Secondary line shown below the store name"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"onSwitchStore"})}),e.jsx("td",{children:e.jsx("code",{children:"() => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsx(n.p,{children:'Called when the "Switch stores" row is clicked. Row is hidden when this prop is omitted.'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"navItems"})}),e.jsx("td",{children:e.jsx("code",{children:"NavItem[]"})}),e.jsx("td",{children:e.jsx("code",{children:"[]"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Ordered list of navigation items. See ",e.jsx("strong",{children:"NavItem"})," shape below."]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"activeId"})}),e.jsx("td",{children:e.jsx("code",{children:"string"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(n.p,{children:["The ",e.jsx("code",{children:"id"}),` of the currently active nav item (or child item). Controls highlight
state.`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"onNavChange"})}),e.jsx("td",{children:e.jsx("code",{children:"(id: string) => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(n.p,{children:["Called with the item's ",e.jsx("code",{children:"id"})," whenever a nav item or child item is clicked"]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"bottomItems"})}),e.jsx("td",{children:e.jsx("code",{children:"BottomItem[]"})}),e.jsx("td",{children:e.jsx("code",{children:"[]"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Icon actions pinned to the bottom of the sidebar. See ",e.jsx("strong",{children:"BottomItem"}),` shape
below.`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"collapsed"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"false"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["When ",e.jsx("code",{children:"true"}),`, renders a narrow (68 px) icon-only sidebar. Labels, store info, and
sub-items are hidden.`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"onCollapseToggle"})}),e.jsx("td",{children:e.jsx("code",{children:"() => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(n.p,{children:["Called when the chevron button in the header is clicked. Wire this to toggle"," ",`
`,e.jsx("code",{children:"collapsed"}),"."]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"theme"})}),e.jsx("td",{children:e.jsx("code",{children:"string | object"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsx(n.p,{children:`Accent for active items, badges and dividers: a palette name or palette object. Neutral grey
when omitted`})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isDark"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:"inherited"}),e.jsx("td",{children:e.jsx(n.p,{children:`Dark colors when true, light when false. Follows the surrounding component or ThemeProvider
when not set`})})]})]})]}),`
`,e.jsx(n.h2,{id:"navitem-shape",children:"NavItem shape"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`{
  id: string;
  label: string;
  icon: ReactNode;
  badge?: number;           // numeric badge shown on the right
  onAdd?: () => void;       // renders a + button; called on click
  children?: {              // collapsible sub-items
    id: string;
    label: string;
    badge?: number;
  }[];
}
`})}),`
`,e.jsx(n.h2,{id:"bottomitem-shape",children:"BottomItem shape"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`{
  id: string;
  label?: string;   // shown in expanded mode
  icon: ReactNode;
  onClick?: () => void;
}
`})}),`
`,e.jsx(n.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`import Sidebar from 'meticulous-ui/components/Sidebar';

const NAV_ITEMS = [
  { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon /> },
  {
    id: 'posts',
    label: 'Posts',
    icon: <PostsIcon />,
    onAdd: handleAddPost,
    children: [
      { id: 'drafts', label: 'Drafts', badge: 10 },
      { id: 'published', label: 'Published', badge: 28 },
    ],
  },
];

const BOTTOM_ITEMS = [
  { id: 'settings', label: 'Settings', icon: <SettingsIcon />, onClick: openSettings },
];

function App() {
  const [active, setActive] = useState('analytics');
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sidebar
      logo={<Logo />}
      storeName='Acme Corp'
      storeUrl='acme.store.com'
      onSwitchStore={handleSwitch}
      navItems={NAV_ITEMS}
      activeId={active}
      onNavChange={setActive}
      bottomItems={BOTTOM_ITEMS}
      collapsed={collapsed}
      onCollapseToggle={() => setCollapsed((c) => !c)}
      theme='light'
    />
  );
}
`})})]})}function y(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{y as default};
