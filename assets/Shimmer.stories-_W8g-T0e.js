import{r as d,j as r}from"./iframe-8L9OTVvQ.js";import"./index-BF5Ucw2C.js";import{i as w,d as x}from"./themes-CWwJna3A.js";import{S as o}from"./Shimmer-i77cJvTf.js";const R={title:"Atoms/Shimmer",component:o,parameters:{docs:{description:{component:"Shimmer effect"},source:{language:"jsx",code:`
          import Shimmer from 'meticulous-ui/components/Shimmer';

          export const Default = () => {
            return <Shimmer width={10} height={10} />;
          };
        `}}},argTypes:{isDark:w,width:{description:"Width of the shimmer block (rem string or number)",control:"text"},height:{description:"Height of the shimmer block (rem string or number)",control:"text"},label:{description:"Accessible label for screen readers",control:"text"},borderRadius:{description:"Border-radius of the shimmer block",control:"text"}}},t=e=>{const[v,h]=d.useState("");d.useEffect(()=>{h(e==null?void 0:e.value)},[e==null?void 0:e.value]);const D=b=>{h(b)};return r.jsx("div",{style:{width:(e==null?void 0:e.width)||"40rem",height:(e==null?void 0:e.height)||"20rem"},children:r.jsx(o,{label:e==null?void 0:e.label})})};t.storyName="Shimmer";t.args={width:"40rem",height:"20rem",label:"Loading...",borderRadius:"0.64rem"};const i=e=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2rem"},children:[r.jsx(o,{width:e==null?void 0:e.width,height:e==null?void 0:e.height,borderRadius:"0"}),r.jsx(o,{width:e==null?void 0:e.width,height:e==null?void 0:e.height,borderRadius:"0.4rem"}),r.jsx(o,{width:e==null?void 0:e.width,height:e==null?void 0:e.height,borderRadius:"1rem"}),r.jsx(o,{width:e==null?void 0:e.width,height:e==null?void 0:e.height,borderRadius:"50%"})]});i.storyName="Custom Border Radius";i.args={width:"30rem",height:"6rem"};i.parameters={controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
        import Shimmer from 'meticulous-ui/components/Shimmer';

        export const CustomBorderRadius = () => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Shimmer width='30rem' height='6rem' borderRadius='0' />
            <Shimmer width='30rem' height='6rem' borderRadius='0.4rem' />
            <Shimmer width='30rem' height='6rem' borderRadius='1rem' />
            <Shimmer width='30rem' height='6rem' borderRadius='50%' />
          </div>
        );
      `}}};const m=x(t,`
import Shimmer from 'meticulous-ui/components/Shimmer';

const App = () => (
  <Shimmer isDark width='40rem' height='20rem' />
);
`);t.__docgenInfo={description:"",methods:[],displayName:"Default"};i.__docgenInfo={description:"",methods:[],displayName:"CustomBorderRadius"};var s,n,c;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  useEffect(() => {
    setVal(args?.value);
  }, [args?.value]);
  const onChange = val => {
    setVal(val);
  };
  return <div style={{
    width: args?.width || '40rem',
    height: args?.height || '20rem'
  }}>
      <Shimmer label={args?.label} />
    </div>;
}`,...(c=(n=t.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var l,a,u;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`args => <div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem'
}}>
    <Shimmer width={args?.width} height={args?.height} borderRadius='0' />
    <Shimmer width={args?.width} height={args?.height} borderRadius='0.4rem' />
    <Shimmer width={args?.width} height={args?.height} borderRadius='1rem' />
    <Shimmer width={args?.width} height={args?.height} borderRadius='50%' />
  </div>`,...(u=(a=i.parameters)==null?void 0:a.docs)==null?void 0:u.source}}};var p,S,f;m.parameters={...m.parameters,docs:{...(p=m.parameters)==null?void 0:p.docs,source:{originalSource:`darkStory(Default, \`
import Shimmer from 'meticulous-ui/components/Shimmer';

const App = () => (
  <Shimmer isDark width='40rem' height='20rem' />
);
\`)`,...(f=(S=m.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};const y=["Default","CustomBorderRadius","Dark"],g=Object.freeze(Object.defineProperty({__proto__:null,CustomBorderRadius:i,Dark:m,Default:t,__namedExportsOrder:y,default:R},Symbol.toStringTag,{value:"Module"}));export{i as C,t as D,g as S,m as a};
