import{r as o,g as l,s as C,b,w as xe,j as e,z as d,f as x,x as u,k as p,n as g,c as m}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const pe=(r,s)=>{let t;return(...i)=>{clearTimeout(t),t=setTimeout(()=>r(...i),s)}},fe=(r,s)=>{let t=0;return(...i)=>{const n=Date.now();n-t>=s&&(t=n,r(...i))}},je=r=>{const s=new Map;return(...t)=>{const i=JSON.stringify(t);if(s.has(i))return s.get(i);const n=r(...t);return s.set(i,n),n}},ge=r=>o.lazy(r),be=r=>{typeof requestIdleCallback!="undefined"?requestIdleCallback(r):setTimeout(r,1)},ye=r=>{let s=null;return(...t)=>{s===null&&(s=requestAnimationFrame(()=>{r(...t),s=null}))}},_=l.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,F=l.div`
  width: 100%;
  max-width: 760px;
`,E=l.div`
  background: ${C};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,U=l.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,A=l.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,B=l.code`
  font-size: 1.3rem;
  color: ${b.m400};
  margin-left: 1.2rem;
`,H=l.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${b.m600};
`,W=l.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,c=l.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,f=l.code`
  background: ${b.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${b.m800};
`,j=l.pre`
  background: ${b.fill.m900};
  color: ${b.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,M=l.button`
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
`,K=l.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,G=l.div`
  display: flex;
  gap: 2.4rem;
  flex-wrap: wrap;
`,k=l.div`
  background: ${({$bg:r})=>r};
  border-radius: 10px;
  padding: 1.2rem 2rem;
  min-width: 12rem;
`,w=l.div`
  font-size: 2.8rem;
  font-weight: 800;
  color: ${({$color:r})=>r};
  line-height: 1;
`,S=l.div`
  font-size: 1.1rem;
  color: ${b.m500};
  margin-top: 0.4rem;
`,$e=l.input`
  padding: 1rem 1.6rem;
  font-size: 1.4rem;
  border: 2px solid ${({$color:r})=>r};
  border-radius: 8px;
  outline: none;
  width: 100%;
  box-sizing: border-box;
  &:focus {
    border-color: ${({$focusColor:r})=>r};
  }
`,ue=l.div`
  font-size: 1.4rem;
  color: ${({$color:r})=>r};
  font-weight: 600;
  padding: 0.8rem 1.4rem;
  background: ${({$bg:r})=>r};
  border-radius: 8px;
  margin-top: 1.2rem;
`,ve=()=>{const[r,s]=o.useState(0),[t,i]=o.useState(0),[n,h]=o.useState(""),a=o.useRef(pe(v=>{i(y=>y+1),h(v)},500)).current,$=v=>{s(y=>y+1),a(v.target.value)};return e.jsx(_,{$bg:d.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:d.m500,children:[e.jsxs(U,{$bg:C,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:d.m900,$bg:d.m100,children:"debounce"}),e.jsx(B,{children:"(fn, delay) → fn"})]}),e.jsxs(H,{children:["Delays invoking ",e.jsx(f,{children:"fn"})," until ",e.jsx(f,{children:"delay"})," ms have elapsed since the last call. Type in the field below — keystrokes fire immediately but the search only executes 500 ms after you stop typing."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:d.m700,children:"Demo"}),e.jsx($e,{$color:d.fill.m200,$focusColor:d.m500,placeholder:"Type to search…",onChange:$}),e.jsxs(G,{style:{marginTop:"1.6rem"},children:[e.jsxs(k,{$bg:d.m50,children:[e.jsx(w,{$color:d.m400,children:r}),e.jsx(S,{children:"Keystrokes"})]}),e.jsxs(k,{$bg:d.m50,children:[e.jsx(w,{$color:d.m700,children:t}),e.jsx(S,{children:"Debounced calls"})]})]}),n&&e.jsxs(ue,{$color:d.m800,$bg:d.m50,children:['Last search: "',n,'"']})]}),e.jsxs("div",{children:[e.jsx(c,{$color:d.m700,children:"Usage"}),e.jsx(j,{children:`import debounce from 'meticulous-ui/utils/debounce';

const debouncedSearch = debounce((query) => {
  fetchResults(query);
}, 500);

