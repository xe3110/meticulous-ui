import{t as g,h as f,z as y,f as A,j as e,u as n,i as V,a as b}from"./iframe-8L9OTVvQ.js";import{A as i}from"./Accordion-BLaM9zm0.js";import{S as X,C as Z}from"./CheckDouble-bMlGlCJ4.js";import{I as q,L as J}from"./LockKeyholeOutline-C1St7vUh.js";import{S as ee}from"./StarOutline-CGDZ2q1Z.js";import{H as oe}from"./index-CD09Twvm.js";import{P as x}from"./index-CirOuCd8.js";import{i as ne,d as ie}from"./themes-CWwJna3A.js";const h=[{id:1,title:"What is meticulous-ui?",content:"meticulous-ui is a component library built for React applications. It provides accessible, themeable UI primitives so teams can ship consistent interfaces faster."},{id:2,title:"How do I install it?",content:"Run `npm install meticulous-ui` or `yarn add meticulous-ui`, then import components directly from their package paths."},{id:3,title:"Is it TypeScript compatible?",content:"Yes. Every component ships with a `.d.ts` declaration file so you get full type safety and editor autocomplete out of the box."}],te=[{id:"security",title:"Security & Privacy",icon:e.jsx(X,{size:20}),iconColor:g.m600,iconBackground:g.m50,content:"All data is encrypted at rest and in transit. We follow OWASP best practices and conduct quarterly security audits."},{id:"info",title:"How does billing work?",icon:e.jsx(q,{size:20}),iconColor:f.m600,iconBackground:f.m50,content:"You are billed monthly based on active seats. Unused seats can be removed at any time and take effect on the next billing cycle."},{id:"access",title:"Access & Permissions",icon:e.jsx(J,{size:20}),iconColor:y.m600,iconBackground:y.m50,content:"Admins can configure role-based access control at the workspace level. Permissions propagate to all projects within the workspace."},{id:"features",title:"Premium Features",icon:e.jsx(ee,{size:20}),iconColor:A.m600,iconBackground:A.m50,content:"Premium plans unlock advanced analytics, priority support, SSO, and custom branding. Upgrade any time from the billing settings."}],re={title:"Molecules/Accordion",component:i,parameters:{docs:{description:{component:"An Accordion component that expands and collapses content panels. Supports optional icons and simultaneous multi-panel expansion."},source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';

const items = [
  { id: 1, title: 'What is meticulous-ui?', content: 'A React component library.' },
  { id: 2, title: 'How do I install it?', content: 'npm install meticulous-ui' },
];

const Example = () => <Accordion items={items} />;
        `}}},argTypes:{isDark:ne,items:{description:"Array of accordion items — each requires `id`, `title`, and `content`; `icon` is optional"},allowMultiple:{description:"When `true`, multiple panels can be open at the same time",control:"boolean"},activeBackground:{description:"Background color applied to the expanded item — use a token from the colors palette e.g. `blue.m50`, `grey.m100`",control:"color"},iconColor:{description:"Default icon color for all items — overridden per-item via `item.iconColor`. Defaults to `black.m700`",control:"color"},itemBackground:{description:"Background color for resting (closed) items. Defaults to white, or the dark surface when `isDark`",control:"color"},itemBorderColor:{description:"Border color for all items. Defaults to the theme border",control:"color"}}},t=o=>e.jsx(i,{...o,items:h});t.args={allowMultiple:!1,activeBackground:void 0};const c={name:"Active Background",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';
import blue from 'meticulous-ui/colors/blue';
import teal from 'meticulous-ui/colors/teal';
import purple from 'meticulous-ui/colors/purple';
import grey from 'meticulous-ui/colors/grey';

// blue tint
<Accordion items={items} activeBackground={blue.m50} />

// teal tint
<Accordion items={items} activeBackground={teal.m50} />

// grey tint
<Accordion items={items} activeBackground={grey.m100} />
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:40},children:[{label:"blue.m50",bg:f.m50},{label:"teal.m50",bg:g.m50},{label:"purple.m50",bg:y.m50},{label:"grey.m100",bg:n.m100}].map(({label:o,bg:r})=>e.jsxs("div",{children:[e.jsxs("p",{style:{margin:"0 0 10px",fontSize:12,color:n.m500,fontFamily:"monospace"},children:["activeBackground=",`{${o}}`]}),e.jsx(i,{items:h,activeBackground:r})]},o))})},s={name:"Item Background",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';
import indigo from 'meticulous-ui/colors/indigo';
import teal from 'meticulous-ui/colors/teal';
import grey from 'meticulous-ui/colors/grey';

// default white
<Accordion items={items} />

// soft indigo
<Accordion items={items} itemBackground={indigo.m50} />

// soft teal
<Accordion items={items} itemBackground={teal.m50} />

// light grey
<Accordion items={items} itemBackground={grey.m50} />
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:40},children:[{label:"undefined (default)",bg:void 0},{label:"indigo.m50",bg:V.m50},{label:"teal.m50",bg:g.m50},{label:"grey.m50",bg:n.m50}].map(({label:o,bg:r})=>e.jsxs("div",{children:[e.jsxs("p",{style:{margin:"0 0 10px",fontSize:12,color:n.m500,fontFamily:"monospace"},children:["itemBackground=",`{${o}}`]}),e.jsx(i,{items:h,itemBackground:r})]},o))})},l={name:"With Icons",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';
import ShieldCheckOutline from 'meticulous-ui/components/Icons/ShieldCheckOutline';
import InfoCircleOutline from 'meticulous-ui/components/Icons/InfoCircleOutline';
import teal from 'meticulous-ui/colors/teal';
import blue from 'meticulous-ui/colors/blue';

const items = [
  {
    id: 'security',
    title: 'Security & Privacy',
    icon: <ShieldCheckOutline size={20} />,
    iconColor: teal.m600,
    iconBackground: teal.m50,
    content: 'All data is encrypted at rest and in transit.',
  },
  {
    id: 'info',
    title: 'How does billing work?',
    icon: <InfoCircleOutline size={20} />,
    iconColor: blue.m600,
    iconBackground: blue.m50,
    content: 'You are billed monthly based on active seats.',
  },
];

const WithIcons = () => <Accordion items={items} />;
        `}}},render:()=>e.jsx(i,{items:te})},a={name:"Icon Color — Accordion-level & Per-item Override",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';
import ShieldCheckOutline from 'meticulous-ui/components/Icons/ShieldCheckOutline';
import InfoCircleOutline from 'meticulous-ui/components/Icons/InfoCircleOutline';
import LockKeyholeOutline from 'meticulous-ui/components/Icons/LockKeyholeOutline';
import teal from 'meticulous-ui/colors/teal';
import blue from 'meticulous-ui/colors/blue';

// All icons use teal.m600 unless overridden per-item
const items = [
  {
    id: 1,
    title: 'Uses accordion-level color',
    icon: <ShieldCheckOutline size={20} />,
    content: 'This icon inherits teal.m600 from the accordion iconColor prop.',
  },
  {
    id: 2,
    title: 'Overrides with blue.m600',
    icon: <InfoCircleOutline size={20} />,
    iconColor: blue.m600,
    content: 'This icon overrides the accordion-level color with blue.m600.',
  },
  {
    id: 3,
    title: 'No override — inherits teal.m600',
    icon: <LockKeyholeOutline size={20} />,
    content: 'Back to the accordion-level teal.m600.',
  },
];

<Accordion items={items} iconColor={teal.m600} />
        `}}},render:()=>e.jsx(i,{iconColor:g.m600,items:[{id:1,title:"Uses accordion-level color",icon:e.jsx(X,{size:20}),content:"This icon inherits teal.m600 from the accordion iconColor prop."},{id:2,title:"Overrides with blue.m600",icon:e.jsx(q,{size:20}),iconColor:f.m600,content:"This icon overrides the accordion-level color with blue.m600."},{id:3,title:"No override — inherits teal.m600",icon:e.jsx(J,{size:20}),content:"Back to the accordion-level teal.m600."}]})},m={name:"Allow Multiple Open",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';

const items = [
  { id: 1, title: 'What is meticulous-ui?', content: 'A React component library.' },
  { id: 2, title: 'How do I install it?', content: 'npm install meticulous-ui' },
  { id: 3, title: 'Is it TypeScript compatible?', content: 'Yes, via .d.ts declaration files.' },
];

const AllowMultiple = () => <Accordion items={items} allowMultiple />;
        `}}},render:()=>e.jsx(i,{items:h,allowMultiple:!0})},ce=[{id:"steps",title:e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:["Getting Started",e.jsx("span",{style:{fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:20,background:b.m100,color:b.m700},children:"Recommended"})]}),content:e.jsx("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:8},children:["Install the package","Import the component","Pass your items array"].map((o,r)=>e.jsxs("li",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx(Z,{size:16,color:b.m600}),e.jsx(x,{style:{margin:0},children:o})]},r))})},{id:"code",title:e.jsxs("span",{children:["Installation"," ",e.jsx("span",{style:{fontWeight:400,fontSize:13,color:n.m500},children:"— npm or yarn"})]}),content:e.jsxs("div",{children:[e.jsx(x,{children:"Pick your package manager and run one of the following:"}),e.jsx("pre",{style:{background:n.m100,borderRadius:8,padding:"10px 14px",fontSize:13,margin:"8px 0 0",overflowX:"auto"},children:e.jsxs("code",{children:["npm install meticulous-ui",`
`,"yarn add meticulous-ui"]})})]})},{id:"props",title:e.jsx(oe,{style:{margin:0},children:"Supported Props"}),content:e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:13},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Prop","Type","Default"].map(o=>e.jsx("th",{style:{textAlign:"left",padding:"6px 10px",borderBottom:`1px solid ${n.m200}`,color:n.m700},children:o},o))})}),e.jsx("tbody",{children:[["items","AccordionItem[]","[]"],["allowMultiple","boolean","false"]].map(([o,r,Q])=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"6px 10px"},children:e.jsx("code",{children:o})}),e.jsx("td",{style:{padding:"6px 10px",color:f.m700},children:e.jsx("code",{children:r})}),e.jsx("td",{style:{padding:"6px 10px",color:n.m500},children:e.jsx("code",{children:Q})})]},o))})]})}],u={name:"Rich Content (JSX title & content)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';
import green from 'meticulous-ui/colors/green';
import grey from 'meticulous-ui/colors/grey';

const items = [
  {
    id: 'steps',
    title: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        Getting Started
        <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px',
          borderRadius: 20, background: green.m100, color: green.m700 }}>
          Recommended
        </span>
      </span>
    ),
    content: (
      <ol style={{ margin: 0, paddingLeft: 20 }}>
        <li><P>Install the package</P></li>
        <li><P>Import the component</P></li>
        <li><P>Pass your items array</P></li>
      </ol>
    ),
  },
  {
    id: 'props',
    title: <H6 style={{ margin: 0 }}>Supported Props</H6>,
    content: <P>items, allowMultiple</P>,
  },
];

const RichContent = () => <Accordion items={items} />;
        `}}},render:()=>e.jsx(i,{items:ce})},d={name:"Single Item",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import Accordion from 'meticulous-ui/components/Accordion';

const items = [
  { id: 1, title: 'What is meticulous-ui?', content: 'A React component library.' },
];

const SingleItem = () => <Accordion items={items} />;
        `}}},render:()=>e.jsx(i,{items:[{id:1,title:"What is meticulous-ui?",content:"meticulous-ui is a component library built for React applications. It provides accessible, themeable UI primitives so teams can ship consistent interfaces faster."}]})},p=ie(t,`
import Accordion from 'meticulous-ui/components/Accordion';

const App = () => (
  <Accordion isDark items={items} />
);
`);t.__docgenInfo={description:"",methods:[],displayName:"Default"};var k,I,v;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:"args => <Accordion {...args} items={BASIC_ITEMS} />",...(v=(I=t.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var S,C,j;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Active Background',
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
import Accordion from 'meticulous-ui/components/Accordion';
import blue from 'meticulous-ui/colors/blue';
import teal from 'meticulous-ui/colors/teal';
import purple from 'meticulous-ui/colors/purple';
import grey from 'meticulous-ui/colors/grey';

// blue tint
<Accordion items={items} activeBackground={blue.m50} />

// teal tint
<Accordion items={items} activeBackground={teal.m50} />

// grey tint
<Accordion items={items} activeBackground={grey.m100} />
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 40
  }}>
      {[{
      label: 'blue.m50',
      bg: blue.m50
    }, {
      label: 'teal.m50',
      bg: teal.m50
    }, {
      label: 'purple.m50',
      bg: purple.m50
    }, {
      label: 'grey.m100',
      bg: grey.m100
    }].map(({
      label,
      bg
    }) => <div key={label}>
          <p style={{
        margin: '0 0 10px',
        fontSize: 12,
        color: grey.m500,
        fontFamily: 'monospace'
      }}>
            activeBackground={\`{\${label}}\`}
          </p>
          <Accordion items={BASIC_ITEMS} activeBackground={bg} />
        </div>)}
    </div>
}`,...(j=(C=c.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var O,B,w;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Item Background',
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
import Accordion from 'meticulous-ui/components/Accordion';
import indigo from 'meticulous-ui/colors/indigo';
import teal from 'meticulous-ui/colors/teal';
import grey from 'meticulous-ui/colors/grey';

// default white
<Accordion items={items} />

// soft indigo
<Accordion items={items} itemBackground={indigo.m50} />

// soft teal
<Accordion items={items} itemBackground={teal.m50} />

// light grey
<Accordion items={items} itemBackground={grey.m50} />
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 40
  }}>
      {[{
      label: 'undefined (default)',
      bg: undefined
    }, {
      label: 'indigo.m50',
      bg: indigo.m50
    }, {
      label: 'teal.m50',
      bg: teal.m50
    }, {
      label: 'grey.m50',
      bg: grey.m50
    }].map(({
      label,
      bg
    }) => <div key={label}>
          <p style={{
        margin: '0 0 10px',
        fontSize: 12,
        color: grey.m500,
        fontFamily: 'monospace'
      }}>
            itemBackground={\`{\${label}}\`}
          </p>
          <Accordion items={BASIC_ITEMS} itemBackground={bg} />
        </div>)}
    </div>
}`,...(w=(B=s.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var P,z,T;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'With Icons',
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
import Accordion from 'meticulous-ui/components/Accordion';
import ShieldCheckOutline from 'meticulous-ui/components/Icons/ShieldCheckOutline';
import InfoCircleOutline from 'meticulous-ui/components/Icons/InfoCircleOutline';
import teal from 'meticulous-ui/colors/teal';
import blue from 'meticulous-ui/colors/blue';

const items = [
  {
    id: 'security',
    title: 'Security & Privacy',
    icon: <ShieldCheckOutline size={20} />,
    iconColor: teal.m600,
    iconBackground: teal.m50,
    content: 'All data is encrypted at rest and in transit.',
  },
  {
    id: 'info',
    title: 'How does billing work?',
    icon: <InfoCircleOutline size={20} />,
    iconColor: blue.m600,
    iconBackground: blue.m50,
    content: 'You are billed monthly based on active seats.',
  },
];

const WithIcons = () => <Accordion items={items} />;
        \`
      }
    }
  },
  render: () => <Accordion items={ICON_ITEMS} />
}`,...(T=(z=l.parameters)==null?void 0:z.docs)==null?void 0:T.source}}};var M,R,D;a.parameters={...a.parameters,docs:{...(M=a.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Icon Color — Accordion-level & Per-item Override',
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
import Accordion from 'meticulous-ui/components/Accordion';
import ShieldCheckOutline from 'meticulous-ui/components/Icons/ShieldCheckOutline';
import InfoCircleOutline from 'meticulous-ui/components/Icons/InfoCircleOutline';
import LockKeyholeOutline from 'meticulous-ui/components/Icons/LockKeyholeOutline';
import teal from 'meticulous-ui/colors/teal';
import blue from 'meticulous-ui/colors/blue';

// All icons use teal.m600 unless overridden per-item
const items = [
  {
    id: 1,
    title: 'Uses accordion-level color',
    icon: <ShieldCheckOutline size={20} />,
    content: 'This icon inherits teal.m600 from the accordion iconColor prop.',
  },
  {
    id: 2,
    title: 'Overrides with blue.m600',
    icon: <InfoCircleOutline size={20} />,
    iconColor: blue.m600,
    content: 'This icon overrides the accordion-level color with blue.m600.',
  },
  {
    id: 3,
    title: 'No override — inherits teal.m600',
    icon: <LockKeyholeOutline size={20} />,
    content: 'Back to the accordion-level teal.m600.',
  },
];

<Accordion items={items} iconColor={teal.m600} />
        \`
      }
    }
  },
  render: () => <Accordion iconColor={teal.m600} items={[{
    id: 1,
    title: 'Uses accordion-level color',
    icon: <ShieldCheckOutline size={20} />,
    content: 'This icon inherits teal.m600 from the accordion iconColor prop.'
  }, {
    id: 2,
    title: 'Overrides with blue.m600',
    icon: <InfoCircleOutline size={20} />,
    iconColor: blue.m600,
    content: 'This icon overrides the accordion-level color with blue.m600.'
  }, {
    id: 3,
    title: 'No override — inherits teal.m600',
    icon: <LockKeyholeOutline size={20} />,
    content: 'Back to the accordion-level teal.m600.'
  }]} />
}`,...(D=(R=a.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};var W,H,_;m.parameters={...m.parameters,docs:{...(W=m.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Allow Multiple Open',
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
import Accordion from 'meticulous-ui/components/Accordion';

const items = [
  { id: 1, title: 'What is meticulous-ui?', content: 'A React component library.' },
  { id: 2, title: 'How do I install it?', content: 'npm install meticulous-ui' },
  { id: 3, title: 'Is it TypeScript compatible?', content: 'Yes, via .d.ts declaration files.' },
];

const AllowMultiple = () => <Accordion items={items} allowMultiple />;
        \`
      }
    }
  },
  render: () => <Accordion items={BASIC_ITEMS} allowMultiple />
}`,...(_=(H=m.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var E,L,U;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Rich Content (JSX title & content)',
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
import Accordion from 'meticulous-ui/components/Accordion';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';
import green from 'meticulous-ui/colors/green';
import grey from 'meticulous-ui/colors/grey';

const items = [
  {
    id: 'steps',
    title: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        Getting Started
        <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px',
          borderRadius: 20, background: green.m100, color: green.m700 }}>
          Recommended
        </span>
      </span>
    ),
    content: (
      <ol style={{ margin: 0, paddingLeft: 20 }}>
        <li><P>Install the package</P></li>
        <li><P>Import the component</P></li>
        <li><P>Pass your items array</P></li>
      </ol>
    ),
  },
  {
    id: 'props',
    title: <H6 style={{ margin: 0 }}>Supported Props</H6>,
    content: <P>items, allowMultiple</P>,
  },
];

const RichContent = () => <Accordion items={items} />;
        \`
      }
    }
  },
  render: () => <Accordion items={RICH_ITEMS} />
}`,...(U=(L=u.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};var K,N,Y;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Single Item',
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
import Accordion from 'meticulous-ui/components/Accordion';

const items = [
  { id: 1, title: 'What is meticulous-ui?', content: 'A React component library.' },
];

const SingleItem = () => <Accordion items={items} />;
        \`
      }
    }
  },
  render: () => <Accordion items={[{
    id: 1,
    title: 'What is meticulous-ui?',
    content: 'meticulous-ui is a component library built for React applications. It provides accessible, themeable UI primitives so teams can ship consistent interfaces faster.'
  }]} />
}`,...(Y=(N=d.parameters)==null?void 0:N.docs)==null?void 0:Y.source}}};var F,$,G;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`darkStory(Default, \`
import Accordion from 'meticulous-ui/components/Accordion';

const App = () => (
  <Accordion isDark items={items} />
);
\`)`,...(G=($=p.parameters)==null?void 0:$.docs)==null?void 0:G.source}}};const se=["Default","ActiveBackground","ItemBackground","WithIcons","IconColorOverride","AllowMultiple","RichContent","SingleItem","Dark"],he=Object.freeze(Object.defineProperty({__proto__:null,ActiveBackground:c,AllowMultiple:m,Dark:p,Default:t,IconColorOverride:a,ItemBackground:s,RichContent:u,SingleItem:d,WithIcons:l,__namedExportsOrder:se,default:re},Symbol.toStringTag,{value:"Module"}));export{he as A,t as D,a as I,u as R,d as S,l as W,s as a,c as b,m as c,p as d};
