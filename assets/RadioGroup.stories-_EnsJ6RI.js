import{r as u,j as o}from"./iframe-8L9OTVvQ.js";import"./index-VDASIzmy.js";import{T as O,t as C,a as R}from"./themes-CWwJna3A.js";import{R as d}from"./RadioGroup-BcNHTbwQ.js";const c=[{label:"New York",value:"New York"},{label:"Shanghai",value:"Shanghai",disabled:!0},{label:"London",value:"London"},{label:"Delhi",value:"Delhi"}],y={title:"Molecules/RadioGroup",component:d,parameters:{docs:{description:{component:"RadioGroup"},source:{language:"jsx",code:`
          import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';

          const OPTIONS = [
            { label: 'New York', value: 'New York' },
            { label: 'Shanghai', value: 'Shanghai', disabled: true },
            { label: 'London', value: 'London' },
            { label: 'Delhi', value: 'Delhi' },
          ];

          export const Default = (args) => {
            const [val, setVal] = useState('');

            const onChange = (val) => {
              setVal(val);
            };

            return <RadioGroup options={OPTIONS} value={val} onChange={onChange} />;
          };
        `}}},argTypes:{value:{description:"Currently selected value",control:"text"},isHorizonatal:{description:"Renders options in a row when true",control:"boolean"},options:{description:"Array of option objects: `{ value, label, disabled? }`"},onChange:{description:"Called with the selected value when a radio is clicked"},label:{description:"Visible legend text for the radio group"},ariaLabel:{description:"Accessible label when no visible label is provided"},name:{description:"HTML name attribute shared by all radio inputs in the group"},theme:C}},n=e=>{const[t,a]=u.useState("");u.useEffect(()=>{a(e==null?void 0:e.value)},[e==null?void 0:e.value]);const l=r=>{a(r)};return o.jsx("div",{style:{maxWidth:"40rem",width:"100%"},children:o.jsx(d,{...e,value:t,options:c,onChange:l})})},s={name:"Horizontal",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';

const OPTIONS = [
  { label: 'New York', value: 'New York' },
  { label: 'Shanghai', value: 'Shanghai', disabled: true },
  { label: 'London', value: 'London' },
  { label: 'Delhi', value: 'Delhi' },
];

const Horizontal = () => {
  const [val, setVal] = useState('');
  return (
    <div style={{ maxWidth: '80rem', width: '100%' }}>
      <RadioGroup value={val} options={OPTIONS} onChange={setVal} isHorizonatal />
    </div>
  );
};
        `}}},render:()=>{const[e,t]=u.useState(""),a=l=>{t(l)};return o.jsx("div",{style:{maxWidth:"80rem",width:"100%"},children:o.jsx(d,{value:e,options:c,onChange:a,isHorizonatal:!0})})}},D=({clr:e})=>{const[t,a]=u.useState(""),l=r=>{a(r)};return o.jsx("div",{style:{maxWidth:"40rem",width:"100%"},children:o.jsx(d,{value:t,options:c.filter(r=>!r.disabled),theme:e,onChange:l})})},i={name:"Different Colors",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';

const OPTIONS = [
  { label: 'New York', value: 'New York' },
  { label: 'London', value: 'London' },
  { label: 'Delhi', value: 'Delhi' },
];

const COLORS = ${O};

const ColorGroup = ({ color }) => {
  const [val, setVal] = useState('');
  return (
    <div style={{ maxWidth: '40rem', width: '100%' }}>
      <RadioGroup value={val} options={OPTIONS} theme={color} onChange={setVal} />
    </div>
  );
};

const DifferentColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
    {COLORS.map((color) => (
      <div key={color}>
        <h2>{color}</h2>
        <ColorGroup color={color} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.2rem"},children:R.map(e=>o.jsxs("div",{children:[o.jsx("h2",{children:e}),o.jsx(D,{clr:e},e)]},e))})};n.storyName="Default";n.args={value:"",isHorizonatal:!1,theme:"blue"};n.__docgenInfo={description:"",methods:[],displayName:"Default"};var p,m,v;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  useEffect(() => {
    setVal(args?.value);
  }, [args?.value]);
  const onChange = val => {
    setVal(val);
  };
  return <div style={{
    maxWidth: '40rem',
    width: '100%'
  }}>
      <RadioGroup {...args} value={val} options={OPTIONS} onChange={onChange} />
    </div>;
}`,...(v=(m=n.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var h,b,S;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Horizontal',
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
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';

const OPTIONS = [
  { label: 'New York', value: 'New York' },
  { label: 'Shanghai', value: 'Shanghai', disabled: true },
  { label: 'London', value: 'London' },
  { label: 'Delhi', value: 'Delhi' },
];

const Horizontal = () => {
  const [val, setVal] = useState('');
  return (
    <div style={{ maxWidth: '80rem', width: '100%' }}>
      <RadioGroup value={val} options={OPTIONS} onChange={setVal} isHorizonatal />
    </div>
  );
};
        \`
      }
    }
  },
  render: () => {
    const [val, setVal] = useState('');
    const onChange = val => {
      setVal(val);
    };
    return <div style={{
      maxWidth: '80rem',
      width: '100%'
    }}>
        <RadioGroup value={val} options={OPTIONS} onChange={onChange} isHorizonatal />
      </div>;
  }
}`,...(S=(b=s.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var f,g,x;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Different Colors',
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
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';

const OPTIONS = [
  { label: 'New York', value: 'New York' },
  { label: 'London', value: 'London' },
  { label: 'Delhi', value: 'Delhi' },
];

const COLORS = \${THEMES_SOURCE};

const ColorGroup = ({ color }) => {
  const [val, setVal] = useState('');
  return (
    <div style={{ maxWidth: '40rem', width: '100%' }}>
      <RadioGroup value={val} options={OPTIONS} theme={color} onChange={setVal} />
    </div>
  );
};

const DifferentColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
    {COLORS.map((color) => (
      <div key={color}>
        <h2>{color}</h2>
        <ColorGroup color={color} />
      </div>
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
      gap: '1.2rem'
    }}>
        {THEMES.map(clr => <div key={clr}>
            <h2>{clr}</h2>
            <HorizontalRadioGrp key={clr} {...{
          clr
        }} />
          </div>)}
      </div>;
  }
}`,...(x=(g=i.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};const G=["Default","Horizontal","DifferentColors"],H=Object.freeze(Object.defineProperty({__proto__:null,Default:n,DifferentColors:i,Horizontal:s,__namedExportsOrder:G,default:y},Symbol.toStringTag,{value:"Module"}));export{n as D,s as H,H as R,i as a};
