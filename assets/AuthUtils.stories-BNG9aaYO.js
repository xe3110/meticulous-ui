import{g as c,s as P,b as x,w as ie,r as y,j as e,h as b,a as k,c as m,t as a,i as d,o as g}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const J=(o="auth_token")=>localStorage.getItem(o),A=(o="auth_token")=>{const r=J(o);if(!r)return!1;try{const[,n]=r.split("."),{exp:i}=JSON.parse(atob(n));return!(i&&Date.now()/1e3>i)}catch(n){return!!r}},W=(o,r="auth_token")=>localStorage.setItem(r,o),U=(o="auth_token")=>localStorage.removeItem(o),se=o=>{try{const[,r]=o.split(".");return JSON.parse(atob(r))}catch(r){return null}},V=(o,r="auth_token")=>{var t,s;const n=J(r);if(!n)return!1;const i=se(n);if(!i)return!1;const p=(s=(t=i.roles)!=null?t:i.role)!=null?s:[];return Array.isArray(p)?p.includes(o):p===o},E=o=>{const r=btoa(JSON.stringify({alg:"HS256",typ:"JWT"})),n=btoa(JSON.stringify(o));return`${r}.${n}.demo-signature`},C=c.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:o})=>o};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,N=c.div`
  width: 100%;
  max-width: 760px;
`,R=c.div`
  background: ${P};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:o})=>o};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,M=c.div`
  background: ${({$bg:o})=>o};
  border-bottom: 2px solid ${({$border:o})=>o};
  padding: 2.8rem 3.2rem;
`,_=c.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
  background: ${({$bg:o})=>o};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,F=c.code`
  font-size: 1.3rem;
  color: ${x.m400};
  margin-left: 1.2rem;
`,z=c.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${x.m600};
`,O=c.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,u=c.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:o})=>o};
  margin: 0 0 1.2rem;
`,h=c.code`
  background: ${x.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${x.m800};
`,$=c.pre`
  background: ${x.fill.m900};
  color: ${x.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,j=c.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:o})=>o};
  color: ${ie};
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
`,ne=c.span`
  display: inline-block;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:o})=>o};
  color: ${({$color:o})=>o};
`,I=c.div`
  margin-top: 1.4rem;
  padding: 1.4rem 1.8rem;
  border-radius: 10px;
  font-size: 1.3rem;
  line-height: 1.7;
  background: ${({$bg:o})=>o};
  border: 1.5px solid ${({$border:o})=>o};
  color: ${({$color:o})=>o};
  font-family: monospace;
  white-space: pre-wrap;
  word-break: break-all;
`,ae=()=>{const[o,r]=y.useState(null),n=()=>r(A()),i=()=>{const s=Math.floor(Date.now()/1e3)+3600;W(E({sub:"user_1",exp:s})),r(A())},p=()=>{const s=Math.floor(Date.now()/1e3)-60;W(E({sub:"user_1",exp:s})),r(A())},t=()=>{U(),r(A())};return e.jsx(C,{$bg:b.m50,children:e.jsx(N,{children:e.jsxs(R,{$accent:b.m500,children:[e.jsxs(M,{$bg:P,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:b.m900,$bg:b.m100,children:"isAuthenticated"}),e.jsx(F,{children:"(key = 'auth_token') → boolean"})]}),e.jsxs(z,{children:["Returns ",e.jsx(h,{children:"true"})," when a token exists in ",e.jsx(h,{children:"localStorage"})," and, if it is a JWT, its ",e.jsx(h,{children:"exp"})," claim has not yet passed. Returns ",e.jsx(h,{children:"false"})," ","when the token is missing or expired."]})]}),e.jsxs(O,{children:[e.jsxs("div",{children:[e.jsx(u,{$color:b.m700,children:"Demo"}),e.jsxs(B,{children:[e.jsx(j,{$bg:k.fill.m500,onClick:i,children:"Set valid token"}),e.jsx(j,{$bg:m.fill.m500,onClick:p,children:"Set expired token"}),e.jsx(j,{$bg:x.fill.m500,onClick:t,children:"Remove token"}),e.jsx(j,{$bg:b.fill.m500,onClick:n,children:"isAuthenticated()"})]}),o!==null&&e.jsxs(I,{$bg:o?k.m50:m.m50,$border:o?k.m300:m.m300,$color:o?k.m900:m.m800,children:["isAuthenticated() → ",String(o),`
`,o?"Token present and not expired.":"No token or token is expired."]})]}),e.jsxs("div",{children:[e.jsx(u,{$color:b.m700,children:"Usage"}),e.jsx($,{children:`import isAuthenticated from 'meticulous-ui/utils/isAuthenticated';

