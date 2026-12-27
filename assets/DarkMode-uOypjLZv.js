import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as c,C as n,a as d}from"./blocks-xFL6qVdi.js";import{D as h,a as i,S as l}from"./DarkMode.stories-CAEsEr13.js";import{useMDXComponents as t}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./Accordion-BLaM9zm0.js";import"./index-Chjan2kp.js";import"./ChevronDown-DWyiOgmh.js";import"./index-CGl1pFpH.js";import"./Button-B9Udg181.js";import"./Spinner-DAH142iG.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./index-D4D1vEFs.js";import"./index-fT-IrcRA.js";import"./Checkbox-NYNqyWaD.js";import"./index-CirOuCd8.js";import"./Check-D7Mz3_Zg.js";import"./index-DBLFB2s-.js";import"./DatePicker-Bu6QGHfx.js";import"./Dropdown-BIh761ja.js";import"./Search-D_9iLdzu.js";import"./Link-NeN-6hSo.js";import"./Selectbox-YU_ZB-5l.js";import"./index-6uYignfs.js";import"./Input-27LiMGMG.js";import"./SvgIcon-BF3no7jA.js";import"./index-qwDH6Mzp.js";import"./Modal-CHyS_xkn.js";import"./index-CaasljSv.js";import"./Pagination-BvPCZwMX.js";import"./ChevronRight-CKQ_MS98.js";import"./index-VDASIzmy.js";import"./RadioGroup-BcNHTbwQ.js";import"./RootComponent-B5Q4gHMd.js";import"./index-BF5Ucw2C.js";import"./Shimmer-i77cJvTf.js";import"./Switch-GEzsD7eC.js";import"./index-UsWq3Kxx.js";import"./useControlledState-Z9cU-m4-.js";import"./SortVertical-B83oDgbD.js";import"./index-C5kAnb-3.js";import"./Toast-BHnDr1Ap.js";import"./Close-B3_f1DrX.js";import"./WarningTriangleFilled-E7kFNWL7.js";import"./index-Cpytv7Yt.js";import"./index-CD09Twvm.js";import"./useDisclosure-DKkNi6rw.js";import"./themes-CWwJna3A.js";function s(r){const o={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",ul:"ul",...t(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Foundation/Dark Mode",of:h}),`
`,e.jsx(o.h1,{id:"dark-mode",children:"Dark Mode"}),`
`,e.jsxs(o.p,{children:["One boolean, ",e.jsx(o.code,{children:"isDark"}),", switches every component between light and dark."]}),`
`,e.jsx(n,{of:i}),`
`,e.jsx(d,{of:i}),`
`,e.jsx(o.h2,{id:"whole-app",children:"Whole app"}),`
`,e.jsxs(o.p,{children:["Set ",e.jsx(o.code,{children:"isDark"})," on ",e.jsx(o.code,{children:"RootComponent"}),":"]}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-jsx",children:`const [isDark, setIsDark] = useState(false);

<RootComponent isDark={isDark}>
  <Switch checked={isDark} onChange={setIsDark} label='Dark mode' />
  <Page />
</RootComponent>;
`})}),`
`,e.jsxs(o.p,{children:["Use ",e.jsx(o.code,{children:"ThemeProvider"})," instead to follow the operating system, or to change the colors themselves. It takes the same ",e.jsx(o.code,{children:"isDark"})," prop."]}),`
`,e.jsx(o.h2,{id:"one-component",children:"One component"}),`
`,e.jsxs(o.p,{children:["Components with colors of their own to switch also take ",e.jsx(o.code,{children:"isDark"}),", which overrides the app: ",e.jsx(o.code,{children:"Accordion"}),", ",e.jsx(o.code,{children:"Carousel"}),", ",e.jsx(o.code,{children:"DatePicker"}),", ",e.jsx(o.code,{children:"Dropdown"}),", ",e.jsx(o.code,{children:"Input"}),", ",e.jsx(o.code,{children:"Modal"}),", ",e.jsx(o.code,{children:"OtpInput"}),", ",e.jsx(o.code,{children:"Selectbox"}),", ",e.jsx(o.code,{children:"Shimmer"}),", ",e.jsx(o.code,{children:"Sidebar"}),", ",e.jsx(o.code,{children:"Switch"}),", ",e.jsx(o.code,{children:"Table"}),", ",e.jsx(o.code,{children:"Tabs"}),", ",e.jsx(o.code,{children:"Textarea"}),", ",e.jsx(o.code,{children:"Timer"}),", ",e.jsx(o.code,{children:"Toast"})," and ",e.jsx(o.code,{children:"Tooltip"}),"."]}),`
`,e.jsxs(o.p,{children:["The rest, such as ",e.jsx(o.code,{children:"Button"}),", ",e.jsx(o.code,{children:"Checkbox"}),", ",e.jsx(o.code,{children:"Link"}),", ",e.jsx(o.code,{children:"Form"})," and text, have no background. They have no ",e.jsx(o.code,{children:"isDark"})," prop and follow whatever they sit in."]}),`
`,e.jsx(n,{of:l}),`
`,e.jsx(o.h2,{id:"which-value-wins",children:"Which value wins"}),`
`,e.jsxs(o.ol,{children:[`
`,e.jsxs(o.li,{children:["The component's own ",e.jsx(o.code,{children:"isDark"}),", if it takes one"]}),`
`,e.jsxs(o.li,{children:["The component around it, such as a ",e.jsx(o.code,{children:"Modal"})," or ",e.jsx(o.code,{children:"Table"})]}),`
`,e.jsxs(o.li,{children:[e.jsx(o.code,{children:"RootComponent"}),", then ",e.jsx(o.code,{children:"ThemeProvider"})]}),`
`,e.jsx(o.li,{children:"Light"}),`
`]}),`
`,e.jsx(o.h2,{id:"your-own-components",children:"Your own components"}),`
`,e.jsxs(o.p,{children:["Style them with ",e.jsx(o.code,{children:"themeVars"}),". They follow the nearest ",e.jsx(o.code,{children:"isDark"}),"."]}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-jsx",children:`import { themeVars } from 'meticulous-ui/tokens';

const Card = styled.div\`
  background: \${themeVars.surface};
  color: \${themeVars.textPrimary};
\`;
`})}),`
`,e.jsx(o.h2,{id:"notes",children:"Notes"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsxs(o.li,{children:["Colors you pass yourself, such as ",e.jsx(o.code,{children:"textColor"})," or ",e.jsx(o.code,{children:"itemBackground"}),", are used as given in both modes"]}),`
`,e.jsxs(o.li,{children:["The label of ",e.jsx(o.code,{children:"Input"})," and ",e.jsx(o.code,{children:"Textarea"})," sits on ",e.jsx(o.code,{children:"outerBackground"}),", which defaults to ",e.jsx(o.code,{children:"themeVars.surface"}),". Set it to ",e.jsx(o.code,{children:"themeVars.background"})," for a field placed directly on the page"]}),`
`,e.jsxs(o.li,{children:["For a dark area on a light page, wrap it in a component that takes ",e.jsx(o.code,{children:"isDark"}),". A plain dark ",e.jsx(o.code,{children:"div"})," does not switch what is inside it"]}),`
`]})]})}function he(r={}){const{wrapper:o}={...t(),...r.components};return o?e.jsx(o,{...r,children:e.jsx(s,{...r})}):s(r)}export{he as default};
