import{r as o,j as t}from"./iframe-8L9OTVvQ.js";import{S as r}from"./Selectbox-YU_ZB-5l.js";import{H as Q}from"./index-CD09Twvm.js";import{t as U,a as X,d as $}from"./themes-CWwJna3A.js";const l=[{label:"New York",value:"New York"},{label:"Tokyo",value:"Tokyo"},{label:"Los Angeles",value:"Los Angeles"},{label:"San Francisco",value:"San Francisco"},{label:"Seoul",value:"Seoul"},{label:"Paris",value:"Paris"},{label:"Chicago",value:"Chicago"},{label:"Pyongyang",value:"Pyongyang",disabled:!0},{label:"Shanghai",value:"Shanghai"},{label:"London",value:"London"},{label:"Delhi",value:"Delhi"}],ee={title:"Molecules/Selectbox",component:r,parameters:{docs:{description:{component:"A multi-select dropdown where each option has a checkbox. The trigger shows how many items are selected."},source:{language:"jsx",code:`
import { useState } from 'react';
import Selectbox from 'meticulous-ui/components/Selectbox';

const OPTIONS = [
  { label: 'New York', value: 'New York' },
  { label: 'Tokyo', value: 'Tokyo' },
  { label: 'Los Angeles', value: 'Los Angeles' },
];

const SelectboxWrapper = () => {
  const [value, setValue] = useState([]);

  return (
    <Selectbox onChange={setValue} value={value} options={OPTIONS} placeholder='Select cities' />
  );
  argTypes: { isDark: isDarkArgType },
};
        `}}},argTypes:{theme:U,isDisabled:{description:"Disables the selectbox",control:"boolean"},placeholder:{description:"Placeholder text shown when nothing is selected",control:"text"},searchPh:{description:"Placeholder text for the search input",control:"text"},searchable:{description:"Adds a search input inside the dropdown menu",control:"boolean"},options:{description:"Array of option objects: `{ value, label, disabled? }`"},value:{description:"Array of currently selected values (controlled multi-select)"},onChange:{description:"Called with the updated array of selected values on each change"},width:{description:"CSS width of the selectbox trigger"},menuHeight:{description:"Maximum CSS height of the dropdown menu"},isLoading:{description:"Shows a spinner inside the trigger and disables interaction"},loaderColor:{description:"Color key for the loading spinner"},onLoadMore:{description:"Called when the user scrolls to the bottom of the list (infinite scroll)"},hasMore:{description:"Whether more options are available to load"},isLoadingMore:{description:"Shows a spinner at the bottom while loading more options"}}},n=e=>{const[a,s]=o.useState([]);return t.jsx(r,{...e,onChange:s,value:a,options:l})};n.args={theme:"blue",width:"30rem",menuHeight:"30rem",isDisabled:!1,placeholder:"Select cities",searchable:!1,searchPh:"Search..."};const c={name:"With Search",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Selectbox from 'meticulous-ui/components/Selectbox';

const WithSearch = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      searchable
      options={OPTIONS}
      placeholder='Select cities'
    />
  );
};
        `}}},render:()=>{const[e,a]=o.useState([]);return t.jsx(r,{onChange:a,value:e,searchable:!0,options:l,placeholder:"Select cities"})}},i={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Selectbox from 'meticulous-ui/components/Selectbox';

const Disabled = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select cities'
      isDisabled
    />
  );
};
        `}}},render:()=>{const[e,a]=o.useState([]);return t.jsx(r,{onChange:a,value:e,options:l,placeholder:"Select cities",isDisabled:!0})}},u={name:"With Disabled Options",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Selectbox from 'meticulous-ui/components/Selectbox';

const WithDisabledOptions = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      options={OPTIONS.map((v, i) => ({ ...v, disabled: i > 3 }))}
      placeholder='Select cities'
    />
  );
};
        `}}},render:()=>{const[e,a]=o.useState([]);return t.jsx(r,{onChange:a,value:e,options:l.map((s,S)=>({...s,disabled:S>3})),placeholder:"Select cities"})}},b=["New York","Tokyo","Los Angeles","San Francisco","Seoul","Paris","Chicago","Shanghai","London","Delhi","Berlin","Sydney","Toronto","Dubai","Singapore","Mumbai","São Paulo","Mexico City","Cairo","Bangkok","Istanbul","Jakarta","Lagos","Karachi","Osaka"].map(e=>({label:e,value:e})),f=7,ae=()=>{const[e,a]=o.useState([]),[s,S]=o.useState(b.slice(0,f)),[J,g]=o.useState(!1),[v,K]=o.useState(1),R=s.length<b.length,Z=o.useCallback(async()=>{g(!0),await new Promise(q=>setTimeout(q,1200));const x=v+1;S(b.slice(0,x*f)),K(x),g(!1)},[v]);return t.jsx(r,{options:s,onChange:a,value:e,placeholder:"Select cities",onLoadMore:Z,hasMore:R,isLoadingMore:J})},d={name:"Loading",parameters:{controls:{disable:!0},actions:{disable:!0}},render:()=>{const[e,a]=o.useState([]);return t.jsx(r,{options:l,onChange:a,value:e,placeholder:"Select cities",isLoading:!0})}},p={name:"Async Load More",parameters:{controls:{disable:!0},actions:{disable:!0}},render:()=>t.jsx(ae,{})},te=({theme:e})=>{const[a,s]=o.useState([]);return t.jsx(r,{onChange:s,value:a,options:l,placeholder:"Select cities",theme:e})},m={name:"Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0}},render:()=>t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:X.map(e=>t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"2rem"},children:[t.jsx(Q,{children:e}),t.jsx(te,{theme:e})]},e))})},h=$(n,`
