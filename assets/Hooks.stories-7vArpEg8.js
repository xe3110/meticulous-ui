import{r as i,g as D,s as m,b as d,w as _s,j as e,z as k,i as u,t as h,a as I,h as V,f as O,m as x,e as R,l as P,c as T,x as z,n as _,o as F,k as E,p as N,d as M,v as L}from"./iframe-8L9OTVvQ.js";import{u as Fs,a as Ws,b as Vs,c as Qs,d as As,e as qs,f as Bs}from"./useInterval-Bx7FVMds.js";import{u as Hs}from"./useControlledState-Z9cU-m4-.js";import{u as fe}from"./useDisclosure-DKkNi6rw.js";import"./preload-helper-Dp1pzeXC.js";const Ys=s=>{const r=i.useRef(void 0);return i.useEffect(()=>{r.current=s}),r.current},Js=(s,r)=>{const[n,o]=i.useState(s);return i.useEffect(()=>{const l=setTimeout(()=>o(s),r);return()=>clearTimeout(l)},[s,r]),n},Ks=(s,r)=>{const[n,o]=i.useState(s),l=i.useRef(Date.now());return i.useEffect(()=>{const U=r-(Date.now()-l.current),C=setTimeout(()=>{o(s),l.current=Date.now()},Math.max(0,U));return()=>clearTimeout(C)},[s,r]),n},Gs=()=>{const s=i.useRef(!1);return i.useEffect(()=>(s.current=!0,()=>{s.current=!1}),[]),s},Xs=(s,r,n=window)=>{const o=i.useRef(r);i.useEffect(()=>{o.current=r},[r]),i.useEffect(()=>{const l=n&&"current"in n?n.current:n;if(!(l!=null&&l.addEventListener))return;const U=C=>o.current(C);return l.addEventListener(s,U),()=>l.removeEventListener(s,U)},[s,n])},Zs=(s,r={})=>{const[n,o]=i.useState(null);return i.useEffect(()=>{const l=s.current;if(!l)return;const U=new IntersectionObserver(([C])=>o(C),r);return U.observe(l),()=>U.disconnect()},[s,r.threshold,r.root,r.rootMargin]),n},Se=s=>{const[r,n]=i.useState(()=>window.matchMedia(s).matches);return i.useEffect(()=>{const o=window.matchMedia(s),l=U=>n(U.matches);return o.addEventListener("change",l),()=>o.removeEventListener("change",l)},[s]),r},er=(s,r)=>{const[n,o]=i.useState(()=>{try{const C=sessionStorage.getItem(s);return C!==null?JSON.parse(C):r}catch(C){return r}});return[n,C=>{const me=typeof C=="function"?C(n):C;o(me);try{sessionStorage.setItem(s,JSON.stringify(me))}catch(pe){}},()=>{o(r);try{sessionStorage.removeItem(s)}catch(C){}}]},sr=(s,r)=>{i.useEffect(()=>{const n=o=>{s.current&&!s.current.contains(o.target)&&r(o)};return document.addEventListener("mousedown",n),document.addEventListener("touchstart",n),()=>{document.removeEventListener("mousedown",n),document.removeEventListener("touchstart",n)}},[s,r])},rr=s=>{const r=i.useRef(s);i.useEffect(()=>{r.current=s},[s]),i.useEffect(()=>()=>r.current(),[])},nr=()=>{const s=i.useRef(!0);return i.useEffect(()=>{s.current=!1},[]),s.current},tr="a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]",Ue=s=>[...s.querySelectorAll(tr)].filter(r=>r.tabIndex>=0&&r.getClientRects().length>0),or=(s,r=!0,{initialFocusRef:n,restoreFocus:o=!0}={})=>{i.useEffect(()=>{var pe,be;const l=s.current;if(!r||!l)return;const U=document.activeElement,C=!l.hasAttribute("tabindex");C&&l.setAttribute("tabindex","-1"),l.contains(U)||((be=(pe=n==null?void 0:n.current)!=null?pe:Ue(l)[0])!=null?be:l).focus();const me=Q=>{if(Q.key!=="Tab")return;const xe=Ue(l),{activeElement:ge}=document;if(!xe.length){Q.preventDefault(),l.focus();return}const ve=xe[0],$e=xe[xe.length-1],ye=!l.contains(ge);Q.shiftKey&&(ye||ge===ve||ge===l)?(Q.preventDefault(),$e.focus()):!Q.shiftKey&&(ye||ge===$e)&&(Q.preventDefault(),ve.focus())};return document.addEventListener("keydown",me),()=>{var Q;document.removeEventListener("keydown",me),C&&l.removeAttribute("tabindex"),o&&((Q=U==null?void 0:U.focus)==null||Q.call(U))}},[s,r,n,o])};let je=0,zs=null;const cr=()=>{if(je+=1,je>1)return;const{body:s,documentElement:r}=document,n=window.innerWidth-r.clientWidth;if(zs={overflow:s.style.overflow,paddingRight:s.style.paddingRight},n>0){const o=parseFloat(getComputedStyle(s).paddingRight)||0;s.style.paddingRight=`${o+n}px`}s.style.overflow="hidden"},ir=()=>{je-=1,je===0&&Object.assign(document.body.style,zs)},lr=(s=!0)=>{i.useEffect(()=>{if(s)return cr(),ir},[s])},j=D.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:s})=>s};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,p=D.div`
  width: 100%;
  max-width: 760px;
`,f=D.div`
  background: ${m};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:s})=>s};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,b=D.div`
  background: ${({$bg:s})=>s};
  border-bottom: 2px solid ${({$border:s})=>s};
  padding: 2.8rem 3.2rem;
`,v=D.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:s})=>s};
  background: ${({$bg:s})=>s};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,$=D.code`
  font-size: 1.3rem;
  color: ${d.m400};
  margin-left: 1.2rem;
`,y=D.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${d.m600};
`,S=D.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,t=D.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:s})=>s};
  margin: 0 0 1.2rem;
