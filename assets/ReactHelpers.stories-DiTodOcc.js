import{r as c,j as e,g as m,s as y,b as h,w as _,i as x,t as a,m as b,a as d,c as p,z as u,f as g}from"./iframe-8L9OTVvQ.js";import{r as ce}from"./index-CZNFsoAK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D5gTdlqP.js";const H=r=>{const o=c.createContext(r),s=()=>{const t=c.useContext(o);if(t===void 0)throw new Error("useContext must be used inside its Provider");return t};return[o.Provider,s]},le=(...r)=>({children:o})=>r.reduceRight((s,t)=>e.jsx(t,{children:s}),o);class me extends c.Component{constructor(o){super(o),this.state={hasError:!1,error:null}}static getDerivedStateFromError(o){return{hasError:!0,error:o}}render(){if(this.state.hasError){const o=this.props.fallback;return e.jsx(o,{error:this.state.error})}return this.props.children}}const he=(r,o)=>{var t,f;const s=T=>e.jsx(me,{fallback:o,children:e.jsx(r,{...T})});return s.displayName=`withErrorBoundary(${(f=(t=r.displayName)!=null?t:r.name)!=null?f:"Component"})`,s},ue=(r,o=null)=>{var t,f;const s=T=>e.jsx(c.Suspense,{fallback:o,children:e.jsx(r,{...T})});return s.displayName=`withSuspense(${(f=(t=r.displayName)!=null?t:r.name)!=null?f:"Component"})`,s},pe=(r,o)=>c.memo(r,o),C=m.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,$=m.div`
  width: 100%;
  max-width: 760px;
`,P=m.div`
  background: ${y};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,S=m.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,w=m.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,k=m.code`
  font-size: 1.3rem;
  color: ${h.m400};
  margin-left: 1.2rem;
`,E=m.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${h.m600};
`,N=m.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,i=m.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,n=m.code`
  background: ${h.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${h.m800};
`,l=m.pre`
  background: ${h.fill.m900};
  color: ${h.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,A=m.div`
  background: ${({$bg:r})=>r};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,v=m.button`
  padding: 0.7rem 1.6rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${_};
`,j=m.span`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 1.25rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,[xe,ge]=H(void 0),je=()=>{const{color:r,label:o}=ge();return e.jsxs(j,{$bg:r,$color:_,style:{fontSize:"1.35rem",padding:"0.6rem 1.4rem"},children:["Theme: ",o]})},fe=()=>{const[r,o]=c.useState({color:x.fill.m500,label:"indigo"}),s=[{color:x.fill.m500,label:"indigo"},{color:a.fill.m500,label:"teal"},{color:b.fill.m500,label:"deepOrange"}];return e.jsxs(A,{$bg:x.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx("div",{style:{display:"flex",gap:"0.8rem"},children:s.map(t=>e.jsx(v,{$bg:t.color,onClick:()=>o(t),children:t.label},t.label))}),e.jsx(xe,{value:r,children:e.jsx(je,{})})]})},be=()=>e.jsx(C,{$bg:x.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:x.m500,children:[e.jsxs(S,{$bg:y,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:x.m900,$bg:x.m100,children:"createContextHook"}),e.jsx(k,{children:"(defaultValue?: T) → [Provider, useContext]"})]}),e.jsxs(E,{children:["Creates a React context and returns a co-located ",e.jsx(n,{children:"Provider"})," and a typed"," ",e.jsx(n,{children:"useContext"})," hook. The hook throws a descriptive error when consumed outside its Provider, making missing-provider bugs immediately obvious."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Demo"}),e.jsx(fe,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Usage"}),e.jsx(l,{children:`import createContextHook from 'meticulous-ui/reactUtils/createContextHook';

const [AuthProvider, useAuth] = createContextHook(undefined);

// Wrap your app
function App() {
  return (
    <AuthProvider value={{ user, logout }}>
      <Router />
    </AuthProvider>
  );
}

