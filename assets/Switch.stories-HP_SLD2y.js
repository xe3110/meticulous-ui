import{r as C,j as e,B as l,R as r,Z as p,J as T,w as n,Y as R,A as N}from"./iframe-8L9OTVvQ.js";import{S as a}from"./Switch-GEzsD7eC.js";import{C as c}from"./Check-D7Mz3_Zg.js";import{C as t}from"./Close-B3_f1DrX.js";import"./index-DhQtspSP.js";import{i as V,d as B}from"./themes-CWwJna3A.js";const J={title:"Atoms/Switch",component:a,parameters:{docs:{description:{component:"A toggle switch that reports `true`/`false` via `onChange`. Supports optional icons in the thumb and per-state colours and labels rendered inside the track."},source:{language:"jsx",code:`
import Switch from 'meticulous-ui/components/Switch';

const Example = () => (
  <Switch onChange={(val) => console.log(val)} />
);
        `}}},argTypes:{isDark:V,checked:{description:"Controlled checked state",control:"boolean"},defaultChecked:{description:"Initial state for uncontrolled usage",control:"boolean"},onColor:{description:"Track color when ON (any CSS color string)",control:"color"},offColor:{description:"Track color when OFF (any CSS color string)",control:"color"},onLabel:{description:"Label shown inside the track when ON",control:"text"},offLabel:{description:"Label shown inside the track when OFF",control:"text"},label:{description:"Accessible name for screen readers (use when no visible label is provided)",control:"text"},id:{description:"Forwarded to the underlying button — pair with an external <label htmlFor>",control:"text"},disabled:{description:"Disable interaction",control:"boolean"},isGlass:{description:"Renders the thumb as a frosted-glass lens — designed for dark or coloured backgrounds",control:"boolean"}}},M=o=>{var b;const[s,_]=C.useState((b=o.defaultChecked)!=null?b:!1);return e.jsx(a,{...o,checked:s,onChange:_})},i=M.bind({});i.args={defaultChecked:!1,disabled:!1,isGlass:!1,onLabel:"",offLabel:"",onColor:"",offColor:"",label:"",id:""};const f={name:"With Labels",parameters:{controls:{disable:!0},docs:{source:{language:"jsx",code:`
<Switch onLabel="Enabled" offLabel="Disabled" onChange={val => console.log(val)} />
        `}}},render:()=>{const[o,s]=C.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2rem",padding:"1rem"},children:[e.jsx(a,{checked:o,onChange:s,onLabel:"Enabled",offLabel:"Disabled",onColor:r.m500,offColor:l.m400}),e.jsx(a,{defaultChecked:!0,onLabel:"Online",offLabel:"Offline",onColor:T.m500,offColor:p.m400})]})}},d={name:"With Icons",parameters:{controls:{disable:!0},docs:{source:{language:"jsx",code:`
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';

<Switch
  onIcon={<Check size={14} color="white" />}
  offIcon={<Close size={12} color="white" />}
  onColor={green.m500}
  offColor={grey.m500}
  onLabel="Active"
  offLabel="Inactive"
  onChange={val => console.log(val)}
/>
        `}}},render:()=>{const[o,s]=C.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2.4rem",padding:"1rem"},children:[e.jsx(a,{checked:o,onChange:s,onIcon:e.jsx(c,{size:14,color:r.m600}),offIcon:e.jsx(t,{size:12,color:l.m600}),onColor:r.m100,offColor:l.m200,onLabel:"Active",offLabel:"Inactive"}),e.jsx(a,{defaultChecked:!0,onIcon:e.jsx(c,{size:14,color:"white"}),offIcon:e.jsx(t,{size:12,color:n}),onColor:T.m500,offColor:l.m500,onLabel:"On",offLabel:"Off"})]})}},m={name:"With Glass",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';
import { green, grey, white } from 'meticulous-ui/colors';

<Switch
  onLabel="Enabled"
  offLabel="Disabled"
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
  onChange={val => console.log(val)}
/>
        `}}},render:()=>{const[o,s]=C.useState(!1);return e.jsx("div",{style:{backgroundColor:l.m700,width:"100%",padding:"3rem 2rem"},children:e.jsx(a,{checked:o,onChange:s,onLabel:"Enabled",offLabel:"Disabled",onColor:r.m500,offColor:l.m400,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0})})}},h={name:"All States",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';
import { green, grey, purple, red, white } from 'meticulous-ui/colors';

{/* Default */}
<Switch defaultChecked={false} />

{/* On */}
<Switch defaultChecked />

{/* On — custom color */}
<Switch defaultChecked onColor={purple.m500} />

{/* Off — red off color */}
<Switch defaultChecked={false} offColor={red.m600} />

{/* Disabled off */}
<Switch defaultChecked={false} disabled />

{/* Disabled on */}
<Switch defaultChecked disabled />

{/* Glass — off */}
<Switch
  defaultChecked={false}
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — on */}
<Switch
  defaultChecked
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — off — red off color */}
<Switch
  defaultChecked={false}
  onColor={green.m500}
  offColor={red.m600}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — disabled off */}
