import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as t,C as o,a as c}from"./blocks-xFL6qVdi.js";import{P as l,D as s}from"./PageLoader.stories-CZsgMuqB.js";import{useMDXComponents as d}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./themes-CWwJna3A.js";function i(r){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Atoms/PageLoader",of:l}),`
`,e.jsx(n.h1,{id:"pageloader",children:"PageLoader"}),`
`,e.jsxs(n.p,{children:["A full-page loading indicator used to block the UI while async operations are in progress. Can be imported as ",e.jsx(n.code,{children:"meticulous-ui/components/PageLoader"}),"."]}),`
`,e.jsx(n.h2,{id:"default",children:"Default"}),`
`,e.jsx(o,{of:s}),`
`,e.jsx(c,{of:s}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"theme"})}),e.jsx("td",{children:e.jsx("code",{children:"string | object"})}),e.jsx("td",{children:e.jsx("code",{children:"'blue'"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Color theme for the loader. Picks the ",e.jsx("code",{children:"m500"})," shade of the selected palette."]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"color"})}),e.jsx("td",{children:e.jsx("code",{children:"string"})}),e.jsx("td",{children:e.jsx("code",{children:"undefined"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Custom CSS color value. Overrides ",e.jsx("code",{children:"theme"})," when provided."]})})]})]})]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Should be rendered with ",e.jsx(n.code,{children:'role="status"'})," and ",e.jsx(n.code,{children:'aria-label="Loading"'})," so screen readers announce the loading state"]}),`
`,e.jsx(n.li,{children:"The consuming page should ensure interactive elements are inert or hidden behind the loader while it is visible"}),`
`,e.jsxs(n.li,{children:["The animation should respect ",e.jsx(n.code,{children:"prefers-reduced-motion: reduce"})]}),`
`]})]})}function D(r={}){const{wrapper:n}={...d(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}export{D as default};
