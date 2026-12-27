import{r as u,j as a}from"./iframe-8L9OTVvQ.js";import"./index-fT-IrcRA.js";import{T as y,t as D,a as S}from"./themes-CWwJna3A.js";import{C as d}from"./Checkbox-NYNqyWaD.js";const j={title:"Atoms/Checkbox",component:d,parameters:{docs:{description:{component:"Checkbox input."},source:{language:"jsx",code:`
          import Checkbox from 'meticulous-ui/components/Input/Checkbox';

          export const Default = (args) => {
            const [val, setVal] = useState(false);

            const onChange = (val) => {
              setVal(val);
            };

            return <Checkbox value={val} theme='blue' textColor={grey.m700} label='Click Please' onChange={onChange} />;
          };
        `}}},argTypes:{theme:D,label:{description:"Text label rendered next to the checkbox",control:"text"},value:{description:"Controlled checked state",control:{type:"boolean"}},textColor:{description:"Color of the label text",control:"text"},disabled:{description:"Disables the checkbox"},onChange:{description:"Called with the new boolean value on change"}}},o=e=>{const[l,n]=u.useState(!1),t=c=>{n(c),console.log(c)};return a.jsx(d,{label:"Click Please",...e,value:l,onChange:t})},i=({clr:e,params:l={}})=>{const[n,t]=u.useState(!1),c=k=>{t(k)};return a.jsx(d,{theme:e,value:n,label:`${e} color`,...l,onChange:c})},s={name:"Multiple Colors",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Checkbox from 'meticulous-ui/components/Input/Checkbox';

const COLORS = ${y};

const ColorCheckbox = ({ color }) => {
  const [val, setVal] = useState(false);
  return (
    <Checkbox theme={color} value={val} label={\`\${color} color\`} onChange={setVal} />
  );
};

const MultipleColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
    {COLORS.map((color) => (
      <ColorCheckbox key={color} color={color} />
    ))}
  </div>
);
        `}}},render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"3rem"},children:S.map(e=>a.jsx(i,{clr:e},e))})},r={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Checkbox from 'meticulous-ui/components/Input/Checkbox';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
    <Checkbox value={false} disabled label='Disabled Checkbox without value' onChange={() => {}} />
    <Checkbox value={true} disabled label='Disabled Checkbox with value' onChange={() => {}} />
  </div>
);
        `}}},render:()=>{const[e,l]=u.useState(!1),n=t=>{l(t)};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.2rem"},children:[a.jsx(i,{params:{value:!1,disabled:!0,label:"Disabled Checkbox without value",onChange:n}},"no"),a.jsx(i,{params:{value:!0,disabled:!0,label:"Disabled Checkbox with value",onChange:n}},"yes")]})}};o.storyName="Checkbox";o.args={value:!1,label:"Click me",theme:"blue"};o.__docgenInfo={description:"",methods:[],displayName:"Default"};var b,p,m;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [val, setVal] = useState(false);
  const onChange = val => {
    setVal(val);
    console.log(val);
  };
  return <Checkbox label='Click Please' {...args} value={val} onChange={onChange} />;
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var C,h,x;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Multiple Colors',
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
import { useState } from 'react';
import Checkbox from 'meticulous-ui/components/Input/Checkbox';

const COLORS = \${THEMES_SOURCE};

const ColorCheckbox = ({ color }) => {
  const [val, setVal] = useState(false);
  return (
    <Checkbox theme={color} value={val} label={\\\`\\\${color} color\\\`} onChange={setVal} />
  );
};

const MultipleColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
    {COLORS.map((color) => (
      <ColorCheckbox key={color} color={color} />
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => {
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '3rem'
    }}>
        {THEMES.map(clr => <CbWrapper key={clr} {...{
        clr
      }} />)}
      </div>;
  }
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var v,g,f;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Disabled',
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
import Checkbox from 'meticulous-ui/components/Input/Checkbox';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
    <Checkbox value={false} disabled label='Disabled Checkbox without value' onChange={() => {}} />
    <Checkbox value={true} disabled label='Disabled Checkbox with value' onChange={() => {}} />
  </div>
);
        \`
      }
    }
  },
  render: () => {
    const [val, setVal] = useState(false);
    const onChange = val => {
      setVal(val);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem'
    }}>
        <CbWrapper key='no' params={{
        value: false,
        disabled: true,
        label: 'Disabled Checkbox without value',
        onChange: onChange
      }} />
        <CbWrapper key='yes' params={{
        value: true,
        disabled: true,
        label: 'Disabled Checkbox with value',
        onChange: onChange
      }} />
      </div>;
  }
}`,...(f=(g=r.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};const E=["Default","MultipleColors","Disabled"],w=Object.freeze(Object.defineProperty({__proto__:null,Default:o,Disabled:r,MultipleColors:s,__namedExportsOrder:E,default:j},Symbol.toStringTag,{value:"Module"}));export{w as C,o as D,s as M,r as a};
