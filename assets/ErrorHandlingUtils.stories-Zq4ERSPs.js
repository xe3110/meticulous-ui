import{g as u,s as S,b as i,w as ne,r as y,j as e,c as f,o as h,t as a,i as g,a as m}from"./iframe-8L9OTVvQ.js";import{c as oe}from"./captureException-QDu87eIS.js";import"./preload-helper-Dp1pzeXC.js";const ie=(r,t={})=>{const n=r instanceof Error?r.message:String(r),l=r instanceof Error?r.stack:void 0;console.error("[logError]",n,{...t,stack:l})},U=(r,t=null)=>{try{return JSON.parse(r)}catch(n){return t}},D=(r,t="",n)=>{try{return JSON.stringify(r,null,n)}catch(l){return t}},te=(r,t)=>r!=null&&r!==""?r:t,w=u.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,O=u.div`
  width: 100%;
  max-width: 760px;
`,J=u.div`
  background: ${S};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,P=u.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,C=u.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,_=u.code`
  font-size: 1.3rem;
  color: ${i.m400};
  margin-left: 1.2rem;
`,F=u.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${i.m600};
`,I=u.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,x=u.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,o=u.code`
  background: ${i.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${i.m800};
`,j=u.pre`
  background: ${i.fill.m900};
  color: ${i.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,b=u.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${ne};
  transition: opacity 0.15s;
  &:hover {
    opacity: 0.85;
  }
  &:active {
    opacity: 0.7;
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,A=u.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,se=u.span`
  display: inline-block;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,L=u.div`
  margin-top: 1.4rem;
  padding: 1.4rem 1.8rem;
  border-radius: 10px;
  font-size: 1.3rem;
  line-height: 1.7;
  background: ${({$bg:r})=>r};
  border: 1.5px solid ${({$border:r})=>r};
  color: ${({$color:r})=>r};
  font-family: monospace;
  white-space: pre-wrap;
  word-break: break-all;
`,V=u.input`
  width: 100%;
  padding: 0.9rem 1.2rem;
  font-size: 1.4rem;
  border: 2px solid ${({$border:r})=>r};
  border-radius: 8px;
  outline: none;
  font-family: monospace;
  box-sizing: border-box;
  &:focus {
    border-color: ${({$focus:r})=>r};
  }
`,le=()=>{const[r,t]=y.useState([]),n=l=>{let s,c;l==="error"?(s=new Error("Network request failed"),c={url:"/api/users",method:"GET",status:500}):(s="Unexpected null value encountered",c={component:"UserCard"}),ie(s,c),t(d=>[{message:s instanceof Error?s.message:String(s),context:c,ts:new Date().toLocaleTimeString()},...d].slice(0,4))};return e.jsx(w,{$bg:f.m50,children:e.jsx(O,{children:e.jsxs(J,{$accent:f.m500,children:[e.jsxs(P,{$bg:S,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx(C,{$color:f.m900,$bg:f.m100,children:"logError"}),e.jsxs(_,{children:["(error, context = ","{}",") → void"]})]}),e.jsxs(F,{children:["Logs an error to ",e.jsx(o,{children:"console.error"})," with a consistent ",e.jsx(o,{children:"[logError]"})," ","prefix. Accepts an ",e.jsx(o,{children:"Error"})," object or a plain string, and an optional"," ",e.jsx(o,{children:"context"})," object (URL, component name, status code, etc.) to aid debugging."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(x,{$color:f.m700,children:"Demo — check the browser console after clicking"}),e.jsxs(A,{children:[e.jsx(b,{$bg:f.fill.m500,onClick:()=>n("error"),children:"Log Error object"}),e.jsx(b,{$bg:f.fill.m700,onClick:()=>n("string"),children:"Log string error"})]}),r.map(({message:l,context:s,ts:c},d)=>e.jsxs(L,{$bg:f.m50,$border:f.m200,$color:f.m800,children:[e.jsxs("strong",{children:["[",c,"]"]})," ",l,`
`,"context: ",JSON.stringify(s)]},d))]}),e.jsxs("div",{children:[e.jsx(x,{$color:f.m700,children:"Usage"}),e.jsx(j,{children:`import logError from 'meticulous-ui/utils/logError';

try {
  await fetchUser(id);
} catch (err) {
  logError(err, { userId: id, endpoint: '/api/users' });
}`})]}),e.jsxs("div",{children:[e.jsx(x,{$color:f.m700,children:"Source"}),e.jsx(j,{children:`const logError = (error, context = {}) => {
  const msg = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : undefined;
  console.error('[logError]', msg, { ...context, stack });
};`})]})]})]})})})},ae=()=>{const[r,t]=y.useState([]),n=l=>{let s;l==="error"?s=new Error("Payment gateway timeout"):s="Invalid config: missing API key";const c=oe(s,{severity:l==="error"?"high":"low"});t(d=>[c,...d].slice(0,4))};return e.jsx(w,{$bg:h.m50,children:e.jsx(O,{children:e.jsxs(J,{$accent:h.m500,children:[e.jsxs(P,{$bg:S,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(C,{$color:h.m900,$bg:h.m100,children:"captureException"}),e.jsxs(_,{children:["(error, context = ","{}",") → entry"]})]}),e.jsxs(F,{children:["Builds a structured error entry with ",e.jsx(o,{children:"message"}),", ",e.jsx(o,{children:"stack"}),", and"," ",e.jsx(o,{children:"timestamp"}),", then forwards it to ",e.jsx(o,{children:"window.__captureException"})," if defined (plug in Sentry, Datadog, etc.), or falls back to ",e.jsx(o,{children:"console.error"}),". Always returns the entry so callers can inspect it."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(x,{$color:h.m700,children:"Demo — captured entries appear below"}),e.jsxs(A,{children:[e.jsx(b,{$bg:h.fill.m500,onClick:()=>n("error"),children:"Capture Error object"}),e.jsx(b,{$bg:h.fill.m700,onClick:()=>n("string"),children:"Capture string error"})]}),r.map((l,s)=>e.jsxs(L,{$bg:h.m50,$border:h.m200,$color:h.m900,children:[e.jsx("strong",{children:"message:"})," ",l.message,`
`,e.jsx("strong",{children:"timestamp:"})," ",l.timestamp,`
`,e.jsx("strong",{children:"severity:"})," ",l.severity]},s))]}),e.jsxs("div",{children:[e.jsx(x,{$color:h.m700,children:"Usage"}),e.jsx(j,{children:`import captureException from 'meticulous-ui/utils/captureException';

// wire up your error tracker once
window.__captureException = (entry) => Sentry.captureEvent(entry);

// then use it anywhere
captureException(err, { userId, route: '/checkout' });`})]}),e.jsxs("div",{children:[e.jsx(x,{$color:h.m700,children:"Source"}),e.jsx(j,{children:`const captureException = (error, context = {}) => {
  const entry = {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    timestamp: new Date().toISOString(),
    ...context,
  };
  if (typeof window !== 'undefined' && typeof window.__captureException === 'function') {
    window.__captureException(entry);
  } else {
    console.error('[captureException]', entry);
  }
  return entry;
};`})]})]})]})})})},ce=[{label:"Valid object",input:'{"name":"Alice","age":30}'},{label:"Valid array",input:"[1, 2, 3]"},{label:"Malformed JSON",input:"{name: Alice}"},{label:"Empty string",input:""}],de=()=>{var d;const[r,t]=y.useState('{"name":"Alice","age":30}'),[n,l]=y.useState("null");let s,c=!1;try{const p=JSON.parse(n);s=U(r,p)}catch(p){s=U(r,null),c=!0}return e.jsx(w,{$bg:a.m50,children:e.jsx(O,{children:e.jsxs(J,{$accent:a.m500,children:[e.jsxs(P,{$bg:S,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(C,{$color:a.m900,$bg:a.m100,children:"safeJSONParse"}),e.jsx(_,{children:"(str, fallback = null) → any"})]}),e.jsxs(F,{children:["Wraps ",e.jsx(o,{children:"JSON.parse"})," in a try/catch. Returns the parsed value on success, or"," ",e.jsx(o,{children:"fallback"})," (default ",e.jsx(o,{children:"null"}),") if the string is invalid JSON — no uncaught exceptions."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(x,{$color:a.m700,children:"Demo — edit the JSON string and see the result"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.8rem",marginBottom:"1.2rem"},children:[e.jsx("label",{style:{fontSize:"1.3rem",color:a.m700,fontWeight:600},children:"JSON string"}),e.jsx(V,{$border:a.m200,$focus:a.m500,value:r,onChange:p=>t(p.target.value),placeholder:"Enter JSON string…"}),e.jsx("label",{style:{fontSize:"1.3rem",color:a.m700,fontWeight:600},children:"Fallback value (valid JSON)"}),e.jsx(V,{$border:a.m200,$focus:a.m500,value:n,onChange:p=>l(p.target.value),placeholder:"null"})]}),e.jsx(A,{style:{marginBottom:"1rem",flexWrap:"wrap"},children:ce.map(({label:p,input:z})=>e.jsx(b,{$bg:a.fill.m500,onClick:()=>t(z),children:p},p))}),e.jsx(L,{$bg:s!=null?a.m50:i.m50,$border:s!=null?a.m300:i.m200,$color:s!=null?a.m900:i.m500,children:(d=JSON.stringify(s,null,2))!=null?d:"null"})]}),e.jsxs("div",{children:[e.jsx(x,{$color:a.m700,children:"Usage"}),e.jsx(j,{children:`import safeJSONParse from 'meticulous-ui/utils/safeJSONParse';

// returns parsed object, or {} if invalid
const config = safeJSONParse(localStorage.getItem('config'), {});

// returns null on failure (default)
const data = safeJSONParse(apiResponseText);`})]}),e.jsxs("div",{children:[e.jsx(x,{$color:a.m700,children:"Source"}),e.jsx(j,{children:`const safeJSONParse = (str, fallback = null) => {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
};`})]})]})]})})})},me=()=>{const[r,t]=y.useState(null),[n,l]=y.useState(null),s=c=>{if(l(c),c==="valid")t(D({user:"Alice",roles:["admin","editor"],active:!0},"",2));else if(c==="circular"){const d={};d.self=d,t(D(d,'"[circular reference]"'))}else t(D(void 0,'"[nothing to stringify]"'))};return e.jsx(w,{$bg:g.m50,children:e.jsx(O,{children:e.jsxs(J,{$accent:g.m500,children:[e.jsxs(P,{$bg:S,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(C,{$color:g.m900,$bg:g.m100,children:"safeJSONStringify"}),e.jsx(_,{children:"(obj, fallback = '', space?) → string"})]}),e.jsxs(F,{children:["Wraps ",e.jsx(o,{children:"JSON.stringify"})," in a try/catch. Returns the JSON string on success, or ",e.jsx(o,{children:"fallback"})," (default empty string) if serialisation fails — most commonly because of circular references or non-serialisable values like ",e.jsx(o,{children:"BigInt"}),"."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(x,{$color:g.m700,children:"Demo"}),e.jsxs(A,{children:[e.jsx(b,{$bg:g.fill.m500,onClick:()=>s("valid"),children:"Valid object"}),e.jsx(b,{$bg:g.fill.m700,onClick:()=>s("circular"),children:"Circular reference"}),e.jsx(b,{$bg:i.fill.m500,onClick:()=>s("undefined"),children:"undefined value"})]}),r!==null&&e.jsxs(e.Fragment,{children:[e.jsx(se,{$bg:n==="valid"?g.m100:i.m100,$color:n==="valid"?g.m800:i.m600,style:{marginTop:"1.2rem",display:"inline-block"},children:n==="valid"?"Serialised successfully":"Fallback returned"}),e.jsx(L,{$bg:n==="valid"?g.m50:i.m50,$border:n==="valid"?g.m200:i.m200,$color:n==="valid"?g.m900:i.m600,children:r})]})]}),e.jsxs("div",{children:[e.jsx(x,{$color:g.m700,children:"Usage"}),e.jsx(j,{children:`import safeJSONStringify from 'meticulous-ui/utils/safeJSONStringify';

// safe storage — won't throw on circular refs
localStorage.setItem('state', safeJSONStringify(appState));

// pretty-print with indentation
const pretty = safeJSONStringify(obj, '', 2);`})]}),e.jsxs("div",{children:[e.jsx(x,{$color:g.m700,children:"Source"}),e.jsx(j,{children:`const safeJSONStringify = (obj, fallback = '', space) => {
  try {
    return JSON.stringify(obj, null, space);
  } catch {
    return fallback;
  }
};`})]})]})]})})})},ue=[{value:"Alice",label:'"Alice"',desc:"non-empty string"},{value:0,label:"0",desc:"zero (number)"},{value:!1,label:"false",desc:"boolean false"},{value:null,label:"null",desc:"null"},{value:void 0,label:"undefined",desc:"undefined"},{value:"",label:'""',desc:"empty string"}],ge=()=>{const[r,t]=y.useState(null),n="Guest";return e.jsx(w,{$bg:m.m50,children:e.jsx(O,{children:e.jsxs(J,{$accent:m.m500,children:[e.jsxs(P,{$bg:S,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(C,{$color:m.m900,$bg:m.m100,children:"fallback"}),e.jsx(_,{children:"(value, defaultValue) → value | defaultValue"})]}),e.jsxs(F,{children:["Returns ",e.jsx(o,{children:"value"})," when it is not ",e.jsx(o,{children:"null"}),", ",e.jsx(o,{children:"undefined"}),", or an empty string — otherwise returns ",e.jsx(o,{children:"defaultValue"}),". Unlike"," ",e.jsx(o,{children:"??"}),", it also guards against empty strings; unlike ",e.jsx(o,{children:"||"}),", it preserves ",e.jsx(o,{children:"0"})," and ",e.jsx(o,{children:"false"}),"."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsxs(x,{$color:m.m700,children:['Demo — click a value to see what fallback("?", "',n,'") returns']}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.8rem"},children:ue.map(({value:l,label:s,desc:c})=>{const d=te(l,n),p=d===n,z=(r==null?void 0:r.label)===s;return e.jsxs("div",{onClick:()=>t({value:l,label:s,desc:c,result:d,usedFallback:p}),style:{display:"flex",alignItems:"center",gap:"1.2rem",padding:"1rem 1.4rem",borderRadius:8,cursor:"pointer",background:z?m.m100:S,border:`2px solid ${z?m.m400:m.m100}`,transition:"background 0.15s, border-color 0.15s"},children:[e.jsx(o,{style:{minWidth:"9rem",display:"inline-block"},children:s}),e.jsx("span",{style:{fontSize:"1.3rem",color:i.m500,flex:1},children:c}),e.jsxs(se,{$bg:p?i.m100:m.m200,$color:p?i.m600:m.m900,children:["→ ",String(d)]})]},s)})}),r&&e.jsxs(L,{$bg:r.usedFallback?i.m50:m.m50,$border:r.usedFallback?i.m200:m.m300,$color:r.usedFallback?i.m700:m.m900,children:["fallback(",r.label,', "',n,'") → "',String(r.result),'"',`
`,r.usedFallback?"⬆ defaultValue used":"⬆ original value kept"]})]}),e.jsxs("div",{children:[e.jsx(x,{$color:m.m700,children:"Usage"}),e.jsx(j,{children:`import fallback from 'meticulous-ui/utils/fallback';

// guards null, undefined, and empty string — but keeps 0 and false
const name  = fallback(user.name, 'Guest');
const count = fallback(item.qty, 1);   // 0 is kept, not replaced
const flag  = fallback(cfg.enabled, true); // false is kept`})]}),e.jsxs("div",{children:[e.jsx(x,{$color:m.m700,children:"Source"}),e.jsx(j,{children:`const fallback = (value, defaultValue) =>
  value !== null && value !== undefined && value !== '' ? value : defaultValue;`})]})]})]})})})},he={title:"Utilities/Error Handling Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},$=()=>e.jsx(le,{});$.storyName="logError";const k=()=>e.jsx(ae,{});k.storyName="captureException";const v=()=>e.jsx(de,{});v.storyName="safeJSONParse";const E=()=>e.jsx(me,{});E.storyName="safeJSONStringify";const N=()=>e.jsx(ge,{});N.storyName="fallback";$.__docgenInfo={description:"",methods:[],displayName:"LogError"};k.__docgenInfo={description:"",methods:[],displayName:"CaptureException"};v.__docgenInfo={description:"",methods:[],displayName:"SafeJSONParse"};E.__docgenInfo={description:"",methods:[],displayName:"SafeJSONStringify"};N.__docgenInfo={description:"",methods:[],displayName:"Fallback"};var R,B,W;$.parameters={...$.parameters,docs:{...(R=$.parameters)==null?void 0:R.docs,source:{originalSource:"() => <LogErrorPage />",...(W=(B=$.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};var T,G,H;k.parameters={...k.parameters,docs:{...(T=k.parameters)==null?void 0:T.docs,source:{originalSource:"() => <CaptureExceptionPage />",...(H=(G=k.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var M,q,K;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:"() => <SafeJSONParsePage />",...(K=(q=v.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var X,Q,Y;E.parameters={...E.parameters,docs:{...(X=E.parameters)==null?void 0:X.docs,source:{originalSource:"() => <SafeJSONStringifyPage />",...(Y=(Q=E.parameters)==null?void 0:Q.docs)==null?void 0:Y.source}}};var Z,ee,re;N.parameters={...N.parameters,docs:{...(Z=N.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <FallbackPage />",...(re=(ee=N.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};const je=["LogError","CaptureException","SafeJSONParse","SafeJSONStringify","Fallback"];export{k as CaptureException,N as Fallback,$ as LogError,v as SafeJSONParse,E as SafeJSONStringify,je as __namedExportsOrder,he as default};
