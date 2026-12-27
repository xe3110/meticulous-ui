import{r as s,j as o}from"./iframe-8L9OTVvQ.js";import"./index-6uYignfs.js";import{S as ee}from"./Search-D_9iLdzu.js";import{S as te}from"./StarOutline-CGDZ2q1Z.js";import{c as ne}from"./capFirstLetter-DOHAyPxm.js";import{T as ae,t as oe,i as le,a as re,d as se}from"./themes-CWwJna3A.js";import{I as r}from"./Input-27LiMGMG.js";const ue={title:"Atoms/Input",component:r,parameters:{docs:{description:{component:"A simple input component that shows a box with content given by the user."},source:{language:"jsx",code:`
          import Input from 'meticulous-ui/components/Input/Input';

          function ExampleInput() {
            const [val, setVal] = useState('');
            const onChange = (v) => setVal(v.target.value);

            return (
              <Input label='Value' value={val} onChange={onChange} theme='blue' size='20' />
            )
          }
        `}}},argTypes:{isDark:le,theme:oe,size:{control:{type:"number"},description:"Mandatory numeric prop representing current page"},helperText:{control:{type:"text"},description:"Shows beneath the input box, can be an error statement as well."},background:{control:{type:"text"},description:"Defines background color of Input box"},outerBackground:{control:{type:"text"},description:"Defines background color of Label, when over Input box line"},leftIcon:{control:!1,description:"Icon component placed on the left inside the input box."},rightIcon:{control:!1,description:"Icon component placed on the right inside the input box."},disabled:{control:{type:"boolean"},description:"Boolean prop, if true then disabled"},disableAutoComplete:{control:{type:"boolean"},description:"Boolean prop, if true then auto complete disabled"},hasError:{control:{type:"boolean"},description:"Boolean prop, if true then error on input is visible"},autoFocus:{control:{type:"boolean"},description:"Boolean prop, if true then auto focuses on input"}}},u=e=>{const[n,t]=s.useState(""),a=l=>{t(l.target.value)};return o.jsx(r,{label:"Value",value:n,theme:e==null?void 0:e.theme,size:e==null?void 0:e.size,disabled:!!(e!=null&&e.disabled),hasError:!!(e!=null&&e.hasError),helperText:e==null?void 0:e.helperText,background:e==null?void 0:e.background,outerBackground:e==null?void 0:e.outerBackground,disableAutoComplete:!!(e!=null&&e.disableAutoComplete),onChange:a})},c={name:"Different Color",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const COLORS = ${ae};

const DifferentColor = () => {
  const [vals, setVals] = useState(Object.fromEntries(COLORS.map((c) => [c, ''])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {COLORS.map((color) => (
        <Input
          key={color}
          label={color.charAt(0).toUpperCase() + color.slice(1)}
          value={vals[color]}
          theme={color}
          size='30'
          onChange={(e) => setVals((v) => ({ ...v, [color]: e.target.value }))}
        />
      ))}
    </div>
  );
};
        `}}},render:()=>{const[e,n]=s.useState({});return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.8rem"},children:re.map(t=>{var a;return o.jsx(r,{name:t,label:ne(t),value:(a=e[t])!=null?a:"",theme:t,size:"30",onChange:l=>n(f=>({...f,[t]:l.target.value}))},t)})})}},i={name:"Without Auto Complete",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const NoAutoComplete = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='Without AutoComplete'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      disableAutoComplete
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(""),t=a=>n(a.target.value);return o.jsx(r,{label:"Without AutoComplete",value:e,theme:"blue",size:"30",onChange:t,disableAutoComplete:!0})}},p={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Input from 'meticulous-ui/components/Input/Input';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
    <Input label='Disabled without value' value='' theme='blue' size='30' onChange={() => {}} disabled />
    <Input label='Disabled with value' value='Default value' theme='blue' size='30' onChange={() => {}} disabled />
  </div>
);
        `}}},render:()=>{const[e,n]=s.useState(""),[t,a]=s.useState("Default value"),l=C=>n(C.target.value),f=C=>a(C.target.value);return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.8rem"},children:[o.jsx(r,{label:"Disabled without value",value:e,theme:"blue",size:"30",onChange:l,disabled:!0}),o.jsx(r,{label:"Disabled with value",value:t,theme:"blue",size:"30",onChange:f,disabled:!0})]})}},m={name:"With Helper Text",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const MAX_CHARS_LIMIT = 30;

const HelperText = () => {
  const [val, setVal] = useState('');
  const onChange = (e) => {
    if (e.target.value.length <= MAX_CHARS_LIMIT) setVal(e.target.value);
  };
  return (
    <Input
      label='With helper text'
      value={val}
      theme='blue'
      size='30'
      onChange={onChange}
      helperText={\`\${MAX_CHARS_LIMIT - val.length}/\${MAX_CHARS_LIMIT} characters allowed\`}
    />
  );
};
        `}}},render:()=>{const[n,t]=s.useState(""),a=l=>{l.target.value.length<=30&&t(l.target.value)};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{label:"With helper text",value:n,theme:"blue",size:"30",onChange:a,helperText:`${30-n.length}/30 characters allowed`})})}},d={name:"Error State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const MAX_CHARS_LIMIT = 10;

const ErrorState = () => {
  const [val, setVal] = useState('This value exceeds limit.');
  return (
    <Input
      label='Error State'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value.slice(0, MAX_CHARS_LIMIT))}
      helperText={\`Max. \${MAX_CHARS_LIMIT} characters allowed\`}
      hasError={val.length > MAX_CHARS_LIMIT}
    />
  );
};
        `}}},render:()=>{const[n,t]=s.useState("This value exceeds limit."),a=l=>{t(l.target.value.slice(0,10))};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{label:"Error State",value:n,theme:"blue",size:"30",onChange:a,helperText:"Max. 10 characters allowed",hasError:n.length>10})})}},h={name:"Auto Focus",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const AutoFocus = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='Auto Focus'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      autoFocus
    />
  );
};
        `}}},render:()=>{const[n,t]=s.useState(""),a=l=>{t(l.target.value)};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{label:"Auto Focus",value:n,theme:"blue",size:"30",onChange:a,autoFocus:!0})})}},v={name:"Without Label",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';

const WithoutLabel = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      placeholder='With helper text'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(""),t=a=>{n(a.target.value)};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{placeholder:"With helper text",value:e,theme:"blue",size:"30",onChange:t})})}},I={name:"With Left Icon",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';
import Search from 'meticulous-ui/components/Icons/Search';

const WithLeftIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='With Left Icon'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      leftIcon={Search}
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(""),t=a=>{n(a.target.value)};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{label:"With Left Icon",value:e,theme:"blue",size:"30",onChange:t,leftIcon:ee})})}},g={name:"With Right Icon",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';
import StarOutline from 'meticulous-ui/components/Icons/StarOutline';

const WithRightIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='With Right Icon'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      rightIcon={StarOutline}
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(""),t=a=>{n(a.target.value)};return o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:o.jsx(r,{label:"With Right Icon",value:e,theme:"blue",size:"30",onChange:t,rightIcon:te})})}};u.storyName="Input";u.args={name:"input",theme:"blue",size:20,helperText:"",background:"transparent",disableAutoComplete:!1,disabled:!1,hasError:!1,autoFocus:!1};const b=se(u,`
import Input from 'meticulous-ui/components/Input/Input';

