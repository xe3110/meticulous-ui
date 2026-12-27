import{g as i,s as R,b as c,w as F,a as m,r as g,j as e,t as v,i as l,m as p,h as f,u as y,z as d}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const W=()=>{const r={};return new URLSearchParams(window.location.search).forEach((s,o)=>{r[o]=s}),r},S=(r,s)=>{const o=new URL(window.location.href);o.searchParams.set(r,s),window.history.pushState({},"",o)},Pe=r=>{const s=new URL(window.location.href);s.searchParams.delete(r),window.history.pushState({},"",s)},Re=(r,s={})=>{const o=new URL(r,window.location.origin);return Object.entries(s).forEach(([h,t])=>{o.searchParams.set(h,t)}),o.toString()},Se=r=>{window.location.href=r},O=()=>window.location.pathname,V=r=>window.location.pathname===r,k=i.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,U=i.div`
  width: 100%;
  max-width: 760px;
`,L=i.div`
  background: ${R};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,C=i.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,Q=i.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,T=i.code`
  font-size: 1.3rem;
  color: ${c.m400};
  margin-left: 1.2rem;
`,z=i.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${c.m600};
`,N=i.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,a=i.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,x=i.code`
  background: ${c.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${c.m800};
`,j=i.pre`
  background: ${c.fill.m900};
  color: ${c.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,P=i.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${F};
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
`,w=i.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,G=i.input`
  padding: 0.9rem 1.4rem;
  font-size: 1.4rem;
  border: 2px solid ${({$color:r})=>r};
  border-radius: 8px;
  outline: none;
  flex: 1;
  min-width: 10rem;
  box-sizing: border-box;
  font-family: monospace;
  &:focus {
    border-color: ${({$focusColor:r})=>r};
  }
`,K=i.div`
  margin-top: 1.2rem;
  padding: 1.4rem 1.8rem;
  background: ${({$bg:r})=>r};
  border-radius: 8px;
  font-size: 1.35rem;
  color: ${({$color:r})=>r};
  font-family: monospace;
  word-break: break-all;
`,ke=i.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,Y=i.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${c.m50};
  color: ${c.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${c.m100};
`,Z=i.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${c.m100};
  font-family: monospace;
`,ve=i.div`
  background: ${c.fill.m900};
  color: ${m.m400};
  font-family: monospace;
  font-size: 1.3rem;
  padding: 1.2rem 1.8rem;
  border-radius: 8px;
  word-break: break-all;
  line-height: 1.7;
`,$e=i.span`
  display: inline-block;
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,H=i.p`
  font-size: 1.25rem;
  color: ${c.m400};
  margin: 0.8rem 0 0;
  font-style: italic;
`,Ue=()=>{const[r,s]=g.useState(W),o=()=>{S("tab","overview"),S("page","1"),S("q","meticulous"),s(W())},h=()=>{const u=new URL(window.location.href);u.search="",window.history.pushState({},"",u),s({})},t=Object.entries(r);return e.jsx(k,{$bg:v.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:v.m500,children:[e.jsxs(C,{$bg:R,$border:v.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:v.m900,$bg:v.m100,children:"getQueryParams"}),e.jsx(T,{children:"() → Record<string, string>"})]}),e.jsxs(z,{children:["Parses ",e.jsx(x,{children:"window.location.search"})," with ",e.jsx(x,{children:"URLSearchParams"})," and returns all query parameters as a plain object. Returns an empty object when there are no params."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:v.m700,children:"Demo"}),e.jsx(ve,{children:window.location.href}),e.jsxs(w,{style:{marginTop:"1.2rem"},children:[e.jsx(P,{$bg:v.fill.m500,onClick:o,children:"Seed ?tab=overview&page=1&q=meticulous"}),e.jsx(P,{$bg:c.fill.m400,onClick:h,disabled:t.length===0,children:"Clear params"})]}),e.jsx("div",{style:{marginTop:"1.6rem"},children:t.length>0?e.jsxs(ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(Y,{children:"Key"}),e.jsx(Y,{children:"Value"})]})}),e.jsx("tbody",{children:t.map(([u,$])=>e.jsxs("tr",{children:[e.jsx(Z,{style:{color:v.m700},children:u}),e.jsx(Z,{children:$})]},u))})]}):e.jsx(H,{children:"No query params in the current URL."})})]}),e.jsxs("div",{children:[e.jsx(a,{$color:v.m700,children:"Usage"}),e.jsx(j,{children:`import getQueryParams from 'meticulous-ui/utils/getQueryParams';

// URL: /search?tab=overview&page=1&q=meticulous
const params = getQueryParams();
// { tab: 'overview', page: '1', q: 'meticulous' }

const { tab = 'home', page = '1' } = getQueryParams();`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:v.m700,children:"Source"}),e.jsx(j,{children:`const getQueryParams = () => {
  const params = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    params[key] = value;
  });
  return params;
};`})]})]})]})})})},Le=()=>{const[r,s]=g.useState("tab"),[o,h]=g.useState("settings"),[t,u]=g.useState(window.location.href),$=()=>{S(r,o),u(window.location.href)};return e.jsx(k,{$bg:l.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:l.m500,children:[e.jsxs(C,{$bg:R,$border:l.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:l.m900,$bg:l.m100,children:"setQueryParam"}),e.jsx(T,{children:"(key, value) → void"})]}),e.jsxs(z,{children:["Adds or updates a single query parameter using ",e.jsx(x,{children:"history.pushState"})," — no page reload. Existing params are preserved; only the specified key is changed."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:l.m700,children:"Demo"}),e.jsxs(w,{children:[e.jsx(G,{$color:l.fill.m200,$focusColor:l.m500,placeholder:"key",value:r,onChange:n=>s(n.target.value),style:{maxWidth:"14rem"}}),e.jsx(G,{$color:l.fill.m200,$focusColor:l.m500,placeholder:"value",value:o,onChange:n=>h(n.target.value)}),e.jsx(P,{$bg:l.fill.m500,onClick:$,disabled:!r,children:"Set"})]}),e.jsx(K,{$bg:l.m50,$color:l.m800,style:{marginTop:"1.6rem"},children:t})]}),e.jsxs("div",{children:[e.jsx(a,{$color:l.m700,children:"Usage"}),e.jsx(j,{children:`import setQueryParam from 'meticulous-ui/utils/setQueryParam';