input.addEventListener('input', (e) => debouncedSearch(e.target.value));`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:d.m700,children:"Source"}),e.jsx(j,{children:`const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};`})]})]})]})})})},ke=()=>{const[r,s]=o.useState(0),[t,i]=o.useState(0),n=o.useRef(fe(()=>{i(a=>a+1)},1e3)).current,h=()=>{s(a=>a+1),n()};return e.jsx(_,{$bg:x.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:x.m600,children:[e.jsxs(U,{$bg:C,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:x.m900,$bg:x.m100,children:"throttle"}),e.jsx(B,{children:"(fn, delay) → fn"})]}),e.jsxs(H,{children:["Ensures ",e.jsx(f,{children:"fn"})," is called at most once per ",e.jsx(f,{children:"delay"})," ms, regardless of how often the returned function is invoked. Click the button rapidly — it fires every time but the throttled handler runs at most once per second."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:x.m800,children:"Demo (1 s throttle window)"}),e.jsx(K,{children:e.jsx(M,{$bg:x.fill.m600,onClick:h,children:"Click me fast!"})}),e.jsxs(G,{style:{marginTop:"1.6rem"},children:[e.jsxs(k,{$bg:x.m50,children:[e.jsx(w,{$color:x.m500,children:r}),e.jsx(S,{children:"Total clicks"})]}),e.jsxs(k,{$bg:x.m50,children:[e.jsx(w,{$color:x.m800,children:t}),e.jsx(S,{children:"Throttled executions"})]})]})]}),e.jsxs("div",{children:[e.jsx(c,{$color:x.m800,children:"Usage"}),e.jsx(j,{children:`import throttle from 'meticulous-ui/utils/throttle';

const throttledScroll = throttle(() => {
  updateNavbar();
}, 200);

window.addEventListener('scroll', throttledScroll);`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:x.m800,children:"Source"}),e.jsx(j,{children:`const throttle = (fn, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
};`})]})]})]})})})},O=r=>r<=1?r:O(r-1)+O(r-2),we=je(O),Se=()=>{const[r,s]=o.useState(35),[t,i]=o.useState(null),[n,h]=o.useState(null),[a,$]=o.useState(!1),v=y=>{const J=y?we:O,T=performance.now(),z=J(r),R=performance.now();i(z),h((R-T).toFixed(2)),$(y)};return e.jsx(_,{$bg:u.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:u.m500,children:[e.jsxs(U,{$bg:C,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:u.m900,$bg:u.m100,children:"memoize"}),e.jsx(B,{children:"(fn) → fn"})]}),e.jsxs(H,{children:["Wraps a pure function with a ",e.jsx(f,{children:"Map"})," cache keyed by serialized arguments. Repeated calls with the same arguments return instantly from cache instead of re-computing. Run fib(n) with and without memoization to see the difference."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:u.m700,children:"Demo"}),e.jsx(K,{style:{marginBottom:"1.2rem"},children:e.jsxs("label",{style:{fontSize:"1.4rem",color:b.m600},children:["n = ",e.jsx("input",{type:"number",min:1,max:40,value:r,onChange:y=>s(Number(y.target.value)),style:{padding:"0.5rem 0.8rem",fontSize:"1.4rem",border:`2px solid ${u.m200}`,borderRadius:6,width:"7rem"}})]})}),e.jsxs(K,{children:[e.jsx(M,{$bg:b.fill.m500,onClick:()=>v(!1),children:"Run without memoize"}),e.jsx(M,{$bg:u.fill.m500,onClick:()=>v(!0),children:"Run with memoize"})]}),t!==null&&e.jsxs(G,{style:{marginTop:"1.6rem"},children:[e.jsxs(k,{$bg:u.m50,children:[e.jsx(w,{$color:u.m700,style:{fontSize:"2rem"},children:t}),e.jsxs(S,{children:["fib(",r,")"]})]}),e.jsxs(k,{$bg:u.m50,children:[e.jsxs(w,{$color:a?u.m500:b.m400,children:[n," ms"]}),e.jsx(S,{children:a?"Memoized (cached)":"Not memoized"})]})]})]}),e.jsxs("div",{children:[e.jsx(c,{$color:u.m700,children:"Usage"}),e.jsx(j,{children:`import memoize from 'meticulous-ui/utils/memoize';

const expensiveCalc = memoize((x, y) => {
  // heavy computation
  return result;
});

