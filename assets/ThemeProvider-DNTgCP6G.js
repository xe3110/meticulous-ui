import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as i,C as t}from"./blocks-xFL6qVdi.js";import{T as d,D as c,a as m,C as h}from"./ThemeProvider.stories-C8Z_CrEW.js";import{useMDXComponents as s}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./index-Chjan2kp.js";import"./useControlledState-Z9cU-m4-.js";import"./index-CGl1pFpH.js";import"./Button-B9Udg181.js";import"./Spinner-DAH142iG.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./index-D4D1vEFs.js";import"./index-6uYignfs.js";import"./Input-27LiMGMG.js";import"./SvgIcon-BF3no7jA.js";import"./index-qwDH6Mzp.js";import"./Modal-CHyS_xkn.js";import"./useDisclosure-DKkNi6rw.js";import"./index-UsWq3Kxx.js";import"./ChevronDown-DWyiOgmh.js";import"./SortVertical-B83oDgbD.js";import"./index-BF5Ucw2C.js";import"./Shimmer-i77cJvTf.js";import"./index-C5kAnb-3.js";function n(r){const o={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...s(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Foundation/ThemeProvider",of:d}),`
`,e.jsx(o.h1,{id:"themeprovider",children:"ThemeProvider"}),`
`,e.jsxs(o.p,{children:["Defines the semantic color tokens as CSS custom properties on ",e.jsx(o.code,{children:":root"}),". Render one, near the root of the app. Import from ",e.jsx(o.code,{children:"meticulous-ui/components/ThemeProvider"}),"."]}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-jsx",children:`import ThemeProvider, { useTheme } from 'meticulous-ui/components/ThemeProvider';
import { themeVars } from 'meticulous-ui/tokens';

const Card = styled.div\`
  background: \${themeVars.surface};
  color: \${themeVars.textPrimary};
\`;
`})}),`
`,e.jsxs(o.p,{children:["It also paints the page background and text color, and every component follows its mode. Components with a ",e.jsx(o.code,{children:"theme"})," keep that palette; ",e.jsx(o.code,{children:"Button"}),", ",e.jsx(o.code,{children:"Input"})," and ",e.jsx(o.code,{children:"Tabs"})," use the theme's ",e.jsx(o.code,{children:"primary"})," color without one."]}),`
`,e.jsx(o.h2,{id:"modes",children:"Modes"}),`
`,e.jsxs(o.p,{children:["Pass ",e.jsx(o.code,{children:"isDark"})," to control the mode with a boolean:"]}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-jsx",children:`const [isDark, setIsDark] = useState(false);

<ThemeProvider isDark={isDark}>
  <Switch checked={isDark} onChange={setIsDark} label='Dark mode' />
  <Page />
</ThemeProvider>;
`})}),`
`,e.jsxs(o.p,{children:["Leave it out to let the provider manage the mode. ",e.jsx(o.code,{children:"defaultMode"})," is ",e.jsx(o.code,{children:"'light'"}),", ",e.jsx(o.code,{children:"'dark'"})," or ",e.jsx(o.code,{children:"'system'"})," (the default), which follows the operating system."]}),`
`,e.jsxs(o.p,{children:[e.jsx(o.code,{children:"useTheme()"})," returns ",e.jsx(o.code,{children:"isDark"}),", ",e.jsx(o.code,{children:"toggleMode"}),", ",e.jsx(o.code,{children:"mode"}),", ",e.jsx(o.code,{children:"setMode"}),", ",e.jsx(o.code,{children:"resolvedMode"})," and ",e.jsx(o.code,{children:"theme"}),", for your own components."]}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(o.h2,{id:"custom-tokens",children:"Custom Tokens"}),`
`,e.jsxs(o.p,{children:["Override individual tokens with the ",e.jsx(o.code,{children:"light"})," and ",e.jsx(o.code,{children:"dark"})," props."]}),`
`,e.jsx(t,{of:h})]})}function B(r={}){const{wrapper:o}={...s(),...r.components};return o?e.jsx(o,{...r,children:e.jsx(n,{...r})}):n(r)}export{B as default};
