import{j as e}from"./iframe-8L9OTVvQ.js";import{R as u}from"./RootComponent-B5Q4gHMd.js";import{B as a}from"./Button-B9Udg181.js";import{b as c}from"./index-CD09Twvm.js";import{P as l}from"./index-CirOuCd8.js";import{i as d,d as f}from"./themes-CWwJna3A.js";const C={title:"Foundation/RootComponent",component:u,parameters:{docs:{description:{component:"A wrapper component that establishes the rem baseline (font-size: 62.5%) required by all meticulous-ui components."},source:{language:"jsx",code:`
import RootComponent from 'meticulous-ui/components/RootComponent';

const App = () => (
  <RootComponent>
    {/* your app or meticulous-ui subtree */}
  </RootComponent>
);
        `}}},argTypes:{isDark:d}},o={name:"With Meticulous UI Components",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';
import { H4 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';

const App = () => (
  <RootComponent>
    <H4>Hello from meticulous-ui</H4>
    <P>
      This content is rendered inside RootComponent. The font-size baseline is set to 62.5% so
      that 1rem equals 10px.
    </P>
    <Button>Click me</Button>
  </RootComponent>
);
        `}}},render:()=>e.jsx(u,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.6rem",padding:"2rem"},children:[e.jsx(c,{children:"Hello from meticulous-ui"}),e.jsx(l,{children:"This content is rendered inside RootComponent. The font-size baseline is set to 62.5% so that 1rem equals 10px."}),e.jsx(a,{children:"Click me"})]})})},n=f(o,`
import RootComponent from 'meticulous-ui/components/RootComponent';

const App = () => (
  <RootComponent isDark>{/* every component in here is dark */}</RootComponent>
);
`);var t,s,r;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'With Meticulous UI Components',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';
import { H4 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';

const App = () => (
  <RootComponent>
    <H4>Hello from meticulous-ui</H4>
    <P>
      This content is rendered inside RootComponent. The font-size baseline is set to 62.5% so
      that 1rem equals 10px.
    </P>
    <Button>Click me</Button>
  </RootComponent>
);
        \`
      }
    }
  },
  render: () => <RootComponent>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.6rem',
      padding: '2rem'
    }}>
        <H4>Hello from meticulous-ui</H4>
        <P>
          This content is rendered inside RootComponent. The font-size baseline is set to 62.5% so
          that 1rem equals 10px.
        </P>
        <Button>Click me</Button>
      </div>
    </RootComponent>
}`,...(r=(s=o.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};var i,m,p;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`darkStory(Default, \`
import RootComponent from 'meticulous-ui/components/RootComponent';

const App = () => (
  <RootComponent isDark>{/* every component in here is dark */}</RootComponent>
);
\`)`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const R=["Default","Dark"],T=Object.freeze(Object.defineProperty({__proto__:null,Dark:n,Default:o,__namedExportsOrder:R,default:C},Symbol.toStringTag,{value:"Module"}));export{o as D,T as R,n as a};