// URL before: /dashboard?view=grid
setQueryParam('tab', 'analytics');
// URL after:  /dashboard?view=grid&tab=analytics

setQueryParam('view', 'list');
// URL after:  /dashboard?view=list&tab=analytics`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:l.m700,children:"Source"}),e.jsx(j,{children:`const setQueryParam = (key, value) => {
  const url = new URL(window.location.href);
  url.searchParams.set(key, value);
  window.history.pushState({}, '', url);
};`})]})]})]})})})},Ce=()=>{const[r,s]=g.useState(""),[o,h]=g.useState(window.location.href),t=Object.keys(W()),u=()=>{S("filter","active"),S("sort","asc"),S("page","2"),h(window.location.href),s("")},$=()=>{Pe(r),h(window.location.href),s("")},n=Object.keys(W());return e.jsx(k,{$bg:p.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:p.m500,children:[e.jsxs(C,{$bg:R,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:p.m900,$bg:p.m100,children:"removeQueryParam"}),e.jsx(T,{children:"(key) → void"})]}),e.jsxs(z,{children:["Deletes a single query parameter from the URL via ",e.jsx(x,{children:"history.pushState"}),"without reloading the page. All other params are kept intact. No-op when the key doesn't exist."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:p.m700,children:"Demo"}),e.jsx(w,{style:{marginBottom:"1.4rem"},children:e.jsx(P,{$bg:c.fill.m400,onClick:u,children:"Seed ?filter=active&sort=asc&page=2"})}),e.jsx(ve,{children:o}),n.length>0&&e.jsxs(w,{style:{marginTop:"1.2rem"},children:[e.jsx(G,{$color:p.fill.m200,$focusColor:p.m500,placeholder:"Key to remove…",value:r,onChange:b=>s(b.target.value)}),e.jsx(P,{$bg:p.fill.m500,onClick:$,disabled:!r,children:"Remove"})]}),n.length>0&&e.jsx(w,{style:{marginTop:"0.8rem",gap:"0.8rem"},children:n.map(b=>e.jsx($e,{$bg:p.m50,$color:p.m700,style:{cursor:"pointer",border:`1px solid ${p.m200}`},onClick:()=>s(b),children:b},b))})]}),e.jsxs("div",{children:[e.jsx(a,{$color:p.m700,children:"Usage"}),e.jsx(j,{children:`import removeQueryParam from 'meticulous-ui/utils/removeQueryParam';

