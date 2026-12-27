import{g as x,a1 as m,r as s,j as e,a2 as L}from"./iframe-8L9OTVvQ.js";import{A as B}from"./Accordion-BLaM9zm0.js";import"./index-CGl1pFpH.js";import"./index-fT-IrcRA.js";import"./index-DBLFB2s-.js";import"./index-6uYignfs.js";import"./index-qwDH6Mzp.js";import"./index-CaasljSv.js";import"./index-VDASIzmy.js";import{R as F}from"./RootComponent-B5Q4gHMd.js";import"./index-BF5Ucw2C.js";import{S as H}from"./Switch-GEzsD7eC.js";import{T as $}from"./index-UsWq3Kxx.js";import{T as G}from"./index-C5kAnb-3.js";import{T as U}from"./Toast-BHnDr1Ap.js";import{T as V}from"./index-Cpytv7Yt.js";import{a as Y}from"./index-CD09Twvm.js";import{P as D}from"./index-CirOuCd8.js";import{u as z}from"./useDisclosure-DKkNi6rw.js";import{t as J}from"./themes-CWwJna3A.js";import{B as l}from"./Button-B9Udg181.js";import{L as W}from"./Link-NeN-6hSo.js";import{I as p}from"./Input-27LiMGMG.js";import{D as S}from"./Dropdown-BIh761ja.js";import{S as q}from"./Selectbox-YU_ZB-5l.js";import{C as K}from"./Checkbox-NYNqyWaD.js";import{R as Q}from"./RadioGroup-BcNHTbwQ.js";import{P as X}from"./Pagination-BvPCZwMX.js";import{D as c}from"./DatePicker-Bu6QGHfx.js";import{S as Z}from"./Shimmer-i77cJvTf.js";import{M as ee}from"./Modal-CHyS_xkn.js";const oe=[{value:"monthly",label:"Monthly"},{value:"yearly",label:"Yearly"}],j=[{value:"in",label:"India"},{value:"de",label:"Germany"},{value:"jp",label:"Japan"}],te=[{value:"email",label:"Email"},{value:"sms",label:"SMS"},{value:"push",label:"Push"}],b=x.div`
  display: grid;
  gap: ${m.xl};
  justify-items: start;
  padding: ${m.xl};
  font-family: sans-serif;
`,n=x.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${m.lg};
`,y=({theme:o,isDark:t,onToggle:i})=>{const{isOpen:C,open:v,close:T}=z(),[R,P]=s.useState(!0),[w,I]=s.useState("monthly"),[E,N]=s.useState("in"),[_,M]=s.useState(["email"]),[O,A]=s.useState(2);return e.jsxs(b,{children:[e.jsxs(n,{children:[e.jsx(H,{checked:t,onChange:i,label:"Dark mode"}),e.jsxs(D,{children:["Dark mode is ",t?"on":"off"]})]}),e.jsx(Y,{style:{margin:0},children:"Every component follows isDark"}),e.jsxs(n,{children:[e.jsx(l,{theme:o,onClick:v,children:"Open modal"}),e.jsx(V,{content:"Tooltips invert the page",children:e.jsx(l,{theme:o,children:"Hover"})}),e.jsx(l,{disabled:!0,children:"Disabled"}),e.jsx(W,{href:"#",theme:o,children:"Read more"})]}),e.jsx(p,{name:"name",label:"Name",theme:o,outerBackground:L.background}),e.jsxs(n,{children:[e.jsx(S,{options:j,value:E,onChange:N,theme:o}),e.jsx(q,{options:te,value:_,onChange:M,theme:o})]}),e.jsx(K,{label:"Subscribe",value:R,onChange:P,theme:o}),e.jsx(Q,{name:"plan",ariaLabel:"Plan",options:oe,value:w,onChange:I,theme:o}),e.jsx(G,{"aria-label":"Example",theme:o,items:[{id:1,label:"First",content:"First panel"},{id:2,label:"Second",content:"Second panel"}]}),e.jsx(B,{items:[{id:1,title:"What is isDark?",content:"A boolean prop."}]}),e.jsx($,{caption:"Members",columns:[{key:"name",header:"Name",isSortable:!0},{key:"role",header:"Role"}],data:[{id:1,name:"Asha",role:"Owner"},{id:2,name:"Ben",role:"Editor"}]}),e.jsx(X,{pageNumber:O,setPageNumber:A,totalPages:5,theme:o}),e.jsx(c,{theme:o}),e.jsx(U,{type:"success",title:"Saved",subtitle:"Your changes are live",duration:600}),e.jsx(Z,{width:"30rem",height:"4rem"}),e.jsx(ee,{isOpen:C,onClose:T,title:"Edit",theme:o,children:e.jsx(p,{name:"title",label:"Title",defaultValue:"Draft",theme:o})})]})},se={title:"Foundation/Dark Mode",component:y,argTypes:{theme:J},parameters:{layout:"fullscreen",hasOwnMode:!0,docs:{description:{component:"One `isDark` boolean switches every component. Set it once on `RootComponent` or `ThemeProvider`, or on a single component."},source:{language:"jsx",code:`
import { useState } from 'react';
import RootComponent from 'meticulous-ui/components/RootComponent';
import Switch from 'meticulous-ui/components/Switch';

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <RootComponent isDark={isDark}>
      <Switch checked={isDark} onChange={setIsDark} label='Dark mode' />
      <Page />
    </RootComponent>
  );
};
        `}}}},a=({theme:o})=>{const[t,i]=s.useState(!0);return e.jsx(F,{isDark:t,children:e.jsx(y,{theme:o,isDark:t,onToggle:i})})};a.args={theme:"blue"};const r=()=>{const[o,t]=s.useState("in");return e.jsxs(b,{children:[e.jsx(D,{children:"This page is light; only the second date picker sets isDark."}),e.jsxs(n,{children:[e.jsx(c,{isDark:!1}),e.jsx(c,{isDark:!0})]}),e.jsx(S,{options:j,value:o,onChange:t})]})};a.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"SingleComponent"};var u,d,h;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`({
  theme
}) => {
  const [isDark, setIsDark] = useState(true);
  return <RootComponent isDark={isDark}>
      <Demo theme={theme} isDark={isDark} onToggle={setIsDark} />
    </RootComponent>;
}`,...(h=(d=a.parameters)==null?void 0:d.docs)==null?void 0:h.source}}};var g,f,k;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`() => {
  const [country, setCountry] = useState('in');
  return <Stack>
      <P>This page is light; only the second date picker sets isDark.</P>
      <Row>
        <DatePicker isDark={false} />
        <DatePicker isDark />
      </Row>
      <Dropdown options={COUNTRIES} value={country} onChange={setCountry} />
    </Stack>;
}`,...(k=(f=r.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};const ae=["Default","SingleComponent"],Ae=Object.freeze(Object.defineProperty({__proto__:null,Default:a,SingleComponent:r,__namedExportsOrder:ae,default:se},Symbol.toStringTag,{value:"Module"}));export{Ae as D,r as S,a};
