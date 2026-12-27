import{g as c,s as C,b as t,w as xe,r as n,j as e,v as i,q as u,m as S,y as d,ac as j}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const W=(r,o)=>{try{localStorage.setItem(r,JSON.stringify(o))}catch(s){}},ue=r=>{try{const o=localStorage.getItem(r);return o!==null?JSON.parse(o):null}catch(o){return null}},Se=r=>{localStorage.removeItem(r)},H=(r,o)=>{try{sessionStorage.setItem(r,JSON.stringify(o))}catch(s){}},je=r=>{try{const o=sessionStorage.getItem(r);return o!==null?JSON.parse(o):null}catch(o){return null}},pe=()=>{localStorage.clear(),sessionStorage.clear()},G=c.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,_=c.div`
  width: 100%;
  max-width: 760px;
`,P=c.div`
  background: ${C};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,K=c.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,U=c.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,D=c.code`
  font-size: 1.3rem;
  color: ${t.m400};
  margin-left: 1.2rem;
`,F=c.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${t.m600};
`,T=c.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,a=c.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,p=c.code`
  background: ${t.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${t.m800};
`,f=c.pre`
  background: ${t.fill.m900};
  color: ${t.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,L=c.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${xe};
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
`,B=c.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,w=c.input`
  padding: 0.9rem 1.4rem;
  font-size: 1.4rem;
  border: 2px solid ${({$color:r})=>r};
  border-radius: 8px;
  outline: none;
  flex: 1;
  min-width: 12rem;
  box-sizing: border-box;
  &:focus {
    border-color: ${({$focusColor:r})=>r};
  }
`,A=c.div`
  margin-top: 1.2rem;
  padding: 1.4rem 1.8rem;
  background: ${({$bg:r})=>r};
  border-radius: 8px;
  font-size: 1.35rem;
  color: ${({$color:r})=>r};
  font-weight: 600;
  word-break: break-all;
`,q=c.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,v=c.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${t.m50};
  color: ${t.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${t.m100};
`,b=c.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${t.m100};
  word-break: break-all;
`,M=c.p`
  font-size: 1.3rem;
  color: ${t.m400};
  font-style: italic;
  margin: 0.8rem 0 0;
`,J=()=>{const r=[];for(let o=0;o<localStorage.length;o++){const s=localStorage.key(o);r.push({key:s,raw:localStorage.getItem(s)})}return r},V=()=>{const r=[];for(let o=0;o<sessionStorage.length;o++){const s=sessionStorage.key(o);r.push({key:s,raw:sessionStorage.getItem(s)})}return r},ye=()=>{const[r,o]=n.useState("user"),[s,y]=n.useState('{"name":"Alice","age":30}'),[g,x]=n.useState(J),[$,m]=n.useState(!1),h=()=>{let l;try{l=JSON.parse(s)}catch(k){l=s}W(r,l),x(J()),m(!0),setTimeout(()=>m(!1),1200)};return e.jsx(G,{$bg:i.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:i.m500,children:[e.jsxs(K,{$bg:C,$border:i.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:i.m900,$bg:i.m100,children:"setLocalStorage"}),e.jsx(D,{children:"(key, value) → void"})]}),e.jsxs(F,{children:["Serializes ",e.jsx(p,{children:"value"})," with ",e.jsx(p,{children:"JSON.stringify"})," and writes it to"," ",e.jsx(p,{children:"localStorage"}),". Silently catches quota or private-browsing errors so it never throws in the calling code."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:i.m700,children:"Demo"}),e.jsxs(B,{children:[e.jsx(w,{$color:i.fill.m200,$focusColor:i.m500,placeholder:"key",value:r,onChange:l=>o(l.target.value),style:{maxWidth:"14rem"}}),e.jsx(w,{$color:i.fill.m200,$focusColor:i.m500,placeholder:"value (JSON or string)",value:s,onChange:l=>y(l.target.value)}),e.jsx(L,{$bg:i.fill.m500,onClick:h,disabled:!r,children:"Set"})]}),$&&e.jsx(A,{$bg:i.m50,$color:i.m700,children:"Saved to localStorage!"}),g.length>0&&e.jsxs("div",{style:{marginTop:"1.6rem"},children:[e.jsx(a,{$color:i.m700,children:"Current localStorage"}),e.jsxs(q,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(v,{children:"Key"}),e.jsx(v,{children:"Stored value"})]})}),e.jsx("tbody",{children:g.map(({key:l,raw:k})=>e.jsxs("tr",{children:[e.jsx(b,{children:e.jsx("code",{children:l})}),e.jsx(b,{style:{color:i.m700},children:k})]},l))})]})]})]}),e.jsxs("div",{children:[e.jsx(a,{$color:i.m700,children:"Usage"}),e.jsx(f,{children:`import setLocalStorage from 'meticulous-ui/utils/setLocalStorage';

setLocalStorage('theme', 'dark');
setLocalStorage('cart', [{ id: 1, qty: 2 }]);
setLocalStorage('user', { name: 'Alice', age: 30 });`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:i.m700,children:"Source"}),e.jsx(f,{children:`const setLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage quota exceeded or private browsing restriction
  }
};`})]})]})]})})})},fe=()=>{const[r,o]=n.useState(""),[s,y]=n.useState(void 0),[g,x]=n.useState(!1),$=()=>{const h=ue(r);y(h),x(!0)},m=s===null?"null (key not found)":typeof s=="object"?JSON.stringify(s,null,2):String(s);return e.jsx(G,{$bg:u.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:u.m500,children:[e.jsxs(K,{$bg:C,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:u.m900,$bg:u.m100,children:"getLocalStorage"}),e.jsx(D,{children:"(key) → any | null"})]}),e.jsxs(F,{children:["Reads a value from ",e.jsx(p,{children:"localStorage"})," and deserializes it with"," ",e.jsx(p,{children:"JSON.parse"}),". Returns ",e.jsx(p,{children:"null"})," if the key doesn't exist or parsing fails, so callers never need to handle exceptions."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:u.m700,children:"Demo"}),e.jsxs(B,{children:[e.jsx(w,{$color:u.fill.m200,$focusColor:u.m500,placeholder:"Enter a localStorage key…",value:r,onChange:h=>{o(h.target.value),x(!1)}}),e.jsx(L,{$bg:u.fill.m500,onClick:$,disabled:!r,children:"Get"})]}),g&&e.jsx(A,{$bg:s!==null?u.m50:t.m50,$color:s!==null?u.m800:t.m500,children:e.jsx("pre",{style:{margin:0,fontFamily:"monospace",fontSize:"1.25rem",whiteSpace:"pre-wrap"},children:m})})]}),e.jsxs("div",{children:[e.jsx(a,{$color:u.m700,children:"Usage"}),e.jsx(f,{children:`import getLocalStorage from 'meticulous-ui/utils/getLocalStorage';

const theme = getLocalStorage('theme');       // 'dark'
const cart  = getLocalStorage('cart');        // [{ id: 1, qty: 2 }]
const missing = getLocalStorage('unknown');   // null`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:u.m700,children:"Source"}),e.jsx(f,{children:`const getLocalStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};`})]})]})]})})})},$e=()=>{const[r,o]=n.useState(""),[s,y]=n.useState(J),[g,x]=n.useState(null),$=()=>{Se(r),x(r),o(""),y(J())};return e.jsx(G,{$bg:S.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:S.m500,children:[e.jsxs(K,{$bg:C,$border:S.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:S.m900,$bg:S.m100,children:"removeLocalStorage"}),e.jsx(D,{children:"(key) → void"})]}),e.jsxs(F,{children:["Removes a single key from ",e.jsx(p,{children:"localStorage"}),". No-op if the key doesn't exist — safe to call without checking first."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:S.m700,children:"Demo"}),s.length>0?e.jsxs(e.Fragment,{children:[e.jsxs(q,{style:{marginBottom:"1.6rem"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(v,{children:"Key"}),e.jsx(v,{children:"Value"})]})}),e.jsx("tbody",{children:s.map(({key:m,raw:h})=>e.jsxs("tr",{children:[e.jsx(b,{children:e.jsx("code",{children:m})}),e.jsx(b,{style:{color:t.m600},children:h})]},m))})]}),e.jsxs(B,{children:[e.jsx(w,{$color:S.fill.m200,$focusColor:S.m500,placeholder:"Key to remove…",value:r,onChange:m=>o(m.target.value)}),e.jsx(L,{$bg:S.fill.m500,onClick:$,disabled:!r,children:"Remove"})]})]}):e.jsx(M,{children:"localStorage is empty. Use setLocalStorage story to add some keys first."}),g&&e.jsxs(A,{$bg:S.m50,$color:S.m700,children:['Removed key: "',g,'"']})]}),e.jsxs("div",{children:[e.jsx(a,{$color:S.m700,children:"Usage"}),e.jsx(f,{children:`import removeLocalStorage from 'meticulous-ui/utils/removeLocalStorage';

removeLocalStorage('theme');
removeLocalStorage('cart');
removeLocalStorage('nonExistentKey'); // safe, no-op`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:S.m700,children:"Source"}),e.jsx(f,{children:`const removeLocalStorage = (key) => {
  localStorage.removeItem(key);
};`})]})]})]})})})},ve=()=>{const[r,o]=n.useState("step"),[s,y]=n.useState("2"),[g,x]=n.useState(V),[$,m]=n.useState(!1),h=()=>{let l;try{l=JSON.parse(s)}catch(k){l=s}H(r,l),x(V()),m(!0),setTimeout(()=>m(!1),1200)};return e.jsx(G,{$bg:d.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:d.m700,children:[e.jsxs(K,{$bg:C,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:d.m900,$bg:d.m100,children:"setSessionStorage"}),e.jsx(D,{children:"(key, value) → void"})]}),e.jsxs(F,{children:["Same as ",e.jsx(p,{children:"setLocalStorage"})," but scoped to ",e.jsx(p,{children:"sessionStorage"})," — data is cleared automatically when the browser tab is closed. Ideal for transient UI state like wizard steps, scroll position, or draft form data."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:d.m800,children:"Demo"}),e.jsxs(B,{children:[e.jsx(w,{$color:d.fill.m300,$focusColor:d.m700,placeholder:"key",value:r,onChange:l=>o(l.target.value),style:{maxWidth:"14rem"}}),e.jsx(w,{$color:d.fill.m300,$focusColor:d.m700,placeholder:"value (JSON or string)",value:s,onChange:l=>y(l.target.value)}),e.jsx(L,{$bg:d.fill.m700,onClick:h,disabled:!r,children:"Set"})]}),$&&e.jsx(A,{$bg:d.m50,$color:d.m900,children:"Saved to sessionStorage!"}),g.length>0&&e.jsxs("div",{style:{marginTop:"1.6rem"},children:[e.jsx(a,{$color:d.m800,children:"Current sessionStorage"}),e.jsxs(q,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(v,{children:"Key"}),e.jsx(v,{children:"Stored value"})]})}),e.jsx("tbody",{children:g.map(({key:l,raw:k})=>e.jsxs("tr",{children:[e.jsx(b,{children:e.jsx("code",{children:l})}),e.jsx(b,{style:{color:d.m900},children:k})]},l))})]})]})]}),e.jsxs("div",{children:[e.jsx(a,{$color:d.m800,children:"Usage"}),e.jsx(f,{children:`import setSessionStorage from 'meticulous-ui/utils/setSessionStorage';

setSessionStorage('wizardStep', 3);
setSessionStorage('draftForm', { email: 'alice@example.com' });`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:d.m800,children:"Source"}),e.jsx(f,{children:`const setSessionStorage = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage quota exceeded or private browsing restriction
  }
};`})]})]})]})})})},be=()=>{const[r,o]=n.useState(""),[s,y]=n.useState(void 0),[g,x]=n.useState(!1),$=()=>{const h=je(r);y(h),x(!0)},m=s===null?"null (key not found)":typeof s=="object"?JSON.stringify(s,null,2):String(s);return e.jsx(G,{$bg:j.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:j.m600,children:[e.jsxs(K,{$bg:C,$border:j.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:j.m800,$bg:j.m100,children:"getSessionStorage"}),e.jsx(D,{children:"(key) → any | null"})]}),e.jsxs(F,{children:["Reads and deserializes a value from ",e.jsx(p,{children:"sessionStorage"}),". Returns"," ",e.jsx(p,{children:"null"})," if the key is missing or the stored value can't be parsed. Data is automatically discarded when the tab closes."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:j.m600,children:"Demo"}),e.jsxs(B,{children:[e.jsx(w,{$color:j.fill.m200,$focusColor:j.m500,placeholder:"Enter a sessionStorage key…",value:r,onChange:h=>{o(h.target.value),x(!1)}}),e.jsx(L,{$bg:j.fill.m600,onClick:$,disabled:!r,children:"Get"})]}),g&&e.jsx(A,{$bg:s!==null?j.m100:t.m50,$color:s!==null?j.m700:t.m500,children:e.jsx("pre",{style:{margin:0,fontFamily:"monospace",fontSize:"1.25rem",whiteSpace:"pre-wrap"},children:m})})]}),e.jsxs("div",{children:[e.jsx(a,{$color:j.m600,children:"Usage"}),e.jsx(f,{children:`import getSessionStorage from 'meticulous-ui/utils/getSessionStorage';

const step = getSessionStorage('wizardStep');   // 3
const draft = getSessionStorage('draftForm');   // { email: 'alice@example.com' }
const gone  = getSessionStorage('unknown');     // null`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:j.m600,children:"Source"}),e.jsx(f,{children:`const getSessionStorage = (key) => {
  try {
    const item = sessionStorage.getItem(key);
    return item !== null ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};`})]})]})]})})})},ke=()=>{const[r,o]=n.useState(J),[s,y]=n.useState(V),[g,x]=n.useState(!1),$=()=>{W("theme","dark"),W("lang","en"),H("wizardStep",2),H("draftEmail","user@example.com"),o(J()),y(V()),x(!1)},m=()=>{pe(),o([]),y([]),x(!0)},h=r.length+s.length;return e.jsx(G,{$bg:t.m50,children:e.jsx(_,{children:e.jsxs(P,{$accent:t.m500,children:[e.jsxs(K,{$bg:C,$border:t.m100,children:[e.jsxs("div",{children:[e.jsx(U,{$color:t.m900,$bg:t.m100,children:"clearStorage"}),e.jsx(D,{children:"() → void"})]}),e.jsxs(F,{children:["Calls ",e.jsx(p,{children:"localStorage.clear()"})," and ",e.jsx(p,{children:"sessionStorage.clear()"})," in one shot, removing every key from both stores. Use for logout flows or resetting app state."]})]}),e.jsxs(T,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:t.m700,children:"Demo"}),e.jsxs(B,{style:{marginBottom:"1.6rem"},children:[e.jsx(L,{$bg:t.fill.m400,onClick:$,children:"Seed sample data"}),e.jsx(L,{$bg:t.fill.m700,onClick:m,disabled:h===0,children:"Clear all storage"})]}),e.jsxs(a,{$color:t.m600,children:["localStorage (",r.length," keys)"]}),r.length>0?e.jsxs(q,{style:{marginBottom:"1.6rem"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(v,{children:"Key"}),e.jsx(v,{children:"Value"})]})}),e.jsx("tbody",{children:r.map(({key:l,raw:k})=>e.jsxs("tr",{children:[e.jsx(b,{children:e.jsx("code",{children:l})}),e.jsx(b,{style:{color:t.m600},children:k})]},l))})]}):e.jsx(M,{style:{marginBottom:"1.6rem"},children:"Empty"}),e.jsxs(a,{$color:t.m600,children:["sessionStorage (",s.length," keys)"]}),s.length>0?e.jsxs(q,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(v,{children:"Key"}),e.jsx(v,{children:"Value"})]})}),e.jsx("tbody",{children:s.map(({key:l,raw:k})=>e.jsxs("tr",{children:[e.jsx(b,{children:e.jsx("code",{children:l})}),e.jsx(b,{style:{color:t.m600},children:k})]},l))})]}):e.jsx(M,{children:"Empty"}),g&&e.jsx(A,{$bg:t.m100,$color:t.m700,style:{marginTop:"1.6rem"},children:"Both localStorage and sessionStorage cleared!"})]}),e.jsxs("div",{children:[e.jsx(a,{$color:t.m700,children:"Usage"}),e.jsx(f,{children:`import clearStorage from 'meticulous-ui/utils/clearStorage';

// on logout — wipe all persisted state
function handleLogout() {
  clearStorage();
  redirectToLogin();
}`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:t.m700,children:"Source"}),e.jsx(f,{children:`const clearStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
};`})]})]})]})})})},Ce={title:"Utilities/Storage Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},N=()=>e.jsx(ye,{});N.storyName="setLocalStorage";const z=()=>e.jsx(fe,{});z.storyName="getLocalStorage";const I=()=>e.jsx($e,{});I.storyName="removeLocalStorage";const R=()=>e.jsx(ve,{});R.storyName="setSessionStorage";const O=()=>e.jsx(be,{});O.storyName="getSessionStorage";const E=()=>e.jsx(ke,{});E.storyName="clearStorage";N.__docgenInfo={description:"",methods:[],displayName:"SetLocal"};z.__docgenInfo={description:"",methods:[],displayName:"GetLocal"};I.__docgenInfo={description:"",methods:[],displayName:"RemoveLocal"};R.__docgenInfo={description:"",methods:[],displayName:"SetSession"};O.__docgenInfo={description:"",methods:[],displayName:"GetSession"};E.__docgenInfo={description:"",methods:[],displayName:"ClearAll"};var Q,X,Y;N.parameters={...N.parameters,docs:{...(Q=N.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <SetLocalStoragePage />",...(Y=(X=N.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;z.parameters={...z.parameters,docs:{...(Z=z.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <GetLocalStoragePage />",...(re=(ee=z.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var se,oe,te;I.parameters={...I.parameters,docs:{...(se=I.parameters)==null?void 0:se.docs,source:{originalSource:"() => <RemoveLocalStoragePage />",...(te=(oe=I.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var le,ae,ne;R.parameters={...R.parameters,docs:{...(le=R.parameters)==null?void 0:le.docs,source:{originalSource:"() => <SetSessionStoragePage />",...(ne=(ae=R.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var ce,ie,de;O.parameters={...O.parameters,docs:{...(ce=O.parameters)==null?void 0:ce.docs,source:{originalSource:"() => <GetSessionStoragePage />",...(de=(ie=O.parameters)==null?void 0:ie.docs)==null?void 0:de.source}}};var me,he,ge;E.parameters={...E.parameters,docs:{...(me=E.parameters)==null?void 0:me.docs,source:{originalSource:"() => <ClearStoragePage />",...(ge=(he=E.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};const Ne=["SetLocal","GetLocal","RemoveLocal","SetSession","GetSession","ClearAll"];export{E as ClearAll,z as GetLocal,O as GetSession,I as RemoveLocal,N as SetLocal,R as SetSession,Ne as __namedExportsOrder,Ce as default};