// URL before: /products?filter=active&sort=asc&page=2
removeQueryParam('filter');
// URL after:  /products?sort=asc&page=2`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:p.m700,children:"Source"}),e.jsx(j,{children:`const removeQueryParam = (key) => {
  const url = new URL(window.location.href);
  url.searchParams.delete(key);
  window.history.pushState({}, '', url);
};`})]})]})]})})})},Qe=()=>{const[r,s]=g.useState("/products"),[o,h]=g.useState(`category=shoes
brand=nike
page=1`),[t,u]=g.useState(""),$=b=>{const M={};return b.split(`
`).forEach(we=>{const[J,...X]=we.split("=");J&&X.length&&(M[J.trim()]=X.join("=").trim())}),M},n=()=>{const b=$(o);u(Re(r,b))};return e.jsx(k,{$bg:m.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:m.m500,children:[e.jsxs(C,{$bg:R,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:m.m900,$bg:m.m100,children:"buildURL"}),e.jsx(T,{children:"(path, params?) → string"})]}),e.jsxs(z,{children:["Constructs an absolute URL from a ",e.jsx(x,{children:"path"})," and an optional params object, using ",e.jsx(x,{children:"URL"})," and ",e.jsx(x,{children:"URLSearchParams"}),". Values are properly encoded — no manual string concatenation needed."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:m.m700,children:"Demo"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{fontSize:"1.25rem",color:c.m500,display:"block",marginBottom:"0.5rem"},children:"Path"}),e.jsx(G,{$color:m.fill.m200,$focusColor:m.m500,placeholder:"/path",value:r,onChange:b=>s(b.target.value),style:{width:"100%",maxWidth:"100%"}})]}),e.jsxs("div",{children:[e.jsxs("label",{style:{fontSize:"1.25rem",color:c.m500,display:"block",marginBottom:"0.5rem"},children:["Params (one ",e.jsx("code",{children:"key=value"})," per line)"]}),e.jsx("textarea",{value:o,onChange:b=>h(b.target.value),rows:4,style:{width:"100%",padding:"0.9rem 1.4rem",fontSize:"1.3rem",fontFamily:"monospace",border:`2px solid ${m.m200}`,borderRadius:8,outline:"none",resize:"vertical",boxSizing:"border-box"}})]}),e.jsx(P,{$bg:m.fill.m500,onClick:n,style:{alignSelf:"flex-start"},children:"Build URL"})]}),t&&e.jsx(K,{$bg:m.m50,$color:m.m800,style:{marginTop:"1.2rem"},children:t})]}),e.jsxs("div",{children:[e.jsx(a,{$color:m.m700,children:"Usage"}),e.jsx(j,{children:`import buildURL from 'meticulous-ui/utils/buildURL';

buildURL('/products', { category: 'shoes', brand: 'nike', page: 1 });
// 'https://example.com/products?category=shoes&brand=nike&page=1'

buildURL('/search', { q: 'hello world' });
// 'https://example.com/search?q=hello+world'  (auto-encoded)`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:m.m700,children:"Source"}),e.jsx(j,{children:`const buildURL = (path, params = {}) => {
  const url = new URL(path, window.location.origin);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  return url.toString();
};`})]})]})]})})})},Te=()=>{const[r,s]=g.useState("/dashboard");return e.jsx(k,{$bg:f.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:f.m500,children:[e.jsxs(C,{$bg:R,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:f.m900,$bg:f.m100,children:"redirectTo"}),e.jsx(T,{children:"(path) → void"})]}),e.jsxs(z,{children:["Sets ",e.jsx(x,{children:"window.location.href"})," to trigger a full navigation to"," ",e.jsx(x,{children:"path"}),". Use for hard redirects after logout, auth guards, or external URLs. For in-app navigation without a reload, prefer your router's ",e.jsx(x,{children:"navigate()"}),"."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:f.m700,children:"Demo"}),e.jsxs(w,{children:[e.jsx(G,{$color:f.fill.m200,$focusColor:f.m500,placeholder:"/path or https://...",value:r,onChange:o=>s(o.target.value)}),e.jsx(P,{$bg:f.fill.m500,onClick:()=>Se(r),disabled:!r,children:"Redirect"})]}),e.jsx(H,{style:{marginTop:"1rem"},children:"↑ This button will actually navigate. Type a path before clicking."}),e.jsxs(K,{$bg:f.m50,$color:f.m800,style:{marginTop:"1rem"},children:['window.location.href = "',r,'"']})]}),e.jsxs("div",{children:[e.jsx(a,{$color:f.m700,children:"Usage"}),e.jsx(j,{children:`import redirectTo from 'meticulous-ui/utils/redirectTo';