expensiveCalc(10, 20); // computed
expensiveCalc(10, 20); // returned from cache instantly`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:u.m700,children:"Source"}),e.jsx(j,{children:`const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};`})]})]})]})})})},ze=()=>{const[r,s]=o.useState(!1),[t,i]=o.useState(null),n=()=>{const h=ge(()=>new Promise(a=>setTimeout(()=>a({default:()=>e.jsx("div",{style:{padding:"2rem",background:p.m100,borderRadius:10,color:p.m900,fontSize:"1.4rem",fontWeight:600},children:"Lazy component loaded successfully!"})}),800)));i(()=>h),s(!0)};return e.jsx(_,{$bg:p.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:p.m600,children:[e.jsxs(U,{$bg:C,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:p.m900,$bg:p.m100,children:"lazyLoadComponent"}),e.jsx(B,{children:"(importFn) → LazyComponent"})]}),e.jsxs(H,{children:["Wraps ",e.jsx(f,{children:"React.lazy"})," for code-split components. The import function is called only when the component is first rendered, keeping the initial bundle lean. Pair with"," ",e.jsx(f,{children:"<Suspense>"})," to show a fallback while loading."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:p.m800,children:"Demo (simulated 800 ms load)"}),e.jsx(M,{$bg:p.fill.m600,onClick:n,disabled:r,children:r?"Loading…":"Load lazy component"}),r&&t&&e.jsx("div",{style:{marginTop:"1.6rem"},children:e.jsx(o.Suspense,{fallback:e.jsx("div",{style:{color:p.m600,fontSize:"1.4rem"},children:"Loading component…"}),children:e.jsx(t,{})})})]}),e.jsxs("div",{children:[e.jsx(c,{$color:p.m800,children:"Usage"}),e.jsx(j,{children:`import { Suspense } from 'react';
import lazyLoadComponent from 'meticulous-ui/utils/lazyLoadComponent';

