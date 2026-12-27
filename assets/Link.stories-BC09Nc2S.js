import{j as e}from"./iframe-8L9OTVvQ.js";import{L as l}from"./Link-NeN-6hSo.js";import{P as a}from"./index-CirOuCd8.js";import{T as S,t as D,a as j}from"./themes-CWwJna3A.js";const T={title:"Atoms/Link",component:l,parameters:{docs:{description:{component:"A semantic anchor-based Link component with a sliding underline and arrow animation on hover. Accepts a `label`, a `theme` (palette color name), and an optional `shade`."},source:{language:"jsx",code:`
import Link from 'meticulous-ui/components/Link';

const Example = () => (
  <Link label="Report now" theme="red" href="/report" />
);
        `}}},argTypes:{theme:D,shade:{description:"Shade token within the palette (e.g. `'m500'`, `'a400'`)",control:"text"},label:{description:"Link text",control:"text"},href:{description:"Destination URL",control:"text"},disabled:{description:"Disable the link",control:"boolean"},underline:{description:"Show a sliding underline animation on hover",control:"boolean"}}},s=r=>e.jsx(l,{...r});s.args={label:"Report now",theme:"red",shade:"m500",href:"#",disabled:!1,underline:!1};const t={name:"Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Link from 'meticulous-ui/components/Link';

const THEMES = ${S};

const Themes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
    {THEMES.map((theme) => (
      <Link key={theme} label="Report now" theme={theme} href="#" />
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"2.5rem 3rem",padding:"1rem"},children:j.map(r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:"0.4rem"},children:[e.jsx(l,{label:"Report now",theme:r,href:"#"}),e.jsx(a,{style:{fontSize:"1.2rem",opacity:.6},children:r})]},r))})},i={name:"With Underline",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Link from 'meticulous-ui/components/Link';

const Example = () => (
  <div style={{ display: 'flex', gap: '3rem' }}>
    <Link label="Report now" theme="red" href="#" />
    <Link label="Report now" theme="red" href="#" underline />
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"4rem",padding:"1rem",alignItems:"center"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem",alignItems:"flex-start"},children:[e.jsx(l,{label:"Report now",theme:"red",href:"#"}),e.jsx(a,{style:{fontSize:"0.75rem",opacity:.6},children:"underline: false"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem",alignItems:"flex-start"},children:[e.jsx(l,{label:"Report now",theme:"red",href:"#",underline:!0}),e.jsx(a,{style:{fontSize:"0.75rem",opacity:.6},children:"underline: true"})]})]})},n={name:"Disabled State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Link from 'meticulous-ui/components/Link';

const DisabledExample = () => (
  <div style={{ display: 'flex', gap: '3rem' }}>
    <Link label="Enabled link" theme="red" href="#" />
    <Link label="Disabled link" theme="red" href="#" disabled />
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"3rem",padding:"1rem",alignItems:"center"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem",alignItems:"flex-start"},children:[e.jsx(l,{label:"Enabled link",theme:"red",href:"#"}),e.jsx(a,{style:{fontSize:"0.75rem",opacity:.6},children:"enabled"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem",alignItems:"flex-start"},children:[e.jsx(l,{label:"Disabled link",theme:"red",href:"#",disabled:!0}),e.jsx(a,{style:{fontSize:"0.75rem",opacity:.6},children:"disabled"})]})]})},o={name:"Disabled Across Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Link from 'meticulous-ui/components/Link';

const THEMES = ${S};

const DisabledThemes = () => (
  <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
    {THEMES.map((theme) => (
      <Link key={theme} label="Report now" theme={theme} href="#" disabled />
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",gap:"2.5rem",flexWrap:"wrap",padding:"1rem"},children:j.map(r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem",alignItems:"flex-start"},children:[e.jsx(l,{label:"Report now",theme:r,href:"#",disabled:!0}),e.jsxs(a,{style:{fontSize:"0.75rem",opacity:.6},children:[r," · disabled"]})]},r))})};s.__docgenInfo={description:"",methods:[],displayName:"Default"};var d,m,p;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:"args => <Link {...args} />",...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,f,h;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Themes',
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
import Link from 'meticulous-ui/components/Link';

const THEMES = \${THEMES_SOURCE};

const Themes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
    {THEMES.map((theme) => (
      <Link key={theme} label="Report now" theme={theme} href="#" />
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '2.5rem 3rem',
    padding: '1rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '0.4rem'
    }}>
          <Link label='Report now' theme={theme} href='#' />
          <P style={{
        fontSize: '1.2rem',
        opacity: 0.6
      }}>{theme}</P>
        </div>)}
    </div>
}`,...(h=(f=t.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var u,x,y;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'With Underline',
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
import Link from 'meticulous-ui/components/Link';

const Example = () => (
  <div style={{ display: 'flex', gap: '3rem' }}>
    <Link label="Report now" theme="red" href="#" />
    <Link label="Report now" theme="red" href="#" underline />
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '4rem',
    padding: '1rem',
    alignItems: 'center'
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.4rem',
      alignItems: 'flex-start'
    }}>
        <Link label='Report now' theme='red' href='#' />
        <P style={{
        fontSize: '0.75rem',
        opacity: 0.6
      }}>underline: false</P>
      </div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.4rem',
      alignItems: 'flex-start'
    }}>
        <Link label='Report now' theme='red' href='#' underline />
        <P style={{
        fontSize: '0.75rem',
        opacity: 0.6
      }}>underline: true</P>
      </div>
    </div>
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var b,g,k;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Disabled State',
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
import Link from 'meticulous-ui/components/Link';

const DisabledExample = () => (
  <div style={{ display: 'flex', gap: '3rem' }}>
    <Link label="Enabled link" theme="red" href="#" />
    <Link label="Disabled link" theme="red" href="#" disabled />
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '3rem',
    padding: '1rem',
    alignItems: 'center'
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.4rem',
      alignItems: 'flex-start'
    }}>
        <Link label='Enabled link' theme='red' href='#' />
        <P style={{
        fontSize: '0.75rem',
        opacity: 0.6
      }}>enabled</P>
      </div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.4rem',
      alignItems: 'flex-start'
    }}>
        <Link label='Disabled link' theme='red' href='#' disabled />
        <P style={{
        fontSize: '0.75rem',
        opacity: 0.6
      }}>disabled</P>
      </div>
    </div>
}`,...(k=(g=n.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};var v,L,E;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Disabled Across Themes',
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
import Link from 'meticulous-ui/components/Link';

const THEMES = \${THEMES_SOURCE};

const DisabledThemes = () => (
  <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
    {THEMES.map((theme) => (
      <Link key={theme} label="Report now" theme={theme} href="#" disabled />
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '2.5rem',
    flexWrap: 'wrap',
    padding: '1rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.4rem',
      alignItems: 'flex-start'
    }}>
          <Link label='Report now' theme={theme} href='#' disabled />
          <P style={{
        fontSize: '0.75rem',
        opacity: 0.6
      }}>{theme} · disabled</P>
        </div>)}
    </div>
}`,...(E=(L=o.parameters)==null?void 0:L.docs)==null?void 0:E.source}}};const w=["Default","Themes","WithUnderline","Disabled","MultipleThemesDisabled"],P=Object.freeze(Object.defineProperty({__proto__:null,Default:s,Disabled:n,MultipleThemesDisabled:o,Themes:t,WithUnderline:i,__namedExportsOrder:w,default:T},Symbol.toStringTag,{value:"Module"}));export{s as D,P as L,o as M,t as T,i as W,n as a};