`,c=D.code`
  background: ${d.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${d.m800};
`,a=D.pre`
  background: ${d.fill.m900};
  color: ${d.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,w=D.div`
  background: ${({$bg:s})=>s};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,g=D.button`
  padding: 0.7rem 1.6rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  font-weight: 600;
  background: ${({$bg:s})=>s};
  color: ${_s};
`,W=D.span`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 1.2rem;
  font-weight: 700;
  background: ${({$bg:s})=>s};
  color: ${({$color:s})=>s};
`,he=D.input`
  padding: 0.6rem 1.2rem;
  border: 2px solid ${({$border:s})=>s};
  border-radius: 6px;
  font-size: 1.3rem;
  outline: none;
  width: 220px;
`,dr=()=>{const[s,r]=i.useState(0),n=Ys(s);return e.jsxs(w,{$bg:k.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(g,{$bg:k.fill.m600,onClick:()=>r(o=>o-1),children:"−"}),e.jsx("span",{style:{fontSize:"1.6rem",fontWeight:700,color:k.m800,minWidth:32,textAlign:"center"},children:s}),e.jsx(g,{$bg:k.fill.m600,onClick:()=>r(o=>o+1),children:"+"})]}),e.jsxs("p",{style:{margin:0,fontSize:"1.3rem",color:d.m500},children:["current: ",e.jsx("strong",{children:s}),"  |  previous:"," ",e.jsx("strong",{children:n!=null?n:"undefined"})]})]})},ar=()=>e.jsx(j,{$bg:k.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:k.m500,children:[e.jsxs(b,{$bg:m,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:k.m900,$bg:k.m100,children:"usePrevious"}),e.jsx($,{children:"(value: T) → T | undefined"})]}),e.jsxs(y,{children:["Returns the value from the previous render. On the first render it returns"," ",e.jsx(c,{children:"undefined"}),". Useful for comparing current and previous props or state to trigger side effects only when something changes."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:k.m700,children:"Demo"}),e.jsx(dr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:k.m700,children:"Usage"}),e.jsx(a,{children:`import usePrevious from 'meticulous-ui/hooks/usePrevious';

function Counter() {
  const [count, setCount] = useState(0);
  const prev = usePrevious(count);
  // prev holds the value from the last render
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:k.m700,children:"Source"}),e.jsx(a,{children:`const usePrevious = (value) => {
  const ref = useRef(undefined);
  useEffect(() => { ref.current = value; });
  return ref.current;
};`})]})]})]})})}),ur=()=>{const[s,r]=i.useState(""),n=Js(s,500);return e.jsxs(w,{$bg:u.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(he,{$border:u.m300,value:s,onChange:o=>r(o.target.value),placeholder:"Type here…"}),e.jsxs("p",{style:{margin:0,fontSize:"1.3rem",color:d.m500},children:["raw: ",e.jsx("strong",{children:s||"—"}),"  |  debounced (500ms):"," ",e.jsx("strong",{style:{color:u.m700},children:n||"—"})]})]})},mr=()=>e.jsx(j,{$bg:u.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:u.m500,children:[e.jsxs(b,{$bg:m,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:u.m900,$bg:u.m100,children:"useDebounce"}),e.jsx($,{children:"(value: T, delay: number) → T"})]}),e.jsxs(y,{children:["Returns a debounced copy of ",e.jsx(c,{children:"value"})," that only updates after"," ",e.jsx(c,{children:"delay"})," ms of inactivity. Ideal for search inputs, autocomplete, or any value that drives an expensive side effect."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:u.m700,children:"Demo"}),e.jsx(ur,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:u.m700,children:"Usage"}),e.jsx(a,{children:`import useDebounce from 'meticulous-ui/hooks/useDebounce';

function Search() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (debouncedQuery) fetchResults(debouncedQuery);
  }, [debouncedQuery]);
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:u.m700,children:"Source"}),e.jsx(a,{children:`const useDebounce = (value, delay) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
};`})]})]})]})})}),hr=()=>{const[s,r]=i.useState(0),n=Ks(s,500);return e.jsxs(w,{$bg:h.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(he,{$border:h.m300,type:"range",min:0,max:100,value:s,onChange:o=>r(Number(o.target.value)),style:{width:220,padding:0,border:"none"}}),e.jsxs("p",{style:{margin:0,fontSize:"1.3rem",color:d.m500},children:["raw: ",e.jsx("strong",{children:s}),"  |  throttled (500ms):"," ",e.jsx("strong",{style:{color:h.m700},children:n})]})]})},xr=()=>e.jsx(j,{$bg:h.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:h.m500,children:[e.jsxs(b,{$bg:m,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:h.m900,$bg:h.m100,children:"useThrottle"}),e.jsx($,{children:"(value: T, delay: number) → T"})]}),e.jsxs(y,{children:["Returns a throttled copy of ",e.jsx(c,{children:"value"})," that updates at most once every"," ",e.jsx(c,{children:"delay"})," ms. Useful for scroll position, mouse coordinates, or any rapidly changing value that should not drive updates at full speed."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:h.m700,children:"Demo"}),e.jsx(hr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:h.m700,children:"Usage"}),e.jsx(a,{children:`import useThrottle from 'meticulous-ui/hooks/useThrottle';

function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);
  const throttledY = useThrottle(scrollY, 200);

  useEventListener('scroll', () => setScrollY(window.scrollY));
  // throttledY updates at most every 200 ms
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:h.m700,children:"Source"}),e.jsx(a,{children:`const useThrottle = (value, delay) => {
  const [throttled, setThrottled] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const remaining = delay - (Date.now() - lastRan.current);
    const id = setTimeout(() => {
      setThrottled(value);
      lastRan.current = Date.now();
    }, Math.max(0, remaining));
    return () => clearTimeout(id);
  }, [value, delay]);

  return throttled;
};`})]})]})]})})}),gr=({onLog:s})=>{const r=Gs();return i.useEffect(()=>{const n=setTimeout(()=>{r.current?s("async callback ran — component still mounted ✓"):s("async callback ran — component already unmounted ✗")},800);return()=>clearTimeout(n)},[]),e.jsx(W,{$bg:I.m100,$color:I.m800,children:"Child mounted"})},jr=()=>{const[s,r]=i.useState(!0),[n,o]=i.useState("");return e.jsxs(w,{$bg:I.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsxs(g,{$bg:I.fill.m600,onClick:()=>{r(l=>!l),o("")},children:[s?"Unmount":"Mount"," child"]}),s&&e.jsx(gr,{onLog:o})]}),n&&e.jsx("p",{style:{margin:0,fontSize:"1.25rem",color:I.m700},children:n})]})},pr=()=>e.jsx(j,{$bg:I.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:I.m500,children:[e.jsxs(b,{$bg:m,$border:I.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:I.m900,$bg:I.m100,children:"useIsMounted"}),e.jsx($,{children:"() → MutableRefObject<boolean>"})]}),e.jsxs(y,{children:["Returns a ref whose ",e.jsx(c,{children:".current"})," is ",e.jsx(c,{children:"true"})," while the component is mounted and ",e.jsx(c,{children:"false"})," after it unmounts. Use it to guard async callbacks against state updates on unmounted components."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:I.m700,children:"Demo"}),e.jsx(jr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:I.m700,children:"Usage"}),e.jsx(a,{children:`import useIsMounted from 'meticulous-ui/hooks/useIsMounted';

function Profile({ id }) {
  const isMounted = useIsMounted();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser(id).then((data) => {
      if (isMounted.current) setUser(data);
    });
  }, [id]);
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:I.m700,children:"Source"}),e.jsx(a,{children:`const useIsMounted = () => {
  const isMounted = useRef(false);
  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);
  return isMounted;
};`})]})]})]})})}),fr=()=>{const[s,r]=i.useState("—");return Xs("keydown",n=>r(n.key)),e.jsx(w,{$bg:V.m50,children:e.jsxs("p",{style:{margin:0,fontSize:"1.35rem",color:d.m500},children:["Press any key → last key: ",e.jsx("strong",{style:{color:V.m700},children:s})]})})},br=()=>e.jsx(j,{$bg:V.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:V.m500,children:[e.jsxs(b,{$bg:m,$border:V.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:V.m900,$bg:V.m100,children:"useEventListener"}),e.jsx($,{children:"(event: string, handler: Function, target?: EventTarget) → void"})]}),e.jsxs(y,{children:["Attaches an event listener to ",e.jsx(c,{children:"target"})," (defaults to ",e.jsx(c,{children:"window"}),"), keeping the handler ref stable so the listener is never re-added unnecessarily. Cleans up automatically on unmount. Accepts a React ref as ",e.jsx(c,{children:"target"}),"."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:V.m700,children:"Demo"}),e.jsx(fr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:V.m700,children:"Usage"}),e.jsx(a,{children:`import useEventListener from 'meticulous-ui/hooks/useEventListener';

// Listen on window (default)
useEventListener('resize', () => console.log(window.innerWidth));

// Listen on a specific element
const btnRef = useRef(null);
useEventListener('click', handleClick, btnRef);`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:V.m700,children:"Source"}),e.jsx(a,{children:`const useEventListener = (event, handler, target = window) => {
  const savedHandler = useRef(handler);
  useEffect(() => { savedHandler.current = handler; }, [handler]);
  useEffect(() => {
    const el = target && 'current' in target ? target.current : target;
    if (!el?.addEventListener) return;
    const listener = (e) => savedHandler.current(e);
    el.addEventListener(event, listener);
    return () => el.removeEventListener(event, listener);
  }, [event, target]);
};`})]})]})]})})}),vr=()=>{var o;const s=i.useRef(null),r=Zs(s,{threshold:.5}),n=(o=r==null?void 0:r.isIntersecting)!=null?o:!1;return e.jsxs("div",{style:{background:O.m50,borderRadius:10,padding:"2rem 2.4rem"},children:[e.jsxs("p",{style:{fontSize:"1.25rem",color:d.m500,margin:"0 0 1.6rem"},children:["Scroll the box into view: ",e.jsx(W,{$bg:n?O.m200:d.m100,$color:n?O.m900:d.m500,children:n?"visible ✓":"not visible"})]}),e.jsxs("div",{style:{height:120,overflowY:"scroll",border:`2px solid ${O.m200}`,borderRadius:8},children:[e.jsx("div",{style:{height:200}}),e.jsx("div",{ref:s,style:{height:60,background:O.m300,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:O.m900},children:"Target element"}),e.jsx("div",{style:{height:200}})]})]})},$r=()=>e.jsx(j,{$bg:O.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:O.m700,children:[e.jsxs(b,{$bg:m,$border:O.m200,children:[e.jsxs("div",{children:[e.jsx(v,{$color:O.m900,$bg:O.m200,children:"useIntersectionObserver"}),e.jsx($,{children:"(ref: RefObject, options?: IntersectionObserverInit) → IntersectionObserverEntry | null"})]}),e.jsxs(y,{children:["Observes a DOM element with the ",e.jsx(c,{children:"IntersectionObserver"})," API and returns the latest ",e.jsx(c,{children:"IntersectionObserverEntry"}),". Use ",e.jsx(c,{children:"entry.isIntersecting"})," for lazy loading, infinite scroll, or scroll-triggered animations."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:O.m800,children:"Demo"}),e.jsx(vr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:O.m800,children:"Usage"}),e.jsx(a,{children:`import useIntersectionObserver from 'meticulous-ui/hooks/useIntersectionObserver';

function LazyImage({ src }) {
  const ref = useRef(null);
  const entry = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <div ref={ref}>
      {entry?.isIntersecting && <img src={src} />}
    </div>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:O.m800,children:"Source"}),e.jsx(a,{children:`const useIntersectionObserver = (ref, options = {}) => {
  const [entry, setEntry] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setEntry(e), options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options.threshold, options.root, options.rootMargin]);
  return entry;
};`})]})]})]})})}),yr=()=>{const s=Se("(min-width: 600px)"),r=Se("(prefers-color-scheme: dark)");return e.jsxs(w,{$bg:x.m50,style:{flexDirection:"column",alignItems:"flex-start",gap:"0.8rem"},children:[e.jsxs("p",{style:{margin:0,fontSize:"1.3rem",color:d.m600},children:[e.jsx(c,{children:"(min-width: 600px)"})," →"," ",e.jsx(W,{$bg:s?x.m100:d.m100,$color:s?x.m800:d.m500,children:s?"true":"false"})]}),e.jsxs("p",{style:{margin:0,fontSize:"1.3rem",color:d.m600},children:[e.jsx(c,{children:"(prefers-color-scheme: dark)"})," →"," ",e.jsx(W,{$bg:r?x.m100:d.m100,$color:r?x.m800:d.m500,children:r?"true":"false"})]})]})},Sr=()=>e.jsx(j,{$bg:x.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:x.m500,children:[e.jsxs(b,{$bg:m,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:x.m900,$bg:x.m100,children:"useMediaQuery"}),e.jsx($,{children:"(query: string) → boolean"})]}),e.jsx(y,{children:"Returns whether a CSS media query currently matches and re-renders when the match changes. Useful for responsive logic that must live in JavaScript rather than CSS."})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:x.m700,children:"Demo"}),e.jsx(yr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:x.m700,children:"Usage"}),e.jsx(a,{children:`import useMediaQuery from 'meticulous-ui/hooks/useMediaQuery';

function Layout() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return isMobile ? <MobileNav /> : <DesktopNav />;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:x.m700,children:"Source"}),e.jsx(a,{children:`const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);
  return matches;
};`})]})]})]})})}),Ur=()=>{const[s,r,n]=Fs("demo-name","");return e.jsxs(w,{$bg:R.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(he,{$border:R.m300,value:s,onChange:o=>r(o.target.value),placeholder:"Enter a name…"}),e.jsx(g,{$bg:R.fill.m600,onClick:()=>n(),children:"Clear"})]}),e.jsxs("p",{style:{margin:0,fontSize:"1.25rem",color:d.m500},children:["Stored value: ",e.jsx("strong",{style:{color:R.m700},children:s||"(empty)"})," — refresh the page; the value persists."]})]})},kr=()=>e.jsx(j,{$bg:R.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:R.m500,children:[e.jsxs(b,{$bg:m,$border:R.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:R.m900,$bg:R.m100,children:"useLocalStorage"}),e.jsx($,{children:"(key: string, initialValue: T) → [T, setter, remover]"})]}),e.jsxs(y,{children:["Like ",e.jsx(c,{children:"useState"})," but backed by ",e.jsx(c,{children:"localStorage"}),". Returns"," ",e.jsx(c,{children:"[value, setValue, remove]"}),". The value is parsed from storage on mount and serialised on every write. Accepts a functional updater the same way"," ",e.jsx(c,{children:"useState"})," does."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:R.m700,children:"Demo"}),e.jsx(Ur,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:R.m700,children:"Usage"}),e.jsx(a,{children:`import useLocalStorage from 'meticulous-ui/hooks/useLocalStorage';

