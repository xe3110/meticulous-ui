import{I as T,ad as R,ae as K,a2 as t,r as n,a9 as Q,aa as U,j as e,af as A,g as b,a1 as p,a3 as Y,_ as S}from"./iframe-8L9OTVvQ.js";import{P as o}from"./index-Chjan2kp.js";import{u as G}from"./useControlledState-Z9cU-m4-.js";import"./index-CGl1pFpH.js";import"./index-6uYignfs.js";import"./index-qwDH6Mzp.js";import{u as H}from"./useDisclosure-DKkNi6rw.js";import{T as J}from"./index-UsWq3Kxx.js";import{T as W}from"./index-C5kAnb-3.js";import{B as h}from"./Button-B9Udg181.js";import{I as x}from"./Input-27LiMGMG.js";import{M as X}from"./Modal-CHyS_xkn.js";const j="(prefers-color-scheme: dark)",Z=r=>{const s=window.matchMedia(j);return s.addEventListener("change",r),()=>s.removeEventListener("change",r)},ee=()=>window.matchMedia(j).matches,re=()=>!1,oe=T`
  color-scheme: light;
  ${({$light:r})=>R(r)}
`,$=T`
  color-scheme: dark;
  ${({$dark:r})=>R(r)}
`,te=K`
  :root {
    ${({$mode:r})=>r==="dark"?$:oe}
    background-color: ${t.background};
    color: ${t.textPrimary};
  }

  ${({$mode:r})=>r==="system"&&T`
      @media ${j} {
        :root {
          ${$}
        }
      }
    `}
`,m=({isDark:r,mode:s,defaultMode:v="system",onModeChange:y,light:c,dark:M,children:L})=>{const[u,g]=G(r===void 0?s:r?"dark":"light",v,y),z=n.useSyncExternalStore(Z,ee,re),a=u==="system"?z:u==="dark",f=n.useMemo(()=>({...Q,...c}),[c]),k=n.useMemo(()=>({...U,...M}),[M]),P=n.useCallback(()=>g(a?"light":"dark"),[a,g]),F=n.useMemo(()=>({mode:u,isDark:a,resolvedMode:a?"dark":"light",theme:a?k:f,light:f,dark:k,setMode:g,toggleMode:P}),[u,a,k,f,g,P]);return e.jsxs(A.Provider,{value:F,children:[e.jsx(te,{$mode:u,$light:f,$dark:k}),L]})},se=()=>{const r=n.useContext(A);if(!r)throw new Error("useTheme must be used inside a ThemeProvider");return r};m.propTypes={isDark:o.bool,mode:o.oneOf(["light","dark","system"]),defaultMode:o.oneOf(["light","dark","system"]),onModeChange:o.func,light:o.objectOf(o.string),dark:o.objectOf(o.string),children:o.node};m.__docgenInfo={description:"",methods:[],displayName:"ThemeProvider",props:{defaultMode:{defaultValue:{value:"'system'",computed:!1},description:"Initial mode when uncontrolled. Defaults to `'system'`",type:{name:"enum",value:[{value:"'light'",computed:!1},{value:"'dark'",computed:!1},{value:"'system'",computed:!1}]},required:!1},isDark:{description:"Controls the mode with a boolean. Takes precedence over `mode`",type:{name:"bool"},required:!1},mode:{description:"Active mode when controlled: `'light'`, `'dark'`, or `'system'`",type:{name:"enum",value:[{value:"'light'",computed:!1},{value:"'dark'",computed:!1},{value:"'system'",computed:!1}]},required:!1},onModeChange:{description:"Called with the next mode when `setMode` or `toggleMode` changes it",type:{name:"func"},required:!1},light:{description:"Overrides for individual light theme tokens",type:{name:"objectOf",value:{name:"string"}},required:!1},dark:{description:"Overrides for individual dark theme tokens",type:{name:"objectOf",value:{name:"string"}},required:!1},children:{description:"",type:{name:"node"},required:!1}}};const ae=b.div`
  display: grid;
  gap: ${p.xl};
  padding: ${p.xl};
  min-height: 100vh;
  box-sizing: border-box;
  background: ${t.background};
  color: ${t.textPrimary};
  font-family: sans-serif;
  font-size: 1.4rem;
  align-content: start;
`,C=b.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${p.lg};
`,ne=b.button`
  justify-self: start;
  padding: ${p.sm} ${p.lg};
  border: none;
  border-radius: ${Y.md};
  background: ${t.primary};
  color: ${t.onPrimary};
  font: inherit;
  cursor: pointer;
