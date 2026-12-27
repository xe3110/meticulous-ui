import{g as l,s as d,b as $,w as be,r as v,j as e,i as p,h as w,t as j,f as y,a as b,c as m,m as g,l as h,o as x}from"./iframe-8L9OTVvQ.js";import{c as $e}from"./captureException-QDu87eIS.js";import"./preload-helper-Dp1pzeXC.js";const _e=(r,t={})=>{var n;const o={name:r,payload:t,timestamp:new Date().toISOString()};return typeof window!="undefined"&&typeof((n=window.__analytics)==null?void 0:n.track)=="function"?window.__analytics.track(o):console.log("[trackEvent]",o),o},ve=r=>{var o;const t={path:r,timestamp:new Date().toISOString(),referrer:typeof document!="undefined"&&document.referrer||null};return typeof window!="undefined"&&typeof((o=window.__analytics)==null?void 0:o.page)=="function"?window.__analytics.page(t):console.log("[trackPageView]",t),t},ke=r=>{var n,s,f;const t=typeof performance!="undefined"&&(n=performance.getEntriesByName(r)[0])!=null?n:null,o={metric:r,duration:(s=t==null?void 0:t.duration)!=null?s:null,startTime:(f=t==null?void 0:t.startTime)!=null?f:null,timestamp:new Date().toISOString()};return typeof window!="undefined"&&typeof window.__performanceReporter=="function"?window.__performanceReporter(o):console.log("[measurePerformance]",o),o},M=r=>typeof window!="undefined"&&window.__featureFlags?!!window.__featureFlags[r]:!1,J=(r,t=[])=>typeof window!="undefined"&&Array.isArray(window.__userRoles)?window.__userRoles.includes(r):Array.isArray(t)&&t.includes(r),Se=(r,t={})=>{var n;const o={action:r,metadata:t,timestamp:new Date().toISOString(),user:typeof window!="undefined"&&(n=window.__currentUser)!=null?n:null};return typeof window!="undefined"&&typeof window.__auditLogger=="function"?window.__auditLogger(o):console.log("[auditLog]",o),o},Pe=(r,t={})=>{var n;const o={level:"info",message:r,...t,timestamp:new Date().toISOString()};return typeof window!="undefined"&&typeof((n=window.__logger)==null?void 0:n.info)=="function"?window.__logger.info(o):console.info("[logInfo]",o),o},Ee=(r,t={})=>{var n;const o={level:"warn",message:r,...t,timestamp:new Date().toISOString()};return typeof window!="undefined"&&typeof((n=window.__logger)==null?void 0:n.warn)=="function"?window.__logger.warn(o):console.warn("[logWarn]",o),o},k=l.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,S=l.div`
  width: 100%;
  max-width: 760px;
`,P=l.div`
  background: ${d};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,E=l.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,I=l.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,D=l.code`
  font-size: 1.3rem;
  color: ${$.m400};
  margin-left: 1.2rem;
`,R=l.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${$.m600};
`,L=l.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,i=l.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,a=l.code`
  background: ${$.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${$.m800};
`,c=l.pre`
  background: ${$.fill.m900};
  color: ${$.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,G=l.div`
  background: ${({$bg:r})=>r};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`,u=l.button`
  align-self: flex-start;
  padding: 0.7rem 1.6rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${be};
`,O=l.pre`
  background: ${({$bg:r})=>r};
  border: 1px solid ${({$border:r})=>r};
  border-radius: 8px;
  padding: 1.2rem 1.6rem;
  font-size: 1.2rem;
  line-height: 1.7;
  color: ${({$color:r})=>r};
  margin: 0;
  overflow-x: auto;
