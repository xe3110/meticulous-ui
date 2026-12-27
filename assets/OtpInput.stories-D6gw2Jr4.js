import{r as s,j as r}from"./iframe-8L9OTVvQ.js";import"./index-DJNnV8pR.js";import{t as f,i as O,d as C}from"./themes-CWwJna3A.js";import{O as d}from"./OtpInput-Bv2M3do9.js";const g={title:"Molecules/OtpInput",component:d,parameters:{docs:{description:{component:"OTP input."},source:{language:"jsx",code:`
          import OtpInput from 'meticulous-ui/components/OtpInput';

          export const Default = (args) => {
            const [val, setVal] = useState('');

            const onChange = (val) => {
              setVal(val);
            };

            return <OtpInput value={val} onComplete={onChange} onChange={onChange} />;
          };
        `}}},argTypes:{isDark:O,theme:f,length:{description:"Number of OTP input boxes",control:"number"},value:{description:"Controlled OTP value (digits only)",control:"text"},onChange:{description:"Called with the current OTP string on each keystroke"},onComplete:{description:"Called with the completed OTP string when all boxes are filled"}}},t=e=>{const[h,o]=s.useState("");s.useEffect(()=>{o(e==null?void 0:e.value)},[e==null?void 0:e.value]);const a=v=>{o(v)};return r.jsx("div",{style:{display:"flex",justifyContent:"center"},children:r.jsx(d,{length:e==null?void 0:e.length,value:h,theme:e==null?void 0:e.theme,onComplete:a,onChange:a})})};t.storyName="OTP Entry";t.args={theme:"blue",length:6,value:""};const n=C(t,`
import OtpInput from 'meticulous-ui/components/OtpInput';

const App = () => (
  <OtpInput isDark value={value} onChange={setValue} />
);
`);t.__docgenInfo={description:"",methods:[],displayName:"Default"};var l,p,u;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  useEffect(() => {
    setVal(args?.value);
  }, [args?.value]);
  const onChange = val => {
    setVal(val);
  };
  return <div style={{
    display: 'flex',
    justifyContent: 'center'
  }}>
      <OtpInput length={args?.length} value={val} theme={args?.theme} onComplete={onChange} onChange={onChange} />
    </div>;
}`,...(u=(p=t.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var c,i,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`darkStory(Default, \`
import OtpInput from 'meticulous-ui/components/OtpInput';

const App = () => (
  <OtpInput isDark value={value} onChange={setValue} />
);
\`)`,...(m=(i=n.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const y=["Default","Dark"],S=Object.freeze(Object.defineProperty({__proto__:null,Dark:n,Default:t,__namedExportsOrder:y,default:g},Symbol.toStringTag,{value:"Module"}));export{t as D,S as O,n as a};
