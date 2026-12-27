import{g as o,s as f,b as d,j as e,w as pe,r as v,z as c,u as m,t as h,m as x,e as l,i as a,f as g}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const S=o.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:n})=>n};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,w=o.div`
  width: 100%;
  max-width: 760px;
`,C=o.div`
  background: ${f};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:n})=>n};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,z=o.div`
  background: ${({$bg:n})=>n};
  border-bottom: 2px solid ${({$border:n})=>n};
  padding: 2.8rem 3.2rem;
`,P=o.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:n})=>n};
  background: ${({$bg:n})=>n};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,N=o.code`
  font-size: 1.3rem;
  color: ${d.m400};
  margin-left: 1.2rem;
`,F=o.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${d.m600};
`,k=o.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,r=o.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:n})=>n};
  margin: 0 0 1.2rem;
`,me=o.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,R=o.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${d.m50};
  color: ${d.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${d.m100};
`,L=o.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${d.m100};
  vertical-align: top;
`,u=o.code`
  background: ${d.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${d.m800};
`,he=o.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:n})=>n};
`,I=({rows:n,outputColor:y})=>e.jsxs(me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(R,{children:"Input"}),e.jsx(R,{children:"Output"}),e.jsx(R,{children:"Notes"})]})}),e.jsx("tbody",{children:n.map(({input:j,output:$,note:t},s)=>e.jsxs("tr",{children:[e.jsx(L,{children:e.jsx(u,{children:j})}),e.jsx(L,{children:e.jsx(he,{$color:y,children:$})}),e.jsx(L,{style:{color:d.m400,fontSize:"1.2rem"},children:t!=null?t:""})]},s))})]}),i=o.pre`
  background: ${d.fill.m900};
  color: ${d.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,B=o.div`
  background: ${({$bg:n})=>n};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,q=o.button`
  padding: 0.7rem 1.6rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  font-weight: 600;
  background: ${({$bg:n})=>n};
  color: ${pe};
`,ue=o.code`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({$color:n})=>n};
`,xe=()=>{const[n,y]=v.useState([]),j=v.useState(()=>{let t=0;const s=()=>(t+=1,t);let p=!1,b;return(...H)=>(p||(p=!0,b=s(...H)),b)})[0],$=()=>{const t=j();y(s=>[...s,`call → ${t}`])};return e.jsxs(B,{$bg:c.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1.2rem",alignItems:"center"},children:[e.jsx(q,{$bg:c.fill.m600,onClick:$,children:"Call once()"}),e.jsx(ue,{$color:c.m700,children:n.length===0?"not called yet":n[n.length-1]})]}),e.jsx("p",{style:{fontSize:"1.2rem",color:d.m400,margin:0},children:"The wrapped function runs only on the first call — all subsequent calls return the same cached result."})]})},ge=()=>e.jsx(S,{$bg:c.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:c.m500,children:[e.jsxs(z,{$bg:f,$border:c.m100,children:[e.jsxs("div",{children:[e.jsx(P,{$color:c.m900,$bg:c.m100,children:"once"}),e.jsx(N,{children:"(fn: Function) → Function"})]}),e.jsxs(F,{children:["Returns a wrapper that calls ",e.jsx(u,{children:"fn"})," at most once. Every subsequent call returns the cached result without calling ",e.jsx(u,{children:"fn"})," again. Useful for one-time initialisation, SDK setup, or event binding that must not repeat."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:c.m700,children:"Examples"}),e.jsx(I,{outputColor:c.m700,rows:[{input:"const init = once(() => 42); init(); init();",output:"42, 42",note:"fn runs once; second call returns cached value"},{input:"const greet = once((n) => 'Hello ' + n); greet('Alice'); greet('Bob');",output:"'Hello Alice', 'Hello Alice'",note:"Second call argument is ignored"},{input:"let n = 0; const inc = once(() => ++n); inc(); inc(); n",output:"1",note:"Side effect runs exactly once"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:c.m700,children:"Demo"}),e.jsx(xe,{})]}),e.jsxs("div",{children:[e.jsx(r,{$color:c.m700,children:"Usage"}),e.jsx(i,{children:`import once from 'meticulous-ui/utils/once';

const initAnalytics = once(() => {
  console.log('Analytics initialised');
  return analytics.init({ key: 'abc' });
});

// Called three times throughout the app — runs only the first time
initAnalytics();
initAnalytics();
initAnalytics();`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:c.m700,children:"Source"}),e.jsx(i,{children:`const once = (fn) => {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
};`})]})]})]})})}),je=()=>e.jsx(S,{$bg:m.m100,children:e.jsx(w,{children:e.jsxs(C,{$accent:m.m600,children:[e.jsxs(z,{$bg:f,$border:m.m200,children:[e.jsxs("div",{children:[e.jsx(P,{$color:m.m900,$bg:m.m200,children:"noop"}),e.jsx(N,{children:"() → void"})]}),e.jsxs(F,{children:["A function that does nothing and returns ",e.jsx(u,{children:"undefined"}),". Use it as a safe default for optional callback props, stub handlers in tests, or any place that needs a callable but should have no effect."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:m.m700,children:"Examples"}),e.jsx(I,{outputColor:m.m700,rows:[{input:"noop()",output:"undefined",note:"Does nothing, returns undefined"},{input:"noop(1, 2, 3)",output:"undefined",note:"Arguments are accepted but ignored"},{input:"typeof noop",output:"'function'",note:"Always safe to call"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:m.m700,children:"Usage"}),e.jsx(i,{children:`import noop from 'meticulous-ui/utils/noop';

// Safe default for optional callbacks
function Button({ onClick = noop, children }) {
  return <button onClick={onClick}>{children}</button>;
}

// Silence an event without creating an inline arrow function
<form onSubmit={noop} />`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:m.m700,children:"Source"}),e.jsx(i,{children:"const noop = () => {};"})]})]})]})})}),be=()=>e.jsx(S,{$bg:h.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:h.m500,children:[e.jsxs(z,{$bg:f,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(P,{$color:h.m900,$bg:h.m100,children:"identity"}),e.jsx(N,{children:"(x: any) → any"})]}),e.jsx(F,{children:"Returns its argument unchanged. Useful as a default transform, a no-op mapper in pipelines, or a placeholder where a function is required but no transformation is needed."})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:h.m700,children:"Examples"}),e.jsx(I,{outputColor:h.m700,rows:[{input:"identity(42)",output:"42"},{input:"identity('hello')",output:"'hello'"},{input:"identity({ a: 1 })",output:"{ a: 1 }",note:"Same reference"},{input:"identity(null)",output:"null"},{input:"identity(undefined)",output:"undefined"},{input:"[1, 2, 3].map(identity)",output:"[1, 2, 3]",note:"No-op mapper"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:h.m700,children:"Usage"}),e.jsx(i,{children:`import identity from 'meticulous-ui/utils/identity';

// Default transform when caller provides none
function transform(value, fn = identity) {
  return fn(value);
}

transform(5);           // → 5
transform(5, x => x*2); // → 10`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:h.m700,children:"Source"}),e.jsx(i,{children:"const identity = (x) => x;"})]})]})]})})}),fe=()=>e.jsx(S,{$bg:x.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:x.m500,children:[e.jsxs(z,{$bg:f,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(P,{$color:x.m900,$bg:x.m100,children:"pipe"}),e.jsx(N,{children:"(...fns: Function[]) → Function"})]}),e.jsxs(F,{children:["Creates a left-to-right function pipeline. The output of each function is passed as input to the next. The opposite of ",e.jsx(u,{children:"compose"})," — reads in the same order functions execute."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Examples"}),e.jsx(I,{outputColor:x.m700,rows:[{input:"pipe(x => x + 1, x => x * 2)(3)",output:"8",note:"(3+1)*2 — left to right"},{input:"pipe(x => x * 2, x => x + 1)(3)",output:"7",note:"(3*2)+1 — order matters"},{input:"pipe(s => s.trim(), s => s.toUpperCase())('  hello  ')",output:"'HELLO'",note:"String transforms"},{input:"pipe(identity)(42)",output:"42",note:"Single function — pass-through"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Usage"}),e.jsx(i,{children:`import pipe from 'meticulous-ui/utils/pipe';

const processName = pipe(
  (s) => s.trim(),
  (s) => s.toLowerCase(),
  (s) => s.replace(/s+/g, '-'),
);

processName('  Hello World  ');  // → 'hello-world'`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Source"}),e.jsx(i,{children:`const pipe =
  (...fns) =>
  (val) =>
    fns.reduce((cv, cf) => cf(cv), val);`})]})]})]})})}),ye=()=>{const[n,y]=v.useState([]),j=v.useState(()=>{let t,s=0;const p=()=>(s+=1,{id:Math.random().toString(36).slice(2,8),factoryCalls:s});return()=>(t===void 0&&(t=p()),t)})[0],$=()=>{const t=j();y(s=>[...s,`id: ${t.id} | factory called: ${t.factoryCalls}x`])};return e.jsxs(B,{$bg:l.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(q,{$bg:l.fill.m600,onClick:$,children:"getInstance()"}),n.length>0&&e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.4rem"},children:n.map((t,s)=>e.jsx(ue,{$color:l.m800,children:t},s))}),e.jsx("p",{style:{fontSize:"1.2rem",color:d.m400,margin:0},children:"The factory runs exactly once — every call returns the same instance."})]})},$e=()=>e.jsx(S,{$bg:l.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:l.m500,children:[e.jsxs(z,{$bg:f,$border:l.m100,children:[e.jsxs("div",{children:[e.jsx(P,{$color:l.m900,$bg:l.m100,children:"singleton"}),e.jsx(N,{children:"(factory: Function) → () → any"})]}),e.jsxs(F,{children:["Wraps a ",e.jsx(u,{children:"factory"})," function so it is called at most once. Every subsequent call to the returned getter returns the same cached instance without re-invoking the factory. Useful for shared resources like database connections, event buses, or config objects."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:l.m700,children:"Examples"}),e.jsx(I,{outputColor:l.m700,rows:[{input:"const get = singleton(() => ({ id: 1 })); get() === get()",output:"true",note:"Same reference every call"},{input:"let n = 0; const get = singleton(() => ++n); get(); get(); get()",output:"1, 1, 1",note:"Factory runs only once"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:l.m700,children:"Demo"}),e.jsx(ye,{})]}),e.jsxs("div",{children:[e.jsx(r,{$color:l.m700,children:"Usage"}),e.jsx(i,{children:`import singleton from 'meticulous-ui/utils/singleton';

const getConfig = singleton(() => ({
  apiUrl: process.env.API_URL,
  timeout: 5000,
}));

getConfig() === getConfig();  // → true (same object)`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:l.m700,children:"Source"}),e.jsx(i,{children:`const singleton = (factory) => {
  let instance;
  return () => {
    if (instance === undefined) instance = factory();
    return instance;
  };
};`})]})]})]})})}),ve=()=>{const[n,y]=v.useState([]),j=v.useState(()=>{let t={};return{subscribe:(s,p)=>{var b;return((b=t[s])!=null?b:t[s]=[]).push(p),()=>{t[s]=t[s].filter(H=>H!==p)}},publish:(s,...p)=>{var b;((b=t[s])!=null?b:[]).forEach(H=>H(...p))}}})[0];v.useState(()=>{j.subscribe("message",t=>{y(s=>[...s,t])})});const $=t=>j.publish("message",t);return e.jsxs(B,{$bg:a.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:["ping","hello","update"].map(t=>e.jsxs(q,{$bg:a.fill.m600,onClick:()=>$(t),children:['publish("',t,'")']},t))}),e.jsx("div",{style:{fontSize:"1.25rem",color:a.m800,minHeight:"2rem"},children:n.length===0?"No events yet":n.map((t,s)=>e.jsx("span",{style:{marginRight:"0.8rem"},children:t},s))})]})},Se=()=>e.jsx(S,{$bg:a.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:a.m500,children:[e.jsxs(z,{$bg:f,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(P,{$color:a.m900,$bg:a.m100,children:"createPubSub"}),e.jsxs(N,{children:["() → ","{ subscribe, publish }"]})]}),e.jsxs(F,{children:["Creates an isolated publish-subscribe event bus. ",e.jsx(u,{children:"subscribe(event, handler)"})," ","registers a listener and returns an unsubscribe function."," ",e.jsx(u,{children:"publish(event, ...args)"})," calls all listeners for that event."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:a.m700,children:"Examples"}),e.jsx(I,{outputColor:a.m700,rows:[{input:"const bus = createPubSub(); bus.subscribe('x', v => console.log(v)); bus.publish('x', 42)",output:"42",note:"Handler called with published value"},{input:"const unsub = bus.subscribe('x', fn); unsub(); bus.publish('x', 1)",output:"(nothing)",note:"Calling unsub removes the listener"},{input:"bus.publish('unknown', 1)",output:"(nothing)",note:"Publishing to an unregistered event is safe"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:a.m700,children:"Demo"}),e.jsx(ve,{})]}),e.jsxs("div",{children:[e.jsx(r,{$color:a.m700,children:"Usage"}),e.jsx(i,{children:`import createPubSub from 'meticulous-ui/utils/createPubSub';

const bus = createPubSub();

// Subscribe
const unsub = bus.subscribe('cart:update', (items) => {
  updateCartBadge(items.length);
});

// Publish from anywhere
bus.publish('cart:update', cartItems);

// Clean up when component unmounts
unsub();`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:a.m700,children:"Source"}),e.jsx(i,{children:`const createPubSub = () => {
  const listeners = {};

  const subscribe = (event, handler) => {
    (listeners[event] ??= []).push(handler);
    return () => {
      listeners[event] = listeners[event].filter((h) => h !== handler);
    };
  };

  const publish = (event, ...args) => {
    (listeners[event] ?? []).forEach((h) => h(...args));
  };

  return { subscribe, publish };
};`})]})]})]})})}),we=()=>e.jsx(S,{$bg:g.m50,children:e.jsx(w,{children:e.jsxs(C,{$accent:g.m700,children:[e.jsxs(z,{$bg:f,$border:g.m200,children:[e.jsxs("div",{children:[e.jsx(P,{$color:g.m900,$bg:g.m200,children:"deepFreeze"}),e.jsx(N,{children:"(obj: object) → object"})]}),e.jsxs(F,{children:["Recursively freezes an object and all of its nested plain-object values using"," ",e.jsx(u,{children:"Object.freeze"}),". Any attempt to mutate a frozen object throws a"," ",e.jsx(u,{children:"TypeError"})," in strict mode and silently fails otherwise. Returns the same object reference."]})]}),e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:g.m800,children:"Examples"}),e.jsx(I,{outputColor:g.m800,rows:[{input:"const c = deepFreeze({ a: 1 }); c.a = 9; c.a",output:"1",note:"Mutation silently ignored (strict: TypeError)"},{input:"const c = deepFreeze({ a: { b: 2 } }); c.a.b = 9; c.a.b",output:"2",note:"Nested objects also frozen"},{input:"Object.isFrozen(deepFreeze({ x: 1 }))",output:"true"},{input:"const obj = { a: 1 }; deepFreeze(obj) === obj",output:"true",note:"Returns same reference"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:g.m800,children:"Usage"}),e.jsx(i,{children:`import deepFreeze from 'meticulous-ui/utils/deepFreeze';

const CONFIG = deepFreeze({
  api: { url: 'https://api.example.com', timeout: 5000 },
  features: { darkMode: true },
});

// Any mutation attempt will throw in strict mode
CONFIG.api.url = 'https://evil.com';  // TypeError`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:g.m800,children:"Source"}),e.jsx(i,{children:`const deepFreeze = (obj) => {
  Object.getOwnPropertyNames(obj).forEach((name) => {
    const value = obj[name];
    if (value && typeof value === 'object') deepFreeze(value);
  });
  return Object.freeze(obj);
};`})]})]})]})})}),Pe={title:"Utilities/Function Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},D=()=>e.jsx(ge,{});D.storyName="once";const E=()=>e.jsx(je,{});E.storyName="noop";const O=()=>e.jsx(be,{});O.storyName="identity";const _=()=>e.jsx(fe,{});_.storyName="pipe";const U=()=>e.jsx($e,{});U.storyName="singleton";const A=()=>e.jsx(Se,{});A.storyName="createPubSub";const T=()=>e.jsx(we,{});T.storyName="deepFreeze";D.__docgenInfo={description:"",methods:[],displayName:"Once"};E.__docgenInfo={description:"",methods:[],displayName:"Noop"};O.__docgenInfo={description:"",methods:[],displayName:"Identity"};_.__docgenInfo={description:"",methods:[],displayName:"Pipe"};U.__docgenInfo={description:"",methods:[],displayName:"Singleton"};A.__docgenInfo={description:"",methods:[],displayName:"CreatePubSub"};T.__docgenInfo={description:"",methods:[],displayName:"DeepFreeze"};var M,W,G;D.parameters={...D.parameters,docs:{...(M=D.parameters)==null?void 0:M.docs,source:{originalSource:"() => <OncePage />",...(G=(W=D.parameters)==null?void 0:W.docs)==null?void 0:G.source}}};var K,J,Q;E.parameters={...E.parameters,docs:{...(K=E.parameters)==null?void 0:K.docs,source:{originalSource:"() => <NoopPage />",...(Q=(J=E.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var V,X,Y;O.parameters={...O.parameters,docs:{...(V=O.parameters)==null?void 0:V.docs,source:{originalSource:"() => <IdentityPage />",...(Y=(X=O.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,te;_.parameters={..._.parameters,docs:{...(Z=_.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <PipePage />",...(te=(ee=_.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,se,re;U.parameters={...U.parameters,docs:{...(ne=U.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <SingletonPage />",...(re=(se=U.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var oe,ie,ce;A.parameters={...A.parameters,docs:{...(oe=A.parameters)==null?void 0:oe.docs,source:{originalSource:"() => <CreatePubSubPage />",...(ce=(ie=A.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var le,ae,de;T.parameters={...T.parameters,docs:{...(le=T.parameters)==null?void 0:le.docs,source:{originalSource:"() => <DeepFreezePage />",...(de=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:de.source}}};const Ne=["Once","Noop","Identity","Pipe","Singleton","CreatePubSub","DeepFreeze"];export{A as CreatePubSub,T as DeepFreeze,O as Identity,E as Noop,D as Once,_ as Pipe,U as Singleton,Ne as __namedExportsOrder,Pe as default};