`,_=l.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,ye=l.span`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 1.2rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,Qe=l.input`
  padding: 0.6rem 1.2rem;
  border: 2px solid ${({$border:r})=>r};
  border-radius: 6px;
  font-size: 1.3rem;
  outline: none;
  width: 200px;
`,Ie=()=>{const[r,t]=v.useState(null),o=(n,s)=>t(_e(n,s));return e.jsxs(G,{$bg:p.m50,children:[e.jsxs(_,{children:[e.jsx(u,{$bg:p.fill.m600,onClick:()=>o("button_click",{id:"cta",label:"Sign Up"}),children:"Track button_click"}),e.jsx(u,{$bg:p.fill.m400,onClick:()=>o("purchase",{item:"Pro Plan",amount:49}),children:"Track purchase"})]}),r&&e.jsx(O,{$bg:d,$border:p.m100,$color:p.m800,children:JSON.stringify(r,null,2)})]})},De=()=>e.jsx(k,{$bg:p.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:p.m500,children:[e.jsxs(E,{$bg:d,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:p.m900,$bg:p.m100,children:"trackEvent"}),e.jsx(D,{children:"(name: string, payload?: object) → EventEntry"})]}),e.jsxs(R,{children:["Records an analytics event with a name, payload, and ISO timestamp. Delegates to"," ",e.jsx(a,{children:"window.__analytics.track"})," when available — otherwise logs to the console. Returns the full event object so callers can inspect or forward it."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Demo"}),e.jsx(Ie,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Usage"}),e.jsx(c,{children:`import trackEvent from 'meticulous-ui/utils/trackEvent';

// Wire up your analytics provider once
window.__analytics = { track: (e) => mixpanel.track(e.name, e.payload) };

// Fire events anywhere
trackEvent('button_click', { id: 'hero-cta', label: 'Get Started' });
trackEvent('purchase',     { plan: 'Pro', amount: 49, currency: 'USD' });`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Source"}),e.jsx(c,{children:`const trackEvent = (name, payload = {}) => {
  const event = { name, payload, timestamp: new Date().toISOString() };
  if (typeof window !== 'undefined' && typeof window.__analytics?.track === 'function') {
    window.__analytics.track(event);
  } else {
    console.log('[trackEvent]', event);
  }
  return event;
};`})]})]})]})})}),Re=()=>{const[r,t]=v.useState(null),o=["/home","/pricing","/dashboard"];return e.jsxs(G,{$bg:w.m50,children:[e.jsx(_,{children:o.map(n=>e.jsx(u,{$bg:w.fill.m600,onClick:()=>t(ve(n)),children:n},n))}),r&&e.jsx(O,{$bg:d,$border:w.m100,$color:w.m800,children:JSON.stringify(r,null,2)})]})},Le=()=>e.jsx(k,{$bg:w.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:w.m500,children:[e.jsxs(E,{$bg:d,$border:w.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:w.m900,$bg:w.m100,children:"trackPageView"}),e.jsx(D,{children:"(path: string) → PageViewEntry"})]}),e.jsxs(R,{children:["Records a page view with the given ",e.jsx(a,{children:"path"}),", the current"," ",e.jsx(a,{children:"document.referrer"}),", and an ISO timestamp. Delegates to"," ",e.jsx(a,{children:"window.__analytics.page"})," when available. Use inside a router's navigation listener for SPA page tracking."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:w.m700,children:"Demo"}),e.jsx(Re,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:w.m700,children:"Usage"}),e.jsx(c,{children:`import trackPageView from 'meticulous-ui/utils/trackPageView';

// React Router v6
useEffect(() => {
  trackPageView(location.pathname);
}, [location.pathname]);`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:w.m700,children:"Source"}),e.jsx(c,{children:`const trackPageView = (path) => {
  const view = {
    path,
    timestamp: new Date().toISOString(),
    referrer: typeof document !== 'undefined' ? document.referrer || null : null,
  };
  if (typeof window !== 'undefined' && typeof window.__analytics?.page === 'function') {
    window.__analytics.page(view);
  } else {
    console.log('[trackPageView]', view);
  }
  return view;
};`})]})]})]})})}),Ge=()=>{const[r,t]=v.useState(null),o=n=>{performance.clearMarks(n),performance.mark(n),performance.measure(n,n),t(ke(n))};return e.jsxs(G,{$bg:j.m50,children:[e.jsx(_,{children:["first-paint","api-call","render"].map(n=>e.jsxs(u,{$bg:j.fill.m600,onClick:()=>o(n),children:['Measure "',n,'"']},n))}),r&&e.jsx(O,{$bg:d,$border:j.m100,$color:j.m800,children:JSON.stringify(r,null,2)})]})},Oe=()=>e.jsx(k,{$bg:j.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:j.m500,children:[e.jsxs(E,{$bg:d,$border:j.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:j.m900,$bg:j.m100,children:"measurePerformance"}),e.jsx(D,{children:"(metric: string) → PerformanceEntry"})]}),e.jsxs(R,{children:["Reads a named entry from the browser's ",e.jsx(a,{children:"PerformanceObserver"})," timeline and returns its ",e.jsx(a,{children:"duration"})," and ",e.jsx(a,{children:"startTime"}),". Reports to"," ",e.jsx(a,{children:"window.__performanceReporter"})," when wired up — otherwise logs to console. Use alongside ",e.jsx(a,{children:"performance.mark"})," and ",e.jsx(a,{children:"performance.measure"}),"."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:j.m700,children:"Demo"}),e.jsx(Ge,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:j.m700,children:"Usage"}),e.jsx(c,{children:`import measurePerformance from 'meticulous-ui/utils/measurePerformance';

// Mark start / end around work
performance.mark('data-fetch-start');
const data = await fetchData();
performance.mark('data-fetch-end');
performance.measure('data-fetch', 'data-fetch-start', 'data-fetch-end');

// Report
measurePerformance('data-fetch');
// → { metric: 'data-fetch', duration: 142.3, startTime: 580.1, timestamp: '…' }`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:j.m700,children:"Source"}),e.jsx(c,{children:`const measurePerformance = (metric) => {
  const entry =
    typeof performance !== 'undefined'
      ? performance.getEntriesByName(metric)[0] ?? null
      : null;
  const result = {
    metric,
    duration: entry?.duration ?? null,
    startTime: entry?.startTime ?? null,
    timestamp: new Date().toISOString(),
  };
  if (typeof window !== 'undefined' && typeof window.__performanceReporter === 'function') {
    window.__performanceReporter(result);
  } else {
    console.log('[measurePerformance]', result);
  }
  return result;
};`})]})]})]})})}),Ne=()=>{const[r,t]=v.useState({darkMode:!0,betaEditor:!1,newDashboard:!0}),o=n=>{const s={...r,[n]:!r[n]};window.__featureFlags=s,t(s)};return window.__featureFlags=r,e.jsx(G,{$bg:y.m50,children:e.jsx(_,{style:{flexWrap:"wrap"},children:Object.entries(r).map(([n,s])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.8rem"},children:[e.jsx(u,{$bg:s?y.fill.m700:$.fill.m400,onClick:()=>o(n),children:n}),e.jsx(ye,{$bg:M(n)?y.m100:$.m100,$color:M(n)?y.m900:$.m500,children:M(n)?"enabled":"disabled"})]},n))})})},Ce=()=>e.jsx(k,{$bg:y.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:y.m700,children:[e.jsxs(E,{$bg:d,$border:y.m200,children:[e.jsxs("div",{children:[e.jsx(I,{$color:y.m900,$bg:y.m200,children:"featureGate"}),e.jsx(D,{children:"(flag: string) → boolean"})]}),e.jsxs(R,{children:["Returns ",e.jsx(a,{children:"true"})," when the named flag is truthy in"," ",e.jsx(a,{children:"window.__featureFlags"}),". Wire up your feature-flag provider (LaunchDarkly, GrowthBook, etc.) once and all calls resolve automatically. Falls back to"," ",e.jsx(a,{children:"false"})," when no flags registry is present."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:y.m800,children:"Demo"}),e.jsx(Ne,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:y.m800,children:"Usage"}),e.jsx(c,{children:`import featureGate from 'meticulous-ui/utils/featureGate';

// Bootstrap once (e.g. from your feature-flag SDK)
window.__featureFlags = await launchDarkly.allFlags();

// Gate anywhere in the app
if (featureGate('newDashboard')) {
  return <NewDashboard />;
}
return <OldDashboard />;`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:y.m800,children:"Source"}),e.jsx(c,{children:`const featureGate = (flag) => {
  if (typeof window !== 'undefined' && window.__featureFlags) {
    return Boolean(window.__featureFlags[flag]);
  }
  return false;
};`})]})]})]})})}),Ue=()=>{const r=["viewer","editor","admin"],[t,o]=v.useState(["viewer"]);window.__userRoles=t;const n=s=>o(f=>f.includes(s)?f.filter(z=>z!==s):[...f,s]);return e.jsxs(G,{$bg:b.m50,children:[e.jsx("p",{style:{margin:0,fontSize:"1.25rem",color:$.m500},children:"Toggle active roles:"}),e.jsx(_,{children:r.map(s=>e.jsx(u,{$bg:t.includes(s)?b.fill.m600:$.m300,onClick:()=>n(s),children:s},s))}),e.jsx(_,{children:r.map(s=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem"},children:[e.jsxs(a,{style:{fontSize:"1.2rem"},children:['permissionGuard("',s,'")']}),e.jsx(ye,{$bg:J(s)?b.m100:m.m50,$color:J(s)?b.m800:m.m600,children:J(s)?"true":"false"})]},s))})]})},We=()=>e.jsx(k,{$bg:b.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:b.m500,children:[e.jsxs(E,{$bg:d,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:b.m900,$bg:b.m100,children:"permissionGuard"}),e.jsx(D,{children:"(role: string, currentRoles?: string[]) → boolean"})]}),e.jsxs(R,{children:["Returns ",e.jsx(a,{children:"true"})," when ",e.jsx(a,{children:"role"})," is present in"," ",e.jsx(a,{children:"window.__userRoles"})," (set by your auth provider) or in the optional"," ",e.jsx(a,{children:"currentRoles"})," array passed directly. Use it to conditionally render UI or gate route access without reaching for a full RBAC library."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:b.m700,children:"Demo"}),e.jsx(Ue,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:b.m700,children:"Usage"}),e.jsx(c,{children:`import permissionGuard from 'meticulous-ui/utils/permissionGuard';

// Bootstrap from your auth store
window.__userRoles = user.roles;  // ['editor', 'admin']

// Guard a button
{permissionGuard('admin') && <DeleteButton />}

// Or pass roles directly without window
permissionGuard('editor', user.roles);  // → true`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:b.m700,children:"Source"}),e.jsx(c,{children:`const permissionGuard = (role, currentRoles = []) => {
  if (typeof window !== 'undefined' && Array.isArray(window.__userRoles)) {
    return window.__userRoles.includes(role);
  }
  return Array.isArray(currentRoles) && currentRoles.includes(role);
};`})]})]})]})})}),Te=()=>{const[r,t]=v.useState([]),o=(n,s)=>{const f=Se(n,s);t(z=>[f,...z].slice(0,4))};return e.jsxs(G,{$bg:g.m50,children:[e.jsxs(_,{children:[e.jsx(u,{$bg:g.fill.m600,onClick:()=>o("user.login",{userId:"u_42",ip:"192.168.1.1"}),children:"user.login"}),e.jsx(u,{$bg:g.fill.m400,onClick:()=>o("record.delete",{recordId:"r_7",table:"orders"}),children:"record.delete"}),e.jsx(u,{$bg:g.fill.m800,onClick:()=>o("settings.update",{field:"email",before:"a@b.com"}),children:"settings.update"})]}),r.map((n,s)=>e.jsx(O,{$bg:d,$border:g.m100,$color:g.m800,children:JSON.stringify(n,null,2)},s))]})},Ae=()=>e.jsx(k,{$bg:g.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:g.m500,children:[e.jsxs(E,{$bg:d,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:g.m900,$bg:g.m100,children:"auditLog"}),e.jsx(D,{children:"(action: string, metadata?: object) → AuditEntry"})]}),e.jsxs(R,{children:["Records a compliance-grade audit entry with the action, metadata, ISO timestamp, and the current user from ",e.jsx(a,{children:"window.__currentUser"}),". Routes to"," ",e.jsx(a,{children:"window.__auditLogger"})," when present (e.g. your backend sink), otherwise logs to console. Returns the full entry."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:g.m700,children:"Demo"}),e.jsx(Te,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:g.m700,children:"Usage"}),e.jsx(c,{children:`import auditLog from 'meticulous-ui/utils/auditLog';

