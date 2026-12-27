import{g as t,A as d,B as a,j as e,Z as u}from"./iframe-8L9OTVvQ.js";import{i as n}from"./index-VI6MWFOS.js";const p=t.p`
  width: 100%;
  margin-top: 0.4rem;
  text-align: center;
  font-weight: 500;
  margin-bottom: 0;
  font-size: 2rem;
  color: ${d("textSecondary",a.m600)};
`,f=t.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5rem;
`,I=t.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 22rem;
`,g=r=>{const m=n[r];return e.jsxs(I,{children:[e.jsx(m,{color:u.m700,size:60}),e.jsx(p,{children:r})]},r)},c=()=>e.jsx(f,{children:Object.keys(n).map(g)}),x={title:"Tokens/Icons",component:c,parameters:{docs:{description:{component:"Collection of icons."},source:{language:"jsx",code:`
          import red from 'meticulous-ui/colors/red';

          // Add
          import Add from 'meticulous-ui/components/Icons/Add';
          return <Add color={red.m500} size={20} />

          // ArrowDown
          import ArrowDown from 'meticulous-ui/components/Icons/ArrowDown';
          return <ArrowDown color={red.m500} size={10} />

          // Close
          import Close from 'meticulous-ui/components/Icons/Close';
          return <Close color={red.m500} size={14} />

          // ThumbsUpFilled
          import ThumbsUpFilled from 'meticulous-ui/components/Icons/ThumbsUpFilled';
          return <ThumbsUpFilled color={red.m500} size={14} />

          // DotsVerticalFilled
          import DotsVerticalFilled from 'meticulous-ui/components/Icons/DotsVerticalFilled';
          return <DotsVerticalFilled color={red.m500} size={14} />

          // HomeFilled
          import HomeFilled from 'meticulous-ui/components/Icons/HomeFilled';
          return <HomeFilled color={red.m500} size={14} />

          // DotsVerticalFilled
          import DotsVerticalFilled from 'meticulous-ui/components/Icons/DotsVerticalFilled';
          return <DotsVerticalFilled color={red.m500} size={14} />
        `}},controls:{disable:!0},actions:{disable:!0}}},o=()=>e.jsx(c,{});o.storyName="All Icons";o.__docgenInfo={description:"",methods:[],displayName:"Default"};var s,l,i;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`() => {
  return <AllIcons />;
}`,...(i=(l=o.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};const D=["Default"],h=Object.freeze(Object.defineProperty({__proto__:null,Default:o,__namedExportsOrder:D,default:x},Symbol.toStringTag,{value:"Module"}));export{o as D,h as I};
