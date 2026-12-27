import{g as s,s as u,b as r,j as e,t}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const $=s.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:o})=>o};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,v=s.div`
  width: 100%;
  max-width: 760px;
`,w=s.div`
  background: ${u};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:o})=>o};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,C=s.div`
  background: ${({$bg:o})=>o};
  border-bottom: 2px solid ${({$border:o})=>o};
  padding: 2.8rem 3.2rem;
`,y=s.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
  background: ${({$bg:o})=>o};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,z=s.code`
  font-size: 1.3rem;
  color: ${r.m400};
  margin-left: 1.2rem;
`,U=s.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${r.m600};
`,k=s.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,c=s.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:o})=>o};
  margin: 0 0 1.2rem;
`,E=s.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,d=s.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${r.m50};
  color: ${r.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${r.m100};
`,l=s.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${r.m100};
  vertical-align: top;
`,x=s.code`
  background: ${r.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${r.m800};
`,O=s.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
`,S=({rows:o,outputColor:f})=>e.jsxs(E,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(d,{children:"Input"}),e.jsx(d,{children:"Output"}),e.jsx(d,{children:"Notes"})]})}),e.jsx("tbody",{children:o.map(({input:g,output:j,note:n},b)=>e.jsxs("tr",{children:[e.jsx(l,{children:e.jsx(x,{children:g})}),e.jsx(l,{children:e.jsx(O,{$color:f,children:j})}),e.jsx(l,{style:{color:r.m400,fontSize:"1.2rem"},children:n!=null?n:""})]},b))})]}),a=s.pre`
  background: ${r.fill.m900};
  color: ${r.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,T=()=>e.jsx($,{$bg:t.m50,children:e.jsx(v,{children:e.jsxs(w,{$accent:t.m500,children:[e.jsxs(C,{$bg:u,$border:t.m100,children:[e.jsxs("div",{children:[e.jsx(y,{$color:t.m900,$bg:t.m100,children:"compose"}),e.jsx(z,{children:"(...funcs: Function[]) → (val: any) → any"})]}),e.jsxs(U,{children:["Returns a new function that applies the provided functions from right-to-left (mathematical composition). The output of each function becomes the input to the next one on the left.",e.jsx("br",{}),e.jsx("br",{}),"Also works for HOCs — e.g. ",e.jsx(x,{children:"compose(withRouter, withTheme)(MyComponent)"}),"."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:t.m700,children:"Examples"}),e.jsx(S,{outputColor:t.m700,rows:[{input:"compose(s => s + '!', s => s.toUpperCase())('hello')",output:"'HELLO!'",note:"toUpperCase runs first, then ! is appended"},{input:"compose(x => x * 2, x => x + 3)(4)",output:"14",note:"4 + 3 = 7, then 7 × 2 = 14"},{input:"compose(square, double, add)(5, 3, 2)",output:"400",note:"Multi-step composition"}]})]}),e.jsxs("div",{children:[e.jsx(c,{$color:t.m700,children:"Usage"}),e.jsx(a,{children:`import compose from 'meticulous-ui/utils/compose';

const addExclamation = (s) => s + '!';
const toUpper        = (s) => s.toUpperCase();

const shout = compose(addExclamation, toUpper);
shout('hello');  // → 'HELLO!'`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:t.m700,children:"Source"}),e.jsx(a,{children:`const compose =
  (...funcs) =>
  (val) =>
    funcs.reduceRight((cv, cf) => cf(cv), val);`})]})]})]})})}),_={title:"Utilities/Function Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},i=()=>e.jsx(T,{});i.storyName="compose";i.__docgenInfo={description:"",methods:[],displayName:"Compose"};var m,p,h;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:"() => <ComposePage />",...(h=(p=i.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};const H=["Compose"];export{i as Compose,H as __namedExportsOrder,_ as default};
