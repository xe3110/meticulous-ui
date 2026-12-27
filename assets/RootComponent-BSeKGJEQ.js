import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as i,C as t}from"./blocks-xFL6qVdi.js";import{R as d,D as c,a as l}from"./RootComponent.stories-giXhkZEH.js";import{useMDXComponents as s}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./RootComponent-B5Q4gHMd.js";import"./index-Chjan2kp.js";import"./Button-B9Udg181.js";import"./Spinner-DAH142iG.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./index-D4D1vEFs.js";import"./index-CD09Twvm.js";import"./index-CirOuCd8.js";import"./themes-CWwJna3A.js";function r(n){const o={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Foundation/RootComponent",of:d}),`
`,e.jsx(o.h1,{id:"rootcomponent",children:"RootComponent"}),`
`,e.jsxs(o.p,{children:[e.jsx(o.code,{children:"RootComponent"})," is the required wrapper for any app or subtree that uses meticulous-ui. It sets ",e.jsx(o.code,{children:"font-size: 62.5%"})," on its container so that ",e.jsx(o.code,{children:"1rem = 10px"}),", which is the sizing baseline all meticulous-ui components are built on."]}),`
`,e.jsxs(o.p,{children:["Wrap your entire app — or at minimum the subtree where meticulous-ui components appear — with ",e.jsx(o.code,{children:"RootComponent"})," once, at the top level."]}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-jsx",children:`import RootComponent from 'meticulous-ui/components/RootComponent';

const App = () => <RootComponent>{/* rest of your app */}</RootComponent>;
`})}),`
`,e.jsx(o.h2,{id:"default",children:"Default"}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(o.h2,{id:"dark",children:"Dark"}),`
`,e.jsxs(o.p,{children:["Set ",e.jsx(o.code,{children:"isDark"})," on the ",e.jsx(o.code,{children:"RootComponent"})," at the top of the app to switch the page background and every component inside."]}),`
`,e.jsx(t,{of:l}),`
`,e.jsx(o.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"children"})}),e.jsx("td",{children:e.jsx("code",{children:"ReactNode"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Content to render inside the wrapper"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"...rest"})}),e.jsx("td",{children:e.jsx("code",{children:"HTMLAttributes<div>"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(o.p,{children:["Any additional props (",e.jsx("code",{children:"className"}),", ",e.jsx("code",{children:"style"}),", ",e.jsx("code",{children:"id"}),`, etc.) are
spread onto the underlying `,e.jsx("code",{children:"<div>"})]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isDark"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:"inherited"}),e.jsx("td",{children:e.jsx(o.p,{children:`Dark colors when true, light when false. Follows the surrounding component or ThemeProvider
when not set`})})]})]})]}),`
`,e.jsx(o.h2,{id:"notes",children:"Notes"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsxs(o.li,{children:["Place ",e.jsx(o.code,{children:"RootComponent"})," ",e.jsx(o.strong,{children:"once"})," at the top of your component tree, not around individual components."]}),`
`,e.jsxs(o.li,{children:["If your host app already sets ",e.jsx(o.code,{children:"font-size: 62.5%"})," on ",e.jsx(o.code,{children:"html"})," or ",e.jsx(o.code,{children:"body"}),", you can omit ",e.jsx(o.code,{children:"RootComponent"})," — but wrapping a subtree is harmless."]}),`
`,e.jsxs(o.li,{children:["The underlying element is a plain ",e.jsx(o.code,{children:"<div>"}),", so layout props like ",e.jsx(o.code,{children:"style"})," or ",e.jsx(o.code,{children:"className"})," can be passed through to control its box behaviour."]}),`
`]})]})}function N(n={}){const{wrapper:o}={...s(),...n.components};return o?e.jsx(o,{...n,children:e.jsx(r,{...n})}):r(n)}export{N as default};