// Wire up your audit sink
window.__currentUser  = { id: 'u_42', email: 'alice@corp.com' };
window.__auditLogger  = (entry) => api.post('/audit', entry);

// Log actions throughout your app
auditLog('document.export', { docId: 'd_9', format: 'pdf' });
auditLog('user.impersonate', { targetId: 'u_7' });`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:g.m700,children:"Source"}),e.jsx(c,{children:`const auditLog = (action, metadata = {}) => {
  const entry = {
    action,
    metadata,
    timestamp: new Date().toISOString(),
    user: typeof window !== 'undefined' ? (window.__currentUser ?? null) : null,
  };
  if (typeof window !== 'undefined' && typeof window.__auditLogger === 'function') {
    window.__auditLogger(entry);
  } else {
    console.log('[auditLog]', entry);
  }
  return entry;
};`})]})]})]})})}),Fe=()=>{const[r,t]=v.useState([]),o=(n,s)=>t(f=>[Pe(n,s),...f].slice(0,3));return e.jsxs(G,{$bg:h.m50,children:[e.jsxs(_,{children:[e.jsx(u,{$bg:h.fill.m600,onClick:()=>o("User signed in",{userId:"u_1",method:"oauth"}),children:"User signed in"}),e.jsx(u,{$bg:h.fill.m400,onClick:()=>o("Cache hit",{key:"products:list",age:42}),children:"Cache hit"})]}),r.map((n,s)=>e.jsx(O,{$bg:d,$border:h.m100,$color:h.m800,children:JSON.stringify(n,null,2)},s))]})},Ve=()=>e.jsx(k,{$bg:h.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:h.m500,children:[e.jsxs(E,{$bg:d,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:h.m900,$bg:h.m100,children:"logInfo"}),e.jsx(D,{children:"(message: string, context?: object) → LogEntry"})]}),e.jsxs(R,{children:["Emits a structured ",e.jsx(a,{children:"info"}),"-level log with a message, optional context fields, and an ISO timestamp. Routes to ",e.jsx(a,{children:"window.__logger.info"})," when available — making it straightforward to swap in any structured logging backend (Datadog, Pino, etc.) without touching call sites."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:h.m700,children:"Demo"}),e.jsx(Fe,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:h.m700,children:"Usage"}),e.jsx(c,{children:`import logInfo from 'meticulous-ui/utils/logInfo';