// hard redirect after logout
function logout() {
  clearSession();
  redirectTo('/login');
}

// redirect to external URL
redirectTo('https://docs.example.com');`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:f.m700,children:"Source"}),e.jsx(j,{children:`const redirectTo = (path) => {
  window.location.href = path;
};`})]})]})]})})})},ze=()=>{const[r,s]=g.useState(O);g.useEffect(()=>{const t=()=>s(O());return window.addEventListener("popstate",t),()=>window.removeEventListener("popstate",t)},[]);const o=t=>{window.history.pushState({},"",t),s(O())},h=["/home","/dashboard","/settings","/profile"];return e.jsx(k,{$bg:y.m100,children:e.jsx(U,{children:e.jsxs(L,{$accent:y.m600,children:[e.jsxs(C,{$bg:R,$border:y.m200,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:y.m900,$bg:y.m200,children:"getCurrentPath"}),e.jsx(T,{children:"() → string"})]}),e.jsxs(z,{children:["Returns ",e.jsx(x,{children:"window.location.pathname"})," — the URL path without origin, query string, or hash. Useful for conditional rendering and analytics without pulling in a full router."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:y.m700,children:"Live Value"}),e.jsx(K,{$bg:y.m100,$color:y.m800,style:{fontSize:"1.8rem",fontWeight:700},children:r}),e.jsx(a,{$color:y.m700,style:{marginTop:"2rem"},children:"Simulate navigation"}),e.jsx(w,{children:h.map(t=>e.jsx(P,{$bg:r===t?y.fill.m700:y.fill.m400,onClick:()=>o(t),children:t},t))})]}),e.jsxs("div",{children:[e.jsx(a,{$color:y.m700,children:"Usage"}),e.jsx(j,{children:`import getCurrentPath from 'meticulous-ui/utils/getCurrentPath';

const path = getCurrentPath(); // '/dashboard'

// log page views
analytics.track('page_view', { path: getCurrentPath() });`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:y.m700,children:"Source"}),e.jsx(j,{children:"const getCurrentPath = () => window.location.pathname;"})]})]})]})})})},Ne=()=>{const[r,s]=g.useState(O),[o,h]=g.useState("/dashboard"),t=n=>{window.history.pushState({},"",n),s(O())},u=V(o),$=["/home","/dashboard","/settings","/profile","/logout"];return e.jsx(k,{$bg:d.m50,children:e.jsx(U,{children:e.jsxs(L,{$accent:d.m500,children:[e.jsxs(C,{$bg:R,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(Q,{$color:d.m900,$bg:d.m100,children:"isActiveRoute"}),e.jsx(T,{children:"(path) → boolean"})]}),e.jsxs(z,{children:["Returns ",e.jsx(x,{children:"true"})," when ",e.jsx(x,{children:"window.location.pathname"})," exactly matches"," ",e.jsx(x,{children:"path"}),". Useful for highlighting active nav items without a router dependency."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(a,{$color:d.m700,children:"Demo — simulate a nav bar"}),e.jsx("div",{style:{display:"flex",gap:"0.4rem",background:d.fill.m900,padding:"1rem 1.6rem",borderRadius:10,flexWrap:"wrap"},children:$.map(n=>e.jsx("button",{onClick:()=>t(n),style:{padding:"0.7rem 1.6rem",borderRadius:6,border:"none",cursor:"pointer",fontSize:"1.3rem",fontWeight:600,background:V(n)?d.fill.m400:"transparent",color:V(n)?F:d.fill.m200,transition:"background 0.15s"},children:n},n))}),e.jsxs("div",{style:{marginTop:"1.6rem"},children:[e.jsx(a,{$color:d.m700,children:"Test any path"}),e.jsxs(w,{children:[e.jsx(G,{$color:d.fill.m200,$focusColor:d.m500,placeholder:"/path",value:o,onChange:n=>h(n.target.value)}),e.jsx($e,{$bg:u?d.fill.m500:c.m200,$color:F,style:{fontSize:"1.5rem",padding:"0.7rem 1.8rem"},children:String(u)})]}),e.jsxs(H,{style:{marginTop:"0.8rem"},children:["Current path: ",e.jsx("strong",{children:r})]})]})]}),e.jsxs("div",{children:[e.jsx(a,{$color:d.m700,children:"Usage"}),e.jsx(j,{children:`import isActiveRoute from 'meticulous-ui/utils/isActiveRoute';