const App = () => (
  <Input isDark name='email' label='Email' />
);
`);u.__docgenInfo={description:"",methods:[],displayName:"Default"};var S,x,A;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  const onChange = v => {
    setVal(v.target.value);
  };
  return <Input label='Value' value={val} theme={args?.theme} size={args?.size} disabled={!!args?.disabled} hasError={!!args?.hasError} helperText={args?.helperText} background={args?.background} outerBackground={args?.outerBackground} disableAutoComplete={!!args?.disableAutoComplete} onChange={onChange} />;
}`,...(A=(x=u.parameters)==null?void 0:x.docs)==null?void 0:A.source}}};var _,M,V;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Different Color',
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
import Input from 'meticulous-ui/components/Input/Input';

const COLORS = \${THEMES_SOURCE};

const DifferentColor = () => {
  const [vals, setVals] = useState(Object.fromEntries(COLORS.map((c) => [c, ''])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {COLORS.map((color) => (
        <Input
          key={color}
          label={color.charAt(0).toUpperCase() + color.slice(1)}
          value={vals[color]}
          theme={color}
          size='30'
          onChange={(e) => setVals((v) => ({ ...v, [color]: e.target.value }))}
        />
      ))}
    </div>
  );
};
        \`
      }
    }
  },
  render: () => {
    const [vals, setVals] = useState({});
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.8rem'
    }}>
        {THEMES.map(theme => <Input key={theme} name={theme} label={capFirstLetter(theme)} value={vals[theme] ?? ''} theme={theme} size='30' onChange={e => setVals(prev => ({
        ...prev,
        [theme]: e.target.value
      }))} />)}
      </div>;
  }
}`,...(V=(M=c.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var T,y,L;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Without Auto Complete',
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
import Input from 'meticulous-ui/components/Input/Input';

const NoAutoComplete = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='Without AutoComplete'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      disableAutoComplete
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [val, setVal] = useState('');
    const onChange = v => setVal(v.target.value);
    return <Input label='Without AutoComplete' value={val} theme='blue' size='30' onChange={onChange} disableAutoComplete />;
  }
}`,...(L=(y=i.parameters)==null?void 0:y.docs)==null?void 0:L.source}}};var D,R,z;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
import Input from 'meticulous-ui/components/Input/Input';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
    <Input label='Disabled without value' value='' theme='blue' size='30' onChange={() => {}} disabled />
    <Input label='Disabled with value' value='Default value' theme='blue' size='30' onChange={() => {}} disabled />
  </div>
);
        \`
      }
    }
  },
  render: () => {
    const [val1, setVal1] = useState('');
    const [val2, setVal2] = useState('Default value');
    const onChange1 = v => setVal1(v.target.value);
    const onChange2 = v => setVal2(v.target.value);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.8rem'
    }}>
        <Input label='Disabled without value' value={val1} theme='blue' size='30' onChange={onChange1} disabled />
        <Input label='Disabled with value' value={val2} theme='blue' size='30' onChange={onChange2} disabled />
      </div>;
  }
}`,...(z=(R=p.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};var H,j,W;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'With Helper Text',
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
import Input from 'meticulous-ui/components/Input/Input';

const MAX_CHARS_LIMIT = 30;

const HelperText = () => {
  const [val, setVal] = useState('');
  const onChange = (e) => {
    if (e.target.value.length <= MAX_CHARS_LIMIT) setVal(e.target.value);
  };
  return (
    <Input
      label='With helper text'
      value={val}
      theme='blue'
      size='30'
      onChange={onChange}
      helperText={\\\`\\\${MAX_CHARS_LIMIT - val.length}/\\\${MAX_CHARS_LIMIT} characters allowed\\\`}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const MAX_CHARS_LIMIT = 30;
    const [val1, setVal1] = useState('');
    const onChange1 = v => {
      if (v.target.value.length <= MAX_CHARS_LIMIT) setVal1(v.target.value);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input label='With helper text' value={val1} theme='blue' size='30' onChange={onChange1} helperText={\`\${MAX_CHARS_LIMIT - val1.length}/\${MAX_CHARS_LIMIT} characters allowed\`} />
      </div>;
  }
}`,...(W=(j=m.parameters)==null?void 0:j.docs)==null?void 0:W.source}}};var E,X,O;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Error State',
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
import Input from 'meticulous-ui/components/Input/Input';

const MAX_CHARS_LIMIT = 10;

const ErrorState = () => {
  const [val, setVal] = useState('This value exceeds limit.');
  return (
    <Input
      label='Error State'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value.slice(0, MAX_CHARS_LIMIT))}
      helperText={\\\`Max. \\\${MAX_CHARS_LIMIT} characters allowed\\\`}
      hasError={val.length > MAX_CHARS_LIMIT}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const MAX_CHARS_LIMIT = 10;
    const [val1, setVal1] = useState('This value exceeds limit.');
    const onChange1 = v => {
      setVal1(v.target.value.slice(0, MAX_CHARS_LIMIT));
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input label='Error State' value={val1} theme='blue' size='30' onChange={onChange1} helperText={\`Max. \${MAX_CHARS_LIMIT} characters allowed\`} hasError={val1.length > MAX_CHARS_LIMIT} />
      </div>;
  }
}`,...(O=(X=d.parameters)==null?void 0:X.docs)==null?void 0:O.source}}};var k,w,F;h.parameters={...h.parameters,docs:{...(k=h.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Auto Focus',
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
import Input from 'meticulous-ui/components/Input/Input';

const AutoFocus = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='Auto Focus'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      autoFocus
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const MAX_CHARS_LIMIT = 10;
    const [val1, setVal1] = useState('');
    const onChange1 = v => {
      setVal1(v.target.value);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input label='Auto Focus' value={val1} theme='blue' size='30' onChange={onChange1} autoFocus />
      </div>;
  }
}`,...(F=(w=h.parameters)==null?void 0:w.docs)==null?void 0:F.source}}};var $,B,N;v.parameters={...v.parameters,docs:{...($=v.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Without Label',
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
import Input from 'meticulous-ui/components/Input/Input';

const WithoutLabel = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      placeholder='With helper text'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [val1, setVal1] = useState('');
    const onChange1 = v => {
      setVal1(v.target.value);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input placeholder='With helper text' value={val1} theme='blue' size='30' onChange={onChange1} />
      </div>;
  }
}`,...(N=(B=v.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var U,P,q;I.parameters={...I.parameters,docs:{...(U=I.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'With Left Icon',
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
import Input from 'meticulous-ui/components/Input/Input';
import Search from 'meticulous-ui/components/Icons/Search';

const WithLeftIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='With Left Icon'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      leftIcon={Search}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [val1, setVal1] = useState('');
    const onChange1 = v => {
      setVal1(v.target.value);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input label='With Left Icon' value={val1} theme='blue' size='30' onChange={onChange1} leftIcon={Search} />
      </div>;
  }
}`,...(q=(P=I.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var G,J,K;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'With Right Icon',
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
import Input from 'meticulous-ui/components/Input/Input';
import StarOutline from 'meticulous-ui/components/Icons/StarOutline';

const WithRightIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Input
      label='With Right Icon'
      value={val}
      theme='blue'
      size='30'
      onChange={(e) => setVal(e.target.value)}
      rightIcon={StarOutline}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [val1, setVal1] = useState('');
    const onChange1 = v => {
      setVal1(v.target.value);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Input label='With Right Icon' value={val1} theme='blue' size='30' onChange={onChange1} rightIcon={StarOutline} />
      </div>;
  }
}`,...(K=(J=g.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,Y,Z;b.parameters={...b.parameters,docs:{...(Q=b.parameters)==null?void 0:Q.docs,source:{originalSource:`darkStory(Default, \`
import Input from 'meticulous-ui/components/Input/Input';

const App = () => (
  <Input isDark name='email' label='Email' />
);
\`)`,...(Z=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};const ce=["Default","DifferentColor","NoAutoComplete","Disabled","HelperText","ErrorState","AutoFocus","WithoutLabel","WithLeftIcon","WithRightIcon","Dark"],ge=Object.freeze(Object.defineProperty({__proto__:null,AutoFocus:h,Dark:b,Default:u,DifferentColor:c,Disabled:p,ErrorState:d,HelperText:m,NoAutoComplete:i,WithLeftIcon:I,WithRightIcon:g,WithoutLabel:v,__namedExportsOrder:ce,default:ue},Symbol.toStringTag,{value:"Module"}));export{u as D,d as E,m as H,ge as I,I as W,c as a,p as b,g as c,b as d};
