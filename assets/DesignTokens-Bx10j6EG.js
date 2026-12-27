import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as r,C as s}from"./blocks-xFL6qVdi.js";import{T as a,S as t,R as c,a as h,F as m,B as x,Z as l,M as j,L as p,D as f}from"./DesignTokens.stories-CtBX4gcS.js";import{useMDXComponents as d}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";function o(i){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...d(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Tokens/Design Tokens",of:a}),`
`,e.jsx(n.h1,{id:"design-tokens",children:"Design Tokens"}),`
`,e.jsxs(n.p,{children:["Import from ",e.jsx(n.code,{children:"meticulous-ui/tokens"}),". Sizes are in rem and assume the 62.5% root font size set by ",e.jsx(n.code,{children:"RootComponent"}),", so ",e.jsx(n.code,{children:"1rem"})," is 10px."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`import { spacing, radii, media } from 'meticulous-ui/tokens';

const Card = styled.div\`
  padding: \${spacing.lg};
  border-radius: \${radii.md};

  @media \${media.up('md')} {
    padding: \${spacing.xl};
  }
\`;
`})}),`
`,e.jsx(n.h2,{id:"spacing",children:"Spacing"}),`
`,e.jsx(s,{of:t}),`
`,e.jsx(n.h2,{id:"radii",children:"Radii"}),`
`,e.jsx(s,{of:c}),`
`,e.jsx(n.h2,{id:"shadows",children:"Shadows"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.h2,{id:"font-sizes",children:"Font Sizes"}),`
`,e.jsx(s,{of:m}),`
`,e.jsx(n.h2,{id:"breakpoints",children:"Breakpoints"}),`
`,e.jsxs(n.p,{children:["Minimum widths in pixels. Use ",e.jsx(n.code,{children:"media.up"}),", ",e.jsx(n.code,{children:"media.down"})," and ",e.jsx(n.code,{children:"media.between"})," to build queries."]}),`
`,e.jsx(s,{of:x}),`
`,e.jsx(n.h2,{id:"z-index",children:"Z-index"}),`
`,e.jsx(s,{of:l}),`
`,e.jsx(n.h2,{id:"motion",children:"Motion"}),`
`,e.jsx(s,{of:j}),`
`,e.jsx(n.h2,{id:"semantic-colors",children:"Semantic Colors"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"themeVars"})," holds a CSS variable reference for each of these. See ThemeProvider."]}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(s,{of:f})]})}function D(i={}){const{wrapper:n}={...d(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(o,{...i})}):o(i)}export{D as default};