import Selectbox from 'meticulous-ui/components/Selectbox';

const App = () => (
  <Selectbox isDark options={options} value={value} onChange={setValue} />
);
`);n.__docgenInfo={description:"",methods:[],displayName:"Default"};var y,O,D;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`args => {
  const [value, setValue] = useState([]);
  return <Selectbox {...args} onChange={setValue} value={value} options={OPTIONS} />;
}`,...(D=(O=n.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var T,C,V;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'With Search',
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
import Selectbox from 'meticulous-ui/components/Selectbox';

const WithSearch = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      searchable
      options={OPTIONS}
      placeholder='Select cities'
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState([]);
    return <Selectbox onChange={setValue} value={value} searchable options={OPTIONS} placeholder='Select cities' />;
  }
}`,...(V=(C=c.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};var L,P,k;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
import { useState } from 'react';
import Selectbox from 'meticulous-ui/components/Selectbox';

const Disabled = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select cities'
      isDisabled
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState([]);
    return <Selectbox onChange={setValue} value={value} options={OPTIONS} placeholder='Select cities' isDisabled />;
  }
}`,...(k=(P=i.parameters)==null?void 0:P.docs)==null?void 0:k.source}}};var j,w,I;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'With Disabled Options',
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
import Selectbox from 'meticulous-ui/components/Selectbox';

const WithDisabledOptions = () => {
  const [value, setValue] = useState([]);
  return (
    <Selectbox
      onChange={setValue}
      value={value}
      options={OPTIONS.map((v, i) => ({ ...v, disabled: i > 3 }))}
      placeholder='Select cities'
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState([]);
    return <Selectbox onChange={setValue} value={value} options={OPTIONS.map((v, i) => ({
      ...v,
      disabled: i > 3
    }))} placeholder='Select cities' />;
  }
}`,...(I=(w=u.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var A,M,W;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Loading',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    }
  },
  render: () => {
    const [value, setValue] = useState([]);
    return <Selectbox options={OPTIONS} onChange={setValue} value={value} placeholder='Select cities' isLoading />;
  }
}`,...(W=(M=d.parameters)==null?void 0:M.docs)==null?void 0:W.source}}};var N,_,E;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Async Load More',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    }
  },
  render: () => <AsyncLoadMoreWrapper />
}`,...(E=(_=p.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var H,Y,F;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Different Themes',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      {THEMES.map(clr => <div key={clr} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    }}>
          <H6>{clr}</H6>
          <SelectboxThemeWrapper theme={clr} />
        </div>)}
    </div>
}`,...(F=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:F.source}}};var B,z,G;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`darkStory(Default, \`
import Selectbox from 'meticulous-ui/components/Selectbox';

const App = () => (
  <Selectbox isDark options={options} value={value} onChange={setValue} />
);
\`)`,...(G=(z=h.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};const oe=["Default","WithSearch","Disabled","WithDisabledOptions","Loading","WithAsyncLoadMore","Themes","Dark"],ce=Object.freeze(Object.defineProperty({__proto__:null,Dark:h,Default:n,Disabled:i,Loading:d,Themes:m,WithAsyncLoadMore:p,WithDisabledOptions:u,WithSearch:c,__namedExportsOrder:oe,default:ee},Symbol.toStringTag,{value:"Module"}));export{n as D,d as L,ce as S,m as T,c as W,i as a,u as b,p as c,h as d};
