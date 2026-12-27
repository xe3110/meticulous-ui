import{g as p,s as C,b as o,w as ve,r as h,a as c,c as u,j as e,o as T,l as P,i as y,d as b,e as k}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const Se=async(s,t=3)=>{let r;for(let d=0;d<t;d++)try{return await s()}catch(l){r=l}throw r},N=s=>new Promise(t=>setTimeout(t,s)),Pe=(s,t)=>{const r=new Promise((d,l)=>setTimeout(()=>l(new Error(`Timed out after ${t}ms`)),t));return Promise.race([s,r])},ke=s=>Promise.all(s),Te=async s=>{const t=[];for(const r of s)t.push(await r());return t},Re=s=>async(...t)=>{try{return[null,await s(...t)]}catch(r){return[r,null]}},Ce=s=>{let t=!1;return{promise:new Promise((d,l)=>{s.then(x=>t?l({canceled:!0}):d(x),x=>l(t?{canceled:!0}:x))}),cancel:()=>{t=!0}}},U=p.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:s})=>s};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,q=p.div`
  width: 100%;
  max-width: 760px;
`,A=p.div`
  background: ${C};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:s})=>s};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,E=p.div`
  background: ${({$bg:s})=>s};
  border-bottom: 2px solid ${({$border:s})=>s};
  padding: 2.8rem 3.2rem;
`,_=p.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:s})=>s};
  background: ${({$bg:s})=>s};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,I=p.code`
  font-size: 1.3rem;
  color: ${o.m400};
  margin-left: 1.2rem;
`,L=p.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${o.m600};
`,z=p.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,g=p.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:s})=>s};
  margin: 0 0 1.2rem;
`,w=p.code`
  background: ${o.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${o.m800};
`,v=p.pre`
  background: ${o.fill.m900};
  color: ${o.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,R=p.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:s})=>s};
  color: ${ve};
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
`,M=p.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,Q=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 1.4rem;
`,D=p.div`
  font-size: 1.3rem;
  font-family: monospace;
  padding: 0.7rem 1.2rem;
  border-radius: 6px;
  background: ${({$bg:s})=>s||o.m50};
  color: ${({$color:s})=>s||o.m700};
  border-left: 3px solid ${({$border:s})=>s||o.m200};
`,Z=p.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 1.4rem;
`,V=p.div`
  background: ${({$bg:s})=>s};
  border-radius: 10px;
  padding: 1.2rem 2rem;
  min-width: 11rem;
`,X=p.div`
  font-size: 2.6rem;
  font-weight: 800;
  color: ${({$color:s})=>s};
  line-height: 1;
`,K=p.div`
  font-size: 1.1rem;
  color: ${o.m500};
  margin-top: 0.4rem;