// Wire up your logger once
window.__logger = { info: (e) => datadog.logger.info(e.message, e) };

logInfo('Payment processed', { orderId: 'ord_99', amount: 29.99 });
// → { level: 'info', message: 'Payment processed', orderId: 'ord_99', … }`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:h.m700,children:"Source"}),e.jsx(c,{children:`const logInfo = (message, context = {}) => {
  const entry = { level: 'info', message, ...context, timestamp: new Date().toISOString() };
  if (typeof window !== 'undefined' && typeof window.__logger?.info === 'function') {
    window.__logger.info(entry);
  } else {
    console.info('[logInfo]', entry);
  }
  return entry;
};`})]})]})]})})}),Be=()=>{const[r,t]=v.useState([]),o=(n,s)=>t(f=>[Ee(n,s),...f].slice(0,3));return e.jsxs(G,{$bg:x.m50,children:[e.jsxs(_,{children:[e.jsx(u,{$bg:x.fill.m600,onClick:()=>o("Slow query detected",{duration:2300,table:"events"}),children:"Slow query"}),e.jsx(u,{$bg:x.fill.m400,onClick:()=>o("Deprecation: use v2 API",{endpoint:"/api/v1/users"}),children:"Deprecation"})]}),r.map((n,s)=>e.jsx(O,{$bg:d,$border:x.m100,$color:x.m800,children:JSON.stringify(n,null,2)},s))]})},ze=()=>e.jsx(k,{$bg:x.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:x.m600,children:[e.jsxs(E,{$bg:d,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:x.m900,$bg:x.m100,children:"logWarn"}),e.jsx(D,{children:"(message: string, context?: object) → LogEntry"})]}),e.jsxs(R,{children:["Same shape as ",e.jsx(a,{children:"logInfo"})," but emits at ",e.jsx(a,{children:"warn"})," level. Use it for non-fatal anomalies — slow queries, deprecated API usage, rate-limit proximity — that need visibility without triggering error alerting pipelines."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Demo"}),e.jsx(Be,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Usage"}),e.jsx(c,{children:`import logWarn from 'meticulous-ui/utils/logWarn';