// guard a route
if (!isAuthenticated()) {
  navigate('/login');
}

// conditionally render UI
{isAuthenticated() && <Dashboard />}`})]}),e.jsxs("div",{children:[e.jsx(u,{$color:b.m700,children:"Source"}),e.jsx($,{children:`import getToken from './getToken';

const isAuthenticated = (key = 'auth_token') => {
  const token = getToken(key);
  if (!token) return false;
  try {
    const [, payload] = token.split('.');
    const { exp } = JSON.parse(atob(payload));
    if (exp && Date.now() / 1000 > exp) return false;
    return true;
  } catch {
    return !!token;
  }
};`})]})]})]})})})},le=()=>{const o="demo_token",[r,n]=y.useState(()=>J(o)),[i,p]=y.useState("my-custom-token-value"),t=()=>n(J(o)),s=()=>{W(i,o),t()},f=()=>{U(o),t()};return e.jsx(C,{$bg:a.m50,children:e.jsx(N,{children:e.jsxs(R,{$accent:a.m500,children:[e.jsxs(M,{$bg:P,$border:a.m100,children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.6rem",alignItems:"baseline"},children:[e.jsx(_,{$color:a.m900,$bg:a.m100,children:"getToken"}),e.jsx(_,{$color:a.m900,$bg:a.m100,children:"setToken"}),e.jsx(_,{$color:a.m900,$bg:a.m100,children:"removeToken"})]}),e.jsxs(z,{children:["Thin wrappers around ",e.jsx(h,{children:"localStorage"})," for a single auth token. All three accept an optional ",e.jsx(h,{children:"key"})," (default ",e.jsx(h,{children:"'auth_token'"}),") so you can support multiple token slots (access token, refresh token, etc.) without extra wiring."]})]}),e.jsxs(O,{children:[e.jsxs("div",{children:[e.jsx(u,{$color:a.m700,children:"Demo — manage a token in localStorage"}),e.jsx("div",{style:{display:"flex",gap:"0.8rem",marginBottom:"1.2rem"},children:e.jsx("input",{value:i,onChange:l=>p(l.target.value),placeholder:"Token value…",style:{flex:1,padding:"0.9rem 1.2rem",fontSize:"1.4rem",border:`2px solid ${a.m200}`,borderRadius:8,outline:"none",fontFamily:"monospace"}})}),e.jsxs(B,{children:[e.jsx(j,{$bg:a.fill.m500,onClick:s,children:"setToken(value)"}),e.jsx(j,{$bg:d.fill.m500,onClick:t,children:"getToken()"}),e.jsx(j,{$bg:m.fill.m500,onClick:f,children:"removeToken()"})]}),e.jsx(I,{$bg:r?a.m50:x.m50,$border:r?a.m300:x.m200,$color:r?a.m900:x.m500,children:r?`getToken("${o}") → "${r}"`:`getToken("${o}") → null  (no token stored)`})]}),e.jsxs("div",{children:[e.jsx(u,{$color:a.m700,children:"Usage"}),e.jsx($,{children:`import getToken    from 'meticulous-ui/utils/getToken';
import setToken    from 'meticulous-ui/utils/setToken';
import removeToken from 'meticulous-ui/utils/removeToken';

// after login
setToken(response.accessToken);

