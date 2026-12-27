import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as t,C as d}from"./blocks-xFL6qVdi.js";import{M as o,D as r,N as c,a as h,C as a,F as x,b as j,O as m,c as p,S as u,d as f,e as b}from"./Modal.stories-CuDBaF2c.js";import{useMDXComponents as s}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./Modal-CHyS_xkn.js";import"./index-Chjan2kp.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./Button-B9Udg181.js";import"./Spinner-DAH142iG.js";import"./index-D4D1vEFs.js";import"./themes-CWwJna3A.js";function l(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...s(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Atoms/Modal",of:o}),`
`,e.jsx(n.h1,{id:"modal",children:"Modal"}),`
`,e.jsxs(n.p,{children:["A Modal renders in a portal over the page. It can be imported as ",e.jsx(n.code,{children:"meticulous-ui/components/Modal"}),"."]}),`
`,e.jsxs(n.p,{children:["Supports an optional title (string or React element), body content, footer, keyboard dismissal (",e.jsx(n.code,{children:"Esc"}),"), overlay click to close, animated open/close transitions, and a mobile bottom-sheet mode."]}),`
`,e.jsx(n.h2,{id:"default",children:"Default"}),`
`,e.jsx(d,{of:r}),`
`,e.jsx(n.h2,{id:"no-title",children:"No Title"}),`
`,e.jsx(d,{of:c}),`
`,e.jsx(n.h2,{id:"no-footer",children:"No Footer"}),`
`,e.jsx(d,{of:h}),`
`,e.jsx(n.h2,{id:"custom-title-component",children:"Custom Title Component"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"title"})," prop accepts any React element. Strings are wrapped in the default heading style; elements are rendered as-is inside an ",e.jsx(n.code,{children:"aria-labelledby"})," target, so screen readers still announce the dialog title correctly."]}),`
`,e.jsx(d,{of:a}),`
`,e.jsx(n.h2,{id:"footer-alignment",children:"Footer Alignment"}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(n.h2,{id:"custom-width",children:"Custom Width"}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(n.h2,{id:"overlay-click-disabled",children:"Overlay Click Disabled"}),`
`,e.jsx(d,{of:m}),`
`,e.jsx(n.h2,{id:"confirm-delete",children:"Confirm Delete"}),`
`,e.jsxs(n.p,{children:["A common pattern — destructive action confirmation with ",e.jsx(n.code,{children:"closeOnOverlayClick={false}"})," to prevent accidental dismissal."]}),`
`,e.jsx(d,{of:p}),`
`,e.jsx(n.h2,{id:"scrollable-content",children:"Scrollable Content"}),`
`,e.jsxs(n.p,{children:["When body content exceeds the modal's max height (",e.jsx(n.code,{children:"90vh"}),"), the body scrolls independently while the header and footer remain pinned."]}),`
`,e.jsx(d,{of:u}),`
`,e.jsx(n.h2,{id:"full-on-mobile",children:"Full On Mobile"}),`
`,e.jsxs(n.p,{children:["When ",e.jsx(n.code,{children:"isFullOnMobile"})," is set, the modal fills the screen width on viewports ≤ 640 px and slides up from the bottom with a spring animation. Closing reverses the animation before unmounting. On desktop it behaves as a normal centered modal."]}),`
`,e.jsx(d,{of:f}),`
`,e.jsx(n.h2,{id:"dark",children:"Dark"}),`
`,e.jsx(n.p,{children:"Components inside a dark modal are dark too."}),`
`,e.jsx(d,{of:b}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isOpen"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Controls whether the modal is rendered"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"onClose"})}),e.jsx("td",{children:e.jsx("code",{children:"() => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Called when the modal requests to close (Esc, overlay click, or close button)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"title"})}),e.jsx("td",{children:e.jsx("code",{children:"string | ReactNode"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(n.p,{children:[`Optional header title. Strings are wrapped in the default heading style; React elements are
rendered as-is. Either way the element receives the `,e.jsx("code",{children:"aria-labelledby"}),` id so
screen readers announce the dialog name correctly.`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"children"})}),e.jsx("td",{children:e.jsx("code",{children:"ReactNode"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Body content of the modal"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"footer"})}),e.jsx("td",{children:e.jsx("code",{children:"ReactNode"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Optional footer content (typically action buttons)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"footerAlign"})}),e.jsx("td",{children:e.jsx("code",{children:"'left' | 'center' | 'right'"})}),e.jsx("td",{children:e.jsx("code",{children:"'right'"})}),e.jsx("td",{children:"Horizontal alignment of footer content"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"width"})}),e.jsx("td",{children:e.jsx("code",{children:"string"})}),e.jsx("td",{children:e.jsx("code",{children:"'32rem'"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Any valid CSS width value for the modal panel (e.g. ",e.jsx("code",{children:"'56rem'"}),")"]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"closeOnOverlayClick"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"true"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Whether clicking the backdrop calls ",e.jsx("code",{children:"onClose"})]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"showCloseButton"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"true"})}),e.jsx("td",{children:"Whether the ✕ close button is shown in the header"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isFullOnMobile"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"false"})}),e.jsx("td",{children:e.jsx(n.p,{children:`On viewports ≤ 640 px the modal fills the screen width and slides up from the bottom with a
spring animation. Closing slides it back down before unmounting. Desktop behaviour is
unchanged.`})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"theme"})}),e.jsx("td",{children:e.jsx("code",{children:"string | object"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Accent for the header line and close button focus ring"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isDark"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:"inherited"}),e.jsx("td",{children:e.jsx(n.p,{children:`Dark colors when true, light when false. Follows the surrounding component or ThemeProvider
when not set`})})]})]})]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'role="dialog"'})," and ",e.jsx(n.code,{children:'aria-modal="true"'})," are on the modal container (not the backdrop), so screen readers correctly announce it as a dialog and hide background content"]}),`
`,e.jsxs(n.li,{children:["When a ",e.jsx(n.code,{children:"title"})," is provided the dialog is labelled via ",e.jsx(n.code,{children:"aria-labelledby"}),", which works for both string and React element titles"]}),`
`,e.jsx(n.li,{children:"Focus moves to the first focusable element inside the modal on open, and is trapped there — Tab and Shift+Tab cycle only within the modal"}),`
`,e.jsx(n.li,{children:"On close, focus is restored to the element that originally triggered the modal"}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Esc"})," always calls ",e.jsx(n.code,{children:"onClose"})," while the modal is open"]}),`
`,e.jsxs(n.li,{children:["Body scroll is locked (",e.jsx(n.code,{children:"overflow: hidden"}),") while open and restored on close"]}),`
`,e.jsxs(n.li,{children:["The ✕ button has ",e.jsx(n.code,{children:'aria-label="Close modal"'})," and the SVG icon carries ",e.jsx(n.code,{children:'aria-hidden="true"'})]}),`
`]})]})}function E(i={}){const{wrapper:n}={...s(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(l,{...i})}):l(i)}export{E as default};
