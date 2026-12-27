import{E as p,g as f,D as b,J as h,j as l}from"./iframe-8L9OTVvQ.js";import{g as n}from"./getShades-BcEEA5k7.js";import{t as P}from"./themes-CWwJna3A.js";const L=p`
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
`,x=f.div`
  width: 90%;
  height: 3px;
  background-color: ${({$color:r})=>r};
  transform-origin: left;
  animation: ${L} 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
`,o=({theme:r="blue",color:m,...u})=>{var t,s;const{isDark:a}=b(),g=m||((s=(t=n(r,a))==null?void 0:t.accent)!=null?s:n(h,a).accent);return l.jsx(x,{...u,$color:g,role:"progressbar","aria-label":"Loading","aria-valuemin":0,"aria-valuemax":100})};o.__docgenInfo={description:"",methods:[],displayName:"PageLoader",props:{theme:{defaultValue:{value:"'blue'",computed:!1},required:!1}}};const _={title:"Atoms/PageLoader",component:o,parameters:{docs:{description:{component:"Default"},source:{language:"jsx",code:`
          import PageLoader from 'meticulous-ui/components/PageLoader';

          export const Default = () => {
            return <PageLoader />;
          };
        `}}},argTypes:{theme:P,color:{control:"text",description:"Custom color for the loader. Overrides theme color if provided.",table:{type:{summary:"string"}}}}},e=r=>l.jsx(o,{...r});e.storyName="Page Loader";e.args={theme:"blue",color:""};e.__docgenInfo={description:"",methods:[],displayName:"Default"};var c,d,i;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`args => {
  return <PageLoader {...args} />;
}`,...(i=(d=e.parameters)==null?void 0:d.docs)==null?void 0:i.source}}};const y=["Default"],S=Object.freeze(Object.defineProperty({__proto__:null,Default:e,__namedExportsOrder:y,default:_},Symbol.toStringTag,{value:"Module"}));export{e as D,S as P};