`,D=()=>{const{isDark:r,toggleMode:s}=se(),{isOpen:v,open:y,close:c}=H();return e.jsxs(ae,{children:[e.jsxs(ne,{type:"button",onClick:s,children:["Switch to ",r?"light":"dark"]}),e.jsxs(C,{children:[e.jsx(h,{onClick:y,children:"Open"}),e.jsx(h,{theme:"teal",children:"Teal"}),e.jsx(h,{disabled:!0,children:"Disabled"}),e.jsx(h,{isLoading:!0,children:"Loading"})]}),e.jsxs(C,{children:[e.jsx(x,{name:"name",label:"Name",outerBackground:t.background}),e.jsx(x,{name:"email",label:"Email",defaultValue:"asha@",hasError:!0,helperText:"Enter a full address",outerBackground:t.background})]}),e.jsx(X,{isOpen:v,onClose:c,title:"Edit",footer:e.jsx(h,{onClick:c,children:"Save"}),children:e.jsx(x,{name:"title",label:"Title",defaultValue:"Draft"})}),e.jsx(W,{"aria-label":"Example",variant:"pill",items:[{id:"one",label:"First",content:"Panel text uses textPrimary."},{id:"two",label:"Second",content:"Second panel."}]}),e.jsx(J,{caption:"Members",columns:[{key:"name",header:"Name",isSortable:!0},{key:"role",header:"Role"}],data:[{id:1,name:"Asha",role:"Owner"},{id:2,name:"Ben",role:"Editor"}]})]})},ie={title:"Foundation/ThemeProvider",component:m,parameters:{layout:"fullscreen",hasOwnMode:!0,docs:{story:{inline:!1,height:"70rem"},description:{component:"Defines the semantic color tokens as CSS custom properties for each mode."},source:{language:"jsx",code:`
import ThemeProvider, { useTheme } from 'meticulous-ui/components/ThemeProvider';

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <ThemeProvider isDark={isDark}>
      <Page onToggle={() => setIsDark((prev) => !prev)} />
    </ThemeProvider>
  );
};
        `}}}},i=()=>e.jsx(m,{defaultMode:"light",children:e.jsx(D,{})}),d=()=>e.jsx(m,{defaultMode:"dark",children:e.jsx(D,{})}),l=()=>e.jsx(m,{defaultMode:"light",light:{primary:S.m800},dark:{primary:S.m200},children:e.jsx(D,{})});i.__docgenInfo={description:"",methods:[],displayName:"Default"};d.__docgenInfo={description:"",methods:[],displayName:"Dark"};l.__docgenInfo={description:"",methods:[],displayName:"CustomTokens"};var w,_,O;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`() => <ThemeProvider defaultMode='light'>
    <Demo />
  </ThemeProvider>`,...(O=(_=i.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var E,I,q;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`() => <ThemeProvider defaultMode='dark'>
    <Demo />
  </ThemeProvider>`,...(q=(I=d.parameters)==null?void 0:I.docs)==null?void 0:q.source}}};var B,N,V;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`() => <ThemeProvider defaultMode='light' light={{
  primary: teal.m800
}} dark={{
  primary: teal.m200
}}>
    <Demo />
  </ThemeProvider>`,...(V=(N=l.parameters)==null?void 0:N.docs)==null?void 0:V.source}}};const de=["Default","Dark","CustomTokens"],Te=Object.freeze(Object.defineProperty({__proto__:null,CustomTokens:l,Dark:d,Default:i,__namedExportsOrder:de,default:ie},Symbol.toStringTag,{value:"Module"}));export{l as C,i as D,Te as T,d as a};