// Consume anywhere inside the tree
function Avatar() {
  const { user } = useAuth();  // throws if used outside AuthProvider
  return <img src={user.avatar} />;
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:x.m700,children:"Source"}),e.jsx(l,{children:`const createContextHook = (defaultValue) => {
  const Context = createContext(defaultValue);

  const useCtx = () => {
    const value = useContext(Context);
    if (value === undefined)
      throw new Error('useContext must be used inside its Provider');
    return value;
  };

  return [Context.Provider, useCtx];
};`})]})]})]})})}),[ve,ye]=H(void 0),[Ce,$e]=H(void 0),[Pe,Se]=H(void 0),we=le(({children:r})=>e.jsx(ve,{value:"en-US",children:r}),({children:r})=>e.jsx(Ce,{value:"USD",children:r}),({children:r})=>e.jsx(Pe,{value:"light",children:r})),ke=()=>{const r=ye(),o=$e(),s=Se();return e.jsxs("div",{style:{display:"flex",gap:"0.8rem",flexWrap:"wrap"},children:[e.jsxs(j,{$bg:a.m100,$color:a.m800,children:["lang: ",r]}),e.jsxs(j,{$bg:a.m200,$color:a.m900,children:["currency: ",o]}),e.jsxs(j,{$bg:a.m300,$color:a.m900,children:["mode: ",s]})]})},Ee=()=>e.jsx(A,{$bg:a.m50,children:e.jsx(we,{children:e.jsx(ke,{})})}),Ne=()=>e.jsx(C,{$bg:a.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:a.m500,children:[e.jsxs(S,{$bg:y,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:a.m900,$bg:a.m100,children:"composeProviders"}),e.jsx(k,{children:"(...providers: ComponentType[]) → ComponentType"})]}),e.jsx(E,{children:`Takes multiple provider components and returns a single wrapper that nests them right-to-left. Eliminates the "provider pyramid of doom" — a deeply nested tree of context wrappers at your app's root — without introducing a third-party dependency.`})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Demo"}),e.jsx(Ee,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Usage"}),e.jsx(l,{children:`import composeProviders from 'meticulous-ui/reactUtils/composeProviders';

// Before — deeply nested
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <I18nProvider>
          <Router />
        </I18nProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

// After — flat
const AppProviders = composeProviders(AuthProvider, ThemeProvider, I18nProvider);

function App() {
  return (
    <AppProviders>
      <Router />
    </AppProviders>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Source"}),e.jsx(l,{children:`const composeProviders =
  (...providers) =>
  ({ children }) =>
    providers.reduceRight(
      (acc, Provider) => <Provider>{acc}</Provider>,
      children
    );`})]})]})]})})}),Re=()=>e.jsx(C,{$bg:b.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:b.m500,children:[e.jsxs(S,{$bg:y,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:b.m900,$bg:b.m100,children:"lazyImport"}),e.jsxs(k,{children:["(factory: () → Promise<module>, name: string) → ","{ [name]: LazyComponent }"]})]}),e.jsxs(E,{children:["Lazily imports a ",e.jsx("strong",{children:"named export"})," from a module. React's built-in"," ",e.jsx(n,{children:"lazy()"})," only works with default exports — ",e.jsx(n,{children:"lazyImport"})," bridges that gap by wrapping the named export as a default. Returns an object keyed by"," ",e.jsx(n,{children:"name"})," for clean destructuring."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:b.m700,children:"Usage"}),e.jsx(l,{children:`import lazyImport from 'meticulous-ui/reactUtils/lazyImport';

// Named export — normally not supported by React.lazy
const { UserProfile } = lazyImport(() => import('./pages/UserProfile'), 'UserProfile');
const { Dashboard }   = lazyImport(() => import('./pages/Dashboard'),   'Dashboard');

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path='/profile'   element={<UserProfile />} />
        <Route path='/dashboard' element={<Dashboard />}   />
      </Routes>
    </Suspense>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:b.m700,children:"Source"}),e.jsx(l,{children:`import { lazy } from 'react';

const lazyImport = (factory, name) => ({
  [name]: lazy(() =>
    factory().then((module) => ({ default: module[name] }))
  ),
});`})]})]})]})})}),ze=({shouldThrow:r})=>{if(r)throw new Error("Simulated render error");return e.jsx(j,{$bg:d.m100,$color:d.m800,children:"Component rendered OK ✓"})},Ie=({error:r})=>{var o;return e.jsxs(j,{$bg:p.m100,$color:p.m800,children:["Caught: ",(o=r==null?void 0:r.message)!=null?o:"Unknown error"]})},We=he(ze,Ie),De=()=>{const[r,o]=c.useState(!1),[s,t]=c.useState(0);return e.jsxs(A,{$bg:p.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem"},children:[e.jsx(v,{$bg:p.fill.m500,onClick:()=>{o(!0)},children:"Trigger error"}),e.jsx(v,{$bg:h.fill.m500,onClick:()=>{o(!1),t(f=>f+1)},children:"Reset"})]}),e.jsx(We,{shouldThrow:r},s)]})},Be=()=>e.jsx(C,{$bg:p.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:p.m500,children:[e.jsxs(S,{$bg:y,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:p.m900,$bg:p.m100,children:"withErrorBoundary"}),e.jsx(k,{children:"(Component, FallbackComponent) → Component"})]}),e.jsxs(E,{children:["Higher-order component that wraps ",e.jsx(n,{children:"Component"})," in a class-based error boundary. When a render error is thrown, ",e.jsx(n,{children:"FallbackComponent"})," is rendered instead and receives the caught ",e.jsx(n,{children:"error"})," as a prop."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Demo"}),e.jsx(De,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Usage"}),e.jsx(l,{children:`import withErrorBoundary from 'meticulous-ui/reactUtils/withErrorBoundary';

const ErrorFallback = ({ error }) => (
  <div>Something went wrong: {error.message}</div>
);

const SafeWidget = withErrorBoundary(Widget, ErrorFallback);

// Use SafeWidget exactly like Widget — errors are caught automatically
<SafeWidget userId={id} />`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:p.m700,children:"Source"}),e.jsx(l,{children:`class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      const Fallback = this.props.fallback;
      return <Fallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

const withErrorBoundary = (WrappedComponent, FallbackComponent) => {
  const WithErrorBoundary = (props) => (
    <ErrorBoundary fallback={FallbackComponent}>
      <WrappedComponent {...props} />
    </ErrorBoundary>
  );
  WithErrorBoundary.displayName =
    \`withErrorBoundary(\${WrappedComponent.name})\`;
  return WithErrorBoundary;
};`})]})]})]})})}),Ue=({ready:r})=>{if(!r)throw new Promise(()=>{});return e.jsx(j,{$bg:u.m100,$color:u.m800,children:"Content loaded ✓"})},Ae=()=>e.jsx(j,{$bg:h.m100,$color:h.m600,children:"Loading…"}),Te=()=>{const[r,o]=c.useState(!1),[s,t]=c.useState(0),f=ue(Ue,e.jsx(Ae,{})),T=()=>{o(!1),t(de=>de+1),setTimeout(()=>o(!0),1500)};return e.jsx(C,{$bg:u.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:u.m500,children:[e.jsxs(S,{$bg:y,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:u.m900,$bg:u.m100,children:"withSuspense"}),e.jsx(k,{children:"(Component, fallback?: ReactNode) → Component"})]}),e.jsxs(E,{children:["Higher-order component that wraps ",e.jsx(n,{children:"Component"})," in a"," ",e.jsx(n,{children:"<Suspense>"})," boundary. The ",e.jsx(n,{children:"fallback"})," is rendered while the component suspends — useful for co-locating loading UI with the component that needs it rather than placing ",e.jsx(n,{children:"Suspense"})," manually at every call site."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:u.m700,children:"Demo"}),e.jsxs(A,{$bg:u.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(v,{$bg:u.fill.m600,onClick:T,children:"Simulate suspend (1.5 s)"}),e.jsx(f,{ready:r},s)]})]}),e.jsxs("div",{children:[e.jsx(i,{$color:u.m700,children:"Usage"}),e.jsx(l,{children:`import withSuspense from 'meticulous-ui/reactUtils/withSuspense';

const SafeChart = withSuspense(
  LazyChart,
  <Skeleton width={400} height={300} />
);

// No need for <Suspense> at every usage
function Dashboard() {
  return (
    <section>
      <SafeChart data={data} />
    </section>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:u.m700,children:"Source"}),e.jsx(l,{children:`const withSuspense = (WrappedComponent, fallback = null) => {
  const WithSuspense = (props) => (
    <Suspense fallback={fallback}>
      <WrappedComponent {...props} />
    </Suspense>
  );
  WithSuspense.displayName = \`withSuspense(\${WrappedComponent.name})\`;
  return WithSuspense;
};`})]})]})]})})})},He=pe(({value:r})=>{const o=c.useRef(0);return o.current+=1,e.jsxs("div",{style:{display:"flex",gap:"1.2rem",alignItems:"center"},children:[e.jsxs(j,{$bg:d.m100,$color:d.m800,children:["value: ",r]}),e.jsxs(j,{$bg:h.m100,$color:h.m600,children:["renders: ",o.current]})]})},(r,o)=>Math.floor(r.value/10)===Math.floor(o.value/10)),_e=()=>{const[r,o]=c.useState(5);return e.jsxs(A,{$bg:d.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[e.jsx(v,{$bg:d.fill.m600,onClick:()=>o(s=>s-1),children:"−1"}),e.jsx(v,{$bg:d.fill.m600,onClick:()=>o(s=>s+1),children:"+1"}),e.jsx(v,{$bg:d.fill.m400,onClick:()=>o(s=>s+10),children:"+10"})]}),e.jsx(He,{value:r}),e.jsx("p",{style:{margin:0,fontSize:"1.2rem",color:h.m400},children:"Component only re-renders when the value crosses a multiple of 10."})]})},Fe=()=>e.jsx(C,{$bg:d.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:d.m500,children:[e.jsxs(S,{$bg:y,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(w,{$color:d.m900,$bg:d.m100,children:"memoCompare"}),e.jsx(k,{children:"(Component, compare: (prev, next) → boolean) → Component"})]}),e.jsxs(E,{children:["A typed wrapper around ",e.jsx(n,{children:"React.memo"})," with a custom comparison function. When"," ",e.jsx(n,{children:"compare"})," returns ",e.jsx(n,{children:"true"})," the component is ",e.jsx("em",{children:"not"})," ","re-rendered. Cleaner than inlining ",e.jsx(n,{children:"React.memo(Comp, fn)"})," at every definition site."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:d.m700,children:"Demo"}),e.jsx(_e,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:d.m700,children:"Usage"}),e.jsx(l,{children:`import memoCompare from 'meticulous-ui/reactUtils/memoCompare';

// Only re-render when the 'id' field changes, ignore everything else
const UserCard = memoCompare(
  ({ user }) => <div>{user.name}</div>,
  (prev, next) => prev.user.id === next.user.id
);`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:d.m700,children:"Source"}),e.jsx(l,{children:`import { memo } from 'react';

const memoCompare = (Component, compare) => memo(Component, compare);`})]})]})]})})}),Me=()=>{const[r,o]=c.useState(!1),s=c.useRef(null);return c.useEffect(()=>{const t=document.createElement("div");return t.setAttribute("data-portal","demo"),document.body.appendChild(t),s.current=t,()=>t.remove()},[]),e.jsxs(A,{$bg:g.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsx(v,{$bg:g.fill.m700,onClick:()=>o(t=>!t),children:r?"Remove portal":"Render into portal"}),e.jsxs("p",{style:{margin:0,fontSize:"1.2rem",color:h.m400},children:["The element below is rendered via ",e.jsx(n,{children:"createPortal"})," — it lives in"," ",e.jsx(n,{children:"document.body"}),", not inside this card's DOM tree."]}),r&&s.current&&ce.createPortal(e.jsx("div",{style:{position:"fixed",bottom:"2rem",right:"2rem",background:g.fill.m700,color:_,padding:"1rem 2rem",borderRadius:"8px",fontFamily:"sans-serif",fontSize:"1.3rem",fontWeight:700,boxShadow:"0 4px 16px rgba(0,0,0,0.2)",zIndex:9999},children:"I am in a portal node ✓"}),s.current)]})},Le=()=>e.jsx(C,{$bg:g.m50,children:e.jsx($,{children:e.jsxs(P,{$accent:g.m700,children:[e.jsxs(S,{$bg:y,$border:g.m200,children:[e.jsxs("div",{children:[e.jsx(w,{$color:g.m900,$bg:g.m200,children:"createPortalNode"}),e.jsx(k,{children:"(tagName?: string) → HTMLElement"})]}),e.jsxs(E,{children:["Creates a new DOM element with the given ",e.jsx(n,{children:"tagName"})," (default"," ",e.jsx(n,{children:"'div'"}),"), appends it to ",e.jsx(n,{children:"document.body"}),", and returns it. Use it as the ",e.jsx(n,{children:"container"})," argument for ",e.jsx(n,{children:"ReactDOM.createPortal"})," to render modals, toasts, or tooltips outside the normal component tree."]})]}),e.jsxs(N,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:g.m800,children:"Demo"}),e.jsx(Me,{})]}),e.jsxs("div",{children:[e.jsx(i,{$color:g.m800,children:"Usage"}),e.jsx(l,{children:`import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import createPortalNode from 'meticulous-ui/reactUtils/createPortalNode';

function Modal({ children, onClose }) {
  const nodeRef = useRef(null);

  useEffect(() => {
    nodeRef.current = createPortalNode();
    return () => nodeRef.current?.remove();
  }, []);

  return nodeRef.current
    ? createPortal(
        <div className='modal-overlay' onClick={onClose}>
          {children}
        </div>,
        nodeRef.current
      )
    : null;
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:g.m800,children:"Source"}),e.jsx(l,{children:`const createPortalNode = (tagName = 'div') => {
  const node = document.createElement(tagName);
  document.body.appendChild(node);
  return node;
};`})]})]})]})})}),qe={title:"React Utilities/React Helper Functions",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},R=()=>e.jsx(be,{});R.storyName="createContextHook";const z=()=>e.jsx(Ne,{});z.storyName="composeProviders";const I=()=>e.jsx(Re,{});I.storyName="lazyImport";const W=()=>e.jsx(Be,{});W.storyName="withErrorBoundary";const D=()=>e.jsx(Te,{});D.storyName="withSuspense";const B=()=>e.jsx(Fe,{});B.storyName="memoCompare";const U=()=>e.jsx(Le,{});U.storyName="createPortalNode";R.__docgenInfo={description:"",methods:[],displayName:"CreateContextHook"};z.__docgenInfo={description:"",methods:[],displayName:"ComposeProviders"};I.__docgenInfo={description:"",methods:[],displayName:"LazyImport"};W.__docgenInfo={description:"",methods:[],displayName:"WithErrorBoundary"};D.__docgenInfo={description:"",methods:[],displayName:"WithSuspense"};B.__docgenInfo={description:"",methods:[],displayName:"MemoCompare"};U.__docgenInfo={description:"",methods:[],displayName:"CreatePortalNode"};var F,M,L;R.parameters={...R.parameters,docs:{...(F=R.parameters)==null?void 0:F.docs,source:{originalSource:"() => <CreateContextHookPage />",...(L=(M=R.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var O,V,K;z.parameters={...z.parameters,docs:{...(O=z.parameters)==null?void 0:O.docs,source:{originalSource:"() => <ComposeProvidersPage />",...(K=(V=z.parameters)==null?void 0:V.docs)==null?void 0:K.source}}};var G,q,J;I.parameters={...I.parameters,docs:{...(G=I.parameters)==null?void 0:G.docs,source:{originalSource:"() => <LazyImportPage />",...(J=(q=I.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};var Q,X,Y;W.parameters={...W.parameters,docs:{...(Q=W.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <WithErrorBoundaryPage />",...(Y=(X=W.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;D.parameters={...D.parameters,docs:{...(Z=D.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <WithSuspensePage />",...(re=(ee=D.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var oe,se,te;B.parameters={...B.parameters,docs:{...(oe=B.parameters)==null?void 0:oe.docs,source:{originalSource:"() => <MemoComparePage />",...(te=(se=B.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var ne,ie,ae;U.parameters={...U.parameters,docs:{...(ne=U.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <CreatePortalNodePage />",...(ae=(ie=U.parameters)==null?void 0:ie.docs)==null?void 0:ae.source}}};const Je=["CreateContextHook","ComposeProviders","LazyImport","WithErrorBoundary","WithSuspense","MemoCompare","CreatePortalNode"];export{z as ComposeProviders,R as CreateContextHook,U as CreatePortalNode,I as LazyImport,B as MemoCompare,W as WithErrorBoundary,D as WithSuspense,Je as __namedExportsOrder,qe as default};
