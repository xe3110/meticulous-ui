import{r as s,j as t,J as G}from"./iframe-8L9OTVvQ.js";import{D as u}from"./Dropdown-BIh761ja.js";import{H as K}from"./index-CD09Twvm.js";import{T as Q,a as $,t as X,i as Z,d as ee}from"./themes-CWwJna3A.js";const i=[{label:"New York",value:"New York"},{label:"Tokyo",value:"Tokyo"},{label:"Los Angeles",value:"Los Angeles"},{label:"San Francisco",value:"San Francisco"},{label:"Seoul",value:"Seoul"},{label:"Paris",value:"Paris"},{label:"Chicago",value:"Chicago"},{label:"Pyongyang",value:"Pyongyang",disabled:!0},{label:"Shanghai",value:"Shanghai"},{label:"London",value:"London"},{label:"Delhi",value:"Delhi"}],ne={title:"Molecules/Dropdown",component:u,parameters:{docs:{description:{component:"A Dropdown component to select one option out of many."},source:{language:"jsx",code:`
          import Dropdown from 'meticulous-ui/components/Dropdown';

          const OPTIONS = [
            { label: 'New York', value: 'New York' },
            { label: 'Tokyo', value: 'Tokyo' },
            { label: 'Los Angeles', value: 'Los Angeles' },
            { label: 'San Francisco', value: 'San Francisco' },
            { label: 'Seoul', value: 'Seoul' },
            { label: 'Paris', value: 'Paris' },
            { label: 'Chicago', value: 'Chicago' },
            { label: 'Pyongyang', value: 'Pyongyang', disabled: true },
            { label: 'Shanghai', value: 'Shanghai' },
            { label: 'London', value: 'London' },
            { label: 'Delhi', value: 'Delhi' },
          ];

          const DropdownWrapper = () => {
            const [value, setValue] = useState(null);

            const onChange = (v) => {
              setValue(v);
            };

            return (
              <Dropdown onChange={onChange} value={value} options={OPTIONS} placeholder='Select a value' />
            );
          };
        `}}},argTypes:{isDark:Z,theme:X,loaderColor:{description:"Color key for the loading spinner",control:"select",options:$},isLoading:{description:"Shows a spinner inside the trigger and disables interaction",control:"boolean"},isDisabled:{description:"Disables the dropdown",control:"boolean"},placeholder:{description:"Placeholder text shown when no value is selected",control:"text"},searchPh:{description:"Placeholder text for the search input",control:"text"},searchable:{description:"Adds a search input inside the dropdown menu",control:"boolean"},hasMore:{description:"Whether more options are available to load",control:"boolean"},isLoadingMore:{description:"Shows a spinner at the bottom while loading more options",control:"boolean"},options:{description:"Array of option objects: `{ value, label, disabled? }`"},value:{description:"Currently selected value (controlled)"},onChange:{description:"Called with the selected value when an option is picked"},width:{description:"CSS width of the dropdown trigger"},menuHeight:{description:"Maximum CSS height of the dropdown menu"},onLoadMore:{description:"Called when the user scrolls to the bottom of the list (infinite scroll)"}}},oe=({theme:e})=>{const[n,a]=s.useState(null),o=r=>{a(r)};return t.jsx(u,{onChange:o,value:n,options:i,placeholder:"Select a value",theme:e})},l=e=>{const[n,a]=s.useState(null),o=r=>{a(r)};return t.jsx(u,{...e,onChange:o,value:n,options:i})},c={name:"With Search",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithSearch = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      searchable
      options={OPTIONS}
      placeholder='Select a value'
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(null),a=o=>{n(o)};return t.jsx(u,{onChange:a,value:e,searchable:!0,options:i,placeholder:"Select a value"})}},d={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const Disabled = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select a value'
      isDisabled
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(null);return t.jsx(u,{onChange:n,value:e,options:i,placeholder:"Select a value",isDisabled:!0})}},p={name:"With Disabled Options",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithDisabledOptions = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS.map((v, i) => ({ ...v, disabled: i > 3 }))}
      placeholder='Select a value'
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(null),a=o=>{n(o)};return t.jsx(u,{onChange:a,value:e,options:i.map((o,r)=>({...o,disabled:r>3})),placeholder:"Select a value"})}},h={name:"With Async Load More",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithAsyncLoadMore = () => {
  const [options, setOptions] = useState(OPTIONS.slice(0, 10));
  const [value, setValue] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const handleLoadMore = () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      const nextBatch = OPTIONS.slice(options.length, options.length + 10);
      if (nextBatch.length > 0) {
        setOptions((prev) => [...prev, ...nextBatch]);
      } else {
        setHasMore(false);
      }
      setIsLoadingMore(false);
    }, 1500);
  };

  return (
    <Dropdown
      placeholder='Search and scroll down...'
      searchable
      value={value}
      onChange={setValue}
      options={options}
      onLoadMore={handleLoadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(i.slice(0,10)),[a,o]=s.useState(null),[r,D]=s.useState(!1),[b,z]=s.useState(!0),J=()=>{r||!b||(D(!0),setTimeout(()=>{const S=e.length,f=i.slice(S,S+10);f.length>0?n(q=>[...q,...f]):z(!1),D(!1)},1500))};return t.jsx(u,{placeholder:"Search and scroll down...",searchable:!0,value:a,onChange:S=>o(S),options:e,onLoadMore:J,hasMore:b,isLoadingMore:r,loaderColor:G.m500})}},m={name:"Loading State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const LoadingState = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select a value'
      isLoading
    />
  );
};
        `}}},render:()=>{const[e,n]=s.useState(null),a=o=>{n(o)};return t.jsx(u,{onChange:a,value:e,options:i,placeholder:"Select a value",isLoading:!0})}},g={name:"Different Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${Q};

const ThemeDropdown = ({ theme }) => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown onChange={setValue} value={value} options={OPTIONS} placeholder='Select a value' theme={theme} />
  );
};

const Themes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <H6>{theme}</H6>
        <ThemeDropdown theme={theme} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:$.map(e=>t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"2rem"},children:[t.jsx(K,{children:e}),t.jsx(oe,{theme:e})]},e))})};l.args={theme:"blue",width:"32rem",menuHeight:"32rem",loaderColor:"green",isLoading:!1,isDisabled:!1,placeholder:"Select a value",searchable:!1,hasMore:!1,isLoadingMore:!1,searchPh:"Search..."};const v=ee(l,`
