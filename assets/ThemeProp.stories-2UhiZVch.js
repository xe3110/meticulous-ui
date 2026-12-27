import{g as D,r,j as o}from"./iframe-8L9OTVvQ.js";import"./index-CGl1pFpH.js";import"./index-fT-IrcRA.js";import"./index-DBLFB2s-.js";import{F as P}from"./index-kJS9UWF_.js";import"./index-6uYignfs.js";import{L as k}from"./Loader-CEpr8dtA.js";import"./index-qwDH6Mzp.js";import"./index-DJNnV8pR.js";import"./index-CaasljSv.js";import"./index-VDASIzmy.js";import{S as N}from"./Sidebar-DO42m_xX.js";import{S as E}from"./Spinner-DAH142iG.js";import{T as O}from"./index-C5kAnb-3.js";import{T as R}from"./index-D2O4Efxe.js";import{T as _}from"./Timer-BZzJ_NSL.js";import{u as I}from"./useDisclosure-DKkNi6rw.js";import{t as L}from"./themes-CWwJna3A.js";import{B as M}from"./Button-B9Udg181.js";import{I as B}from"./Input-27LiMGMG.js";import{C as A}from"./Checkbox-NYNqyWaD.js";import{R as F}from"./RadioGroup-BcNHTbwQ.js";import{D as H}from"./Dropdown-BIh761ja.js";import{S as w}from"./Selectbox-YU_ZB-5l.js";import{O as z}from"./OtpInput-Bv2M3do9.js";import{D as G}from"./DatePicker-Bu6QGHfx.js";import{P as U}from"./Pagination-BvPCZwMX.js";import{L as J}from"./Link-NeN-6hSo.js";import{M as Y}from"./Modal-CHyS_xkn.js";const q=[{value:"monthly",label:"Monthly"},{value:"yearly",label:"Yearly"}],K=[{value:"in",label:"India"},{value:"de",label:"Germany"},{value:"jp",label:"Japan"}],Q=[{value:"email",label:"Email"},{value:"sms",label:"SMS"},{value:"push",label:"Push"}],V=D.div`
  display: grid;
  gap: 2.4rem;
  justify-items: start;
  font-family: sans-serif;
`,c=({theme:e})=>{const{isOpen:u,open:d,close:g}=I(),[f,b]=r.useState(!0),[x,j]=r.useState("monthly"),[S,h]=r.useState("in"),[v,y]=r.useState(2),[T,C]=r.useState(["email"]);return o.jsxs(V,{children:[o.jsx(M,{theme:e,onClick:d,children:"Open"}),o.jsx(B,{name:"name",label:"Name",theme:e}),o.jsx(R,{name:"notes",label:"Notes",theme:e}),o.jsx(A,{label:"Subscribe",value:f,onChange:b,theme:e}),o.jsx(F,{name:"plan",ariaLabel:"Plan",options:q,value:x,onChange:j,theme:e}),o.jsx(H,{options:K,value:S,onChange:h,theme:e}),o.jsx(w,{options:Q,value:T,onChange:C,theme:e}),o.jsx(z,{length:4,theme:e}),o.jsx(O,{"aria-label":"Example",items:[{id:1,label:"First",content:"One"},{id:2,label:"Second",content:"Two"}],theme:e}),o.jsx(G,{theme:e}),o.jsx(P,{theme:e}),o.jsx(U,{pageNumber:v,setPageNumber:y,totalPages:5,theme:e}),o.jsx(J,{href:"#",theme:e,children:"Read more"}),o.jsx(k,{theme:e}),o.jsx(E,{theme:e}),o.jsx(_,{size:16,theme:e}),o.jsx(N,{style:{minHeight:0},storeName:"Acme",navItems:[{id:"home",label:"Home",badge:3},{id:"team",label:"Team"}],activeId:"home",theme:e}),o.jsx(Y,{isOpen:u,onClose:g,title:"Edit",theme:e,children:"The header line uses the theme."})]})},W={title:"Foundation/Theme Prop",component:c,argTypes:{theme:L},parameters:{docs:{description:{component:"Every component here takes the same `theme` prop: a palette name such as `teal`, or a palette object from `meticulous-ui/colors`."}}}},a=e=>o.jsx(c,{...e});a.args={theme:"teal"};const t={render:a,args:a.args,globals:{colorMode:"dark"},parameters:{docs:{source:{language:"jsx",code:`<RootComponent isDark>
  <Button theme='teal'>Save</Button>
</RootComponent>`}}}};a.__docgenInfo={description:"",methods:[],displayName:"Default"};var s,n,l;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:"args => <ThemePropDemo {...args} />",...(l=(n=a.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var m,i,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: Default,
  args: Default.args,
  globals: {
    colorMode: 'dark'
  },
  parameters: {
    docs: {
      source: {
        language: 'jsx',
        code: \`<RootComponent isDark>
  <Button theme='teal'>Save</Button>
</RootComponent>\`
      }
    }
  }
}`,...(p=(i=t.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};const X=["Default","Dark"],ke=Object.freeze(Object.defineProperty({__proto__:null,Dark:t,Default:a,__namedExportsOrder:X,default:W},Symbol.toStringTag,{value:"Module"}));export{a as D,ke as T,t as a};
