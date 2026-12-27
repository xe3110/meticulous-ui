import{r as o,j as n,g as U}from"./iframe-8L9OTVvQ.js";import"./index-CaasljSv.js";import{T as k,t as R,a as V}from"./themes-CWwJna3A.js";import{P as r}from"./Pagination-BvPCZwMX.js";const W={title:"Organisms/Pagination",component:r,parameters:{docs:{description:{component:"A simple pagination component to navigate through pages."},source:{language:"jsx",code:`
          import Pagination from 'meticulous-ui/components/Pagination';

          function Example() {
            const [page, setPage] = useState(1);

            return (
              <Pagination
                totalPages={10}
                pageNumber={page}
                setPageNumber={setPage}
                theme="blue"
                size="medium"
              />
            );
          }
        `}}},argTypes:{theme:R,size:{control:"select",options:["small","medium","large"]},totalPages:{control:{type:"number"},description:"Mandatory numeric prop representing total pages",defaultValue:0},pageNumber:{control:{type:"number"},description:"Mandatory numeric prop representing current page",defaultValue:0},isDisabled:{control:{type:"boolean"},description:"Boolean prop, if true then disabled",defaultValue:!1},setPageNumber:{action:"pageChanged"}}},s=e=>{const[a,t]=o.useState(e.pageNumber||1),p=P=>{t(P),e.setPageNumber(P)};return n.jsx(r,{...e,pageNumber:a,setPageNumber:p})},i={name:"Many Pages",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const ManyPages = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} />;
};
        `}}},render:()=>{const[e,a]=o.useState(1);return n.jsx(r,{pageNumber:e,totalPages:50,setPageNumber:a})}},m={name:"Different Colors",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const THEMES = ${k};

const ThemePagination = ({ theme }) => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} theme={theme} />;
};

const DifferentColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
    {THEMES.map((theme) => (
      <div key={theme}>
        <p style={{ width: '100%', textAlign: 'center', fontWeight: 600, fontSize: '1.6rem' }}>{theme.toUpperCase()}</p>
        <ThemePagination theme={theme} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>{const[e,a]=o.useState({});return n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.8rem"},children:V.map(t=>{var p;return n.jsxs("div",{children:[n.jsx($,{children:t}),n.jsx(r,{totalPages:50,pageNumber:(p=e[t])!=null?p:1,setPageNumber:P=>a(A=>({...A,[t]:P})),theme:t})]},t)})})}},u={name:"Small Size",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const SmallSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='small' />;
};
        `}}},render:()=>{const[e,a]=o.useState(1);return n.jsx(r,{pageNumber:e,totalPages:10,setPageNumber:a,size:"small"})}},g={name:"Medium Size",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const MediumSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='medium' />;
};
        `}}},render:()=>{const[e,a]=o.useState(1);return n.jsx(r,{pageNumber:e,totalPages:10,setPageNumber:a,size:"medium"})}},c={name:"Large Size",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const LargeSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' />;
};
        `}}},render:()=>{const[e,a]=o.useState(1);return n.jsx(r,{pageNumber:e,totalPages:10,setPageNumber:a,size:"large"})}},l={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const Disabled = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' isDisabled />;
};
        `}}},render:()=>{const[e,a]=o.useState(1);return n.jsx(r,{pageNumber:e,totalPages:10,setPageNumber:a,size:"large",isDisabled:!0})}},$=U.p`
  width: 100%;
  text-align: center;
  margin-top: 2.4rem;
  font-weight: 600;
  font-size: 1.6rem;
`;s.args={theme:"blue",size:"medium",totalPages:10,pageNumber:1};s.__docgenInfo={description:"",methods:[],displayName:"Default"};var b,d,N;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [pageNumber, setPageNumber] = useState(args.pageNumber || 1);
  const handlePageChange = num => {
    setPageNumber(num);
    args.setPageNumber(num);
  };
  return <Pagination {...args} pageNumber={pageNumber} setPageNumber={handlePageChange} />;
}`,...(N=(d=s.parameters)==null?void 0:d.docs)==null?void 0:N.source}}};var S,f,h;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Many Pages',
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
import Pagination from 'meticulous-ui/components/Pagination';

const ManyPages = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} />;
};
        \`
      }
    }
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 50;
    return <Pagination {...{
      pageNumber,
      totalPages,
      setPageNumber
    }} />;
  }
}`,...(h=(f=i.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var z,x,y;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
import Pagination from 'meticulous-ui/components/Pagination';

const THEMES = \${THEMES_SOURCE};

const ThemePagination = ({ theme }) => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} theme={theme} />;
};

const DifferentColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
    {THEMES.map((theme) => (
      <div key={theme}>
        <p style={{ width: '100%', textAlign: 'center', fontWeight: 600, fontSize: '1.6rem' }}>{theme.toUpperCase()}</p>
        <ThemePagination theme={theme} />
      </div>
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => {
    const [pages, setPages] = useState({});
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.8rem'
    }}>
        {THEMES.map(theme => <div key={theme}>
            <P>{theme}</P>
            <Pagination totalPages={50} pageNumber={pages[theme] ?? 1} setPageNumber={page => setPages(prev => ({
          ...prev,
          [theme]: page
        }))} theme={theme} />
          </div>)}
      </div>;
  }
}`,...(y=(x=m.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var j,D,M;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Small Size',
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
import Pagination from 'meticulous-ui/components/Pagination';

const SmallSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='small' />;
};
        \`
      }
    }
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;
    return <Pagination {...{
      pageNumber,
      totalPages,
      setPageNumber
    }} size='small' />;
  }
}`,...(M=(D=u.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};var E,v,T;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Medium Size',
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
import Pagination from 'meticulous-ui/components/Pagination';

const MediumSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='medium' />;
};
        \`
      }
    }
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;
    return <Pagination {...{
      pageNumber,
      totalPages,
      setPageNumber
    }} size='medium' />;
  }
}`,...(T=(v=g.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};var C,_,H;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Large Size',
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
import Pagination from 'meticulous-ui/components/Pagination';

const LargeSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' />;
};
        \`
      }
    }
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;
    return <Pagination {...{
      pageNumber,
      totalPages,
      setPageNumber
    }} size='large' />;
  }
}`,...(H=(_=c.parameters)==null?void 0:_.docs)==null?void 0:H.source}}};var L,O,w;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
import Pagination from 'meticulous-ui/components/Pagination';

const Disabled = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' isDisabled />;
};
        \`
      }
    }
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;
    return <Pagination {...{
      pageNumber,
      totalPages,
      setPageNumber
    }} size='large' isDisabled />;
  }
}`,...(w=(O=l.parameters)==null?void 0:O.docs)==null?void 0:w.source}}};const B=["Default","ManyPages","DifferentColors","SmallSize","MediumSize","LargeSize","Disabled"],J=Object.freeze(Object.defineProperty({__proto__:null,Default:s,DifferentColors:m,Disabled:l,LargeSize:c,ManyPages:i,MediumSize:g,SmallSize:u,__namedExportsOrder:B,default:W},Symbol.toStringTag,{value:"Module"}));export{s as D,i as M,J as P,u as S,m as a,l as b};
