import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as t,C as d,a as c}from"./blocks-xFL6qVdi.js";import{D as o,a as s,R as h,T as a,P as x,b as j,M as m,N as p,c as u,S as g,d as f}from"./DatePicker.stories-DeTX9BX0.js";import{useMDXComponents as l}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./DatePicker-Bu6QGHfx.js";import"./index-Chjan2kp.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./index-CD09Twvm.js";import"./index-CirOuCd8.js";import"./themes-CWwJna3A.js";function r(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...l(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Molecules/DatePicker",of:o}),`
`,e.jsx(n.h1,{id:"datepicker",children:"DatePicker"}),`
`,e.jsxs(n.p,{children:["A calendar picker supporting both single-date and date-range selection. Can be imported as ",e.jsx(n.code,{children:"meticulous-ui/components/DatePicker"}),"."]}),`
`,e.jsx(n.p,{children:"Includes an inline month/year navigator, a hover-preview range band, and an optional footer with Clear / Apply actions."}),`
`,e.jsx(n.h2,{id:"default",children:"Default"}),`
`,e.jsx(d,{of:s}),`
`,e.jsx(c,{of:s}),`
`,e.jsx(n.h2,{id:"range-selection",children:"Range Selection"}),`
`,e.jsx(n.p,{children:"Click a start date then hover and click an end date. The band fills in live as you move the cursor."}),`
`,e.jsx(d,{of:h}),`
`,e.jsx(n.h2,{id:"themes",children:"Themes"}),`
`,e.jsx(d,{of:a}),`
`,e.jsx(n.h2,{id:"pre-selected-date",children:"Pre-selected Date"}),`
`,e.jsxs(n.p,{children:["Pass ",e.jsx(n.code,{children:"value"})," to open the picker with a date already highlighted."]}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(n.h2,{id:"pre-selected-range",children:"Pre-selected Range"}),`
`,e.jsxs(n.p,{children:["Pass ",e.jsx(n.code,{children:"rangeValue"})," to open the picker with an existing range filled in."]}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(n.h2,{id:"min--max-dates",children:"Min / Max Dates"}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"minDate"})," and ",e.jsx(n.code,{children:"maxDate"})," to restrict which dates are selectable. Dates outside the window are rendered dimmed and cannot be clicked."]}),`
`,e.jsx(d,{of:m}),`
`,e.jsx(n.h2,{id:"no-footer",children:"No Footer"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"showFooter={false}"})," removes the Clear / Apply row and fires ",e.jsx(n.code,{children:"onChange"})," immediately on each click — useful when embedding the picker inline without a confirmation step."]}),`
`,e.jsx(d,{of:p}),`
`,e.jsx(n.h2,{id:"no-mode-toggle",children:"No Mode Toggle"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"showModeToggle={false}"})," hides the Single / Range pill. Combine with a fixed ",e.jsx(n.code,{children:"mode"})," prop to lock the picker into one behaviour."]}),`
`,e.jsx(d,{of:u}),`
`,e.jsx(n.h2,{id:"single-vs-range",children:"Single vs Range"}),`
`,e.jsx(d,{of:g}),`
`,e.jsx(n.h2,{id:"dark",children:"Dark"}),`
`,e.jsxs(n.p,{children:["Set ",e.jsx(n.code,{children:"isDark"})," for a dark background, or set it once for the whole app. See Dark Mode."]}),`
`,e.jsx(d,{of:f}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Prop"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Default"}),e.jsx("th",{children:"Description"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"theme"})}),e.jsx("td",{children:e.jsx("code",{children:"string | object"})}),e.jsx("td",{children:e.jsx("code",{children:"'blue'"})}),e.jsx("td",{children:"Color theme key from the meticulous-ui color map"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"mode"})}),e.jsx("td",{children:e.jsx("code",{children:"'single' | 'range'"})}),e.jsx("td",{children:e.jsx("code",{children:"'single'"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Initial selection mode. Can be switched at runtime via the built-in toggle unless"," ",`
`,e.jsx("code",{children:"showModeToggle"})," is false"]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"value"})}),e.jsx("td",{children:e.jsx("code",{children:"Date | null"})}),e.jsx("td",{children:e.jsx("code",{children:"null"})}),e.jsx("td",{children:"Controlled selected date for single mode"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"rangeValue"})}),e.jsx("td",{children:e.jsx("code",{children:"[Date | null, Date | null]"})}),e.jsx("td",{children:e.jsx("code",{children:"[null, null]"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Controlled selected range for range mode — ",e.jsx("code",{children:"[start, end]"})]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"onChange"})}),e.jsx("td",{children:e.jsx("code",{children:"(value: Date | [Date, Date]) => void"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:e.jsxs(n.p,{children:["Called with a ",e.jsx("code",{children:"Date"})," in single mode or a ",e.jsx("code",{children:"[Date, Date]"}),` tuple in range
mode. Fires on Apply when `,e.jsx("code",{children:"showFooter"}),` is true, or immediately on click when
false`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"minDate"})}),e.jsx("td",{children:e.jsx("code",{children:"Date"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Dates before this value are disabled"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"maxDate"})}),e.jsx("td",{children:e.jsx("code",{children:"Date"})}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Dates after this value are disabled"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"showModeToggle"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"true"})}),e.jsx("td",{children:"Shows or hides the Single / Range mode toggle pill"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"showFooter"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:e.jsx("code",{children:"true"})}),e.jsx("td",{children:e.jsxs(n.p,{children:["Shows or hides the Clear / Apply footer. When false, ",e.jsx("code",{children:"onChange"}),` is called
immediately on selection`]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"isDark"})}),e.jsx("td",{children:e.jsx("code",{children:"boolean"})}),e.jsx("td",{children:"inherited"}),e.jsx("td",{children:e.jsx(n.p,{children:`Dark colors when true, light when false. Follows the surrounding component or ThemeProvider
when not set`})})]})]})]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["All interactive elements render as native ",e.jsx(n.code,{children:"<button>"})," elements — fully keyboard focusable and activatable via ",e.jsx(n.code,{children:"Enter"})," / ",e.jsx(n.code,{children:"Space"})]}),`
`,e.jsxs(n.li,{children:["Navigation arrows carry ",e.jsx(n.code,{children:'aria-label="Previous month"'})," / ",e.jsx(n.code,{children:'"Next month"'})]}),`
`,e.jsxs(n.li,{children:["Each day button has ",e.jsx(n.code,{children:"aria-label"})," set to the full date string (e.g. ",e.jsx(n.code,{children:'"Thu May 01 2025"'}),") and ",e.jsx(n.code,{children:"aria-pressed"})," reflecting the selected state"]}),`
`,e.jsxs(n.li,{children:["Disabled days receive the native ",e.jsx(n.code,{children:"disabled"})," attribute and are removed from the tab order (",e.jsx(n.code,{children:"tabIndex={-1}"}),")"]}),`
`,e.jsxs(n.li,{children:["Focus outlines use the active theme color and are visible on ",e.jsx(n.code,{children:":focus-visible"})," for keyboard-only navigation"]}),`
`]})]})}function E(i={}){const{wrapper:n}={...l(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{E as default};
