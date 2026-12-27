import{g as x,j as t}from"./iframe-8L9OTVvQ.js";import{T as a}from"./index-Cpytv7Yt.js";import"./index-CGl1pFpH.js";import{i as b,d as B}from"./themes-CWwJna3A.js";import{B as i}from"./Button-B9Udg181.js";const p=x.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.6rem;
  padding: 8rem;
`,j={title:"Atoms/Tooltip",component:a,parameters:{docs:{description:{component:"Describes an element on hover or keyboard focus."},source:{language:"jsx",code:`
import Tooltip from 'meticulous-ui/components/Tooltip';
import Button from 'meticulous-ui/components/Button';

const App = () => (
  <Tooltip content='Saves without publishing'>
    <Button>Save draft</Button>
  </Tooltip>
);
        `}}},argTypes:{isDark:b}},o=e=>t.jsx(p,{children:t.jsx(a,{...e,children:t.jsx(i,{children:"Save draft"})})});o.args={content:"Saves without publishing",placement:"top",openDelay:300,maxWidth:"28rem",isDisabled:!1};const r=()=>t.jsx(p,{children:["top","right","bottom","left"].map(e=>t.jsx(a,{content:`Placed ${e}`,placement:e,children:t.jsx(i,{children:e})},e))}),n=()=>t.jsx(p,{children:t.jsx(a,{content:"Drafts are visible to members of your workspace only, and are deleted after 90 days without an edit.",children:t.jsx(i,{children:"Details"})})}),s=B(o,`
import Tooltip from 'meticulous-ui/components/Tooltip';

const App = () => (
  <Tooltip isDark content='Saves without publishing'>
    <Button>Save draft</Button>
  </Tooltip>
);
`);o.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Placements"};n.__docgenInfo={description:"",methods:[],displayName:"LongContent"};var c,l,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`args => <Center>
    <Tooltip {...args}>
      <Button>Save draft</Button>
    </Tooltip>
  </Center>`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var d,u,f;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`() => <Center>
    {['top', 'right', 'bottom', 'left'].map(placement => <Tooltip key={placement} content={\`Placed \${placement}\`} placement={placement}>
        <Button>{placement}</Button>
      </Tooltip>)}
  </Center>`,...(f=(u=r.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var g,T,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`() => <Center>
    <Tooltip content='Drafts are visible to members of your workspace only, and are deleted after 90 days without an edit.'>
      <Button>Details</Button>
    </Tooltip>
  </Center>`,...(h=(T=n.parameters)==null?void 0:T.docs)==null?void 0:h.source}}};var y,D,S;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`darkStory(Default, \`
import Tooltip from 'meticulous-ui/components/Tooltip';

const App = () => (
  <Tooltip isDark content='Saves without publishing'>
    <Button>Save draft</Button>
  </Tooltip>
);
\`)`,...(S=(D=s.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};const v=["Default","Placements","LongContent","Dark"],A=Object.freeze(Object.defineProperty({__proto__:null,Dark:s,Default:o,LongContent:n,Placements:r,__namedExportsOrder:v,default:j},Symbol.toStringTag,{value:"Module"}));export{o as D,n as L,r as P,A as T,s as a};
