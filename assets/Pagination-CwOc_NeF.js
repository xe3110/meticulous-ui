import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as l,C as s,a as c}from"./blocks-xFL6qVdi.js";import{P as o,D as d,M as a,a as h,S as x,b as j}from"./Pagination.stories-CG6YBTG-.js";import{useMDXComponents as t}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./index-CaasljSv.js";import"./Pagination-BvPCZwMX.js";import"./ChevronRight-CKQ_MS98.js";import"./index-D4D1vEFs.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./themes-CWwJna3A.js";function r(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Organisms/Pagination",of:o}),`
`,e.jsx(n.h1,{id:"pagination",children:"Pagination"}),`
`,e.jsxs(n.p,{children:["A page-navigation control for moving between numbered pages. Can be imported as ",e.jsx(n.code,{children:"meticulous-ui/components/Pagination"}),"."]}),`
`,e.jsx(n.h2,{id:"default",children:"Default"}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(c,{of:d}),`
`,e.jsx(n.h2,{id:"many-pages",children:"Many Pages"}),`
`,e.jsx(s,{of:a}),`
`,e.jsx(n.h2,{id:"different-colors",children:"Different Colors"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.h2,{id:"sizes",children:"Sizes"}),`
`,e.jsx(s,{of:x}),`
`,e.jsx(n.h2,{id:"disabled",children:"Disabled"}),`
`,e.jsx(s,{of:j}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"totalPages"})}),e.jsx("td",{children:e.jsx("code",{children:"number"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Total number of pages"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"pageNumber"})}),e.jsx("td",{children:e.jsx("code",{children:"number"})}),e.jsx("td",{children:e.jsx("code",{children:"1"})}),e.jsx("td",{children:"Currently active page (1-based)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"setPageNumber"})}),e.jsx("td",{children:e.jsx("code",{children:"(page: number) => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Called when the user navigates to a new page"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"theme"})}),e.jsx("td",{children:e.jsx("code",{children:"string | object"})}),e.jsx("td",{children:e.jsx("code",{children:"'lime'"})}),e.jsx("td",{children:"Color theme for the active page button"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"size"})}),e.jsx("td",{children:e.jsx("code",{children:"'small' | 'medium' | 'large'"})}),e.jsx("td",{children:e.jsx("code",{children:"'medium'"})}),e.jsx("td",{children:"Controls button sizes"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isDisabled"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"false"})}),e.jsx("td",{children:"Disables all navigation"})]})]})]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The pagination component renders inside a ",e.jsx(n.code,{children:"<nav>"})," element with ",e.jsx(n.code,{children:'aria-label="Pagination"'})," so screen readers identify it as a navigation landmark"]}),`
`,e.jsxs(n.li,{children:["Each page button is a native ",e.jsx(n.code,{children:"<button>"})," element; the active page button has ",e.jsx(n.code,{children:'aria-current="page"'})]}),`
`,e.jsxs(n.li,{children:["Previous / next arrow buttons have descriptive ",e.jsx(n.code,{children:"aria-label"})," attributes"]}),`
`,e.jsxs(n.li,{children:["When ",e.jsx(n.code,{children:"isDisabled"})," is true, all buttons receive the native ",e.jsx(n.code,{children:"disabled"})," attribute"]}),`
`]})]})}function T(i={}){const{wrapper:n}={...t(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{T as default};
