import{g as D,A as N,B as $,r as x,j as t}from"./iframe-8L9OTVvQ.js";import{E as m,W as u,I as p,S as h,a as E,T as S}from"./Toast-BHnDr1Ap.js";import{i as _,d as O}from"./themes-CWwJna3A.js";const o=D.p`
  width: 100%;
  margin-top: 0.4rem;
  text-align: center;
  font-weight: 500;
  margin-bottom: 0;
  font-size: 1.8rem;
  color: ${N("textPrimary",$.m600)};
`,R={[h]:{title:"Successfull",subtitle:"You have logged in successfully"},[p]:{title:"Info",subtitle:"You will be logged out in 10 minutes"},[u]:{title:"Attention",subtitle:"You will be logged out in 2 minutes"},[m]:{title:"Error",subtitle:"Please check the password"}},W=()=>{const[g,n]=x.useState([]),c=e=>{n(e)},y=()=>{n(e=>[...e,{id:`${h}-${Math.random().toString(16).slice(2)}`,type:h}])},f=()=>{n(e=>[...e,{id:`${m}-${Math.random().toString(16).slice(2)}`,type:m}])},a=()=>{n(e=>[...e,{id:`${u}-${Math.random().toString(16).slice(2)}`,type:u}])},s=()=>{n(e=>[...e,{id:`${p}-${Math.random().toString(16).slice(2)}`,type:p}])};return t.jsxs("div",{children:[t.jsx(E,{toasts:g.map(({id:e,type:d})=>({id:e,type:d,...R[d]})),setToasts:c}),t.jsx("button",{onClick:y,children:t.jsx(o,{children:"Success"})}),t.jsx("button",{onClick:f,children:t.jsx(o,{children:"Error"})}),t.jsx("button",{onClick:a,children:t.jsx(o,{children:"Warning"})}),t.jsx("button",{onClick:s,children:t.jsx(o,{children:"Info"})})]})},M={title:"Organisms/Toast",component:W,parameters:{docs:{description:{component:"Toast types."},source:{language:"jsx",code:`
        import { ToastContainer } from 'meticulous-ui/components/Toast';

        export const AllToasts = () => {
          const [toasts, setToasts] = useState([]);

          const toastChangeHandler = (toasts) => {
            setToasts(toasts);
          };

          const popSuccess = () => {
            setToasts((toasts) => [
              ...toasts,
              { id: \`\${SUCCESS}-\${Math.random().toString(16).slice(2)}\`, type: SUCCESS },
            ]);
          };

          const popError = () => {
            setToasts((toasts) => [
              ...toasts,
              { id: \`\${ERROR}-\${Math.random().toString(16).slice(2)}\`, type: ERROR },
            ]);
          };

          const popWarning = () => {
            setToasts((toasts) => [
              ...toasts,
              { id: \`\${WARNING}-\${Math.random().toString(16).slice(2)}\`, type: WARNING },
            ]);
          };

          const popInfo = () => {
            setToasts((toasts) => [
              ...toasts,
              { id: \`\${INFO}-\${Math.random().toString(16).slice(2)}\`, type: INFO },
            ]);
          };

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.28rem' }}>
              <ToastContainer
                toasts={toasts.map(({ id, type }) => ({
                  id,
                  type,
                  ...TYPE_INFO_MAP[type], // title, subtitle
                }))}
                setToasts={toastChangeHandler}
              />
              <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={popSuccess}>
                <P>Success</P>
              </button>
              <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={popError}>
                <P>Error</P>
              </button>
              <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={popWarning}>
                <P>Warning</P>
              </button>
              <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={popInfo}>
                <P>Info</P>
              </button>
            </div>
          );
        };
        `}},controls:{include:["isDark"]},actions:{disable:!0}},argTypes:{isDark:_}},r=()=>{const[g,n]=x.useState([]),[c,y]=x.useState(5),f=s=>{n(s)},a=s=>{n(e=>[...e,{id:`${s}-${Math.random().toString(16).slice(2)}`,type:s,duration:c}])};return t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.28rem"},children:[t.jsx(E,{toasts:g.map(({id:s,type:e,duration:d})=>({id:s,type:e,duration:d,...R[e]})),setToasts:f}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"0.5rem"},children:[t.jsx("label",{htmlFor:"duration",style:{fontSize:"1.4rem",fontWeight:500},children:"Duration (s):"}),t.jsx("input",{id:"duration",type:"number",min:1,max:30,value:c,onChange:s=>y(Number(s.target.value)),style:{width:"6rem",fontSize:"1.4rem",padding:"0.2rem 0.4rem"}})]}),t.jsx("button",{style:{width:"12.8rem",height:"3.84rem"},onClick:()=>a(h),children:t.jsx(o,{children:"Success"})}),t.jsx("button",{style:{width:"12.8rem",height:"3.84rem"},onClick:()=>a(m),children:t.jsx(o,{children:"Error"})}),t.jsx("button",{style:{width:"12.8rem",height:"3.84rem"},onClick:()=>a(u),children:t.jsx(o,{children:"Warning"})}),t.jsx("button",{style:{width:"12.8rem",height:"3.84rem"},onClick:()=>a(p),children:t.jsx(o,{children:"Info"})})]})};r.storyName="Toasts";const i=()=>t.jsxs("div",{style:{display:"flex",gap:"2rem",alignItems:"flex-start"},children:[t.jsxs("div",{children:[t.jsx(o,{style:{marginBottom:"0.8rem",fontSize:"1.2rem"},children:"Counter-clockwise (default)"}),t.jsx(S,{title:"Default rotation",subtitle:"Progress ring rotates counter-clockwise",visible:!0,duration:10})]}),t.jsxs("div",{children:[t.jsx(o,{style:{marginBottom:"0.8rem",fontSize:"1.2rem"},children:"Clockwise"}),t.jsx(S,{title:"Clockwise rotation",subtitle:"Progress ring rotates clockwise",visible:!0,duration:10,hasClockwiseRotation:!0})]})]});i.storyName="Has Clockwise Rotation";const l=O(r,`
import { ToastContainer } from 'meticulous-ui/components/Toast';

const App = () => (
  <ToastContainer isDark toasts={toasts} />
);
`);r.__docgenInfo={description:"",methods:[],displayName:"Default"};i.__docgenInfo={description:"",methods:[],displayName:"ClockwiseRotation"};var C,b,T;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`() => {
  const [toasts, setToasts] = useState([]);
  const [duration, setDuration] = useState(5);
  const toastChangeHandler = toasts => {
    setToasts(toasts);
  };
  const pop = type => {
    setToasts(toasts => [...toasts, {
      id: \`\${type}-\${Math.random().toString(16).slice(2)}\`,
      type,
      duration
    }]);
  };
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.28rem'
  }}>
      <ToastContainer toasts={toasts.map(({
      id,
      type,
      duration
    }) => ({
      id,
      type,
      duration,
      ...TYPE_INFO_MAP[type]
    }))} setToasts={toastChangeHandler} />
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '0.5rem'
    }}>
        <label htmlFor='duration' style={{
        fontSize: '1.4rem',
        fontWeight: 500
      }}>
          Duration (s):
        </label>
        <input id='duration' type='number' min={1} max={30} value={duration} onChange={e => setDuration(Number(e.target.value))} style={{
        width: '6rem',
        fontSize: '1.4rem',
        padding: '0.2rem 0.4rem'
      }} />
      </div>
      <button style={{
      width: '12.8rem',
      height: '3.84rem'
    }} onClick={() => pop(SUCCESS)}>
        <P>Success</P>
      </button>
      <button style={{
      width: '12.8rem',
      height: '3.84rem'
    }} onClick={() => pop(ERROR)}>
        <P>Error</P>
      </button>
      <button style={{
      width: '12.8rem',
      height: '3.84rem'
    }} onClick={() => pop(WARNING)}>
        <P>Warning</P>
      </button>
      <button style={{
      width: '12.8rem',
      height: '3.84rem'
    }} onClick={() => pop(INFO)}>
        <P>Info</P>
      </button>
    </div>;
}`,...(T=(b=r.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};var k,j,w;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  gap: '2rem',
  alignItems: 'flex-start'
}}>
    <div>
      <P style={{
      marginBottom: '0.8rem',
      fontSize: '1.2rem'
    }}>Counter-clockwise (default)</P>
      <Toast title='Default rotation' subtitle='Progress ring rotates counter-clockwise' visible duration={10} />
    </div>
    <div>
      <P style={{
      marginBottom: '0.8rem',
      fontSize: '1.2rem'
    }}>Clockwise</P>
      <Toast title='Clockwise rotation' subtitle='Progress ring rotates clockwise' visible duration={10} hasClockwiseRotation />
    </div>
  </div>`,...(w=(j=i.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};var P,v,I;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`darkStory(Default, \`
import { ToastContainer } from 'meticulous-ui/components/Toast';

const App = () => (
  <ToastContainer isDark toasts={toasts} />
);
\`)`,...(I=(v=l.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};const A=["Default","ClockwiseRotation","Dark"],H=Object.freeze(Object.defineProperty({__proto__:null,ClockwiseRotation:i,Dark:l,Default:r,__namedExportsOrder:A,default:M},Symbol.toStringTag,{value:"Module"}));export{r as D,H as T,l as a};