const HeavyChart = lazyLoadComponent(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyChart />
    </Suspense>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:p.m800,children:"Source"}),e.jsx(j,{children:`import { lazy } from 'react';

const lazyLoadComponent = (importFn) => lazy(importFn);`})]})]})]})})})},Ce=()=>{const[r,s]=o.useState([]),t=o.useRef(0),i=()=>{const n=++t.current,h=Date.now();be(()=>{const a=Date.now()-h;s($=>[{id:n,elapsed:a},...$.slice(0,4)])})};return e.jsx(_,{$bg:g.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:g.m700,children:[e.jsxs(U,{$bg:C,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:g.m900,$bg:g.m100,children:"requestIdleTask"}),e.jsx(B,{children:"(fn) → void"})]}),e.jsxs(H,{children:["Schedules ",e.jsx(f,{children:"fn"})," to run during the browser's idle period via"," ",e.jsx(f,{children:"requestIdleCallback"}),", with a ",e.jsx(f,{children:"setTimeout(fn, 1)"})," fallback for Safari. Ideal for non-critical work like analytics, prefetching, or cache warming that shouldn't block the main thread."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:g.m800,children:"Demo"}),e.jsx(M,{$bg:g.fill.m700,onClick:i,children:"Queue idle task"}),r.length>0&&e.jsx("div",{style:{marginTop:"1.6rem",display:"flex",flexDirection:"column",gap:"0.8rem"},children:r.map(({id:n,elapsed:h})=>e.jsxs(ue,{$color:g.m900,$bg:g.m100,children:["Task #",n," ran after ",h," ms of idle time"]},n))})]}),e.jsxs("div",{children:[e.jsx(c,{$color:g.m800,children:"Usage"}),e.jsx(j,{children:`import requestIdleTask from 'meticulous-ui/utils/requestIdleTask';

// queue non-critical work
requestIdleTask(() => {
  prefetchNextPageData();
});

requestIdleTask(() => {
  sendAnalyticsEvent('page_view');
});`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:g.m800,children:"Source"}),e.jsx(j,{children:`const requestIdleTask = (fn) => {
  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(fn);
  } else {
    setTimeout(fn, 1);
  }
};`})]})]})]})})})},Te=()=>{const r=o.useRef(null),s=o.useRef(0),[t,i]=o.useState(0),[n,h]=o.useState(0),[a,$]=o.useState({x:0,y:0}),v=o.useRef(ye((T,z)=>{$({x:T,y:z}),i(R=>R+1)})).current,y=T=>{var R;const z=(R=r.current)==null?void 0:R.getBoundingClientRect();z&&(s.current+=1,h(s.current),v(Math.round(T.clientX-z.left),Math.round(T.clientY-z.top)))},J=()=>{s.current=0,h(0),i(0),$({x:0,y:0})};return e.jsx(_,{$bg:m.m50,children:e.jsx(F,{children:e.jsxs(E,{$accent:m.m500,children:[e.jsxs(U,{$bg:C,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(A,{$color:m.m900,$bg:m.m100,children:"rafThrottle"}),e.jsx(B,{children:"(fn) → fn"})]}),e.jsxs(H,{children:["Throttles ",e.jsx(f,{children:"fn"})," to once per animation frame using"," ",e.jsx(f,{children:"requestAnimationFrame"}),". Subsequent calls within the same frame are dropped, ensuring smooth 60 fps updates for scroll/mouse handlers without visual jank."]})]}),e.jsxs(W,{children:[e.jsxs("div",{children:[e.jsx(c,{$color:m.m700,children:"Demo — move your mouse inside the box"}),e.jsx("div",{ref:r,onMouseMove:y,style:{height:"16rem",background:m.m50,border:`2px dashed ${m.m300}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",cursor:"crosshair",color:m.m400,fontSize:"1.3rem",userSelect:"none"},children:a.x===0&&a.y===0?"Move mouse here":`x: ${a.x}, y: ${a.y}`}),e.jsxs(G,{style:{marginTop:"1.6rem"},children:[e.jsxs(k,{$bg:m.m50,children:[e.jsx(w,{$color:m.fill.m300,children:n}),e.jsx(S,{children:"Raw mousemove events"})]}),e.jsxs(k,{$bg:m.m50,children:[e.jsx(w,{$color:m.m600,children:t}),e.jsx(S,{children:"RAF-throttled calls"})]})]}),e.jsx(M,{$bg:b.fill.m400,onClick:J,style:{marginTop:"1.2rem"},children:"Reset counters"})]}),e.jsxs("div",{children:[e.jsx(c,{$color:m.m700,children:"Usage"}),e.jsx(j,{children:`import rafThrottle from 'meticulous-ui/utils/rafThrottle';

const throttledScroll = rafThrottle(() => {
  updateParallaxEffect();
});

window.addEventListener('scroll', throttledScroll);`})]}),e.jsxs("div",{children:[e.jsx(c,{$color:m.m700,children:"Source"}),e.jsx(j,{children:`const rafThrottle = (fn) => {
  let rafId = null;
  return (...args) => {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      fn(...args);
      rafId = null;
    });
  };
};`})]})]})]})})})},Ie={title:"Utilities/Performance Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},L=()=>e.jsx(ve,{});L.storyName="debounce";const I=()=>e.jsx(ke,{});I.storyName="throttle";const q=()=>e.jsx(Se,{});q.storyName="memoize";const D=()=>e.jsx(ze,{});D.storyName="lazyLoadComponent";const P=()=>e.jsx(Ce,{});P.storyName="requestIdleTask";const N=()=>e.jsx(Te,{});N.storyName="rafThrottle";L.__docgenInfo={description:"",methods:[],displayName:"Debounce"};I.__docgenInfo={description:"",methods:[],displayName:"Throttle"};q.__docgenInfo={description:"",methods:[],displayName:"Memoize"};D.__docgenInfo={description:"",methods:[],displayName:"LazyLoadComponent"};P.__docgenInfo={description:"",methods:[],displayName:"RequestIdleTask"};N.__docgenInfo={description:"",methods:[],displayName:"RafThrottle"};var Q,V,X;L.parameters={...L.parameters,docs:{...(Q=L.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <DebouncePage />",...(X=(V=L.parameters)==null?void 0:V.docs)==null?void 0:X.source}}};var Y,Z,ee;I.parameters={...I.parameters,docs:{...(Y=I.parameters)==null?void 0:Y.docs,source:{originalSource:"() => <ThrottlePage />",...(ee=(Z=I.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var re,se,te;q.parameters={...q.parameters,docs:{...(re=q.parameters)==null?void 0:re.docs,source:{originalSource:"() => <MemoizePage />",...(te=(se=q.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var oe,ne,ie;D.parameters={...D.parameters,docs:{...(oe=D.parameters)==null?void 0:oe.docs,source:{originalSource:"() => <LazyLoadComponentPage />",...(ie=(ne=D.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var le,ce,ae;P.parameters={...P.parameters,docs:{...(le=P.parameters)==null?void 0:le.docs,source:{originalSource:"() => <RequestIdleTaskPage />",...(ae=(ce=P.parameters)==null?void 0:ce.docs)==null?void 0:ae.source}}};var de,me,he;N.parameters={...N.parameters,docs:{...(de=N.parameters)==null?void 0:de.docs,source:{originalSource:"() => <RafThrottlePage />",...(he=(me=N.parameters)==null?void 0:me.docs)==null?void 0:he.source}}};const qe=["Debounce","Throttle","Memoize","LazyLoadComponent","RequestIdleTask","RafThrottle"];export{L as Debounce,D as LazyLoadComponent,q as Memoize,N as RafThrottle,P as RequestIdleTask,I as Throttle,qe as __namedExportsOrder,Ie as default};