`,Y=p.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  font-size: 1.3rem;
  color: ${o.m600};
`,De=()=>{const[s,t]=h.useState([]),[r,d]=h.useState(!1),[l,x]=h.useState(2),[j,$]=h.useState(3),m=(n,f="info")=>t(S=>[...S,{msg:n,type:f,t:Date.now()}]),a={info:{bg:o.m50,color:o.m700,border:o.m200},error:{bg:u.m50,color:u.m700,border:u.m300},success:{bg:c.m50,color:c.m800,border:c.m400}},i=async()=>{d(!0),t([]);let n=0;const f=async()=>{if(n++,m(`Attempt ${n}…`,"info"),await N(400),n<=l)throw new Error(`Simulated failure on attempt ${n}`);return`Success on attempt ${n}`};try{const S=await Se(f,j);m(S,"success")}catch(S){m(`All ${j} attempts failed: ${S.message}`,"error")}d(!1)};return e.jsx(U,{$bg:T.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:T.m500,children:[e.jsxs(E,{$bg:C,$border:T.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:T.m900,$bg:T.m100,children:"retry"}),e.jsx(I,{children:"(fn, attempts = 3) → Promise"})]}),e.jsxs(L,{children:["Calls ",e.jsx(w,{children:"fn"})," up to ",e.jsx(w,{children:"attempts"})," times until it resolves. If every attempt throws, the last error is re-thrown. Useful for flaky network requests or transient failures."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:T.m700,children:"Demo"}),e.jsxs(Y,{children:[e.jsx("span",{children:"Fail first"}),e.jsx("input",{type:"range",min:0,max:5,value:l,onChange:n=>x(Number(n.target.value))}),e.jsxs("strong",{children:[l," attempts"]}),e.jsx("span",{style:{marginLeft:"1.6rem"},children:"Max retries"}),e.jsx("input",{type:"range",min:1,max:6,value:j,onChange:n=>$(Number(n.target.value))}),e.jsx("strong",{children:j})]}),e.jsx(M,{style:{marginTop:"1.2rem"},children:e.jsx(R,{$bg:T.fill.m500,onClick:i,disabled:r,children:r?"Running…":"Run retry()"})}),s.length>0&&e.jsx(Q,{children:s.map(({msg:n,type:f},S)=>e.jsx(D,{$bg:a[f].bg,$color:a[f].color,$border:a[f].border,children:n},S))})]}),e.jsxs("div",{children:[e.jsx(g,{$color:T.m700,children:"Usage"}),e.jsx(v,{children:`import retry from 'meticulous-ui/utils/retry';

const data = await retry(() => fetch('/api/data').then(r => r.json()), 3);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:T.m700,children:"Source"}),e.jsx(v,{children:`const retry = async (fn, attempts = 3) => {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); }
    catch (err) { lastError = err; }
  }
  throw lastError;
};`})]})]})]})})})},Ne=()=>{const[s,t]=h.useState(1e3),[r,d]=h.useState(null),[l,x]=h.useState(null),[j,$]=h.useState(!1),m=async()=>{$(!0),d("sleeping"),x(null);const a=Date.now();await N(s),x(Date.now()-a),d("done"),$(!1)};return e.jsx(U,{$bg:P.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:P.m500,children:[e.jsxs(E,{$bg:C,$border:P.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:P.m900,$bg:P.m100,children:"sleep"}),e.jsx(I,{children:"(ms) → Promise<void>"})]}),e.jsxs(L,{children:["Returns a Promise that resolves after ",e.jsx(w,{children:"ms"})," milliseconds. Use with"," ",e.jsx(w,{children:"await"})," to pause async execution — ideal for rate limiting, animations, or simulating network delays in tests."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:P.m700,children:"Demo"}),e.jsxs(Y,{children:[e.jsx("span",{children:"Duration"}),e.jsx("input",{type:"range",min:200,max:3e3,step:100,value:s,onChange:a=>t(Number(a.target.value))}),e.jsxs("strong",{children:[s," ms"]})]}),e.jsx(M,{style:{marginTop:"1.2rem"},children:e.jsx(R,{$bg:P.fill.m500,onClick:m,disabled:j,children:j?`Sleeping ${s}ms…`:`await sleep(${s})`})}),r==="done"&&l!==null&&e.jsxs(Z,{children:[e.jsxs(V,{$bg:P.m50,children:[e.jsx(X,{$color:P.m700,children:l}),e.jsx(K,{children:"ms elapsed"})]}),e.jsxs(V,{$bg:P.m50,children:[e.jsx(X,{$color:P.m500,children:s}),e.jsx(K,{children:"ms requested"})]})]})]}),e.jsxs("div",{children:[e.jsx(g,{$color:P.m700,children:"Usage"}),e.jsx(v,{children:`import sleep from 'meticulous-ui/utils/sleep';

async function pollStatus(id) {
  while (true) {
    const status = await fetchStatus(id);
    if (status === 'done') return;
    await sleep(2000); // wait 2s between polls
  }
}`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:P.m700,children:"Source"}),e.jsx(v,{children:"const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));"})]})]})]})})})},Ue=()=>{const[s,t]=h.useState(2e3),[r,d]=h.useState(1500),[l,x]=h.useState([]),[j,$]=h.useState(!1),m={info:{bg:o.m50,color:o.m700,border:o.m200},error:{bg:u.m50,color:u.m700,border:u.m300},success:{bg:c.m50,color:c.m800,border:c.m400}},a=async()=>{$(!0),x([{msg:`Starting task (takes ${s}ms) with ${r}ms timeout…`,type:"info"}]);const i=N(s).then(()=>`Task completed in ${s}ms`);try{const n=await Pe(i,r);x(f=>[...f,{msg:n,type:"success"}])}catch(n){x(f=>[...f,{msg:n.message,type:"error"}])}$(!1)};return e.jsx(U,{$bg:u.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:u.m500,children:[e.jsxs(E,{$bg:C,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:u.m900,$bg:u.m100,children:"withTimeout"}),e.jsx(I,{children:"(promise, ms) → Promise"})]}),e.jsxs(L,{children:["Races a promise against a timer. If the timer fires first, the returned promise rejects with a ",e.jsx(w,{children:"Timed out after Xms"})," error. Set the task duration longer than the timeout to trigger the failure path."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:u.m700,children:"Demo"}),e.jsxs(Y,{children:[e.jsx("span",{children:"Task duration"}),e.jsx("input",{type:"range",min:500,max:4e3,step:100,value:s,onChange:i=>t(Number(i.target.value))}),e.jsxs("strong",{children:[s," ms"]})]}),e.jsxs(Y,{style:{marginTop:"0.8rem"},children:[e.jsx("span",{children:"Timeout limit"}),e.jsx("input",{type:"range",min:500,max:4e3,step:100,value:r,onChange:i=>d(Number(i.target.value))}),e.jsxs("strong",{style:{color:r<s?u.m600:c.m700},children:[r," ms"]})]}),e.jsx(M,{style:{marginTop:"1.2rem"},children:e.jsx(R,{$bg:u.fill.m500,onClick:a,disabled:j,children:j?"Racing…":"Run withTimeout()"})}),l.length>0&&e.jsx(Q,{children:l.map(({msg:i,type:n},f)=>e.jsx(D,{$bg:m[n].bg,$color:m[n].color,$border:m[n].border,children:i},f))})]}),e.jsxs("div",{children:[e.jsx(g,{$color:u.m700,children:"Usage"}),e.jsx(v,{children:`import withTimeout from 'meticulous-ui/utils/withTimeout';

const data = await withTimeout(
  fetch('/api/slow-endpoint').then(r => r.json()),
  5000 // reject if not resolved in 5s
);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:u.m700,children:"Source"}),e.jsx(v,{children:`const withTimeout = (promise, ms) => {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(\`Timed out after \${ms}ms\`)), ms)
  );
  return Promise.race([promise, timeout]);
};`})]})]})]})})})},qe=()=>{const[s,t]=h.useState([]),[r,d]=h.useState(!1),[l,x]=h.useState(null),j=[{name:"fetchUser",ms:800},{name:"fetchPosts",ms:1200},{name:"fetchSettings",ms:600}],$=async()=>{d(!0),t([]),x(null);const a=Date.now(),i=Date.now(),n=j.map(({name:f,ms:S})=>N(S).then(()=>{const ye=Date.now()-i;return t(we=>[...we,{msg:`${f} resolved after ${ye}ms`,type:"success"}]),f}));t([{msg:`Running ${j.length} tasks in parallel…`,type:"info"}]),await ke(n),x(Date.now()-a),d(!1)},m={info:{bg:o.m50,color:o.m700,border:o.m200},success:{bg:c.m50,color:c.m800,border:c.m400}};return e.jsx(U,{$bg:c.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:c.m500,children:[e.jsxs(E,{$bg:C,$border:c.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:c.m900,$bg:c.m100,children:"parallel"}),e.jsx(I,{children:"(promises) → Promise<any[]>"})]}),e.jsxs(L,{children:["Runs all promises concurrently via ",e.jsx(w,{children:"Promise.all"})," and resolves with an array of results in the same order. Total time equals the slowest task, not the sum of all tasks."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:c.m700,children:"Demo — 3 tasks: 800ms, 1200ms, 600ms"}),e.jsx(M,{children:e.jsx(R,{$bg:c.fill.m500,onClick:$,disabled:r,children:r?"Running in parallel…":"Run parallel()"})}),s.length>0&&e.jsx(Q,{children:s.map(({msg:a,type:i},n)=>e.jsx(D,{$bg:m[i].bg,$color:m[i].color,$border:m[i].border,children:a},n))}),l!==null&&e.jsxs(Z,{children:[e.jsxs(V,{$bg:c.m50,children:[e.jsx(X,{$color:c.m600,children:l}),e.jsx(K,{children:"total ms (parallel)"})]}),e.jsxs(V,{$bg:o.m50,children:[e.jsx(X,{$color:o.m400,children:2600}),e.jsx(K,{children:"ms if sequential"})]})]})]}),e.jsxs("div",{children:[e.jsx(g,{$color:c.m700,children:"Usage"}),e.jsx(v,{children:`import parallel from 'meticulous-ui/utils/parallel';

const [user, posts, settings] = await parallel([
  fetchUser(id),
  fetchPosts(id),
  fetchSettings(id),
]);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:c.m700,children:"Source"}),e.jsx(v,{children:"const parallel = (promises) => Promise.all(promises);"})]})]})]})})})},Ae=()=>{const[s,t]=h.useState([]),[r,d]=h.useState(!1),[l,x]=h.useState(null),j=[{name:"validateInput",ms:400},{name:"saveToDatabase",ms:700},{name:"sendEmail",ms:500}],$=async()=>{d(!0),t([{msg:"Running tasks one by one…",type:"info"}]),x(null);const a=Date.now();await Te(j.map(({name:i,ms:n})=>async()=>{t(S=>[...S,{msg:`Starting ${i}…`,type:"info"}]),await N(n);const f=Date.now()-a;return t(S=>[...S,{msg:`${i} done after ${f}ms total`,type:"success"}]),i})),x(Date.now()-a),d(!1)},m={info:{bg:y.m50,color:y.m700,border:y.m200},success:{bg:c.m50,color:c.m800,border:c.m400}};return e.jsx(U,{$bg:y.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:y.m500,children:[e.jsxs(E,{$bg:C,$border:y.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:y.m900,$bg:y.m100,children:"sequential"}),e.jsx(I,{children:"(tasks) → Promise<any[]>"})]}),e.jsx(L,{children:"Runs an array of async task functions one after another, waiting for each to resolve before starting the next. Useful when order matters — e.g. validate → save → notify."})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:y.m700,children:"Demo — validate → save → email"}),e.jsx(M,{children:e.jsx(R,{$bg:y.fill.m500,onClick:$,disabled:r,children:r?"Running sequentially…":"Run sequential()"})}),s.length>0&&e.jsx(Q,{children:s.map(({msg:a,type:i},n)=>e.jsx(D,{$bg:m[i].bg,$color:m[i].color,$border:m[i].border,children:a},n))}),l!==null&&e.jsxs(Z,{children:[e.jsxs(V,{$bg:y.m50,children:[e.jsx(X,{$color:y.m600,children:l}),e.jsx(K,{children:"total ms (sequential)"})]}),e.jsxs(V,{$bg:o.m50,children:[e.jsx(X,{$color:o.m400,children:1600}),e.jsx(K,{children:"ms expected"})]})]})]}),e.jsxs("div",{children:[e.jsx(g,{$color:y.m700,children:"Usage"}),e.jsx(v,{children:`import sequential from 'meticulous-ui/utils/sequential';

const results = await sequential([
  () => validateInput(data),
  () => saveToDatabase(data),
  () => sendConfirmationEmail(data),
]);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:y.m700,children:"Source"}),e.jsx(v,{children:`const sequential = async (tasks) => {
  const results = [];
  for (const task of tasks) {
    results.push(await task());
  }
  return results;
};`})]})]})]})})})},Ee=()=>{var m;const[s,t]=h.useState(!1),[r,d]=h.useState(null),[l,x]=h.useState(!1),j=Re(async()=>{if(await N(600),s)throw new Error("Network error: 503 Service Unavailable");return{id:1,name:"Alice",role:"admin"}}),$=async()=>{x(!0),d(null);const[a,i]=await j();d({err:a?a.message:null,data:i}),x(!1)};return e.jsx(U,{$bg:b.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:b.m500,children:[e.jsxs(E,{$bg:C,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:b.m900,$bg:b.m100,children:"safeAsync"}),e.jsx(I,{children:"(fn) → async fn → [error, result]"})]}),e.jsxs(L,{children:["Wraps an async function so it always resolves — never throws. Returns a"," ",e.jsx(w,{children:"[error, result]"})," tuple: on success, ",e.jsx(w,{children:"error"})," is"," ",e.jsx(w,{children:"null"}),"; on failure, ",e.jsx(w,{children:"result"})," is ",e.jsx(w,{children:"null"}),". Eliminates scattered ",e.jsx(w,{children:"try/catch"})," blocks."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:b.m700,children:"Demo"}),e.jsx(M,{style:{marginBottom:"1.2rem"},children:e.jsxs("label",{style:{fontSize:"1.4rem",display:"flex",alignItems:"center",gap:"0.8rem",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:s,onChange:a=>t(a.target.checked),style:{width:"1.6rem",height:"1.6rem",cursor:"pointer"}}),e.jsx("span",{style:{color:s?u.m600:o.m600},children:s?"Will throw an error":"Will resolve successfully"})]})}),e.jsx(R,{$bg:b.fill.m500,onClick:$,disabled:l,children:l?"Calling safeAsync fn…":"Call safeAsync(fetchData)"}),r!==null&&e.jsxs(Q,{children:[e.jsxs(D,{$bg:r.err?u.m50:b.m50,$color:r.err?u.m700:b.m700,$border:r.err?u.m300:b.m300,children:["error → ",(m=r.err)!=null?m:"null"]}),e.jsxs(D,{$bg:r.data?b.m50:o.m50,$color:r.data?b.m700:o.m400,$border:r.data?b.m300:o.m200,children:["result → ",r.data?JSON.stringify(r.data):"null"]})]})]}),e.jsxs("div",{children:[e.jsx(g,{$color:b.m700,children:"Usage"}),e.jsx(v,{children:`import safeAsync from 'meticulous-ui/utils/safeAsync';

const safeGetUser = safeAsync(fetchUser);

const [err, user] = await safeGetUser(userId);
if (err) {
  showError(err.message);
  return;
}
renderProfile(user);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:b.m700,children:"Source"}),e.jsx(v,{children:`const safeAsync = (fn) => async (...args) => {
  try {
    const result = await fn(...args);
    return [null, result];
  } catch (err) {
    return [err, null];
  }
};`})]})]})]})})})},_e=()=>{const[s,t]=h.useState(null),[r,d]=h.useState(!1),l=h.useRef(null),x=()=>{t("running"),d(!0);const a=N(3e3).then(()=>"Loaded successfully!"),i=Ce(a);l.current=i,i.promise.then(n=>{t("resolved: "+n),d(!1)}).catch(n=>{n!=null&&n.canceled?t("canceled"):t("error: "+n.message),d(!1)})},j=()=>{var a;(a=l.current)==null||a.cancel()},m=s?s==="running"?{bg:k.m50,color:k.m800,border:k.m300}:s==="canceled"?{bg:u.m50,color:u.m700,border:u.m300}:s.startsWith("resolved")?{bg:c.m50,color:c.m800,border:c.m400}:{bg:o.m50,color:o.m600,border:o.m200}:{};return e.jsx(U,{$bg:k.m50,children:e.jsx(q,{children:e.jsxs(A,{$accent:k.m500,children:[e.jsxs(E,{$bg:C,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(_,{$color:k.m900,$bg:k.m100,children:"cancelablePromise"}),e.jsx(I,{children:"(promise) → { promise, cancel }"})]}),e.jsxs(L,{children:["Wraps a promise with a cancellation flag. Calling ",e.jsx(w,{children:"cancel()"})," causes the wrapper promise to reject with ",e.jsx(w,{children:"{ canceled: true }"})," instead of resolving. Useful for aborting in-flight requests on component unmount."]})]}),e.jsxs(z,{children:[e.jsxs("div",{children:[e.jsx(g,{$color:k.m700,children:"Demo — 3s task, cancel it mid-flight"}),e.jsxs(M,{children:[e.jsx(R,{$bg:k.fill.m600,onClick:x,disabled:r,children:"Start 3s task"}),e.jsx(R,{$bg:u.fill.m500,onClick:j,disabled:!r,children:"Cancel"})]}),s&&e.jsx(Q,{children:e.jsx(D,{$bg:m.bg,$color:m.color,$border:m.border,children:s})})]}),e.jsxs("div",{children:[e.jsx(g,{$color:k.m700,children:"Usage"}),e.jsx(v,{children:`import cancelablePromise from 'meticulous-ui/utils/cancelablePromise';

useEffect(() => {
  const { promise, cancel } = cancelablePromise(fetchData(id));

  promise
    .then(setData)
    .catch((err) => { if (!err.canceled) setError(err); });

  return cancel; // cancel on unmount
}, [id]);`})]}),e.jsxs("div",{children:[e.jsx(g,{$color:k.m700,children:"Source"}),e.jsx(v,{children:`const cancelablePromise = (promise) => {
  let canceled = false;
  const wrapper = new Promise((resolve, reject) => {
    promise.then(
      (value) => (canceled ? reject({ canceled: true }) : resolve(value)),
      (err)   => (canceled ? reject({ canceled: true }) : reject(err))
    );
  });
  return { promise: wrapper, cancel: () => { canceled = true; } };
};`})]})]})]})})})},ze={title:"Utilities/API Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},W=()=>e.jsx(De,{});W.storyName="retry";const B=()=>e.jsx(Ne,{});B.storyName="sleep";const F=()=>e.jsx(Ue,{});F.storyName="withTimeout";const G=()=>e.jsx(qe,{});G.storyName="parallel";const O=()=>e.jsx(Ae,{});O.storyName="sequential";const H=()=>e.jsx(Ee,{});H.storyName="safeAsync";const J=()=>e.jsx(_e,{});J.storyName="cancelablePromise";W.__docgenInfo={description:"",methods:[],displayName:"Retry"};B.__docgenInfo={description:"",methods:[],displayName:"Sleep"};F.__docgenInfo={description:"",methods:[],displayName:"WithTimeout"};G.__docgenInfo={description:"",methods:[],displayName:"Parallel"};O.__docgenInfo={description:"",methods:[],displayName:"Sequential"};H.__docgenInfo={description:"",methods:[],displayName:"SafeAsync"};J.__docgenInfo={description:"",methods:[],displayName:"CancelablePromise"};var ee,se,re;W.parameters={...W.parameters,docs:{...(ee=W.parameters)==null?void 0:ee.docs,source:{originalSource:"() => <RetryPage />",...(re=(se=W.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var te,ne,oe;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:"() => <SleepPage />",...(oe=(ne=B.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var le,ae,ie;F.parameters={...F.parameters,docs:{...(le=F.parameters)==null?void 0:le.docs,source:{originalSource:"() => <WithTimeoutPage />",...(ie=(ae=F.parameters)==null?void 0:ae.docs)==null?void 0:ie.source}}};var ce,de,me;G.parameters={...G.parameters,docs:{...(ce=G.parameters)==null?void 0:ce.docs,source:{originalSource:"() => <ParallelPage />",...(me=(de=G.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var ue,he,xe;O.parameters={...O.parameters,docs:{...(ue=O.parameters)==null?void 0:ue.docs,source:{originalSource:"() => <SequentialPage />",...(xe=(he=O.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var ge,pe,je;H.parameters={...H.parameters,docs:{...(ge=H.parameters)==null?void 0:ge.docs,source:{originalSource:"() => <SafeAsyncPage />",...(je=(pe=H.parameters)==null?void 0:pe.docs)==null?void 0:je.source}}};var fe,be,$e;J.parameters={...J.parameters,docs:{...(fe=J.parameters)==null?void 0:fe.docs,source:{originalSource:"() => <CancelablePromisePage />",...($e=(be=J.parameters)==null?void 0:be.docs)==null?void 0:$e.source}}};const Me=["Retry","Sleep","WithTimeout","Parallel","Sequential","SafeAsync","CancelablePromise"];export{J as CancelablePromise,G as Parallel,W as Retry,H as SafeAsync,O as Sequential,B as Sleep,F as WithTimeout,Me as __namedExportsOrder,ze as default};
