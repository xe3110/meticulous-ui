import{r as s,j as n}from"./iframe-8L9OTVvQ.js";import{T as l}from"./index-D2O4Efxe.js";import{S as ee}from"./Search-D_9iLdzu.js";import{S as te}from"./StarOutline-CGDZ2q1Z.js";import{c as ae}from"./capFirstLetter-DOHAyPxm.js";import{T as ne,t as oe,i as re,a as le,d as se}from"./themes-CWwJna3A.js";const ce={title:"Atoms/Textarea",component:l,parameters:{docs:{description:{component:"A simple Textarea component that shows a box with content given by the user."},source:{language:"jsx",code:`
          import Textarea from 'meticulous-ui/components/Input/Textarea';

          function ExampleTextarea() {
            const [val, setVal] = useState('');
            const onChange = (v) => setVal(v.target.value);

            return (
              <Textarea name='description' label='Value' value={val} onChange={onChange} theme='blue' />
            )
          }
        `}}},argTypes:{isDark:re,theme:oe,name:{control:{type:"text"},description:"Defines the type of value of Textarea"},rows:{control:{type:"text"},description:"Defines the height of the Textarea"},cols:{control:{type:"text"},description:"Defines the width of the Textarea"},helperText:{control:{type:"text"},description:"Shows beneath the Textarea box, can be an error statement as well."},background:{control:{type:"text"},description:"Defines background color of Textarea box"},outerBackground:{control:{type:"text"},description:"Defines background color of Label, when over Textbox box line"},disabled:{control:{type:"boolean"},description:"Boolean prop, if true then disabled"},hasError:{control:{type:"boolean"},description:"Boolean prop, if true then error on Textarea is visible"},autoFocus:{control:{type:"boolean"},description:"Boolean prop, if true then auto focuses on Textarea"},isDynamic:{control:{type:"boolean"},description:"Boolean prop, if true then Textarea has no scroll or resize but dynamic height"},isResizeNone:{control:{type:"boolean"},description:"Boolean prop, if true then cannot resize Textarea"}}},c=e=>{const[a,t]=s.useState(""),o=r=>{t(r.target.value)};return n.jsx(l,{label:"Value",value:a,theme:e==null?void 0:e.theme,disabled:!!(e!=null&&e.disabled),hasError:!!(e!=null&&e.hasError),autoFocus:!!(e!=null&&e.autoFocus),isDynamic:!!(e!=null&&e.isDynamic),isResizeNone:!!(e!=null&&e.isResizeNone),helperText:e==null?void 0:e.helperText,background:e==null?void 0:e.background,outerBackground:e==null?void 0:e.outerBackground,rows:e==null?void 0:e.rows,cols:e==null?void 0:e.cols,onChange:o})},u={name:"Different Color",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const COLORS = ${ne};

const DifferentColor = () => {
  const [vals, setVals] = useState(Object.fromEntries(COLORS.map((c) => [c, ''])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      {COLORS.map((color) => (
        <Textarea
          key={color}
          label={color.charAt(0).toUpperCase() + color.slice(1)}
          value={vals[color]}
          theme={color}
          onChange={(e) => setVals((v) => ({ ...v, [color]: e.target.value }))}
        />
      ))}
    </div>
  );
};
        `}}},render:()=>{const[e,a]=s.useState({});return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.8rem"},children:le.map(t=>{var o;return n.jsx(l,{name:t,label:ae(t),value:(o=e[t])!=null?o:"",theme:t,onChange:r=>a(T=>({...T,[t]:r.target.value}))},t)})})}},i={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Textarea from 'meticulous-ui/components/Input/Textarea';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Textarea label='Disabled without value' value='' theme='blue' onChange={() => {}} disabled />
    <Textarea label='Disabled with value' value='Default value' theme='blue' onChange={() => {}} disabled />
  </div>
);
        `}}},render:()=>{const[e,a]=s.useState(""),[t,o]=s.useState("Default value"),r=f=>a(f.target.value),T=f=>o(f.target.value);return n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[n.jsx(l,{label:"Disabled without value",value:e,theme:"blue",onChange:r,disabled:!0}),n.jsx(l,{label:"Disabled with value",value:t,theme:"blue",onChange:T,disabled:!0})]})}},m={name:"With Dynamic Height",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const DynamicHeight = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Dynamic Height' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} isDynamic />
  );
};
        `}}},render:()=>{const[e,a]=s.useState(""),t=o=>{a(o.target.value)};return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:n.jsx(l,{label:"Dynamic Height",value:e,theme:"blue",onChange:t,isDynamic:!0})})}},p={name:"With Helper Text",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 30;

const HelperText = () => {
  const [val, setVal] = useState('');
  const onChange = (e) => {
    if (e.target.value.length <= MAX_CHARS_LIMIT) setVal(e.target.value);
  };
  return (
    <Textarea
      label='With helper text'
      value={val}
      theme='blue'
      onChange={onChange}
      helperText={\`\${MAX_CHARS_LIMIT - val.length}/\${MAX_CHARS_LIMIT} characters allowed\`}
    />
  );
};
        `}}},render:()=>{const[a,t]=s.useState(""),o=r=>{r.target.value.length<=30&&t(r.target.value)};return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:n.jsx(l,{label:"With helper text",value:a,theme:"blue",onChange:o,helperText:`${30-a.length}/30 characters allowed`})})}},h={name:"Error State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 20;

const ErrorState = () => {
  const [val, setVal] = useState('This value exceeds limit.');
  return (
    <Textarea
      label='Error State'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value.slice(0, MAX_CHARS_LIMIT))}
      helperText={\`Max. \${MAX_CHARS_LIMIT} characters allowed\`}
      hasError={val.length > MAX_CHARS_LIMIT}
    />
  );
};
        `}}},render:()=>{const[a,t]=s.useState("This value exceeds limit."),o=r=>{t(r.target.value.slice(0,20))};return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:n.jsx(l,{label:"Error State",value:a,theme:"blue",onChange:o,helperText:"Max. 20 characters allowed",hasError:a.length>20})})}},d={name:"Auto Focus",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const AutoFocus = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Auto Focus' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} autoFocus />
  );
};
        `}}},render:()=>{const[a,t]=s.useState(""),o=r=>{t(r.target.value)};return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:n.jsx(l,{label:"Auto Focus",value:a,theme:"blue",onChange:o,autoFocus:!0})})}},v={name:"Without Label",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const WithoutLabel = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea placeholder='Type something...' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} />
  );
};
        `}}},render:()=>{const[e,a]=s.useState(""),t=o=>{a(o.target.value)};return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:n.jsx(l,{placeholder:"With helper text",value:e,theme:"blue",onChange:t})})}},x={name:"With Left Icon",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import Search from 'meticulous-ui/components/Icons/Search';

const WithLeftIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Left Icon'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value)}
      leftIcon={Search}
    />
  );
};
        `}}},render:()=>{const[e,a]=s.useState("");return n.jsx(l,{label:"With Left Icon",value:e,theme:"blue",onChange:t=>a(t.target.value),leftIcon:ee})}},g={name:"With Right Icon",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import StarOutline from 'meticulous-ui/components/Icons/StarOutline';

const WithRightIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Right Icon'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value)}
      rightIcon={StarOutline}
    />
  );
};
        `}}},render:()=>{const[e,a]=s.useState("");return n.jsx(l,{label:"With Right Icon",value:e,theme:"blue",onChange:t=>a(t.target.value),rightIcon:te})}};c.storyName="Textarea";c.args={name:"Textarea",theme:"blue",helperText:"",background:"transparent",disabled:!1,hasError:!1,autoFocus:!1,isDynamic:!1,isResizeNone:!1,rows:"2",cols:"20"};const b=se(c,`
import Textarea from 'meticulous-ui/components/Input/Textarea';

const App = () => (
  <Textarea isDark name='notes' label='Notes' />
);
`);c.__docgenInfo={description:"",methods:[],displayName:"Default"};var S,C,I;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  const onChange = v => {
    setVal(v.target.value);
  };
  return <Textarea label='Value' value={val} theme={args?.theme} disabled={!!args?.disabled} hasError={!!args?.hasError} autoFocus={!!args?.autoFocus} isDynamic={!!args?.isDynamic} isResizeNone={!!args?.isResizeNone} helperText={args?.helperText} background={args?.background} outerBackground={args?.outerBackground} rows={args?.rows} cols={args?.cols} onChange={onChange} />;
}`,...(I=(C=c.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var A,y,_;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const COLORS = \${THEMES_SOURCE};

const DifferentColor = () => {
  const [vals, setVals] = useState(Object.fromEntries(COLORS.map((c) => [c, ''])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      {COLORS.map((color) => (
        <Textarea
          key={color}
          label={color.charAt(0).toUpperCase() + color.slice(1)}
          value={vals[color]}
          theme={color}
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
        {THEMES.map(theme => <Textarea key={theme} name={theme} label={capFirstLetter(theme)} value={vals[theme] ?? ''} theme={theme} onChange={e => setVals(prev => ({
        ...prev,
        [theme]: e.target.value
      }))} />)}
      </div>;
  }
}`,...(_=(y=u.parameters)==null?void 0:y.docs)==null?void 0:_.source}}};var D,M,V;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Textarea label='Disabled without value' value='' theme='blue' onChange={() => {}} disabled />
    <Textarea label='Disabled with value' value='Default value' theme='blue' onChange={() => {}} disabled />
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
      gap: '1rem'
    }}>
        <Textarea label='Disabled without value' value={val1} theme='blue' onChange={onChange1} disabled />
        <Textarea label='Disabled with value' value={val2} theme='blue' onChange={onChange2} disabled />
      </div>;
  }
}`,...(V=(M=i.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var L,R,H;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'With Dynamic Height',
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const DynamicHeight = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Dynamic Height' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} isDynamic />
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
        <Textarea label='Dynamic Height' value={val1} theme='blue' onChange={onChange1} isDynamic />
      </div>;
  }
}`,...(H=(R=m.parameters)==null?void 0:R.docs)==null?void 0:H.source}}};var j,E,W;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 30;