<Switch
  defaultChecked={false}
  disabled
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — disabled on */}
<Switch
  defaultChecked
  disabled
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2rem",padding:"1rem"},children:[[{label:"Off",props:{defaultChecked:!1}},{label:"On",props:{defaultChecked:!0}},{label:"On — custom color",props:{defaultChecked:!0,onColor:R.m500}},{label:"Off — red off color",props:{defaultChecked:!1,offColor:p.m600}},{label:"Disabled off",props:{defaultChecked:!1,disabled:!0}},{label:"Disabled on",props:{defaultChecked:!0,disabled:!0}}].map(({label:o,props:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.6rem"},children:[e.jsx(a,{...s}),e.jsx("span",{style:{fontSize:"1.3rem",color:N("textSecondary",l.m600)},children:o})]},o)),e.jsx("div",{style:{backgroundColor:l.m700,borderRadius:"0.8rem",padding:"1.6rem",display:"flex",flexDirection:"column",gap:"2.6rem",marginTop:"0.4rem"},children:[{label:"Glass — off",props:{defaultChecked:!1,onColor:r.m500,offColor:l.m400,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0}},{label:"Glass — on",props:{defaultChecked:!0,onColor:r.m500,offColor:l.m400,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0}},{label:"Glass — off — red off color",props:{defaultChecked:!1,onColor:r.m500,offColor:p.m600,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0}},{label:"Glass — disabled off",props:{defaultChecked:!1,disabled:!0,onColor:r.m500,offColor:l.m400,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0}},{label:"Glass — disabled on",props:{defaultChecked:!0,disabled:!0,onColor:r.m500,offColor:l.m400,onIcon:e.jsx(c,{size:14,color:n}),offIcon:e.jsx(t,{size:12,color:n}),isGlass:!0}}].map(({label:o,props:s})=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.6rem"},children:[e.jsx(a,{...s}),e.jsx("span",{style:{fontSize:"1.3rem",color:l.m200},children:o})]},o))})]})},u=B(i,`
import Switch from 'meticulous-ui/components/Switch';

const App = () => (
  <Switch isDark checked={checked} onChange={setChecked} label='Wi-Fi' />
);
`);var g,k,w;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`args => {
  const [on, setOn] = useState(args.defaultChecked ?? false);
  return <Switch {...args} checked={on} onChange={setOn} />;
}`,...(w=(k=i.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var I,S,x;f.parameters={...f.parameters,docs:{...(I=f.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'With Labels',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
<Switch onLabel="Enabled" offLabel="Disabled" onChange={val => console.log(val)} />
        \`
      }
    }
  },
  render: () => {
    const [on, setOn] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      padding: '1rem'
    }}>
        <Switch checked={on} onChange={setOn} onLabel='Enabled' offLabel='Disabled' onColor={green.m500} offColor={grey.m400} />
        <Switch defaultChecked onLabel='Online' offLabel='Offline' onColor={blue.m500} offColor={red.m400} />
      </div>;
  }
}`,...(x=(S=f.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};var y,z,G;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'With Icons',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';

<Switch
  onIcon={<Check size={14} color="white" />}
  offIcon={<Close size={12} color="white" />}
  onColor={green.m500}
  offColor={grey.m500}
  onLabel="Active"
  offLabel="Inactive"
  onChange={val => console.log(val)}
/>
        \`
      }
    }
  },
  render: () => {
    const [on, setOn] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '2.4rem',
      padding: '1rem'
    }}>
        <Switch checked={on} onChange={setOn} onIcon={<Check size={14} color={green.m600} />} offIcon={<Close size={12} color={grey.m600} />} onColor={green.m100} offColor={grey.m200} onLabel='Active' offLabel='Inactive' />
        <Switch defaultChecked onIcon={<Check size={14} color='white' />} offIcon={<Close size={12} color={white} />} onColor={blue.m500} offColor={grey.m500} onLabel='On' offLabel='Off' />
      </div>;
  }
}`,...(G=(z=d.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var v,j,L;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'With Glass',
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
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';
import { green, grey, white } from 'meticulous-ui/colors';

<Switch
  onLabel="Enabled"
  offLabel="Disabled"
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
  onChange={val => console.log(val)}
/>
        \`
      }
    }
  },
  render: () => {
    const [on, setOn] = useState(false);
    return <div style={{
      backgroundColor: grey.m700,
      width: '100%',
      padding: '3rem 2rem'
    }}>
        <Switch checked={on} onChange={setOn} onLabel='Enabled' offLabel='Disabled' onColor={green.m500} offColor={grey.m400} onIcon={<Check size={14} color={white} />} offIcon={<Close size={12} color={white} />} isGlass />
      </div>;
  }
}`,...(L=(j=m.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var O,D,W;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'All States',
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
import Check from 'meticulous-ui/components/Icons/Check';
import Close from 'meticulous-ui/components/Icons/Close';
import { green, grey, purple, red, white } from 'meticulous-ui/colors';

{/* Default */}
<Switch defaultChecked={false} />

{/* On */}
<Switch defaultChecked />

{/* On — custom color */}
<Switch defaultChecked onColor={purple.m500} />

{/* Off — red off color */}
<Switch defaultChecked={false} offColor={red.m600} />

{/* Disabled off */}
<Switch defaultChecked={false} disabled />

{/* Disabled on */}
<Switch defaultChecked disabled />

{/* Glass — off */}
<Switch
  defaultChecked={false}
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — on */}
<Switch
  defaultChecked
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — off — red off color */}
<Switch
  defaultChecked={false}
  onColor={green.m500}
  offColor={red.m600}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — disabled off */}
<Switch
  defaultChecked={false}
  disabled
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>

{/* Glass — disabled on */}
<Switch
  defaultChecked
  disabled
  onColor={green.m500}
  offColor={grey.m400}
  onIcon={<Check size={14} color={white} />}
  offIcon={<Close size={12} color={white} />}
  isGlass
/>
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    padding: '1rem'
  }}>
      {[{
      label: 'Off',
      props: {
        defaultChecked: false
      }
    }, {
      label: 'On',
      props: {
        defaultChecked: true
      }
    }, {
      label: 'On — custom color',
      props: {
        defaultChecked: true,
        onColor: purple.m500
      }
    }, {
      label: 'Off — red off color',
      props: {
        defaultChecked: false,
        offColor: red.m600
      }
    }, {
      label: 'Disabled off',
      props: {
        defaultChecked: false,
        disabled: true
      }
    }, {
      label: 'Disabled on',
      props: {
        defaultChecked: true,
        disabled: true
      }
    }].map(({
      label,
      props
    }) => <div key={label} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1.6rem'
    }}>
          <Switch {...props} />
          <span style={{
        fontSize: '1.3rem',
        color: themeVar('textSecondary', grey.m600)
      }}>
            {label}
          </span>
        </div>)}
      <div style={{
      backgroundColor: grey.m700,
      borderRadius: '0.8rem',
      padding: '1.6rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2.6rem',
      marginTop: '0.4rem'
    }}>
        {[{
        label: 'Glass — off',
        props: {
          defaultChecked: false,
          onColor: green.m500,
          offColor: grey.m400,
          onIcon: <Check size={14} color={white} />,
          offIcon: <Close size={12} color={white} />,
          isGlass: true
        }
      }, {
        label: 'Glass — on',
        props: {
          defaultChecked: true,
          onColor: green.m500,
          offColor: grey.m400,
          onIcon: <Check size={14} color={white} />,
          offIcon: <Close size={12} color={white} />,
          isGlass: true
        }
      }, {
        label: 'Glass — off — red off color',
        props: {
          defaultChecked: false,
          onColor: green.m500,
          offColor: red.m600,
          onIcon: <Check size={14} color={white} />,
          offIcon: <Close size={12} color={white} />,
          isGlass: true
        }
      }, {
        label: 'Glass — disabled off',
        props: {
          defaultChecked: false,
          disabled: true,
          onColor: green.m500,
          offColor: grey.m400,
          onIcon: <Check size={14} color={white} />,
          offIcon: <Close size={12} color={white} />,
          isGlass: true
        }
      }, {
        label: 'Glass — disabled on',
        props: {
          defaultChecked: true,
          disabled: true,
          onColor: green.m500,
          offColor: grey.m400,
          onIcon: <Check size={14} color={white} />,
          offIcon: <Close size={12} color={white} />,
          isGlass: true
        }
      }].map(({
        label,
        props
      }) => <div key={label} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.6rem'
      }}>
            <Switch {...props} />
            <span style={{
          fontSize: '1.3rem',
          color: grey.m200
        }}>{label}</span>
          </div>)}
      </div>
    </div>
}`,...(W=(D=h.parameters)==null?void 0:D.docs)==null?void 0:W.source}}};var A,E,F;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`darkStory(Default, \`
import Switch from 'meticulous-ui/components/Switch';

const App = () => (
  <Switch isDark checked={checked} onChange={setChecked} label='Wi-Fi' />
);
\`)`,...(F=(E=u.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};const P=["Default","WithLabels","WithIcons","WithGlass","States","Dark"],U=Object.freeze(Object.defineProperty({__proto__:null,Dark:u,Default:i,States:h,WithGlass:m,WithIcons:d,WithLabels:f,__namedExportsOrder:P,default:J},Symbol.toStringTag,{value:"Module"}));export{i as D,U as S,f as W,d as a,m as b,h as c,u as d};
