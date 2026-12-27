import{g as i,s as h,b as t,w as M,r as A,j as e,i as s,t as o,o as k,a as w}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const Y=(r,l="feature_flags")=>{var d;try{return JSON.parse((d=localStorage.getItem(l))!=null?d:"{}")[r]===!0}catch(m){return!1}},q=(r,l="ab_variants")=>{var d,m;try{return(m=JSON.parse((d=localStorage.getItem(l))!=null?d:"{}")[r])!=null?m:null}catch(a){return null}},J=i.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,R=i.div`
  width: 100%;
  max-width: 760px;
`,D=i.div`
  background: ${h};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,B=i.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,G=i.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,P=i.code`
  font-size: 1.3rem;
  color: ${t.m400};
  margin-left: 1.2rem;
`,T=i.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${t.m600};
`,U=i.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,b=i.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,c=i.code`
  background: ${t.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${t.m800};
`,j=i.pre`
  background: ${t.fill.m900};
  color: ${t.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,S=i.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${M};
  transition: opacity 0.15s;
  &:hover {
    opacity: 0.85;
  }
  &:active {
    opacity: 0.7;
  }
`,K=i.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,W=i.span`
  display: inline-block;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,L=i.div`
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
`,v="feature_flags",$="ab_variants",H=()=>{var r;try{return JSON.parse((r=localStorage.getItem(v))!=null?r:"{}")}catch(l){return{}}},F=r=>localStorage.setItem(v,JSON.stringify(r)),Q=()=>{var r;try{return JSON.parse((r=localStorage.getItem($))!=null?r:"{}")}catch(l){return{}}},E=r=>localStorage.setItem($,JSON.stringify(r)),X=["dark_mode","new_dashboard","beta_editor","referral_program"],Z=()=>{const[r,l]=A.useState(()=>H()),d=a=>{const n={...r,[a]:!r[a]};F(n),l(n)},m=()=>{F({}),l({})};return e.jsx(J,{$bg:s.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:s.m500,children:[e.jsxs(B,{$bg:h,$border:s.m100,children:[e.jsxs("div",{children:[e.jsx(G,{$color:s.m900,$bg:s.m100,children:"isFeatureEnabled"}),e.jsx(P,{children:"(flag, key = 'feature_flags') → boolean"})]}),e.jsxs(T,{children:["Reads a JSON map stored under ",e.jsx(c,{children:"key"})," in ",e.jsx(c,{children:"localStorage"})," and returns ",e.jsx(c,{children:"true"})," only when the named flag is explicitly set to"," ",e.jsx(c,{children:"true"}),". Safe against missing keys, malformed JSON, and SSR — always returns"," ",e.jsx(c,{children:"false"})," on any error."]})]}),e.jsxs(U,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:s.m700,children:"Demo — toggle flags and watch isFeatureEnabled() react"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.8rem"},children:X.map(a=>{const n=Y(a);return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.2rem",padding:"1rem 1.4rem",borderRadius:10,background:n?s.m50:h,border:`2px solid ${n?s.m300:t.m100}`,transition:"background 0.15s, border-color 0.15s"},children:[e.jsx("div",{onClick:()=>d(a),style:{width:"4.4rem",height:"2.4rem",borderRadius:"999px",background:n?s.fill.m500:t.m200,position:"relative",cursor:"pointer",flexShrink:0,transition:"background 0.2s"},children:e.jsx("div",{style:{position:"absolute",top:"0.3rem",left:n?"2.2rem":"0.3rem",width:"1.8rem",height:"1.8rem",borderRadius:"50%",background:h,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})}),e.jsx(c,{style:{flex:1},children:a}),e.jsx(W,{$bg:n?s.m100:t.m100,$color:n?s.m800:t.m500,children:n?"enabled":"disabled"}),e.jsxs("span",{style:{fontSize:"1.2rem",color:t.m400,fontFamily:"monospace"},children:["→ ",String(n)]})]},a)})}),e.jsx(K,{style:{marginTop:"1.4rem"},children:e.jsx(S,{$bg:t.fill.m400,onClick:m,children:"Clear all flags"})}),e.jsxs(L,{$bg:t.m50,$border:t.m200,$color:t.m700,children:['localStorage["',v,'"] = ',JSON.stringify(r,null,2)]})]}),e.jsxs("div",{children:[e.jsx(b,{$color:s.m700,children:"Usage"}),e.jsx(j,{children:`import isFeatureEnabled from 'meticulous-ui/utils/isFeatureEnabled';

// conditionally render a feature
{isFeatureEnabled('new_dashboard') && <NewDashboard />}

// guard an action
const handleExport = () => {
  if (!isFeatureEnabled('csv_export')) return;
  exportToCSV(data);
};