function Settings() {
  const [theme, setTheme, resetTheme] = useLocalStorage('theme', 'light');
  return (
    <>
      <p>Theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={resetTheme}>Reset</button>
    </>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:R.m700,children:"Source"}),e.jsx(a,{children:`const useLocalStorage = (key, initialValue) => {
  const [stored, setStored] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });

  const setValue = (value) => {
    const next = typeof value === 'function' ? value(stored) : value;
    setStored(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };

  const remove = () => {
    setStored(initialValue);
    try { localStorage.removeItem(key); } catch {}
  };

  return [stored, setValue, remove];
};`})]})]})]})})}),wr=()=>{const[s,r,n]=er("demo-token","");return e.jsxs(w,{$bg:P.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(he,{$border:P.m300,value:s,onChange:o=>r(o.target.value),placeholder:"Enter a token…"}),e.jsx(g,{$bg:P.fill.m600,onClick:()=>n(),children:"Clear"})]}),e.jsxs("p",{style:{margin:0,fontSize:"1.25rem",color:d.m500},children:["Session value: ",e.jsx("strong",{style:{color:P.m700},children:s||"(empty)"})," — value is cleared when the tab closes."]})]})},Cr=()=>e.jsx(j,{$bg:P.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:P.m500,children:[e.jsxs(b,{$bg:m,$border:P.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:P.m900,$bg:P.m100,children:"useSessionStorage"}),e.jsx($,{children:"(key: string, initialValue: T) → [T, setter, remover]"})]}),e.jsxs(y,{children:["Identical API to ",e.jsx(c,{children:"useLocalStorage"})," but uses ",e.jsx(c,{children:"sessionStorage"}),". The stored value is scoped to the current tab session and is cleared when the tab closes."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:P.m700,children:"Demo"}),e.jsx(wr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:P.m700,children:"Usage"}),e.jsx(a,{children:`import useSessionStorage from 'meticulous-ui/hooks/useSessionStorage';

function Wizard() {
  const [step, setStep] = useSessionStorage('wizard-step', 1);
  return <Step number={step} onNext={() => setStep((s) => s + 1)} />;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:P.m700,children:"Source"}),e.jsx(a,{children:`const useSessionStorage = (key, initialValue) => {
  // Same as useLocalStorage but uses sessionStorage
  const [stored, setStored] = useState(() => {
    try {
      const item = sessionStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
  // setValue / remove mirror useLocalStorage
  ...
};`})]})]})]})})}),Tr=()=>{const[s,r]=i.useState(!1),n=i.useRef(null);return sr(n,()=>r(!1)),e.jsxs(w,{$bg:T.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(g,{$bg:T.fill.m500,onClick:()=>r(!0),children:"Open dropdown"}),s&&e.jsx("div",{ref:n,style:{background:m,border:`2px solid ${T.m200}`,borderRadius:8,padding:"1.2rem 2rem",fontSize:"1.3rem",color:T.m800,boxShadow:"0 4px 16px rgba(0,0,0,0.1)"},children:"Click outside to close me"})]})},Ir=()=>e.jsx(j,{$bg:T.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:T.m500,children:[e.jsxs(b,{$bg:m,$border:T.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:T.m900,$bg:T.m100,children:"useOutsideClick"}),e.jsx($,{children:"(ref: RefObject, callback: (event) → void) → void"})]}),e.jsxs(y,{children:["Fires ",e.jsx(c,{children:"callback"})," whenever a ",e.jsx(c,{children:"mousedown"})," or ",e.jsx(c,{children:"touchstart"})," ","event occurs outside the element referenced by ",e.jsx(c,{children:"ref"}),". Useful for closing dropdowns, modals, and popovers."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:T.m700,children:"Demo"}),e.jsx(Tr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:T.m700,children:"Usage"}),e.jsx(a,{children:`import useOutsideClick from 'meticulous-ui/hooks/useOutsideClick';

function Dropdown({ onClose }) {
  const ref = useRef(null);
  useOutsideClick(ref, onClose);
  return <div ref={ref}>…</div>;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:T.m700,children:"Source"}),e.jsx(a,{children:`const useOutsideClick = (ref, callback) => {
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) callback(e);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [ref, callback]);
};`})]})]})]})})}),Dr=()=>{const{width:s,height:r}=Ws();return e.jsx(w,{$bg:z.m50,children:e.jsxs("p",{style:{margin:0,fontSize:"1.35rem",color:d.m500},children:["width: ",e.jsxs("strong",{style:{color:z.m700},children:[s,"px"]}),"  |  height:"," ",e.jsxs("strong",{style:{color:z.m700},children:[r,"px"]})," — resize the window to see updates"]})})},Or=()=>e.jsx(j,{$bg:z.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:z.m500,children:[e.jsxs(b,{$bg:m,$border:z.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:z.m900,$bg:z.m100,children:"useWindowSize"}),e.jsxs($,{children:["() → ","{ width: number, height: number }"]})]}),e.jsx(y,{children:"Returns the current viewport dimensions and re-renders on every window resize. Useful for calculations that depend on the viewport size and cannot be done purely in CSS."})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:z.m700,children:"Demo"}),e.jsx(Dr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:z.m700,children:"Usage"}),e.jsx(a,{children:`import useWindowSize from 'meticulous-ui/hooks/useWindowSize';

function Canvas() {
  const { width, height } = useWindowSize();
  return <canvas width={width} height={height} />;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:z.m700,children:"Source"}),e.jsx(a,{children:`const useWindowSize = () => {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return size;
};`})]})]})]})})}),Er=()=>{const s=Vs();return e.jsxs(w,{$bg:_.m50,children:[e.jsx(W,{$bg:s?_.m200:T.m100,$color:s?_.m900:T.m800,style:{fontSize:"1.4rem",padding:"0.6rem 1.4rem"},children:s?"● Online":"○ Offline"}),e.jsx("p",{style:{margin:0,fontSize:"1.2rem",color:d.m400},children:"Toggle your network connection to see the status change."})]})},Lr=()=>e.jsx(j,{$bg:_.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:_.m700,children:[e.jsxs(b,{$bg:m,$border:_.m200,children:[e.jsxs("div",{children:[e.jsx(v,{$color:_.m900,$bg:_.m200,children:"useOnlineStatus"}),e.jsx($,{children:"() → boolean"})]}),e.jsxs(y,{children:["Returns ",e.jsx(c,{children:"true"})," when the browser has network connectivity and updates in real time as the connection drops or is restored. Relies on the browser's ",e.jsx(c,{children:"online"})," ","and ",e.jsx(c,{children:"offline"})," window events."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:_.m800,children:"Demo"}),e.jsx(Er,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:_.m800,children:"Usage"}),e.jsx(a,{children:`import useOnlineStatus from 'meticulous-ui/hooks/useOnlineStatus';

function App() {
  const isOnline = useOnlineStatus();
  return isOnline ? <AppContent /> : <OfflineBanner />;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:_.m800,children:"Source"}),e.jsx(a,{children:`const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return isOnline;
};`})]})]})]})})}),Rr=()=>{const[s,r]=Qs();return e.jsxs(w,{$bg:F.m50,children:[e.jsx(g,{$bg:s?F.fill.m700:F.fill.m500,onClick:()=>r("meticulous-ui rocks!"),children:s?"Copied ✓":"Copy text"}),e.jsxs("p",{style:{margin:0,fontSize:"1.25rem",color:d.m500},children:["Copies ",e.jsx(c,{children:'"meticulous-ui rocks!"'})," to your clipboard. Badge resets after 2 s."]})]})},Pr=()=>e.jsx(j,{$bg:F.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:F.m600,children:[e.jsxs(b,{$bg:m,$border:F.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:F.m900,$bg:F.m100,children:"useCopyToClipboard"}),e.jsx($,{children:"() → [copied: boolean, copy: (text: string) → Promise<void>]"})]}),e.jsxs(y,{children:["Returns ",e.jsx(c,{children:"[copied, copy]"}),". Call ",e.jsx(c,{children:"copy(text)"})," to write to the clipboard via the Clipboard API. ",e.jsx(c,{children:"copied"})," is ",e.jsx(c,{children:"true"})," for 2 seconds after a successful copy, then resets automatically."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:F.m700,children:"Demo"}),e.jsx(Rr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:F.m700,children:"Usage"}),e.jsx(a,{children:`import useCopyToClipboard from 'meticulous-ui/hooks/useCopyToClipboard';

function CopyButton({ text }) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <button onClick={() => copy(text)}>
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:F.m700,children:"Source"}),e.jsx(a,{children:`const useCopyToClipboard = () => {
  const [copied, setCopied] = useState(false);
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };
  return [copied, copy];
};`})]})]})]})})}),Nr=()=>{const[s,r]=As(!1);return e.jsxs(w,{$bg:E.m50,style:{gap:"1.2rem"},children:[e.jsx(g,{$bg:s?E.fill.m700:d.fill.m400,onClick:()=>r(),children:"Toggle"}),e.jsx(g,{$bg:E.fill.m500,onClick:()=>r(!0),children:"Force ON"}),e.jsx(g,{$bg:T.fill.m400,onClick:()=>r(!1),children:"Force OFF"}),e.jsx(W,{$bg:s?E.m100:d.m100,$color:s?E.m800:d.m500,children:s?"ON":"OFF"})]})},Mr=()=>e.jsx(j,{$bg:E.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:E.m600,children:[e.jsxs(b,{$bg:m,$border:E.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:E.m900,$bg:E.m100,children:"useToggle"}),e.jsx($,{children:"(initial?: boolean) → [value: boolean, toggle: (next?: boolean) → void]"})]}),e.jsxs(y,{children:["Boolean state with a stable ",e.jsx(c,{children:"toggle"})," function. Call ",e.jsx(c,{children:"toggle()"})," to flip, or ",e.jsx(c,{children:"toggle(true/false)"})," to set an explicit value. The toggle function is memoised and never changes reference."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:E.m700,children:"Demo"}),e.jsx(Nr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:E.m700,children:"Usage"}),e.jsx(a,{children:`import useToggle from 'meticulous-ui/hooks/useToggle';

function Modal() {
  const [open, toggleOpen] = useToggle(false);
  return (
    <>
      <button onClick={() => toggleOpen()}>Open</button>
      {open && <ModalContent onClose={() => toggleOpen(false)} />}
    </>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:E.m700,children:"Source"}),e.jsx(a,{children:`const useToggle = (initial = false) => {
  const [value, setValue] = useState(initial);
  const toggle = useCallback((next) => {
    setValue((v) => (typeof next === 'boolean' ? next : !v));
  }, []);
  return [value, toggle];
};`})]})]})]})})}),zr=()=>{const[s,r]=i.useState("Waiting…"),[n,o]=i.useState(0);qs(()=>r("Fired after 2 s ✓"),n===0?null:2e3);const l=()=>{r("Waiting…"),o(U=>U+1)};return e.jsxs(w,{$bg:N.m50,children:[e.jsx(g,{$bg:N.fill.m600,onClick:l,children:"Start 2 s timeout"}),e.jsx(W,{$bg:N.m100,$color:N.m800,children:s})]})},_r=()=>e.jsx(j,{$bg:N.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:N.m500,children:[e.jsxs(b,{$bg:m,$border:N.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:N.m900,$bg:N.m100,children:"useTimeout"}),e.jsx($,{children:"(callback: () → void, delay: number | null) → void"})]}),e.jsxs(y,{children:["Runs ",e.jsx(c,{children:"callback"})," once after ",e.jsx(c,{children:"delay"})," ms and cleans up on unmount. Pass ",e.jsx(c,{children:"null"})," as ",e.jsx(c,{children:"delay"})," to pause the timer. The callback ref is always kept current so stale-closure bugs are avoided."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:N.m700,children:"Demo"}),e.jsx(zr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:N.m700,children:"Usage"}),e.jsx(a,{children:`import useTimeout from 'meticulous-ui/hooks/useTimeout';

function Toast({ onDismiss }) {
  useTimeout(onDismiss, 3000);  // auto-dismiss after 3 s
  return <div className='toast'>Saved!</div>;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:N.m700,children:"Source"}),e.jsx(a,{children:`const useTimeout = (callback, delay) => {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => {
    if (delay === null) return;
    const id = setTimeout(() => savedCallback.current(), delay);
    return () => clearTimeout(id);
  }, [delay]);
};`})]})]})]})})}),Fr=()=>{const[s,r]=i.useState(0),[n,o]=i.useState(!1);return Bs(()=>r(l=>l+1),n?500:null),e.jsxs(w,{$bg:M.m50,style:{gap:"1.2rem"},children:[e.jsx(g,{$bg:n?T.fill.m500:M.fill.m600,onClick:()=>o(l=>!l),children:n?"Stop":"Start"}),e.jsx(g,{$bg:d.fill.m400,onClick:()=>r(0),children:"Reset"}),e.jsx(W,{$bg:M.m100,$color:M.m800,style:{fontSize:"1.6rem",padding:"0.4rem 1.4rem"},children:s})]})},Wr=()=>e.jsx(j,{$bg:M.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:M.m500,children:[e.jsxs(b,{$bg:m,$border:M.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:M.m900,$bg:M.m100,children:"useInterval"}),e.jsx($,{children:"(callback: () → void, delay: number | null) → void"})]}),e.jsxs(y,{children:["Runs ",e.jsx(c,{children:"callback"})," repeatedly every ",e.jsx(c,{children:"delay"})," ms. Pass"," ",e.jsx(c,{children:"null"})," to pause. The callback ref is always current, so the interval never needs to be restarted when callback logic changes."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:M.m700,children:"Demo"}),e.jsx(Fr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:M.m700,children:"Usage"}),e.jsx(a,{children:`import useInterval from 'meticulous-ui/hooks/useInterval';

function Clock() {
  const [time, setTime] = useState(new Date());
  useInterval(() => setTime(new Date()), 1000);
  return <p>{time.toLocaleTimeString()}</p>;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:M.m700,children:"Source"}),e.jsx(a,{children:`const useInterval = (callback, delay) => {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
};`})]})]})]})})}),Vr=({onLog:s})=>(rr(()=>s("useUnmount callback fired ✓")),e.jsx(W,{$bg:L.m100,$color:L.m800,children:"Child is mounted"})),Qr=()=>{const[s,r]=i.useState(!0),[n,o]=i.useState("");return e.jsxs(w,{$bg:L.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(g,{$bg:L.fill.m600,onClick:()=>{r(l=>!l),s&&o("")},children:s?"Unmount child":"Mount child"}),s&&e.jsx(Vr,{onLog:o})]}),n&&e.jsx("p",{style:{margin:0,fontSize:"1.25rem",color:L.m700},children:n})]})},Ar=()=>e.jsx(j,{$bg:L.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:L.m500,children:[e.jsxs(b,{$bg:m,$border:L.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:L.m900,$bg:L.m100,children:"useUnmount"}),e.jsx($,{children:"(callback: () → void) → void"})]}),e.jsxs(y,{children:["Runs ",e.jsx(c,{children:"callback"})," exactly once when the component unmounts. Always uses the latest version of the callback so you can safely reference current state or props without re-registering the effect."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:L.m700,children:"Demo"}),e.jsx(Qr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:L.m700,children:"Usage"}),e.jsx(a,{children:`import useUnmount from 'meticulous-ui/hooks/useUnmount';

function VideoPlayer({ src }) {
  const playerRef = useRef(null);
  useUnmount(() => playerRef.current?.destroy());
  return <video ref={playerRef} src={src} />;
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:L.m700,children:"Source"}),e.jsx(a,{children:`const useUnmount = (callback) => {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => { return () => savedCallback.current(); }, []);
};`})]})]})]})})}),qr=()=>{const[s,r]=i.useState(0),n=()=>{const o=nr();return e.jsx(W,{$bg:o?I.m100:d.m100,$color:o?I.m800:d.m500,children:o?"First render ✓":`Re-render #${s}`})};return e.jsx(w,{$bg:d.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(g,{$bg:d.fill.m600,onClick:()=>r(o=>o+1),children:"Force re-render"}),e.jsx(n,{})]})})},Br=()=>e.jsx(j,{$bg:d.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:d.m500,children:[e.jsxs(b,{$bg:m,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:d.m900,$bg:d.m100,children:"useFirstRender"}),e.jsx($,{children:"() → boolean"})]}),e.jsxs(y,{children:["Returns ",e.jsx(c,{children:"true"})," on the very first render and ",e.jsx(c,{children:"false"})," on every subsequent render. Useful for skipping effects or animations that should not run on re-renders."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:d.m700,children:"Demo"}),e.jsx(qr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:d.m700,children:"Usage"}),e.jsx(a,{children:`import useFirstRender from 'meticulous-ui/hooks/useFirstRender';

function Form({ values }) {
  const isFirst = useFirstRender();

  useEffect(() => {
    if (!isFirst) validate(values);  // skip on mount
  }, [values]);
}`})]}),e.jsxs("div",{children:[e.jsx(t,{$color:d.m700,children:"Source"}),e.jsx(a,{children:`const useFirstRender = () => {
  const isFirst = useRef(true);
  useEffect(() => { isFirst.current = false; }, []);
  return isFirst.current;
};`})]})]})]})})}),ke=({value:s,defaultValue:r=0,onChange:n})=>{const[o,l]=Hs(s,r,n);return e.jsx(g,{$bg:k.fill.m600,onClick:()=>l(U=>U+1),children:o})},Hr=()=>{const[s,r]=i.useState(10);return e.jsxs(w,{$bg:k.m50,children:["Uncontrolled ",e.jsx(ke,{}),"Controlled ",e.jsx(ke,{value:s,onChange:r})]})},Yr=()=>e.jsx(j,{$bg:k.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:k.m500,children:[e.jsxs(b,{$bg:m,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:k.m900,$bg:k.m100,children:"useControlledState"}),e.jsx($,{children:"(value, defaultValue, onChange?) → [value, setValue]"})]}),e.jsxs(y,{children:["Lets a component support both controlled and uncontrolled use. The parent owns the state when ",e.jsx(c,{children:"value"})," is defined; otherwise the hook does."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:k.m700,children:"Demo"}),e.jsx(Hr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:k.m700,children:"Usage"}),e.jsx(a,{children:`import useControlledState from 'meticulous-ui/hooks/useControlledState';

function Counter({ value, defaultValue = 0, onChange }) {
  const [count, setCount] = useControlledState(value, defaultValue, onChange);
  return <button onClick={() => setCount((prev) => prev + 1)}>{count}</button>;
}`})]})]})]})})}),Jr=()=>{const{isOpen:s,open:r,close:n,toggle:o}=fe();return e.jsxs(w,{$bg:u.m50,children:[e.jsx(g,{$bg:u.fill.m600,onClick:r,children:"Open"}),e.jsx(g,{$bg:u.fill.m600,onClick:n,children:"Close"}),e.jsx(g,{$bg:u.fill.m600,onClick:o,children:"Toggle"}),e.jsx(W,{$bg:u.m100,$color:u.m900,children:s?"Open":"Closed"})]})},Kr=()=>e.jsx(j,{$bg:u.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:u.m500,children:[e.jsxs(b,{$bg:m,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:u.m900,$bg:u.m100,children:"useDisclosure"}),e.jsx($,{children:"(options?) → { isOpen, open, close, toggle }"})]}),e.jsxs(y,{children:["Open and close state for modals, menus and drawers. The callbacks are stable while"," ",e.jsx(c,{children:"isOpen"})," is unchanged."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:u.m700,children:"Demo"}),e.jsx(Jr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:u.m700,children:"Usage"}),e.jsx(a,{children:`import useDisclosure from 'meticulous-ui/hooks/useDisclosure';

function Example() {
  const { isOpen, open, close } = useDisclosure();
  return (
    <>
      <Button onClick={open}>Edit</Button>
      <Modal isOpen={isOpen} onClose={close} title='Edit' />
    </>
  );
}`})]})]})]})})}),Gr=()=>{const s=i.useRef(null),{isOpen:r,open:n,close:o}=fe();return or(s,r),e.jsxs(w,{$bg:h.m50,children:[e.jsx(g,{$bg:h.fill.m800,onClick:n,children:"Trap focus"}),r&&e.jsxs("div",{ref:s,role:"group","aria-label":"Trapped",children:[e.jsx(he,{$border:h.m300,"aria-label":"Name",placeholder:"Press Tab"})," ",e.jsx(g,{$bg:h.fill.m800,onClick:o,children:"Release"})]})]})},Xr=()=>e.jsx(j,{$bg:h.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:h.m500,children:[e.jsxs(b,{$bg:m,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:h.m900,$bg:h.m100,children:"useFocusTrap"}),e.jsx($,{children:"(ref, isActive?, { initialFocusRef, restoreFocus }?) → void"})]}),e.jsxs(y,{children:["Moves focus into ",e.jsx(c,{children:"ref"}),", keeps Tab inside it while active, and returns focus to the previous element afterwards."]})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:h.m700,children:"Demo"}),e.jsx(Gr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:h.m700,children:"Usage"}),e.jsx(a,{children:`import useFocusTrap from 'meticulous-ui/hooks/useFocusTrap';

function Drawer({ isOpen, children }) {
  const ref = useRef(null);
  useFocusTrap(ref, isOpen);
  return isOpen && <div ref={ref} role='dialog' aria-modal='true'>{children}</div>;
}`})]})]})]})})}),Zr=()=>{const{isOpen:s,toggle:r}=fe();return lr(s),e.jsx(w,{$bg:x.m50,children:e.jsxs(g,{$bg:x.fill.m900,onClick:r,children:[s?"Unlock":"Lock"," page scroll"]})})},en=()=>e.jsx(j,{$bg:x.m50,children:e.jsx(p,{children:e.jsxs(f,{$accent:x.m500,children:[e.jsxs(b,{$bg:m,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(v,{$color:x.m900,$bg:x.m100,children:"useScrollLock"}),e.jsx($,{children:"(isLocked?: boolean) → void"})]}),e.jsx(y,{children:"Stops the page from scrolling without shifting its layout. Locks are counted, so nested overlays release the page only when the last one closes."})]}),e.jsxs(S,{children:[e.jsxs("div",{children:[e.jsx(t,{$color:x.m700,children:"Demo"}),e.jsx(Zr,{})]}),e.jsxs("div",{children:[e.jsx(t,{$color:x.m700,children:"Usage"}),e.jsx(a,{children:`import useScrollLock from 'meticulous-ui/hooks/useScrollLock';

function Drawer({ isOpen }) {
  useScrollLock(isOpen);
}`})]})]})]})})}),cn={title:"Hooks/Custom Hooks",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},A=()=>e.jsx(ar,{});A.storyName="usePrevious";const q=()=>e.jsx(mr,{});q.storyName="useDebounce";const B=()=>e.jsx(xr,{});B.storyName="useThrottle";const H=()=>e.jsx(pr,{});H.storyName="useIsMounted";const Y=()=>e.jsx(br,{});Y.storyName="useEventListener";const J=()=>e.jsx($r,{});J.storyName="useIntersectionObserver";const K=()=>e.jsx(Sr,{});K.storyName="useMediaQuery";const G=()=>e.jsx(kr,{});G.storyName="useLocalStorage";const X=()=>e.jsx(Cr,{});X.storyName="useSessionStorage";const Z=()=>e.jsx(Ir,{});Z.storyName="useOutsideClick";const ee=()=>e.jsx(Or,{});ee.storyName="useWindowSize";const se=()=>e.jsx(Lr,{});se.storyName="useOnlineStatus";const re=()=>e.jsx(Pr,{});re.storyName="useCopyToClipboard";const ne=()=>e.jsx(Mr,{});ne.storyName="useToggle";const te=()=>e.jsx(_r,{});te.storyName="useTimeout";const oe=()=>e.jsx(Wr,{});oe.storyName="useInterval";const ce=()=>e.jsx(Ar,{});ce.storyName="useUnmount";const ie=()=>e.jsx(Br,{});ie.storyName="useFirstRender";const le=()=>e.jsx(Yr,{});le.storyName="useControlledState";const de=()=>e.jsx(Kr,{});de.storyName="useDisclosure";const ae=()=>e.jsx(Xr,{});ae.storyName="useFocusTrap";const ue=()=>e.jsx(en,{});ue.storyName="useScrollLock";A.__docgenInfo={description:"",methods:[],displayName:"UsePrevious"};q.__docgenInfo={description:"",methods:[],displayName:"UseDebounce"};B.__docgenInfo={description:"",methods:[],displayName:"UseThrottle"};H.__docgenInfo={description:"",methods:[],displayName:"UseIsMounted"};Y.__docgenInfo={description:"",methods:[],displayName:"UseEventListener"};J.__docgenInfo={description:"",methods:[],displayName:"UseIntersectionObserver"};K.__docgenInfo={description:"",methods:[],displayName:"UseMediaQuery"};G.__docgenInfo={description:"",methods:[],displayName:"UseLocalStorage"};X.__docgenInfo={description:"",methods:[],displayName:"UseSessionStorage"};Z.__docgenInfo={description:"",methods:[],displayName:"UseOutsideClick"};ee.__docgenInfo={description:"",methods:[],displayName:"UseWindowSize"};se.__docgenInfo={description:"",methods:[],displayName:"UseOnlineStatus"};re.__docgenInfo={description:"",methods:[],displayName:"UseCopyToClipboard"};ne.__docgenInfo={description:"",methods:[],displayName:"UseToggle"};te.__docgenInfo={description:"",methods:[],displayName:"UseTimeout"};oe.__docgenInfo={description:"",methods:[],displayName:"UseInterval"};ce.__docgenInfo={description:"",methods:[],displayName:"UseUnmount"};ie.__docgenInfo={description:"",methods:[],displayName:"UseFirstRender"};le.__docgenInfo={description:"",methods:[],displayName:"UseControlledState"};de.__docgenInfo={description:"",methods:[],displayName:"UseDisclosure"};ae.__docgenInfo={description:"",methods:[],displayName:"UseFocusTrap"};ue.__docgenInfo={description:"",methods:[],displayName:"UseScrollLock"};var we,Ce,Te;A.parameters={...A.parameters,docs:{...(we=A.parameters)==null?void 0:we.docs,source:{originalSource:"() => <UsePreviousPage />",...(Te=(Ce=A.parameters)==null?void 0:Ce.docs)==null?void 0:Te.source}}};var Ie,De,Oe;q.parameters={...q.parameters,docs:{...(Ie=q.parameters)==null?void 0:Ie.docs,source:{originalSource:"() => <UseDebouncePage />",...(Oe=(De=q.parameters)==null?void 0:De.docs)==null?void 0:Oe.source}}};var Ee,Le,Re;B.parameters={...B.parameters,docs:{...(Ee=B.parameters)==null?void 0:Ee.docs,source:{originalSource:"() => <UseThrottlePage />",...(Re=(Le=B.parameters)==null?void 0:Le.docs)==null?void 0:Re.source}}};var Pe,Ne,Me;H.parameters={...H.parameters,docs:{...(Pe=H.parameters)==null?void 0:Pe.docs,source:{originalSource:"() => <UseIsMountedPage />",...(Me=(Ne=H.parameters)==null?void 0:Ne.docs)==null?void 0:Me.source}}};var ze,_e,Fe;Y.parameters={...Y.parameters,docs:{...(ze=Y.parameters)==null?void 0:ze.docs,source:{originalSource:"() => <UseEventListenerPage />",...(Fe=(_e=Y.parameters)==null?void 0:_e.docs)==null?void 0:Fe.source}}};var We,Ve,Qe;J.parameters={...J.parameters,docs:{...(We=J.parameters)==null?void 0:We.docs,source:{originalSource:"() => <UseIntersectionObserverPage />",...(Qe=(Ve=J.parameters)==null?void 0:Ve.docs)==null?void 0:Qe.source}}};var Ae,qe,Be;K.parameters={...K.parameters,docs:{...(Ae=K.parameters)==null?void 0:Ae.docs,source:{originalSource:"() => <UseMediaQueryPage />",...(Be=(qe=K.parameters)==null?void 0:qe.docs)==null?void 0:Be.source}}};var He,Ye,Je;G.parameters={...G.parameters,docs:{...(He=G.parameters)==null?void 0:He.docs,source:{originalSource:"() => <UseLocalStoragePage />",...(Je=(Ye=G.parameters)==null?void 0:Ye.docs)==null?void 0:Je.source}}};var Ke,Ge,Xe;X.parameters={...X.parameters,docs:{...(Ke=X.parameters)==null?void 0:Ke.docs,source:{originalSource:"() => <UseSessionStoragePage />",...(Xe=(Ge=X.parameters)==null?void 0:Ge.docs)==null?void 0:Xe.source}}};var Ze,es,ss;Z.parameters={...Z.parameters,docs:{...(Ze=Z.parameters)==null?void 0:Ze.docs,source:{originalSource:"() => <UseOutsideClickPage />",...(ss=(es=Z.parameters)==null?void 0:es.docs)==null?void 0:ss.source}}};var rs,ns,ts;ee.parameters={...ee.parameters,docs:{...(rs=ee.parameters)==null?void 0:rs.docs,source:{originalSource:"() => <UseWindowSizePage />",...(ts=(ns=ee.parameters)==null?void 0:ns.docs)==null?void 0:ts.source}}};var os,cs,is;se.parameters={...se.parameters,docs:{...(os=se.parameters)==null?void 0:os.docs,source:{originalSource:"() => <UseOnlineStatusPage />",...(is=(cs=se.parameters)==null?void 0:cs.docs)==null?void 0:is.source}}};var ls,ds,as;re.parameters={...re.parameters,docs:{...(ls=re.parameters)==null?void 0:ls.docs,source:{originalSource:"() => <UseCopyToClipboardPage />",...(as=(ds=re.parameters)==null?void 0:ds.docs)==null?void 0:as.source}}};var us,ms,hs;ne.parameters={...ne.parameters,docs:{...(us=ne.parameters)==null?void 0:us.docs,source:{originalSource:"() => <UseTogglePage />",...(hs=(ms=ne.parameters)==null?void 0:ms.docs)==null?void 0:hs.source}}};var xs,gs,js;te.parameters={...te.parameters,docs:{...(xs=te.parameters)==null?void 0:xs.docs,source:{originalSource:"() => <UseTimeoutPage />",...(js=(gs=te.parameters)==null?void 0:gs.docs)==null?void 0:js.source}}};var ps,fs,bs;oe.parameters={...oe.parameters,docs:{...(ps=oe.parameters)==null?void 0:ps.docs,source:{originalSource:"() => <UseIntervalPage />",...(bs=(fs=oe.parameters)==null?void 0:fs.docs)==null?void 0:bs.source}}};var vs,$s,ys;ce.parameters={...ce.parameters,docs:{...(vs=ce.parameters)==null?void 0:vs.docs,source:{originalSource:"() => <UseUnmountPage />",...(ys=($s=ce.parameters)==null?void 0:$s.docs)==null?void 0:ys.source}}};var Ss,Us,ks;ie.parameters={...ie.parameters,docs:{...(Ss=ie.parameters)==null?void 0:Ss.docs,source:{originalSource:"() => <UseFirstRenderPage />",...(ks=(Us=ie.parameters)==null?void 0:Us.docs)==null?void 0:ks.source}}};var ws,Cs,Ts;le.parameters={...le.parameters,docs:{...(ws=le.parameters)==null?void 0:ws.docs,source:{originalSource:"() => <UseControlledStatePage />",...(Ts=(Cs=le.parameters)==null?void 0:Cs.docs)==null?void 0:Ts.source}}};var Is,Ds,Os;de.parameters={...de.parameters,docs:{...(Is=de.parameters)==null?void 0:Is.docs,source:{originalSource:"() => <UseDisclosurePage />",...(Os=(Ds=de.parameters)==null?void 0:Ds.docs)==null?void 0:Os.source}}};var Es,Ls,Rs;ae.parameters={...ae.parameters,docs:{...(Es=ae.parameters)==null?void 0:Es.docs,source:{originalSource:"() => <UseFocusTrapPage />",...(Rs=(Ls=ae.parameters)==null?void 0:Ls.docs)==null?void 0:Rs.source}}};var Ps,Ns,Ms;ue.parameters={...ue.parameters,docs:{...(Ps=ue.parameters)==null?void 0:Ps.docs,source:{originalSource:"() => <UseScrollLockPage />",...(Ms=(Ns=ue.parameters)==null?void 0:Ns.docs)==null?void 0:Ms.source}}};const ln=["UsePrevious","UseDebounce","UseThrottle","UseIsMounted","UseEventListener","UseIntersectionObserver","UseMediaQuery","UseLocalStorage","UseSessionStorage","UseOutsideClick","UseWindowSize","UseOnlineStatus","UseCopyToClipboard","UseToggle","UseTimeout","UseInterval","UseUnmount","UseFirstRender","UseControlledState","UseDisclosure","UseFocusTrap","UseScrollLock"];export{le as UseControlledState,re as UseCopyToClipboard,q as UseDebounce,de as UseDisclosure,Y as UseEventListener,ie as UseFirstRender,ae as UseFocusTrap,J as UseIntersectionObserver,oe as UseInterval,H as UseIsMounted,G as UseLocalStorage,K as UseMediaQuery,se as UseOnlineStatus,Z as UseOutsideClick,A as UsePrevious,ue as UseScrollLock,X as UseSessionStorage,B as UseThrottle,te as UseTimeout,ne as UseToggle,ce as UseUnmount,ee as UseWindowSize,ln as __namedExportsOrder,cn as default};
