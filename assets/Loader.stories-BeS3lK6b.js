import{j as e}from"./iframe-8L9OTVvQ.js";import{L as i}from"./Loader-CEpr8dtA.js";import{H as r}from"./index-CD09Twvm.js";import{T as t,t as te,a as m}from"./themes-CWwJna3A.js";const l=[{size:"small",label:"Small"},{size:"medium",label:"Medium"},{size:"large",label:"Large"}],me={title:"Atoms/Loader",component:i,parameters:{docs:{description:{component:"A wave-bounce dot Loader to indicate a loading state. Five dots animate sequentially with a mint-to-blue color gradient."},source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';

const Example = () => {
  return <Loader />;
};
        `}}},argTypes:{size:{description:"Loader size: `'small'`, `'medium'`, or `'large'`",control:"select",options:["small","medium","large"]},theme:te,isBounce:{description:"Switches dots to a bounce animation instead of fade",control:"boolean"},isMini:{description:"Renders a compact 3-dot variant",control:"boolean"},isMiniDark:{description:"Renders a compact dark 3-dot variant",control:"boolean"}}},a=n=>e.jsx(i,{...n});a.args={size:"medium",isBounce:!1,isMini:!1,isMiniDark:!1,theme:"blue"};const o={name:"Different Sizes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const Sizes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"2rem"},children:[e.jsx(r,{style:{width:"8rem"},children:`${s}:`}),e.jsx(i,{size:n})]},n))})},d={name:"Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const Themes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n})]},n))})},c={name:"Bounce Animation",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const BounceAnimation = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4rem"},children:[e.jsx(r,{style:{width:"5rem"},children:`${s}:`}),e.jsx(i,{size:n,isBounce:!0})]},n))})},p={name:"Bounce — Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const BounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n,isBounce:!0})]},n))})},u={name:"Mini (3 dots)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const Mini = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMini />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4rem"},children:[e.jsx(r,{style:{width:"5rem"},children:`${s}:`}),e.jsx(i,{size:n,isMini:!0})]},n))})},g={name:"Mini — Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const MiniThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMini />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n,isMini:!0})]},n))})},y={name:"Mini + Bounce",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniBounce = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMini isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4rem"},children:[e.jsx(r,{style:{width:"5rem"},children:`${s}:`}),e.jsx(i,{size:n,isMini:!0,isBounce:!0})]},n))})},f={name:"Mini + Bounce — Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const MiniBounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMini isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n,isMini:!0,isBounce:!0})]},n))})},x={name:"MiniDark (3 dots)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniDark = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMiniDark />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4rem"},children:[e.jsx(r,{style:{width:"5rem"},children:`${s}:`}),e.jsx(i,{size:n,isMiniDark:!0})]},n))})},h={name:"MiniDark — Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const MiniDarkThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMiniDark />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n,isMiniDark:!0})]},n))})},v={name:"MiniDark + Bounce",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniDarkBounce = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMiniDark isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:l.map(({size:n,label:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4rem"},children:[e.jsx(r,{style:{width:"5rem"},children:`${s}:`}),e.jsx(i,{size:n,isMiniDark:!0,isBounce:!0})]},n))})},H={name:"MiniDark + Bounce — Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${t};

const MiniDarkBounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMiniDark isBounce />
      </div>
    ))}
  </div>
);
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",margin:"1rem 2rem"},children:m.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5rem"},children:[e.jsxs(r,{style:{width:"12rem",textTransform:"capitalize"},children:[n,":"]}),e.jsx(i,{theme:n,isMiniDark:!0,isBounce:!0})]},n))})};a.__docgenInfo={description:"",methods:[],displayName:"Default"};var S,z,M;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:"args => <Loader {...args} />",...(M=(z=a.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var b,T,E;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const Sizes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    }}>
          <H6 style={{
        width: '8rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} />
        </div>)}
    </div>
}`,...(E=(T=o.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var L,D,I;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const Themes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} />
        </div>)}
    </div>
}`,...(I=(D=d.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var k,j,B;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Bounce Animation',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const BounceAnimation = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4rem'
    }}>
          <H6 style={{
        width: '5rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} isBounce />
        </div>)}
    </div>
}`,...(B=(j=c.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};var w,Z,$;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Bounce — Different Themes',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const BounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} isBounce />
        </div>)}
    </div>
}`,...($=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var _,O,R;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Mini (3 dots)',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const Mini = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMini />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4rem'
    }}>
          <H6 style={{
        width: '5rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} isMini />
        </div>)}
    </div>
}`,...(R=(O=u.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var A,C,U;g.parameters={...g.parameters,docs:{...(A=g.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Mini — Different Themes',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const MiniThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMini />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} isMini />
        </div>)}
    </div>
}`,...(U=(C=g.parameters)==null?void 0:C.docs)==null?void 0:U.source}}};var q,F,N;y.parameters={...y.parameters,docs:{...(q=y.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Mini + Bounce',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniBounce = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMini isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4rem'
    }}>
          <H6 style={{
        width: '5rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} isMini isBounce />
        </div>)}
    </div>
}`,...(N=(F=y.parameters)==null?void 0:F.docs)==null?void 0:N.source}}};var P,G,J;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Mini + Bounce — Different Themes',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const MiniBounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMini isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} isMini isBounce />
        </div>)}
    </div>
}`,...(J=(G=f.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,Q,V;x.parameters={...x.parameters,docs:{...(K=x.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'MiniDark (3 dots)',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniDark = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMiniDark />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4rem'
    }}>
          <H6 style={{
        width: '5rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} isMiniDark />
        </div>)}
    </div>
}`,...(V=(Q=x.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var W,X,Y;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'MiniDark — Different Themes',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const MiniDarkThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMiniDark />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} isMiniDark />
        </div>)}
    </div>
}`,...(Y=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var ee,ne,ie;v.parameters={...v.parameters,docs:{...(ee=v.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'MiniDark + Bounce',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
];

const MiniDarkBounce = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <H6 style={{ width: '5rem' }}>{label}:</H6>
        <Loader size={size} isMiniDark isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4rem'
    }}>
          <H6 style={{
        width: '5rem'
      }}>{\`\${label}:\`}</H6>
          <Loader size={size} isMiniDark isBounce />
        </div>)}
    </div>
}`,...(ie=(ne=v.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var re,se,ae;H.parameters={...H.parameters,docs:{...(re=H.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'MiniDark + Bounce — Different Themes',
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
import Loader from 'meticulous-ui/components/Loader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const MiniDarkBounceThemes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '1rem 2rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '5rem' }}>
        <H6 style={{ width: '12rem', textTransform: 'capitalize' }}>{theme}:</H6>
        <Loader theme={theme} isMiniDark isBounce />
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
    flexDirection: 'column',
    gap: '2.5rem',
    margin: '1rem 2rem'
  }}>
      {THEMES.map(theme => <div key={theme} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '5rem'
    }}>
          <H6 style={{
        width: '12rem',
        textTransform: 'capitalize'
      }}>{theme}:</H6>
          <Loader theme={theme} isMiniDark isBounce />
        </div>)}
    </div>
}`,...(ae=(se=H.parameters)==null?void 0:se.docs)==null?void 0:ae.source}}};const le=["Default","Sizes","Themes","BounceAnimation","BounceThemes","Mini","MiniThemes","MiniBounce","MiniBounceThemes","MiniDark","MiniDarkThemes","MiniDarkBounce","MiniDarkBounceThemes"],ue=Object.freeze(Object.defineProperty({__proto__:null,BounceAnimation:c,BounceThemes:p,Default:a,Mini:u,MiniBounce:y,MiniBounceThemes:f,MiniDark:x,MiniDarkBounce:v,MiniDarkBounceThemes:H,MiniDarkThemes:h,MiniThemes:g,Sizes:o,Themes:d,__namedExportsOrder:le,default:me},Symbol.toStringTag,{value:"Module"}));export{c as B,a as D,ue as L,u as M,o as S,d as T,p as a,g as b,y as c,f as d,x as e,h as f,v as g,H as h};