const HelperText = () => {
  const [val, setVal] = useState('');
  const onChange = (e) => {
    if (e.target.value.length <= MAX_CHARS_LIMIT) setVal(e.target.value);
  };
  return (
    <Textarea
      label='With helper text'
      value={val}
      theme='blue'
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
        <Textarea label='With helper text' value={val1} theme='blue' onChange={onChange1} helperText={\`\${MAX_CHARS_LIMIT - val1.length}/\${MAX_CHARS_LIMIT} characters allowed\`} />
      </div>;
  }
}`,...(W=(E=p.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var X,w,O;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 20;

const ErrorState = () => {
  const [val, setVal] = useState('This value exceeds limit.');
  return (
    <Textarea
      label='Error State'
      value={val}
      theme='blue'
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
    const MAX_CHARS_LIMIT = 20;
    const [val1, setVal1] = useState('This value exceeds limit.');
    const onChange1 = v => {
      setVal1(v.target.value.slice(0, MAX_CHARS_LIMIT));
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Textarea label='Error State' value={val1} theme='blue' onChange={onChange1} helperText={\`Max. \${MAX_CHARS_LIMIT} characters allowed\`} hasError={val1.length > MAX_CHARS_LIMIT} />
      </div>;
  }
}`,...(O=(w=h.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};var k,F,$;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const AutoFocus = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Auto Focus' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} autoFocus />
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
        <Textarea label='Auto Focus' value={val1} theme='blue' onChange={onChange1} autoFocus />
      </div>;
  }
}`,...($=(F=d.parameters)==null?void 0:F.docs)==null?void 0:$.source}}};var B,N,z;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';

const WithoutLabel = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea placeholder='Type something...' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} />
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
        <Textarea placeholder='With helper text' value={val1} theme='blue' onChange={onChange1} />
      </div>;
  }
}`,...(z=(N=v.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var U,P,q;x.parameters={...x.parameters,docs:{...(U=x.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';
import Search from 'meticulous-ui/components/Icons/Search';

const WithLeftIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Left Icon'
      value={val}
      theme='blue'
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
    const [val, setVal] = useState('');
    return <Textarea label='With Left Icon' value={val} theme='blue' onChange={v => setVal(v.target.value)} leftIcon={Search} />;
  }
}`,...(q=(P=x.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var G,J,K;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
import Textarea from 'meticulous-ui/components/Input/Textarea';
import StarOutline from 'meticulous-ui/components/Icons/StarOutline';

const WithRightIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Right Icon'
      value={val}
      theme='blue'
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
    const [val, setVal] = useState('');
    return <Textarea label='With Right Icon' value={val} theme='blue' onChange={v => setVal(v.target.value)} rightIcon={StarOutline} />;
  }
}`,...(K=(J=g.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,Y,Z;b.parameters={...b.parameters,docs:{...(Q=b.parameters)==null?void 0:Q.docs,source:{originalSource:`darkStory(Default, \`
import Textarea from 'meticulous-ui/components/Input/Textarea';

const App = () => (
  <Textarea isDark name='notes' label='Notes' />
);
\`)`,...(Z=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};const ue=["Default","DifferentColor","Disabled","DynamicHeight","HelperText","ErrorState","AutoFocus","WithoutLabel","WithLeftIcon","WithRightIcon","Dark"],xe=Object.freeze(Object.defineProperty({__proto__:null,AutoFocus:d,Dark:b,Default:c,DifferentColor:u,Disabled:i,DynamicHeight:m,ErrorState:h,HelperText:p,WithLeftIcon:x,WithRightIcon:g,WithoutLabel:v,__namedExportsOrder:ue,default:ce},Symbol.toStringTag,{value:"Module"}));export{c as D,h as E,p as H,xe as T,x as W,u as a,i as b,m as c,g as d,b as e};
