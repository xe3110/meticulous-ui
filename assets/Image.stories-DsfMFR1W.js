import{j as a}from"./iframe-8L9OTVvQ.js";import{I as r}from"./index-BkaipuRG.js";const w={title:"Atoms/Image",component:r,parameters:{docs:{description:{component:"Image with shimmer placeholder until loaded."},source:{language:"jsx",code:`
          import Image from 'meticulous-ui/components/Image';

          const Example = () => (
            <Image
              src='https://picsum.photos/4000/3000?random=1'
              alt='Sample image'
              width='600px'
              height='auto'
              aspectRatio='4/3'
            />
          );
        `}}},argTypes:{src:{control:{type:"text"},description:"URL of the image to display"},alt:{control:{type:"text"},description:"Alt text for the image"},width:{control:{type:"text"},description:"Width of the image (CSS value or number in rem)"},height:{control:{type:"text"},description:"Height of the image (CSS value or number in rem)"},borderRadius:{control:{type:"text"},description:"Border radius of the image"},aspectRatio:{control:{type:"text"},description:'CSS aspect-ratio hint (e.g. "16/9", "4/3", "1/1"). Reserves space for the shimmer before image bytes arrive. Required for correct shimmer behaviour when height is "auto".'},minHeight:{control:{type:"text"},description:'Fallback min-height applied when height is "auto" and no aspectRatio is given, so the shimmer has visible space. Defaults to "12rem".'},loadLow:{control:{type:"boolean"},description:"Show a blurred low-res placeholder while the full image loads"},lowSrc:{control:{type:"text"},description:"URL of the low-resolution placeholder image (used when loadLow is true)"}}},t=s=>a.jsx(r,{...s});t.storyName="Image";t.args={src:"https://picsum.photos/4000/3000?random=1",alt:"Sample image",width:"100%",height:"auto",aspectRatio:"4/3",minHeight:"12rem",borderRadius:"0.4rem",loadLow:!1,lowSrc:""};const e=s=>a.jsx(r,{...s});e.storyName="Rounded";e.args={src:"https://picsum.photos/4000/4000?random=2",alt:"Rounded image",width:"300px",height:"300px",borderRadius:"50%"};e.parameters={controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
        import Image from 'meticulous-ui/components/Image';

        const Rounded = () => (
          <Image
            src='https://picsum.photos/4000/4000?random=2'
            alt='Rounded image'
            width='400px'
            height='400px'
            borderRadius='50%'
          />
        );
      `}}};const o=s=>{const i=Math.random().toString(36).slice(2);return a.jsx(r,{src:`https://picsum.photos/seed/${i}/4000/3000`,lowSrc:`https://picsum.photos/seed/${i}/60/45`,...s})};o.storyName="Load Low";o.args={loadLow:!0,alt:"Progressive image",width:"100%",height:"auto",aspectRatio:"4/3",borderRadius:"0.4rem"};o.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Shimmer shows until the tiny low-res version loads, then a blurred placeholder is visible while the full image fetches."},source:{language:"jsx",code:`
        import Image from 'meticulous-ui/components/Image';

        const LoadLow = () => (
          <Image
            src='https://picsum.photos/seed/meticulous/4000/3000'
            lowSrc='https://picsum.photos/seed/meticulous/60/45'
            loadLow
            alt='Progressive image'
            width='600px'
            height='auto'
            aspectRatio='4/3'
          />
        );
      `}}};t.__docgenInfo={description:"",methods:[],displayName:"Default"};e.__docgenInfo={description:"",methods:[],displayName:"Rounded"};o.__docgenInfo={description:"",methods:[],displayName:"LoadLow"};var d,c,m;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:"args => <Image {...args} />",...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var p,n,l;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:"args => <Image {...args} />",...(l=(n=e.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var h,u,g;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:"args => {\n  const loadLowSeed = Math.random().toString(36).slice(2);\n  return <Image src={`https://picsum.photos/seed/${loadLowSeed}/4000/3000`} lowSrc={`https://picsum.photos/seed/${loadLowSeed}/60/45`} {...args} />;\n}",...(g=(u=o.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};const f=["Default","Rounded","LoadLow"],R=Object.freeze(Object.defineProperty({__proto__:null,Default:t,LoadLow:o,Rounded:e,__namedExportsOrder:f,default:w},Symbol.toStringTag,{value:"Module"}));export{t as D,R as I,o as L,e as R};