import Dropdown from 'meticulous-ui/components/Dropdown';

const App = () => (
  <Dropdown isDark options={options} value={value} onChange={setValue} />
);
`);l.__docgenInfo={description:"",methods:[],displayName:"Default"};var w,M,L;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(null);
  const onChange = v => {
    setValue(v);
  };
  return <Dropdown {...args} onChange={onChange} value={value} options={OPTIONS} />;
}`,...(L=(M=l.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var O,T,y;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithSearch = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      searchable
      options={OPTIONS}
      placeholder='Select a value'
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState(null);
    const onChange = v => {
      setValue(v);
    };
    return <Dropdown onChange={onChange} value={value} searchable options={OPTIONS} placeholder='Select a value' />;
  }
}`,...(y=(T=c.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};var x,C,V;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
import Dropdown from 'meticulous-ui/components/Dropdown';

const Disabled = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select a value'
      isDisabled
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState(null);
    return <Dropdown onChange={setValue} value={value} options={OPTIONS} placeholder='Select a value' isDisabled />;
  }
}`,...(V=(C=d.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};var I,P,j;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithDisabledOptions = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS.map((v, i) => ({ ...v, disabled: i > 3 }))}
      placeholder='Select a value'
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState(null);
    const onChange = v => {
      setValue(v);
    };
    return <Dropdown onChange={onChange} value={value} options={OPTIONS.map((v, i) => ({
      ...v,
      disabled: i > 3
    }))} placeholder='Select a value' />;
  }
}`,...(j=(P=p.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var H,N,W;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'With Async Load More',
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
import Dropdown from 'meticulous-ui/components/Dropdown';

const WithAsyncLoadMore = () => {
  const [options, setOptions] = useState(OPTIONS.slice(0, 10));
  const [value, setValue] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const handleLoadMore = () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      const nextBatch = OPTIONS.slice(options.length, options.length + 10);
      if (nextBatch.length > 0) {
        setOptions((prev) => [...prev, ...nextBatch]);
      } else {
        setHasMore(false);
      }
      setIsLoadingMore(false);
    }, 1500);
  };

  return (
    <Dropdown
      placeholder='Search and scroll down...'
      searchable
      value={value}
      onChange={setValue}
      options={options}
      onLoadMore={handleLoadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    // 1. Manage options and loading state locally for the demo
    const [options, setOptions] = useState(OPTIONS.slice(0, 10)); // Start with first 10
    const [value, setValue] = useState(null);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const handleLoadMore = () => {
      // Prevent multiple calls if already loading or no more data
      if (isLoadingMore || !hasMore) return;
      setIsLoadingMore(true);

      // Simulate an API call delay
      setTimeout(() => {
        const currentLength = options.length;
        const nextBatch = OPTIONS.slice(currentLength, currentLength + 10);
        if (nextBatch.length > 0) {
          setOptions(prev => [...prev, ...nextBatch]);
        } else {
          setHasMore(false);
        }
        setIsLoadingMore(false);
      }, 1500); // 1.5s delay to see the spinner
    };
    return <Dropdown placeholder='Search and scroll down...' searchable value={value} onChange={v => setValue(v)} options={options} onLoadMore={handleLoadMore} hasMore={hasMore} isLoadingMore={isLoadingMore} loaderColor={blue.m500} // Match your theme
    />;
  }
}`,...(W=(N=h.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var k,E,A;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';

const LoadingState = () => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown
      onChange={setValue}
      value={value}
      options={OPTIONS}
      placeholder='Select a value'
      isLoading
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [value, setValue] = useState(null);
    const onChange = v => {
      setValue(v);
    };
    return <Dropdown onChange={onChange} value={value} options={OPTIONS} placeholder='Select a value' isLoading />;
  }
}`,...(A=(E=m.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var _,B,F;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
import { useState } from 'react';
import Dropdown from 'meticulous-ui/components/Dropdown';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = \${THEMES_SOURCE};

const ThemeDropdown = ({ theme }) => {
  const [value, setValue] = useState(null);
  return (
    <Dropdown onChange={setValue} value={value} options={OPTIONS} placeholder='Select a value' theme={theme} />
  );
};

const Themes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <H6>{theme}</H6>
        <ThemeDropdown theme={theme} />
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
    gap: '1rem'
  }}>
      {THEMES.map(clr => <div key={clr} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    }}>
          <H6>{clr}</H6>
          <DropdownThemeWrapper theme={clr} />
        </div>)}
    </div>
}`,...(F=(B=g.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var Y,R,U;v.parameters={...v.parameters,docs:{...(Y=v.parameters)==null?void 0:Y.docs,source:{originalSource:`darkStory(Default, \`
import Dropdown from 'meticulous-ui/components/Dropdown';

const App = () => (
  <Dropdown isDark options={options} value={value} onChange={setValue} />
);
\`)`,...(U=(R=v.parameters)==null?void 0:R.docs)==null?void 0:U.source}}};const ae=["Default","WithSearch","Disabled","WithDisabledOptions","WithAsyncLoadMore","LoadingState","Themes","Dark"],ie=Object.freeze(Object.defineProperty({__proto__:null,Dark:v,Default:l,Disabled:d,LoadingState:m,Themes:g,WithAsyncLoadMore:h,WithDisabledOptions:p,WithSearch:c,__namedExportsOrder:ae,default:ne},Symbol.toStringTag,{value:"Module"}));export{ie as D,m as L,g as T,c as W,l as a,d as b,p as c,h as d,v as e};