// custom storage key (e.g. from a remote config payload)
isFeatureEnabled('dark_mode', 'remote_flags');`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:s.m700,children:"Source"}),e.jsx(j,{children:`const isFeatureEnabled = (flag, key = 'feature_flags') => {
  try {
    const flags = JSON.parse(localStorage.getItem(key) ?? '{}');
    return flags[flag] === true;
  } catch {
    return false;
  }
};`})]})]})]})})})},ee=[{name:"checkout_flow",variants:["control","one_page","multi_step"],description:"Which checkout layout to show"},{name:"cta_button",variants:["control","green","pulsing"],description:"CTA button style experiment"},{name:"pricing_page",variants:["control","annual_first","highlight_pro"],description:"Pricing page layout test"}],re={checkout_flow:{control:{label:"Classic multi-page checkout",bg:t.m50,color:t.m700},one_page:{label:"Everything on one scrollable page",bg:o.m50,color:o.m800},multi_step:{label:"Guided step-by-step wizard",bg:s.m50,color:s.m800}},cta_button:{control:{label:"Standard grey button",bg:t.m100,color:t.m700},green:{label:'Bold green "Get started" button',bg:w.m50,color:w.m800},pulsing:{label:"Animated pulsing orange button",bg:k.m50,color:k.m800}},pricing_page:{control:{label:"Balanced grid — all plans equal",bg:t.m50,color:t.m700},annual_first:{label:"Annual billing tab selected by default",bg:o.m50,color:o.m800},highlight_pro:{label:"Pro plan visually elevated",bg:s.m50,color:s.m800}}},te=()=>{const[r,l]=A.useState(()=>Q()),d=(a,n)=>{const x={...r,[a]:n};E(x),l(x)},m=a=>{const n={...r};delete n[a],E(n),l(n)};return e.jsx(J,{$bg:o.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:o.m500,children:[e.jsxs(B,{$bg:h,$border:o.m100,children:[e.jsxs("div",{children:[e.jsx(G,{$color:o.m900,$bg:o.m100,children:"getVariant"}),e.jsx(P,{children:"(testName, key = 'ab_variants') → string | null"})]}),e.jsxs(T,{children:["Reads a JSON map stored under ",e.jsx(c,{children:"key"})," in ",e.jsx(c,{children:"localStorage"})," and returns the variant string assigned to ",e.jsx(c,{children:"testName"}),", or ",e.jsx(c,{children:"null"})," ","when the test has no assignment. Typically the variant is set server-side or by an A/B platform SDK on first load."]})]}),e.jsxs(U,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:o.m700,children:"Demo — assign variants and see what getVariant() returns"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2rem"},children:ee.map(({name:a,variants:n,description:x})=>{var _;const g=q(a),f=g&&((_=re[a])==null?void 0:_[g]);return e.jsxs("div",{style:{padding:"1.6rem",borderRadius:10,background:h,border:`1.5px solid ${g?o.m200:t.m100}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"0.8rem"},children:[e.jsx(c,{style:{fontSize:"1.4rem"},children:a}),e.jsx("span",{style:{fontSize:"1.25rem",color:t.m500},children:x})]}),e.jsxs(K,{style:{marginBottom:"0.8rem"},children:[n.map(y=>e.jsx(S,{$bg:g===y?o.fill.m600:o.m300,onClick:()=>d(a,y),style:{fontSize:"1.25rem",padding:"0.7rem 1.6rem"},children:y},y)),e.jsx(S,{$bg:t.fill.m400,onClick:()=>m(a),style:{fontSize:"1.25rem",padding:"0.7rem 1.4rem"},children:"unassign"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[e.jsxs("span",{style:{fontSize:"1.2rem",color:t.m400,fontFamily:"monospace"},children:["getVariant('",a,"') →"]}),e.jsx(W,{$bg:g?o.m100:t.m100,$color:g?o.m800:t.m500,children:g?`"${g}"`:"null"})]}),f&&e.jsx("div",{style:{marginTop:"0.8rem",padding:"0.9rem 1.2rem",borderRadius:8,background:f.bg,color:f.color,fontSize:"1.3rem",fontWeight:500},children:f.label})]},a)})}),e.jsxs(L,{$bg:t.m50,$border:t.m200,$color:t.m700,style:{marginTop:"1.6rem"},children:['localStorage["',$,'"] = ',JSON.stringify(r,null,2)]})]}),e.jsxs("div",{children:[e.jsx(b,{$color:o.m700,children:"Usage"}),e.jsx(j,{children:`import getVariant from 'meticulous-ui/utils/getVariant';

// render a different UI per variant
const variant = getVariant('checkout_flow');

if (variant === 'one_page')   return <OnePageCheckout />;
if (variant === 'multi_step') return <MultiStepCheckout />;
return <DefaultCheckout />;   // control or null

// custom storage key (set by your A/B SDK)
getVariant('hero_banner', 'optimizely_variants');`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:o.m700,children:"Source"}),e.jsx(j,{children:`const getVariant = (testName, key = 'ab_variants') => {
  try {
    const variants = JSON.parse(localStorage.getItem(key) ?? '{}');
    return variants[testName] ?? null;
  } catch {
    return null;
  }
};`})]})]})]})})})},se={title:"Utilities/Feature Flag Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},u=()=>e.jsx(Z,{});u.storyName="isFeatureEnabled";const p=()=>e.jsx(te,{});p.storyName="getVariant";u.__docgenInfo={description:"",methods:[],displayName:"IsFeatureEnabled"};p.__docgenInfo={description:"",methods:[],displayName:"GetVariant"};var N,I,V;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:"() => <IsFeatureEnabledPage />",...(V=(I=u.parameters)==null?void 0:I.docs)==null?void 0:V.source}}};var z,O,C;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:"() => <GetVariantPage />",...(C=(O=p.parameters)==null?void 0:O.docs)==null?void 0:C.source}}};const oe=["IsFeatureEnabled","GetVariant"];export{p as GetVariant,u as IsFeatureEnabled,oe as __namedExportsOrder,se as default};
