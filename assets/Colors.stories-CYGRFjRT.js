import{g as l,w as d,C as a,j as o}from"./iframe-8L9OTVvQ.js";import{c as i}from"./index-DhQtspSP.js";import{c as p}from"./capitalize-Oi0GEZFA.js";const g=l.p`
  width: 100%;
  margin-left: 1rem;
  margin-top: 1.6rem;
  font-weight: 600;
  font-size: 1.6rem;
  margin-bottom: 0;
`,f=l.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,b=l.div`
  position: relative;
  width: 10rem;
  height: 10rem;
  background-color: ${({clr:r})=>r};
`,h=l.div`
  position: absolute;
  bottom: 0.4rem;
  font-size: 1.6rem;
  left: 0;
  text-align: center;
  width: 100%;
  color: ${({clr:r})=>r};
`,A=l.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
  flex-wrap: wrap;
`,z=r=>+r.substring(1)>500?d:a.m900,y=r=>e=>o.jsx(b,{clr:i[r][e],children:o.jsx(h,{clr:z(e),children:e})},`${r}_${e}`),w=(r,e)=>Object.keys(i[r]).length>11&&Object.keys(i[e]).length<11?1:-1,c=()=>{const r=Object.keys(i).filter(e=>e!=="white");return o.jsx(o.Fragment,{children:r.sort(w).map(e=>{const n=i[e];return o.jsxs(f,{children:[o.jsx(g,{children:p(e)}),o.jsx(A,{children:Object.keys(n).map(y(e))})]},e)})})},k={title:"Tokens/Colors",component:c,parameters:{docs:{description:{component:"Collection of colors and shades commonly used accross websites & dashboards."},source:{language:"jsx",code:`
          import Add from 'meticulous-ui/components/Icons/Add';

          // amber
          import amber from 'meticulous-ui/colors/amber';
          return <Add color={amber.m500} size={20} />

          // black
          import black from 'meticulous-ui/colors/black';
          return <Add color={black.m500} size={20} />

          // blue
          import blue from 'meticulous-ui/colors/blue';
          return <Add color={blue.m500} size={20} />

          // blueGray
          import blueGray from 'meticulous-ui/colors/blueGray';
          return <Add color={blueGray.m500} size={20} />

          // brown
          import brown from 'meticulous-ui/colors/brown';
          return <Add color={brown.m500} size={20} />

          // cider
          import cider from 'meticulous-ui/colors/cider';
          return <Add color={cider.m500} size={20} />

          // deepOrange
          import deepOrange from 'meticulous-ui/colors/deepOrange';
          return <Add color={deepOrange.m500} size={20} />

          // deepPurple
          import deepPurple from 'meticulous-ui/colors/deepPurple';
          return <Add color={deepPurple.m500} size={20} />

          // green
          import green from 'meticulous-ui/colors/green';
          return <Add color={green.m500} size={20} />

          // grey
          import grey from 'meticulous-ui/colors/grey';
          return <Add color={grey.m500} size={20} />

          // indigo
          import indigo from 'meticulous-ui/colors/indigo';
          return <Add color={indigo.m500} size={20} />

          // lightBlue
          import lightBlue from 'meticulous-ui/colors/lightBlue';
          return <Add color={lightBlue.m500} size={20} />

          // lightGreen
          import lightGreen from 'meticulous-ui/colors/lightGreen';
          return <Add color={lightGreen.m500} size={20} />

          // lime
          import lime from 'meticulous-ui/colors/lime';
          return <Add color={lime.m500} size={20} />

          // orange
          import orange from 'meticulous-ui/colors/orange';
          return <Add color={orange.m500} size={20} />

          // pink
          import pink from 'meticulous-ui/colors/pink';
          return <Add color={pink.m500} size={20} />

          // purple
          import purple from 'meticulous-ui/colors/purple';
          return <Add color={purple.m500} size={20} />

          // red
          import red from 'meticulous-ui/colors/red';
          return <Add color={red.m500} size={20} />

          // teal
          import teal from 'meticulous-ui/colors/teal';
          return <Add color={teal.m500} size={20} />

          // violet
          import violet from 'meticulous-ui/colors/violet';
          return <Add color={violet.m500} size={20} />

          // white
          import white from 'meticulous-ui/colors/white';
          return <Add color={white} size={20} />

          // yellow
          import yellow from 'meticulous-ui/colors/yellow';
          return <Add color={yellow.m500} size={20} />
        `}},controls:{disable:!0},actions:{disable:!0}}},t=()=>o.jsx(c,{});t.storyName="All Colors";t.__docgenInfo={description:"",methods:[],displayName:"Default"};var s,m,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`() => {
  return <AllColors />;
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const x=["Default"],v=Object.freeze(Object.defineProperty({__proto__:null,Default:t,__namedExportsOrder:x,default:k},Symbol.toStringTag,{value:"Module"}));export{v as C,t as D};