// highlight active nav link
<NavLink style={{ fontWeight: isActiveRoute('/dashboard') ? 700 : 400 }}>
  Dashboard
</NavLink>

// guard rendering
if (!isActiveRoute('/onboarding')) {
  redirectTo('/onboarding');
}`})]}),e.jsxs("div",{children:[e.jsx(a,{$color:d.m700,children:"Source"}),e.jsx(j,{children:"const isActiveRoute = (path) => window.location.pathname === path;"})]})]})]})})})},Be={title:"Utilities/Routing Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},_=()=>e.jsx(Ue,{});_.storyName="getQueryParams";const A=()=>e.jsx(Le,{});A.storyName="setQueryParam";const B=()=>e.jsx(Ce,{});B.storyName="removeQueryParam";const I=()=>e.jsx(Qe,{});I.storyName="buildURL";const D=()=>e.jsx(Te,{});D.storyName="redirectTo";const E=()=>e.jsx(ze,{});E.storyName="getCurrentPath";const q=()=>e.jsx(Ne,{});q.storyName="isActiveRoute";_.__docgenInfo={description:"",methods:[],displayName:"GetQueryParams"};A.__docgenInfo={description:"",methods:[],displayName:"SetQueryParam"};B.__docgenInfo={description:"",methods:[],displayName:"RemoveQueryParam"};I.__docgenInfo={description:"",methods:[],displayName:"BuildURL"};D.__docgenInfo={description:"",methods:[],displayName:"RedirectTo"};E.__docgenInfo={description:"",methods:[],displayName:"GetCurrentPath"};q.__docgenInfo={description:"",methods:[],displayName:"IsActiveRoute"};var ee,re,se;_.parameters={..._.parameters,docs:{...(ee=_.parameters)==null?void 0:ee.docs,source:{originalSource:"() => <GetQueryParamsPage />",...(se=(re=_.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var oe,te,ae;A.parameters={...A.parameters,docs:{...(oe=A.parameters)==null?void 0:oe.docs,source:{originalSource:"() => <SetQueryParamPage />",...(ae=(te=A.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var ie,ne,ce;B.parameters={...B.parameters,docs:{...(ie=B.parameters)==null?void 0:ie.docs,source:{originalSource:"() => <RemoveQueryParamPage />",...(ce=(ne=B.parameters)==null?void 0:ne.docs)==null?void 0:ce.source}}};var le,de,me;I.parameters={...I.parameters,docs:{...(le=I.parameters)==null?void 0:le.docs,source:{originalSource:"() => <BuildURLPage />",...(me=(de=I.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var he,ue,pe;D.parameters={...D.parameters,docs:{...(he=D.parameters)==null?void 0:he.docs,source:{originalSource:"() => <RedirectToPage />",...(pe=(ue=D.parameters)==null?void 0:ue.docs)==null?void 0:pe.source}}};var ge,xe,je;E.parameters={...E.parameters,docs:{...(ge=E.parameters)==null?void 0:ge.docs,source:{originalSource:"() => <GetCurrentPathPage />",...(je=(xe=E.parameters)==null?void 0:xe.docs)==null?void 0:je.source}}};var be,fe,ye;q.parameters={...q.parameters,docs:{...(be=q.parameters)==null?void 0:be.docs,source:{originalSource:"() => <IsActiveRoutePage />",...(ye=(fe=q.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};const Ie=["GetQueryParams","SetQueryParam","RemoveQueryParam","BuildURL","RedirectTo","GetCurrentPath","IsActiveRoute"];export{I as BuildURL,E as GetCurrentPath,_ as GetQueryParams,q as IsActiveRoute,D as RedirectTo,B as RemoveQueryParam,A as SetQueryParam,Ie as __namedExportsOrder,Be as default};