// attach to every API request
const token = getToken();
fetch('/api/me', { headers: { Authorization: \`Bearer \${token}\` } });

// on logout
removeToken();

// custom key for refresh token
setToken(response.refreshToken, 'refresh_token');
getToken('refresh_token');`})]}),e.jsxs("div",{children:[e.jsx(u,{$color:a.m700,children:"Source"}),e.jsx($,{children:`const getToken    = (key = 'auth_token') => localStorage.getItem(key);
const setToken    = (token, key = 'auth_token') => localStorage.setItem(key, token);
const removeToken = (key = 'auth_token') => localStorage.removeItem(key);`})]})]})]})})})},ce=[{label:"Standard user",payload:{sub:"user_42",name:"Alice",roles:["viewer"],exp:Math.floor(Date.now()/1e3)+3600,iat:Math.floor(Date.now()/1e3)}},{label:"Admin",payload:{sub:"user_1",name:"Bob",roles:["admin","editor"],exp:Math.floor(Date.now()/1e3)+86400,iat:Math.floor(Date.now()/1e3)}},{label:"Expired",payload:{sub:"user_99",name:"Charlie",exp:Math.floor(Date.now()/1e3)-300,iat:Math.floor(Date.now()/1e3)-3900}}],de=()=>{const[o,r]=y.useState(null),[n,i]=y.useState(""),[p,t]=y.useState(!1),s=l=>{const D=se(l);r(D),t(!D)},f=({payload:l})=>{const D=E(l);i(D),s(D)};return e.jsx(C,{$bg:d.m50,children:e.jsx(N,{children:e.jsxs(R,{$accent:d.m500,children:[e.jsxs(M,{$bg:P,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:d.m900,$bg:d.m100,children:"decodeJWT"}),e.jsx(F,{children:"(token) → payload | null"})]}),e.jsxs(z,{children:["Splits the token on ",e.jsx(h,{children:"."}),", base64-decodes the payload segment, and returns the parsed object. Returns ",e.jsx(h,{children:"null"})," for any malformed input — it does"," ",e.jsx("strong",{children:"not"})," verify the signature."]})]}),e.jsxs(O,{children:[e.jsxs("div",{children:[e.jsx(u,{$color:d.m700,children:"Demo — pick a preset or paste your own JWT"}),e.jsx(B,{style:{marginBottom:"1.2rem"},children:ce.map(l=>e.jsx(j,{$bg:d.fill.m500,onClick:()=>f(l),children:l.label},l.label))}),e.jsx("textarea",{rows:3,value:n,onChange:l=>{i(l.target.value),s(l.target.value)},placeholder:"Paste a JWT here…",style:{width:"100%",padding:"1rem 1.2rem",fontSize:"1.2rem",border:`2px solid ${d.m200}`,borderRadius:8,outline:"none",fontFamily:"monospace",resize:"vertical",boxSizing:"border-box"}}),o&&e.jsx(I,{$bg:d.m50,$border:d.m200,$color:d.m900,children:JSON.stringify(o,null,2)}),p&&n&&e.jsx(I,{$bg:m.m50,$border:m.m200,$color:m.m800,children:"decodeJWT() → null (malformed token)"}),(o==null?void 0:o.exp)&&e.jsx(ne,{$bg:o.exp>Date.now()/1e3?k.m100:m.m100,$color:o.exp>Date.now()/1e3?k.m800:m.m800,style:{marginTop:"1rem",display:"inline-block"},children:o.exp>Date.now()/1e3?"Token not expired":"Token EXPIRED"})]}),e.jsxs("div",{children:[e.jsx(u,{$color:d.m700,children:"Usage"}),e.jsx($,{children:`import decodeJWT from 'meticulous-ui/utils/decodeJWT';

const payload = decodeJWT(getToken());
// { sub: 'user_42', name: 'Alice', roles: ['viewer'], exp: 1720000000 }

const isExpired = payload?.exp < Date.now() / 1000;`})]}),e.jsxs("div",{children:[e.jsx(u,{$color:d.m700,children:"Source"}),e.jsx($,{children:`const decodeJWT = (token) => {
  try {
    const [, payload] = token.split('.');
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};`})]})]})]})})})},me=[{label:"Viewer only",roles:["viewer"]},{label:"Editor",roles:["viewer","editor"]},{label:"Admin",roles:["admin","viewer","editor"]},{label:"No token",roles:null}],H=["viewer","editor","admin","superadmin"],he=()=>{const[o,r]=y.useState(null),[n,i]=y.useState({}),p=t=>{if(r(t.label),t.roles){const s=E({sub:"user_1",roles:t.roles,exp:Math.floor(Date.now()/1e3)+3600});W(s,"perm_token");const f={};H.forEach(l=>{f[l]=V(l,"perm_token")}),i(f)}else{U("perm_token");const s={};H.forEach(f=>{s[f]=V(f,"perm_token")}),i(s)}};return e.jsx(C,{$bg:g.m50,children:e.jsx(N,{children:e.jsxs(R,{$accent:g.m500,children:[e.jsxs(M,{$bg:P,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:g.m900,$bg:g.m100,children:"hasPermission"}),e.jsx(F,{children:"(role, key = 'auth_token') → boolean"})]}),e.jsxs(z,{children:["Decodes the stored JWT and checks whether the ",e.jsx(h,{children:"roles"})," (or ",e.jsx(h,{children:"role"}),") claim contains the requested role. Returns ",e.jsx(h,{children:"false"})," if no token is present, the token is invalid, or the role is not in the claim."]})]}),e.jsxs(O,{children:[e.jsxs("div",{children:[e.jsx(u,{$color:g.m700,children:"Demo — choose a user preset, then see which roles pass"}),e.jsx(B,{style:{marginBottom:"1.6rem"},children:me.map(t=>e.jsx(j,{$bg:o===t.label?g.fill.m600:g.fill.m400,onClick:()=>p(t),children:t.label},t.label))}),Object.keys(n).length>0&&e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.7rem"},children:H.map(t=>{const s=n[t];return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.2rem",padding:"0.9rem 1.4rem",borderRadius:8,background:s?k.m50:m.m50,border:`1.5px solid ${s?k.m200:m.m200}`},children:[e.jsx(h,{style:{minWidth:"10rem"},children:t}),e.jsx(ne,{$bg:s?k.m200:m.m100,$color:s?k.m900:m.m800,children:s?"allowed":"denied"}),e.jsxs("span",{style:{fontSize:"1.2rem",color:x.m400,fontFamily:"monospace"},children:["hasPermission('",t,"') → ",String(s)]})]},t)})})]}),e.jsxs("div",{children:[e.jsx(u,{$color:g.m700,children:"Usage"}),e.jsx($,{children:`import hasPermission from 'meticulous-ui/utils/hasPermission';

// guard a component
{hasPermission('admin') && <AdminPanel />}

// guard an action
const handleDelete = () => {
  if (!hasPermission('editor')) return toast.error('Access denied');
  deleteItem(id);
};`})]}),e.jsxs("div",{children:[e.jsx(u,{$color:g.m700,children:"Source"}),e.jsx($,{children:`import decodeJWT from './decodeJWT';
import getToken   from './getToken';

const hasPermission = (role, key = 'auth_token') => {
  const token = getToken(key);
  if (!token) return false;
  const payload = decodeJWT(token);
  if (!payload) return false;
  const roles = payload.roles ?? payload.role ?? [];
  return Array.isArray(roles) ? roles.includes(role) : roles === role;
};`})]})]})]})})})},xe={title:"Utilities/Auth Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},T=()=>e.jsx(ae,{});T.storyName="isAuthenticated";const v=()=>e.jsx(le,{});v.storyName="getToken / setToken / removeToken";const w=()=>e.jsx(de,{});w.storyName="decodeJWT";const S=()=>e.jsx(he,{});S.storyName="hasPermission";T.__docgenInfo={description:"",methods:[],displayName:"IsAuthenticated"};v.__docgenInfo={description:"",methods:[],displayName:"TokenManagement"};w.__docgenInfo={description:"",methods:[],displayName:"DecodeJWT"};S.__docgenInfo={description:"",methods:[],displayName:"HasPermission"};var K,L,q;T.parameters={...T.parameters,docs:{...(K=T.parameters)==null?void 0:K.docs,source:{originalSource:"() => <IsAuthenticatedPage />",...(q=(L=T.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var G,X,Y;v.parameters={...v.parameters,docs:{...(G=v.parameters)==null?void 0:G.docs,source:{originalSource:"() => <TokenManagementPage />",...(Y=(X=v.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Q,Z,ee;w.parameters={...w.parameters,docs:{...(Q=w.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <DecodeJWTPage />",...(ee=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var oe,re,te;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:"() => <HasPermissionPage />",...(te=(re=S.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};const ge=["IsAuthenticated","TokenManagement","DecodeJWT","HasPermission"];export{w as DecodeJWT,S as HasPermission,T as IsAuthenticated,v as TokenManagement,ge as __namedExportsOrder,xe as default};