logWarn('Rate limit approaching', { used: 980, limit: 1000, endpoint: '/api/search' });
logWarn('Deprecated prop "color" on Button — use "theme" instead');`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Source"}),e.jsx(c,{children:`const logWarn = (message, context = {}) => {
  const entry = { level: 'warn', message, ...context, timestamp: new Date().toISOString() };
  if (typeof window !== 'undefined' && typeof window.__logger?.warn === 'function') {
    window.__logger.warn(entry);
  } else {
    console.warn('[logWarn]', entry);
  }
  return entry;
};`})]})]})]})})}),Me=()=>{const[r,t]=v.useState([]),o=n=>t(s=>[$e(n,{source:"demo"}),...s].slice(0,3));return e.jsxs(G,{$bg:m.m50,children:[e.jsxs(_,{children:[e.jsx(u,{$bg:m.fill.m500,onClick:()=>o(new Error("Network timeout after 5000ms")),children:"Error object"}),e.jsx(u,{$bg:m.m300,onClick:()=>o("Unexpected null reference"),children:"String error"})]}),r.map((n,s)=>e.jsx(O,{$bg:d,$border:m.m100,$color:m.m800,children:JSON.stringify(n,null,2)},s))]})},Je=()=>e.jsx(k,{$bg:m.m50,children:e.jsx(S,{children:e.jsxs(P,{$accent:m.m500,children:[e.jsxs(E,{$bg:d,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:m.m900,$bg:m.m100,children:"captureException"}),e.jsx(D,{children:"(error: Error | string, context?: object) → ExceptionEntry"})]}),e.jsxs(R,{children:["Normalises an ",e.jsx(a,{children:"Error"})," object or plain string into a structured entry with message, stack, timestamp, and any extra context fields. Routes to"," ",e.jsx(a,{children:"window.__captureException"})," when available (e.g. Sentry, Bugsnag) — otherwise logs to console. Returns the full entry."]})]}),e.jsxs(L,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Demo"}),e.jsx(Me,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Usage"}),e.jsx(c,{children:`import captureException from 'meticulous-ui/utils/captureException';

