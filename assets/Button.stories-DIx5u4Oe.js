import{j as e}from"./iframe-8L9OTVvQ.js";import{B as o}from"./Button-B9Udg181.js";import{H as z}from"./index-CD09Twvm.js";import{T as E,t as j,a as D}from"./themes-CWwJna3A.js";const v=[{size:"small",label:"Small"},{size:"medium",label:"Medium"},{size:"large",label:"Large"},{size:"ex-large",label:"Extra Large"}],T={title:"Atoms/Button",component:o,parameters:{docs:{description:{component:"A Button component to render & display a button."},source:{language:"jsx",code:`
          import Button from 'meticulous-ui/components/Button';

          const ButtonWrapper = () => {
            const onClick = (e) => {
              console.log(e);
            };

            return (
              <Button onClick={onClick}>Click me</Button>
            );
          };
        `}}},argTypes:{theme:j,size:{description:"Button size variant: `'small'`, `'medium'`, `'large'`, or `'ex-large'`",control:"select",options:["small","medium","large","ex-large"]},width:{description:"Override the button width",control:"number"},textColor:{description:"Override the label and icon color",control:"text"},isLoading:{description:"Shows a spinner and disables interaction while true"},disabled:{description:"Disables the button"},leftIcon:{description:"Icon component rendered to the left of the label"},rightIcon:{description:"Icon component rendered to the right of the label"},children:{description:"Button label or content"}}},t=n=>{const l=H=>{console.log("Button clicked!",H)};return e.jsx(o,{...n,onClick:l,children:"Click me"})},s={name:"Different Sizes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
  { size: 'ex-large', label: 'Extra Large' },
];

const DifferentSizes = () => (
  <>
    {SIZES.map(({ size, label }) => (
      <div
        key={size}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '15rem',
        }}
      >
        <H6>{\`\${label}:\`}</H6>
        <Button size={size}>Click me</Button>
      </div>
    ))}
  </>
);
        `}}},render:()=>e.jsx(e.Fragment,{children:v.map(({size:n,label:l})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",maxWidth:"25rem",width:"100%"},children:[e.jsx(z,{children:`${l}:`}),e.jsx(o,{size:n,children:"Click me"})]},n))})},i={name:"Loading State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Button from 'meticulous-ui/components/Button';

const LoadingState = () => <Button isLoading>Click me</Button>;
        `}}},render:()=>e.jsx(o,{isLoading:!0,children:"Click me"})},r={name:"Disabled State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Button from 'meticulous-ui/components/Button';

const DisabledState = () => <Button disabled>Click me</Button>;
        `}}},render:()=>e.jsx(o,{disabled:!0,children:"Click me"})},a={name:"Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${E};

const DifferentThemes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
    {THEMES.map((theme) => (
      <div
        key={theme}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}
      >
        <Button theme={theme}>Click me</Button>
        <H6>{theme}</H6>
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"1rem"},children:D.map(n=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.4rem"},children:[e.jsx(o,{theme:n,children:"Click me"}),e.jsx(z,{children:n})]},n))})};t.args={theme:"blue",size:"medium",width:9,textColor:""};t.__docgenInfo={description:"",methods:[],displayName:"Default"};var c,m,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`args => {
  const onClick = e => {
    console.log('Button clicked!', e);
  };
  return <Button {...args} onClick={onClick}>
      Click me
    </Button>;
}`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var u,p,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Different Sizes',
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
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
  { size: 'ex-large', label: 'Extra Large' },
];

const DifferentSizes = () => (
  <>
    {SIZES.map(({ size, label }) => (
      <div
        key={size}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '15rem',
        }}
      >
        <H6>{\\\`\\\${label}:\\\`}</H6>
        <Button size={size}>Click me</Button>
      </div>
    ))}
  </>
);
        \`
      }
    }
  },
  render: () => <>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      maxWidth: '25rem',
      width: '100%'
    }}>
          <H6>{\`\${label}:\`}</H6>
          <Button size={size}>Click me</Button>
        </div>)}
    </>
}`,...(g=(p=s.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var f,b,h;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Loading State',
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
import Button from 'meticulous-ui/components/Button';

const LoadingState = () => <Button isLoading>Click me</Button>;
        \`
      }
    }
  },
  render: () => <Button isLoading>Click me</Button>
}`,...(h=(b=i.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var B,x,S;r.parameters={...r.parameters,docs:{...(B=r.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
import Button from 'meticulous-ui/components/Button';

const DisabledState = () => <Button disabled>Click me</Button>;
        \`
      }
    }
  },
  render: () => <Button disabled>Click me</Button>
}`,...(S=(x=r.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var y,k,C;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Different Themes',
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
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const DifferentThemes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
    {THEMES.map((theme) => (
      <div
        key={theme}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}
      >
        <Button theme={theme}>Click me</Button>
        <H6>{theme}</H6>
      </div>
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
    gap: '1rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.4rem'
    }}>
          <Button theme={theme}>Click me</Button>
          <H6>{theme}</H6>
        </div>)}
    </div>
}`,...(C=(k=a.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};const I=["Default","DifferentSizes","LoadingState","DisabledState","DifferentThemes"],O=Object.freeze(Object.defineProperty({__proto__:null,Default:t,DifferentSizes:s,DifferentThemes:a,DisabledState:r,LoadingState:i,__namedExportsOrder:I,default:T},Symbol.toStringTag,{value:"Module"}));export{O as B,t as D,i as L,s as a,r as b,a as c};
