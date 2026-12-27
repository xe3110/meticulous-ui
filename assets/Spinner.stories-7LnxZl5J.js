import{j as e}from"./iframe-8L9OTVvQ.js";import{S as r}from"./Spinner-DAH142iG.js";import{b as o}from"./index-CD09Twvm.js";import{P as f}from"./index-CirOuCd8.js";import{T as x,t as S,a as v}from"./themes-CWwJna3A.js";const h=()=>e.jsx(r,{}),j={title:"Atoms/Spinner",component:h,parameters:{docs:{description:{component:"A circular Spinner to show loading state."},source:{language:"jsx",code:`
      import Spinner from 'meticulous-ui/components/Spinner';

      const SpinnerWrapper = () => {
        return (
          <Spinner />
        );
      };
    `}}},argTypes:{theme:S,size:{description:"Spinner size: `'small'`, `'medium'`, or `'large'`",control:"select",options:["small","medium","large"]}}},n=i=>e.jsx(r,{...i}),s={name:"Different Sizes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Spinner from 'meticulous-ui/components/Spinner';
import { H4 } from 'meticulous-ui/components/Typography/Headings';

const Sizes = () => (
  <div>
    {['small', 'medium', 'large'].map((size) => (
      <div
        key={size}
        style={{ marginLeft: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '20rem' }}
      >
        <H4>{size.charAt(0).toUpperCase() + size.slice(1)}:</H4>
        <Spinner size={size} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{maxWidth:"20rem",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1rem"},children:[e.jsx(o,{children:"Small:"}),e.jsx(r,{size:"small"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1rem"},children:[e.jsx(o,{children:"Medium:"}),e.jsx(r,{size:"medium"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[e.jsx(o,{children:"Large:"}),e.jsx(r,{size:"large"})]})]})},t={name:"Different Colors",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Spinner from 'meticulous-ui/components/Spinner';
import P from 'meticulous-ui/components/Typography/P';

const COLORS = ${x};

const Colors = () => (
  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '5rem', width: '70rem', margin: '2rem 5rem' }}>
    {COLORS.map((color) => (
      <div key={color} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Spinner theme={color} />
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <P>{color}</P>
        </div>
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"3rem",width:"100%",margin:"2rem 0"},children:v.map(i=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[e.jsx(r,{theme:i}),e.jsx("div",{style:{marginTop:"1rem",textAlign:"center"},children:e.jsx(f,{children:i})})]},i))})};n.args={theme:"green",size:"medium"};n.__docgenInfo={description:"",methods:[],displayName:"Default"};var a,l,m;n.parameters={...n.parameters,docs:{...(a=n.parameters)==null?void 0:a.docs,source:{originalSource:`args => {
  return <Spinner {...args} />;
}`,...(m=(l=n.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var c,p,d;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
import Spinner from 'meticulous-ui/components/Spinner';
import { H4 } from 'meticulous-ui/components/Typography/Headings';

const Sizes = () => (
  <div>
    {['small', 'medium', 'large'].map((size) => (
      <div
        key={size}
        style={{ marginLeft: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '20rem' }}
      >
        <H4>{size.charAt(0).toUpperCase() + size.slice(1)}:</H4>
        <Spinner size={size} />
      </div>
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    maxWidth: '20rem',
    width: '100%'
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1rem'
    }}>
        <H4>Small:</H4>
        <Spinner size='small' />
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1rem'
    }}>
        <H4>Medium:</H4>
        <Spinner size='medium' />
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
        <H4>Large:</H4>
        <Spinner size='large' />
      </div>
    </div>
}`,...(d=(p=s.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,g,y;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
import Spinner from 'meticulous-ui/components/Spinner';
import P from 'meticulous-ui/components/Typography/P';

const COLORS = \${THEMES_SOURCE};

const Colors = () => (
  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '5rem', width: '70rem', margin: '2rem 5rem' }}>
    {COLORS.map((color) => (
      <div key={color} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Spinner theme={color} />
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <P>{color}</P>
        </div>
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
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '3rem',
    width: '100%',
    margin: '2rem 0'
  }}>
      {THEMES.map(clr => <div key={clr} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
          <Spinner theme={clr} />
          <div style={{
        marginTop: '1rem',
        textAlign: 'center'
      }}>
            <P>{clr}</P>
          </div>
        </div>)}
    </div>
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};const z=["Default","Sizes","Colors"],T=Object.freeze(Object.defineProperty({__proto__:null,Colors:t,Default:n,Sizes:s,__namedExportsOrder:z,default:j},Symbol.toStringTag,{value:"Module"}));export{t as C,n as D,T as S,s as a};