// Wire up your error tracker once
window.__captureException = (entry) => Sentry.captureException(entry);

try {
  await riskyOperation();
} catch (err) {
  captureException(err, { userId: 'u_42', page: '/checkout' });
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Source"}),e.jsx(c,{children:`const captureException = (error, context = {}) => {
  const entry = {
    message: error instanceof Error ? error.message : String(error),
    stack:   error instanceof Error ? error.stack   : undefined,
    timestamp: new Date().toISOString(),
    ...context,
  };
  if (typeof window !== 'undefined' && typeof window.__captureException === 'function') {
    window.__captureException(entry);
  } else {
    console.error('[captureException]', entry);
  }
  return entry;
};`})]})]})]})})}),Xe={title:"Utilities/Enterprise Utility Functions",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},N=()=>e.jsx(De,{});N.storyName="trackEvent";const C=()=>e.jsx(Le,{});C.storyName="trackPageView";const U=()=>e.jsx(Oe,{});U.storyName="measurePerformance";const W=()=>e.jsx(Ce,{});W.storyName="featureGate";const T=()=>e.jsx(We,{});T.storyName="permissionGuard";const A=()=>e.jsx(Ae,{});A.storyName="auditLog";const F=()=>e.jsx(Ve,{});F.storyName="logInfo";const V=()=>e.jsx(ze,{});V.storyName="logWarn";const B=()=>e.jsx(Je,{});B.storyName="captureException";N.__docgenInfo={description:"",methods:[],displayName:"TrackEvent"};C.__docgenInfo={description:"",methods:[],displayName:"TrackPageView"};U.__docgenInfo={description:"",methods:[],displayName:"MeasurePerformance"};W.__docgenInfo={description:"",methods:[],displayName:"FeatureGate"};T.__docgenInfo={description:"",methods:[],displayName:"PermissionGuard"};A.__docgenInfo={description:"",methods:[],displayName:"AuditLog"};F.__docgenInfo={description:"",methods:[],displayName:"LogInfo"};V.__docgenInfo={description:"",methods:[],displayName:"LogWarn"};B.__docgenInfo={description:"",methods:[],displayName:"CaptureException"};var q,H,K;N.parameters={...N.parameters,docs:{...(q=N.parameters)==null?void 0:q.docs,source:{originalSource:"() => <TrackEventPage />",...(K=(H=N.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var Q,X,Y;C.parameters={...C.parameters,docs:{...(Q=C.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <TrackPageViewPage />",...(Y=(X=C.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;U.parameters={...U.parameters,docs:{...(Z=U.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <MeasurePerformancePage />",...(re=(ee=U.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ne,oe,te;W.parameters={...W.parameters,docs:{...(ne=W.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <FeatureGatePage />",...(te=(oe=W.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var se,ie,ae;T.parameters={...T.parameters,docs:{...(se=T.parameters)==null?void 0:se.docs,source:{originalSource:"() => <PermissionGuardPage />",...(ae=(ie=T.parameters)==null?void 0:ie.docs)==null?void 0:ae.source}}};var ce,le,de;A.parameters={...A.parameters,docs:{...(ce=A.parameters)==null?void 0:ce.docs,source:{originalSource:"() => <AuditLogPage />",...(de=(le=A.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var me,ue,ge;F.parameters={...F.parameters,docs:{...(me=F.parameters)==null?void 0:me.docs,source:{originalSource:"() => <LogInfoPage />",...(ge=(ue=F.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var pe,he,xe;V.parameters={...V.parameters,docs:{...(pe=V.parameters)==null?void 0:pe.docs,source:{originalSource:"() => <LogWarnPage />",...(xe=(he=V.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var fe,we,je;B.parameters={...B.parameters,docs:{...(fe=B.parameters)==null?void 0:fe.docs,source:{originalSource:"() => <CaptureExceptionPage />",...(je=(we=B.parameters)==null?void 0:we.docs)==null?void 0:je.source}}};const Ye=["TrackEvent","TrackPageView","MeasurePerformance","FeatureGate","PermissionGuard","AuditLog","LogInfo","LogWarn","CaptureException"];export{A as AuditLog,B as CaptureException,W as FeatureGate,F as LogInfo,V as LogWarn,U as MeasurePerformance,T as PermissionGuard,N as TrackEvent,C as TrackPageView,Ye as __namedExportsOrder,Xe as default};
