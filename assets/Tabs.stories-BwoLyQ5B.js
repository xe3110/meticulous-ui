import{j as e,r as A}from"./iframe-8L9OTVvQ.js";import{T as i}from"./index-C5kAnb-3.js";import{I as C,L as M}from"./LockKeyholeOutline-C1St7vUh.js";import{S as O}from"./StarOutline-CGDZ2q1Z.js";import{i as k,t as E,d as N}from"./themes-CWwJna3A.js";const c=[{id:"overview",label:"Overview",content:"Project summary and recent activity."},{id:"members",label:"Members",content:"People with access to this project."},{id:"billing",label:"Billing",content:"Available to owners only.",disabled:!0},{id:"settings",label:"Settings",content:"Name, visibility and integrations."}],z=[{id:"info",label:"Info",icon:e.jsx(C,{size:18}),content:"Details."},{id:"access",label:"Access",icon:e.jsx(M,{size:18}),content:"Roles."},{id:"starred",label:"Starred",icon:e.jsx(O,{size:18}),content:"Favourites."}],W={title:"Navigation/Tabs",component:i,argTypes:{theme:E,isDark:k},parameters:{docs:{description:{component:"Switches between panels of related content. Follows the WAI-ARIA tabs pattern."},source:{language:"jsx",code:`
import Tabs from 'meticulous-ui/components/Tabs';

const items = [
  { id: 'overview', label: 'Overview', content: 'Project summary.' },
  { id: 'members', label: 'Members', content: 'People with access.' },
];

const App = () => <Tabs aria-label='Project' items={items} />;
        `}}}},t=l=>e.jsx(i,{...l,"aria-label":"Project",items:c});t.args={theme:"blue",variant:"line",orientation:"horizontal",activationMode:"automatic",isFitted:!1};const a=()=>e.jsx(i,{"aria-label":"Project",variant:"pill",items:c}),s=()=>e.jsx(i,{"aria-label":"Document",items:z,theme:"teal"}),o=()=>e.jsx(i,{"aria-label":"Project",orientation:"vertical",items:c}),F=()=>{const[l,w]=A.useState("members");return e.jsx(i,{"aria-label":"Project",items:c,value:l,onChange:w,isFitted:!0})},r=()=>e.jsx(F,{}),n=N(t,`
import Tabs from 'meticulous-ui/components/Tabs';

const App = () => (
  <Tabs isDark aria-label='Project' items={items} />
);
`);t.__docgenInfo={description:"",methods:[],displayName:"Default"};a.__docgenInfo={description:"",methods:[],displayName:"Pill"};s.__docgenInfo={description:"",methods:[],displayName:"WithIcons"};o.__docgenInfo={description:"",methods:[],displayName:"Vertical"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};var m,d,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:"args => <Tabs {...args} aria-label='Project' items={ITEMS} />",...(p=(d=t.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var b,u,T;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:"() => <Tabs aria-label='Project' variant='pill' items={ITEMS} />",...(T=(u=a.parameters)==null?void 0:u.docs)==null?void 0:T.source}}};var g,j,f;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:"() => <Tabs aria-label='Document' items={ICON_ITEMS} theme='teal' />",...(f=(j=s.parameters)==null?void 0:j.docs)==null?void 0:f.source}}};var S,h,v;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:"() => <Tabs aria-label='Project' orientation='vertical' items={ITEMS} />",...(v=(h=o.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var I,P,_;r.parameters={...r.parameters,docs:{...(I=r.parameters)==null?void 0:I.docs,source:{originalSource:"() => <ControlledDemo />",...(_=(P=r.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var y,D,x;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`darkStory(Default, \`
import Tabs from 'meticulous-ui/components/Tabs';

const App = () => (
  <Tabs isDark aria-label='Project' items={items} />
);
\`)`,...(x=(D=n.parameters)==null?void 0:D.docs)==null?void 0:x.source}}};const V=["Default","Pill","WithIcons","Vertical","Controlled","Dark"],G=Object.freeze(Object.defineProperty({__proto__:null,Controlled:r,Dark:n,Default:t,Pill:a,Vertical:o,WithIcons:s,__namedExportsOrder:V,default:W},Symbol.toStringTag,{value:"Module"}));export{r as C,t as D,a as P,G as T,o as V,s as W,n as a};
