import{E as N,g as a,L as o,w as s,I as V,S as n,O as h,R as c,Z as Je,K as f,Y as q,_ as H,j as e,$ as M,r as u}from"./iframe-8L9OTVvQ.js";import{R as Ze}from"./RootComponent-B5Q4gHMd.js";import{B as w}from"./Button-B9Udg181.js";import{c as eo,d as A,b as ce,a as oo}from"./index-CD09Twvm.js";import{P as p}from"./index-CirOuCd8.js";import{C as to}from"./Carousel-D3H45NE1.js";import{M as io}from"./Modal-CHyS_xkn.js";import{S as de}from"./Switch-GEzsD7eC.js";import{D as ue}from"./Dropdown-BIh761ja.js";import{E as ro,S as I,W as no,a as so,I as L}from"./Toast-BHnDr1Ap.js";import{T as ao}from"./Timer-BZzJ_NSL.js";import{S as R}from"./Shimmer-i77cJvTf.js";import{P as lo}from"./Pagination-BvPCZwMX.js";import{I as pe}from"./Input-27LiMGMG.js";import"./Link-NeN-6hSo.js";import"./Spinner-DAH142iG.js";import{A as mo}from"./Accordion-BLaM9zm0.js";import{C as co}from"./Check-D7Mz3_Zg.js";import{a as X,c as Ae,B as De,F as Pe,D as uo,M as Be,I as Q,P as po,H as go,S as ho,T as ge,b as fo,W as yo,L as xo,E as bo}from"./WalletFilled-Eeg3P1pB.js";import{S as So}from"./StarOutline-CGDZ2q1Z.js";import"./ChevronRight-CKQ_MS98.js";import{u as jo,b as wo,a as vo,f as he,c as ko,e as Co,d as Y}from"./useInterval-Bx7FVMds.js";import{f as _,a as fe}from"./formatCompactNumber-BVDwlbBx.js";import{g as $o,t as ye}from"./getGreetingByTime-Cu6-GpEY.js";import{t as To}from"./truncate-BRC0tWIr.js";import{c as zo}from"./capitalize-Oi0GEZFA.js";const F=N`
  from { opacity: 0; transform: translateY(2rem); }
  to   { opacity: 1; transform: translateY(0); }
`,Ao=N`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
`,Wt=N`
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
`,Ot=N`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`,m=(i,t)=>({$dark:D})=>D?i:t,Do=a.div`
  min-height: 100vh;
  background: ${m(o.m900,o.m50)};
  color: ${m(s,o.m900)};
  font-family:
    'Segoe UI',
    system-ui,
    -apple-system,
    sans-serif;
  transition:
    background 0.3s ease,
    color 0.3s ease;
`,v=a.section`
  padding: ${({$compact:i})=>i?"4rem 3.2rem":"8rem 3.2rem"};
  max-width: 120rem;
  margin: 0 auto;
`,l=a.div`
  display: flex;
  align-items: ${({$align:i})=>i||"center"};
  justify-content: ${({$justify:i})=>i||"flex-start"};
  gap: ${({$gap:i})=>i||"1.6rem"};
  flex-wrap: ${({$wrap:i})=>i?"wrap":"nowrap"};
  flex-direction: ${({$col:i})=>i?"column":"row"};
`,xe=a.div`
  display: grid;
  grid-template-columns: ${({$cols:i})=>i||"repeat(auto-fit, minmax(28rem, 1fr))"};
  gap: ${({$gap:i})=>i||"2.4rem"};
`,K=a.div`
  background: ${m(o.m800,s)};
  border-radius: 1.6rem;
  border: 1px solid ${m(o.m700,o.m100)};
  padding: ${({$p:i})=>i||"2.8rem"};
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease,
    background 0.3s ease;

  ${({$hoverable:i})=>i&&V`
      cursor: pointer;
      &:hover {
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }
    `}
`,k=a.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1.2rem;
  border-radius: 10rem;
  font-size: 1.2rem;
  font-weight: 600;
  background: ${({$bg:i})=>i||n.m100};
  color: ${({$color:i})=>i||n.m700};
`,C=a.hr`
  border: none;
  border-top: 1px solid ${m(o.m700,o.m100)};
  margin: 0;
`,be=a.span`
  background: linear-gradient(135deg, ${n.m500}, ${h.m400});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,Po=a.div`
  width: ${({$size:i})=>i||"4.8rem"};
  height: ${({$size:i})=>i||"4.8rem"};
  border-radius: 1.2rem;
  background: ${({$bg:i})=>i||n.m100};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({$color:i})=>i||n.m600};
  font-size: 2.2rem;
`,Se=a.span`
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background: ${({$online:i})=>i?c.m500:Je.m400};
  animation: ${({$online:i})=>i?V`
          ${Ao} 2s ease-in-out infinite
        `:"none"};
  display: inline-block;
`,Bo=a.div`
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
  background: ${m(o.m800,s)};
  border: 1px dashed ${m(n.m400,n.m300)};
  border-radius: 1rem;
  padding: 0.8rem 1.6rem;
  font-family: monospace;
  font-size: 1.5rem;
  font-weight: 700;
  color: ${m(n.m300,n.m700)};
  cursor: pointer;
  transition: border-color 0.2s;
  &:hover {
    border-color: ${n.m500};
  }
`,Lo=a.div`
  background: ${m(o.m800,s)};
  border-radius: 1.6rem;
  border: 1px solid ${m(o.m700,o.m100)};
  padding: 2.4rem;
  text-align: center;
  flex: 1;
  min-width: 16rem;
  animation: ${F} 0.5s ease both;
  animation-delay: ${({$delay:i})=>i||"0s"};
`,Mo=a(K)`
  position: relative;
  ${({$featured:i,$dark:t})=>i&&V`
      border: 2px solid ${n.m500};
      box-shadow: 0 0 0 4px ${t?n.m900:n.m50};
    `}
`,Wo=a.div`
  position: absolute;
  top: -1.4rem;
  left: 50%;
  transform: translateX(-50%);
  background: ${n.m500};
  color: ${s};
  font-size: 1.2rem;
  font-weight: 700;
  padding: 0.4rem 1.6rem;
  border-radius: 10rem;
  white-space: nowrap;
`,Oo=a.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${({$dark:i})=>i?`${o.m900}f0`:`${s}f0`};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${m(o.m700,o.m100)};
  padding: 0 3.2rem;
  height: 6.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  transition: background 0.3s ease;
`,Io=a.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;

  @media (max-width: 768px) {
    display: none;
  }
`,Ro=a.button`
  background: none;
  border: none;
  padding: 0.6rem 1.4rem;
  border-radius: 0.8rem;
  font-size: 1.45rem;
  font-weight: 500;
  cursor: pointer;
  color: ${m(o.m300,o.m600)};
  transition:
    background 0.15s,
    color 0.15s;
  &:hover {
    background: ${m(o.m800,o.m100)};
    color: ${m(s,o.m900)};
  }
`,Ho=a.div`
  padding: 10rem 3.2rem 8rem;
  max-width: 120rem;
  margin: 0 auto;
  text-align: center;
  animation: ${F} 0.6s ease both;
`,No=a.span`
  display: inline-block;
  color: ${h.m500};
  transition: opacity 0.4s ease;
  opacity: ${({$visible:i})=>i?1:0};
`,Fo=a.div`
  display: flex;
  gap: 2rem;
  padding: 2rem 0;
  border-bottom: 1px solid ${m(o.m700,o.m100)};
  align-items: flex-start;
  animation: ${F} 0.4s ease both;
`,Eo=a.span`
  font-size: 1.1rem;
  font-weight: 700;
  padding: 0.3rem 0.9rem;
  border-radius: 0.6rem;
  background: ${({$type:i})=>i==="feature"?c.m100:i==="fix"?f.m100:n.m100};
  color: ${({$type:i})=>i==="feature"?c.m700:i==="fix"?f.m700:n.m700};
  flex-shrink: 0;
  margin-top: 0.4rem;
  width: 9rem;
  text-align: center;
  display: inline-block;
  box-sizing: border-box;
`,Go=a.div`
  background: ${m(o.m800,s)};
  border: 1px solid ${m(o.m700,o.m100)};
  border-radius: 1.6rem;
  padding: 3.2rem;
  height: 100%;
`,Uo=a.div`
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  background: ${({$bg:i})=>i||n.m500};
  color: ${s};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: 700;
  flex-shrink: 0;
`,Yo=a.div`
  background: linear-gradient(135deg, ${n.m600}, ${h.m600});
  border-radius: 2.4rem;
  padding: 6rem 4rem;
  text-align: center;
  color: ${s};
`,_o=a.div`
  display: flex;
  gap: 1.2rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2.4rem;
`,qo=a.input`
  flex: 1;
  min-width: 24rem;
  max-width: 36rem;
  padding: 1.2rem 1.8rem;
  border-radius: 1rem;
  border: none;
  font-size: 1.6rem;
  background: rgba(255, 255, 255, 0.15);
  color: ${s};
  outline: none;
  backdrop-filter: blur(4px);
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
  &:focus {
    background: rgba(255, 255, 255, 0.25);
  }
`,Qo=a.footer`
  background: ${m(o.m900,o.m900)};
  color: ${o.m400};
  padding: 6rem 3.2rem 3.2rem;
`,Ko=a.div`
  max-width: 120rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`,je=a.button`
  display: block;
  background: none;
  border: none;
  padding: 0.4rem 0;
  color: ${o.m400};
  font-size: 1.4rem;
  cursor: pointer;
  text-align: left;
  transition: color 0.15s;
  &:hover {
    color: ${s};
  }
`,we=a.div`
  width: 100%;
  & > div {
    width: 100% !important;
  }
`,ve=["faster","smarter","together","reliably","at scale"],Vo=[{icon:e.jsx(X,{}),color:n.m100,iconColor:n.m600,title:"Enterprise Security",desc:"SOC 2 Type II certified. End-to-end encryption, SSO, and fine-grained RBAC out of the box."},{icon:e.jsx(Ae,{}),color:h.m100,iconColor:h.m700,title:"Real-time Alerts",desc:"Instant anomaly detection with configurable thresholds and multi-channel notifications."},{icon:e.jsx(De,{}),color:q.m100,iconColor:q.m600,title:"Data Warehouse",desc:"Petabyte-scale storage with sub-second query performance across 50+ data connectors."},{icon:e.jsx(Pe,{}),color:c.m100,iconColor:c.m700,title:"Smart Filtering",desc:"AI-powered data pipelines that auto-clean, deduplicate, and enrich your raw data streams."},{icon:e.jsx(uo,{}),color:f.m100,iconColor:f.m700,title:"One-click Exports",desc:"Export to CSV, Parquet, JSON, or push directly to Snowflake, BigQuery, and Redshift."},{icon:e.jsx(Be,{}),color:H.m100,iconColor:H.m700,title:"Revenue Analytics",desc:"MRR, churn, LTV and cohort analysis. Built-in Stripe and Chargebee integrations."}],Xo=[{name:"Sarah Chen",role:"Head of Data, Amplitude",rating:5,avatar:"SC",bg:n.m500,date:new Date(Date.now()-4320*60*1e3),text:"Axion completely transformed how our team handles analytics. The real-time dashboards and sub-second query performance are unlike anything we have used before."},{name:"Marcus Rivera",role:"CTO, Stripe",rating:5,avatar:"MR",bg:H.m500,date:new Date(Date.now()-10080*60*1e3),text:"We evaluated eight platforms before choosing Axion. The enterprise security posture and the quality of the API were the deciding factors. Our team shipped 3x faster."},{name:"Priya Nair",role:"VP Engineering, Notion",rating:5,avatar:"PN",bg:M.m500,date:new Date(Date.now()-336*60*60*1e3),text:"Migrating 4 years of data in a weekend sounds impossible. Axion made it trivial. The import wizard and validation tools are incredibly well thought out."},{name:"Alex Kim",role:"Lead Analyst, Figma",rating:4,avatar:"AK",bg:c.m600,date:new Date(Date.now()-504*60*60*1e3),text:"The cohort analysis and retention charts alone justify the cost. We cancelled two other subscriptions the week we went live."}],ke=[{version:"v3.10",type:"feature",title:"QR code export for any dataset",desc:"Export any query result as a scannable QR code for quick sharing on mobile.",date:new Date(Date.now()-2880*60*1e3)},{version:"v3.9",type:"feature",title:"AI-powered anomaly detection",desc:"New ML-based alerting that learns your data patterns and surfaces true anomalies.",date:new Date(Date.now()-12960*60*1e3)},{version:"v3.8",type:"fix",title:"Pagination performance at 1M+ rows",desc:"Fixed a cursor leak that caused slowdowns when paginating very large result sets.",date:new Date(Date.now()-384*60*60*1e3)},{version:"v3.7",type:"feature",title:"Snowflake native connector",desc:"Zero-copy integration with Snowflake — no ETL pipeline required.",date:new Date(Date.now()-552*60*60*1e3)},{version:"v3.6",type:"improvement",title:"Dark mode across all dashboards",desc:"System-preference aware dark mode, persisted per user account.",date:new Date(Date.now()-720*60*60*1e3)},{version:"v3.5",type:"fix",title:"Timezone handling in time-series charts",desc:"Corrected DST edge cases when rendering data across timezone boundaries.",date:new Date(Date.now()-888*60*60*1e3)}],Jo=[{name:"Starter",monthly:0,annual:0,color:"blueGray",features:["5 users","10 GB storage","Community support","30-day data retention","5 connectors"],cta:"Get started free"},{name:"Growth",monthly:79,annual:59,color:"indigo",featured:!0,features:["25 users","500 GB storage","Priority support","1-year data retention","Unlimited connectors","Custom alerts","API access"],cta:"Start free trial"},{name:"Enterprise",monthly:299,annual:229,color:"violet",features:["Unlimited users","Unlimited storage","Dedicated CSM","Unlimited retention","SSO + SAML","SLA guarantee","Custom contracts"],cta:"Contact sales"}],Zo=[{id:"free-trial",title:"Is there a free trial?",icon:e.jsx(Q,{}),iconColor:s,iconBackground:n.m500,content:"Yes. Every plan starts with a 14-day free trial — no credit card required. You get full access to all features on the Growth plan during the trial period."},{id:"billing",title:"How does billing work?",icon:e.jsx(po,{}),iconColor:s,iconBackground:H.m600,content:"You are billed monthly or annually depending on the cycle you choose at signup. Annual billing gives you up to 26% off. Invoices are sent automatically on renewal and are available in your billing dashboard."},{id:"security",title:"How secure is my data?",icon:e.jsx(X,{}),iconColor:s,iconBackground:c.m600,content:"Axion is SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest with AES-256 and in transit over TLS 1.3. We support SSO, SAML, and fine-grained role-based access control on the Enterprise plan."},{id:"connectors",title:"Which data connectors are supported?",icon:e.jsx(De,{}),iconColor:s,iconBackground:q.m500,content:"Axion ships with 50+ pre-built connectors including Snowflake, BigQuery, Redshift, PostgreSQL, MySQL, Stripe, Salesforce, and more. Custom connectors can be built using our open Connector SDK."},{id:"alerts",title:"Can I get notified when something looks wrong?",icon:e.jsx(Ae,{}),iconColor:s,iconBackground:f.m600,content:"Yes. Axion includes ML-based anomaly detection that learns your data patterns over time. Alerts can be routed to Slack, PagerDuty, email, or any webhook. You can configure thresholds per metric or let the AI decide."},{id:"cancel",title:"Can I cancel at any time?",icon:e.jsx(go,{}),iconColor:s,iconBackground:h.m600,content:"Absolutely. There are no lock-in contracts on Starter or Growth plans. You can cancel from your account settings at any time and your data remains exportable for 30 days after cancellation."}],Ce=[{value:"en",label:"🇺🇸 English"},{value:"hi",label:"🇮🇳 Hindi"},{value:"fr",label:"🇫🇷 French"},{value:"de",label:"🇩🇪 German"},{value:"ja",label:"🇯🇵 Japanese"}],et=({rating:i,max:t=5})=>e.jsx(l,{$gap:"0.4rem",children:Array.from({length:t},(D,S)=>S<i?e.jsx(ho,{style:{color:f.m400,fontSize:"1.6rem"}},S):e.jsx(So,{style:{color:o.m300,fontSize:"1.6rem"}},S))}),ot=({$dark:i})=>e.jsx("span",{style:{color:c.m500,fontSize:"1.6rem",flexShrink:0},children:e.jsx(co,{})}),tt=({startsDark:i})=>{var le;const[t,D]=jo("axion-dark",!1);u.useEffect(()=>{i&&D(!0)},[i]);const S=wo(),{width:J,height:Le}=vo(),P=J<768,[Me,We]=u.useState(()=>new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}));he(()=>{We(new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}))},1e4);const[Oe,Ie]=u.useState(0),[Re,Z]=u.useState(!0);he(()=>{Z(!1),setTimeout(()=>{Ie(r=>(r+1)%ve.length),Z(!0)},400)},2800);const[ee,He]=ko(),[Ne,Fe]=u.useState(!1);Co(()=>Fe(!0),1400);const[Ee,oe]=u.useState([]),y=(r,d,g)=>{const x=`${r}-${Math.random().toString(16).slice(2)}`;oe(b=>[...b,{id:x,type:r,title:d,subtitle:g,onExpire:()=>oe(j=>j.filter(U=>U.id!==x))}])},[Ge,$]=Y(!1),[nt,st]=Y(!1),[Ue,Ye]=u.useState((le=Ce[0])==null?void 0:le.value),[B,_e]=Y(!1),[at,lt]=u.useState("USD"),[T,O]=u.useState({name:"",company:"",role:""}),[te,ie]=u.useState(!1),qe=[{value:"engineering",label:"Engineering"},{value:"product",label:"Product"},{value:"data",label:"Data & Analytics"},{value:"marketing",label:"Marketing"},{value:"executive",label:"Executive"}],[E,Qe]=u.useState(1),G=3,Ke=ke.slice((E-1)*G,E*G),[re,ne]=u.useState(""),[Ve,se]=u.useState(!1),ae=()=>{if(!re.includes("@")){y(ro,"Invalid email","Please enter a valid email address.");return}se(!0),setTimeout(()=>{se(!1),ne(""),y(I,"Subscribed!","You'll get the next release in your inbox.")},1200)},Xe=()=>{if(!T.name||!T.company){y(no,"Missing fields","Please fill in your name and company.");return}ie(!0),setTimeout(()=>{ie(!1),$(!1),y(I,"Demo booked!",`We'll reach out to ${T.name} shortly.`),O({name:"",company:"",role:""})},1500)};return e.jsx(Ze,{isDark:t,children:e.jsxs(Do,{$dark:t,children:[e.jsx(so,{toasts:Ee}),e.jsx("div",{onWheel:r=>r.stopPropagation(),children:e.jsx(io,{isOpen:Ge,onClose:()=>$(!1),title:"Book a live demo",width:"52rem",footer:e.jsxs(l,{$gap:"1.2rem",$justify:"flex-end",children:[e.jsx(w,{theme:"blueGray",size:"small",onClick:()=>$(!1),children:"Cancel"}),e.jsx(w,{theme:"indigo",size:"small",isLoading:te,onClick:Xe,children:te?"Booking…":"Confirm"})]}),children:e.jsxs(l,{$col:!0,$gap:"1.6rem",$align:"stretch",style:{padding:"0.4rem 0.8rem"},children:[e.jsx(we,{children:e.jsx(pe,{label:"Your name *",name:"demo-name",value:T.name,onChange:r=>O(d=>({...d,name:r.target.value})),theme:"indigo"})}),e.jsx(we,{children:e.jsx(pe,{label:"Company *",name:"demo-company",value:T.company,onChange:r=>O(d=>({...d,company:r.target.value})),theme:"indigo"})}),e.jsxs("div",{style:{width:"100%"},children:[e.jsx("label",{style:{fontSize:"1.3rem",fontWeight:600,display:"block",marginBottom:"0.6rem"},children:"Your role"}),e.jsx(ue,{options:qe,value:T.role,onChange:r=>O(d=>({...d,role:r})),placeholder:"Select your team",width:"23.6rem",theme:"indigo",menuHeight:"16rem"})]}),e.jsxs("div",{style:{width:"100%",background:n.m50,borderRadius:"0.8rem",padding:"1.2rem 1.6rem",display:"flex",gap:"1rem",alignItems:"flex-start",boxSizing:"border-box"},children:[e.jsx("span",{style:{color:n.m500,fontSize:"1.8rem",marginTop:"0.1rem"},children:e.jsx(Q,{})}),e.jsx(p,{style:{fontSize:"1.3rem",color:o.m600,margin:0},children:"A 30-minute personalised walkthrough with one of our engineers. No sales pressure."})]})]})})}),e.jsxs(Oo,{$dark:t,children:[e.jsxs(l,{$gap:"1rem",children:[e.jsxs("span",{style:{fontSize:"2.2rem",fontWeight:800,color:t?s:o.m900,letterSpacing:"-0.05rem"},children:["⬡ ",e.jsx(be,{children:"Axion"})]}),e.jsx(k,{$bg:t?n.m900:n.m50,$color:t?n.m300:n.m600,children:"Beta"})]}),e.jsx(Io,{$dark:t,children:["Product","Pricing","Changelog","FAQ","Docs"].map(r=>e.jsx(Ro,{$dark:t,children:r},r))}),e.jsxs(l,{$gap:"1.2rem",$align:"center",children:[!P&&e.jsxs(l,{$gap:"0.6rem",$align:"center",style:{padding:"0.4rem 1rem",borderRadius:"0.8rem",background:t?o.m800:o.m100},children:[e.jsx("span",{style:{fontSize:"1.35rem",fontWeight:700,fontFamily:"monospace",color:t?o.m200:o.m700},children:Me}),e.jsx("span",{style:{width:"1px",height:"1.4rem",background:t?o.m600:o.m300}}),e.jsx(Se,{$online:S}),e.jsx("span",{style:{fontSize:"1.2rem",color:t?o.m400:o.m500},children:S?"Live":"Offline"})]}),!P&&e.jsx(ue,{options:Ce,value:Ue,onChange:Ye,width:"14rem",theme:"blueGray"}),!P&&e.jsx("span",{style:{width:"1px",height:"2rem",background:t?o.m700:o.m200,flexShrink:0}}),e.jsx(de,{checked:t,onChange:()=>D(!t),onLabel:"Dark",offLabel:"Light",onColor:n.m600}),e.jsx(w,{theme:"indigo",size:"small",width:13,onClick:()=>$(!0),children:"Book demo"})]})]}),e.jsxs(Ho,{children:[e.jsxs(k,{$bg:t?h.m900:h.m50,$color:t?h.m300:h.m700,style:{marginBottom:"2.4rem"},children:[e.jsx("span",{style:{fontSize:"1.4rem"},children:"✦"}),$o()," — built for modern data teams"]}),e.jsxs(eo,{style:{fontSize:P?"3.6rem":"6.4rem",fontWeight:900,lineHeight:1.1,letterSpacing:"-0.05rem",color:t?s:o.m900,marginBottom:"1.2rem"},children:["Analyse everything,",e.jsx("br",{}),e.jsx(No,{$visible:Re,children:ve[Oe]})]}),e.jsx(p,{style:{fontSize:"1.9rem",color:t?o.m300:o.m600,maxWidth:"56rem",margin:"0 auto 3.6rem",lineHeight:1.7},children:"Axion is the analytics platform that scales from startup to enterprise without changing a single query. Real-time, collaborative, and ruthlessly fast."}),e.jsxs(l,{$justify:"center",$wrap:!0,$gap:"1.6rem",style:{marginBottom:"3.2rem"},children:[e.jsx(w,{theme:"indigo",size:"large",width:22,onClick:()=>{y(I,"Welcome aboard!","Check your inbox for the activation link.")},children:"Start for free"}),e.jsx(w,{theme:"blueGray",size:"large",width:22,onClick:()=>$(!0),children:"See it live →"})]}),e.jsxs(l,{$justify:"center",$col:!0,$gap:"0.8rem",children:[e.jsx("span",{style:{fontSize:"1.3rem",color:t?o.m400:o.m500},children:"Use promo code at checkout"}),e.jsxs(Bo,{$dark:t,onClick:()=>{He("AXION2026"),y(L,"Code copied!",'"AXION2026" is on your clipboard.')},children:["AXION2026",e.jsx("span",{style:{fontSize:"1.2rem",color:ee?c.m500:t?o.m500:o.m400},children:ee?"✓ copied":"click to copy"})]})]}),e.jsxs(p,{style:{fontSize:"1.25rem",color:t?o.m500:o.m400,marginTop:"2.4rem"},children:["Window: ",J," × ",Le,"px · No credit card required · Cancel anytime"]})]}),e.jsx(C,{$dark:t}),e.jsx(v,{$compact:!0,children:e.jsx(l,{$wrap:!0,$justify:"space-between",$gap:"1.6rem",children:[{label:"Active users",value:148200,suffix:"",icon:e.jsx(ge,{}),color:n.m500,delay:"0s"},{label:"Queries / day",value:94e5,suffix:"",icon:e.jsx(Pe,{}),color:h.m600,delay:"0.1s"},{label:"Uptime SLA",value:99.99,suffix:"%",icon:e.jsx(X,{}),color:c.m600,delay:"0.2s"},{label:"Revenue tracked",value:28e8,suffix:"",icon:e.jsx(Be,{}),color:f.m600,delay:"0.3s"}].map(({label:r,value:d,suffix:g,icon:x,color:b,delay:j})=>e.jsxs(Lo,{$dark:t,$delay:j,children:[e.jsx("span",{style:{color:b,fontSize:"2.4rem"},children:x}),e.jsxs("div",{style:{fontSize:"3.2rem",fontWeight:900,color:t?s:o.m900,lineHeight:1.1,margin:"0.8rem 0 0.4rem"},children:[_(d),g]}),e.jsx("span",{style:{fontSize:"1.3rem",color:t?o.m400:o.m500},children:r})]},r))})}),e.jsx(C,{$dark:t}),e.jsxs(v,{children:[e.jsxs("div",{style:{textAlign:"center",marginBottom:"5.6rem"},children:[e.jsx(k,{$bg:t?c.m900:c.m50,$color:t?c.m300:c.m700,style:{marginBottom:"1.6rem"},children:"Everything you need"}),e.jsx(A,{style:{fontSize:"4rem",fontWeight:800,color:t?s:o.m900,letterSpacing:"-0.03rem",marginBottom:"1.2rem"},children:"Built for scale, designed for humans"}),e.jsx(p,{style:{fontSize:"1.7rem",color:t?o.m300:o.m600,maxWidth:"52rem",margin:"0 auto"},children:"Six years of engineering condensed into one platform. No compromises."})]}),e.jsx(xe,{children:Vo.map(({icon:r,color:d,iconColor:g,title:x,desc:b},j)=>Ne?e.jsxs(K,{$dark:t,$hoverable:!0,style:{animation:`${F.name} 0.4s ease both`,animationDelay:`${j*.07}s`},children:[e.jsx(Po,{$bg:t?o.m700:d,$color:t?h.m300:g,$size:"5.2rem",style:{marginBottom:"2rem"},children:r}),e.jsx(ce,{style:{color:t?s:o.m900,marginBottom:"0.8rem",fontSize:"1.8rem"},children:x}),e.jsx(p,{style:{fontSize:"1.45rem",color:t?o.m400:o.m600,lineHeight:1.7,margin:0},children:b})]},x):e.jsxs(K,{$dark:t,children:[e.jsx(R,{width:"5.2rem",height:"5.2rem",borderRadius:"1.2rem"}),e.jsxs("div",{style:{marginTop:"2rem"},children:[e.jsx(R,{width:"60%",height:"2rem",borderRadius:"0.4rem"}),e.jsx("div",{style:{marginTop:"1rem"},children:e.jsx(R,{width:"100%",height:"1.4rem",borderRadius:"0.4rem"})}),e.jsx("div",{style:{marginTop:"0.6rem"},children:e.jsx(R,{width:"80%",height:"1.4rem",borderRadius:"0.4rem"})})]})]},j))})]}),e.jsx(C,{$dark:t}),e.jsxs(v,{children:[e.jsxs("div",{style:{textAlign:"center",marginBottom:"5.6rem"},children:[e.jsxs(k,{$bg:t?f.m900:f.m50,$color:t?f.m300:f.m700,style:{marginBottom:"1.6rem"},children:[e.jsx(fo,{style:{fontSize:"1.2rem"}})," Loved by data teams"]}),e.jsxs(A,{style:{fontSize:"4rem",fontWeight:800,color:t?s:o.m900,letterSpacing:"-0.03rem",marginBottom:"1.2rem"},children:[_(4800),"+ teams trust Axion"]}),e.jsx(p,{style:{fontSize:"1.7rem",color:t?o.m300:o.m600,maxWidth:"48rem",margin:"0 auto"},children:"From seed-stage startups to Fortune 500 enterprises."})]}),e.jsx(to,{data:Xo,visibleSlides:P?1:2,hasArrow:!0,loop:!0,dragToSlide:!0,showProgress:!0,autoSlide:!0,autoSlideSec:5,renderCarousel:r=>e.jsx("div",{style:{padding:"0.8rem",height:"100%",boxSizing:"border-box"},children:e.jsxs(Go,{$dark:t,children:[e.jsxs(l,{$justify:"space-between",style:{marginBottom:"1.6rem"},children:[e.jsx(et,{rating:r.rating}),e.jsx("span",{style:{fontSize:"2rem",color:f.m400},children:e.jsx(ge,{})})]}),e.jsxs(p,{style:{fontSize:"1.55rem",color:t?o.m200:o.m700,lineHeight:1.8,marginBottom:"2.4rem"},children:['"',To(r.text,160),'"']}),e.jsxs(l,{$gap:"1.2rem",children:[e.jsx(Uo,{$bg:r.bg,children:r.avatar}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"1.5rem",fontWeight:700,color:t?s:o.m900},children:r.name}),e.jsx("div",{style:{fontSize:"1.25rem",color:t?o.m400:o.m500},children:r.role}),e.jsx("div",{style:{fontSize:"1.1rem",color:t?o.m500:o.m400,marginTop:"0.2rem"},children:ye(r.date)})]})]})]})})})]}),e.jsx(C,{$dark:t}),e.jsxs(v,{children:[e.jsxs("div",{style:{textAlign:"center",marginBottom:"5.6rem"},children:[e.jsxs(k,{$bg:t?M.m900:M.m50,$color:t?M.m300:M.m700,style:{marginBottom:"1.6rem"},children:[e.jsx(yo,{style:{fontSize:"1.2rem"}})," Simple pricing"]}),e.jsx(A,{style:{fontSize:"4rem",fontWeight:800,color:t?s:o.m900,letterSpacing:"-0.03rem",marginBottom:"2rem"},children:"Pay for what you use"}),e.jsxs(l,{$col:!0,$align:"center",$gap:"1rem",children:[e.jsx(de,{checked:B,onChange:_e,onLabel:"Annual",offLabel:"Monthly",onColor:n.m600}),e.jsx("span",{style:{fontSize:"1.3rem",fontWeight:600,color:c.m600,visibility:B?"visible":"hidden",minHeight:"1.8rem"},children:"✓ Save up to 26% with annual billing"})]})]}),e.jsx(xe,{$cols:"repeat(auto-fit, minmax(30rem, 1fr))",children:Jo.map(({name:r,monthly:d,annual:g,color:x,featured:b,features:j,cta:U})=>{const z=B?g:d;return e.jsxs(Mo,{$dark:t,$featured:b,$p:"3.2rem",children:[b&&e.jsx(Wo,{children:"Most popular"}),e.jsx(ce,{style:{color:t?s:o.m900,marginBottom:"0.4rem"},children:r}),e.jsxs("div",{style:{margin:"1.6rem 0 2.4rem"},children:[e.jsx("span",{style:{fontSize:"4.8rem",fontWeight:900,color:t?s:o.m900,lineHeight:1},children:z===0?"Free":fe(z)}),z>0&&e.jsx("span",{style:{fontSize:"1.4rem",color:t?o.m400:o.m500},children:"/ mo"}),B&&z>0&&e.jsxs("div",{style:{fontSize:"1.3rem",color:c.m600,marginTop:"0.4rem"},children:[fe(z*12)," billed annually"]})]}),e.jsx(w,{theme:b?x:"blueGray",width:"100%",style:{marginBottom:"2.4rem"},onClick:()=>{r==="Enterprise"?$(!0):y(I,`${r} plan selected!`,z===0?"Your account is ready.":`You saved ${B?"26%":"0%"} with annual billing.`)},children:U}),e.jsx(l,{$col:!0,$gap:"1.2rem",children:j.map(me=>e.jsxs(l,{$gap:"1rem",$align:"center",children:[e.jsx(ot,{}),e.jsx("span",{style:{fontSize:"1.4rem",color:t?o.m300:o.m700},children:me})]},me))})]},r)})}),e.jsx("div",{style:{textAlign:"center",marginTop:"3.2rem"},children:e.jsxs(l,{$justify:"center",$gap:"0.8rem",children:[e.jsx(xo,{style:{color:t?o.m400:o.m500,fontSize:"1.6rem"}}),e.jsx("span",{style:{fontSize:"1.35rem",color:t?o.m400:o.m500},children:"256-bit AES encryption · SOC 2 Type II · GDPR compliant"})]})})]}),e.jsx(C,{$dark:t}),e.jsxs(v,{children:[e.jsxs(l,{$justify:"space-between",$wrap:!0,$gap:"1.6rem",style:{marginBottom:"4rem"},children:[e.jsxs("div",{children:[e.jsx(A,{style:{fontSize:"3.2rem",fontWeight:800,color:t?s:o.m900,marginBottom:"0.6rem"},children:"Changelog"}),e.jsxs(p,{style:{fontSize:"1.5rem",color:t?o.m400:o.m500,margin:0},children:["What shipped recently. ",zo("updated")," every sprint."]})]}),e.jsx(w,{theme:"blueGray",size:"small",width:13,onClick:()=>y(L,"RSS feed","Subscribe via https://axion.app/changelog.rss"),children:"RSS Feed"})]}),Ke.map(r=>e.jsxs(Fo,{$dark:t,children:[e.jsx(Eo,{$type:r.type,children:r.type}),e.jsxs("div",{style:{flex:1},children:[e.jsxs(l,{$justify:"space-between",$wrap:!0,$gap:"0.8rem",style:{marginBottom:"0.4rem"},children:[e.jsxs(oo,{style:{color:t?s:o.m900,margin:0,fontSize:"1.6rem"},children:[r.version," — ",r.title]}),e.jsx("span",{style:{fontSize:"1.2rem",color:t?o.m500:o.m400},children:ye(r.date)})]}),e.jsx(p,{style:{color:t?o.m400:o.m600,fontSize:"1.45rem",margin:0},children:r.desc})]})]},r.version)),e.jsx("div",{style:{display:"flex",justifyContent:"center",marginTop:"3.2rem"},children:e.jsx(lo,{pageNumber:E,setPageNumber:Qe,totalPages:Math.ceil(ke.length/G),theme:"indigo"})})]}),e.jsx(C,{$dark:t}),e.jsxs(v,{children:[e.jsxs("div",{style:{textAlign:"center",marginBottom:"5.6rem"},children:[e.jsxs(k,{$bg:t?n.m900:n.m50,$color:t?n.m300:n.m600,style:{marginBottom:"1.6rem"},children:[e.jsx(Q,{style:{fontSize:"1.2rem"}})," Frequently asked"]}),e.jsx(A,{style:{fontSize:"4rem",fontWeight:800,color:t?s:o.m900,letterSpacing:"-0.03rem",marginBottom:"1.2rem"},children:"Questions we hear a lot"}),e.jsxs(p,{style:{fontSize:"1.7rem",color:t?o.m300:o.m600,maxWidth:"48rem",margin:"0 auto"},children:["Can't find what you're looking for?"," ",e.jsx("span",{style:{color:n.m500,cursor:"pointer"},onClick:()=>y(L,"Support","Opening chat…"),children:"Chat with us"}),"."]})]}),e.jsx("div",{style:{maxWidth:"76rem",margin:"0 auto"},children:e.jsx(mo,{items:Zo,allowMultiple:!0,activeBackground:t?o.m800:n.m50})})]}),e.jsx(C,{$dark:t}),e.jsx(v,{children:e.jsxs(Yo,{children:[e.jsxs(k,{$bg:"rgba(255,255,255,0.2)",$color:s,style:{marginBottom:"1.6rem"},children:[e.jsx(bo,{style:{fontSize:"1.2rem"}})," Stay in the loop"]}),e.jsx(A,{style:{color:s,fontSize:"3.6rem",fontWeight:800,marginBottom:"0.8rem"},children:"Get release notes in your inbox"}),e.jsx(p,{style:{color:"rgba(255,255,255,0.8)",fontSize:"1.6rem",margin:0},children:"One email per sprint. No noise. Unsubscribe any time."}),e.jsxs(_o,{children:[e.jsx(qo,{type:"email",placeholder:"you@company.com",value:re,onChange:r=>ne(r.target.value),onKeyDown:r=>r.key==="Enter"&&ae()}),e.jsx(w,{theme:"white",size:"medium",isLoading:Ve,onClick:ae,textColor:n.m700,children:"Subscribe"})]}),e.jsxs(p,{style:{color:"rgba(255,255,255,0.5)",fontSize:"1.2rem",marginTop:"1.6rem",marginBottom:0},children:["Joined by ",_(12400)," engineers already."]})]})}),e.jsxs(Qo,{children:[e.jsxs(Ko,{children:[e.jsxs("div",{children:[e.jsxs("span",{style:{fontSize:"2rem",fontWeight:800,color:s,letterSpacing:"-0.05rem"},children:["⬡ ",e.jsx(be,{children:"Axion"})]}),e.jsx(p,{style:{color:o.m400,fontSize:"1.4rem",marginTop:"1.2rem",lineHeight:1.8},children:"The analytics platform for teams that can't afford downtime. Built in public since 2020."}),e.jsxs(l,{$gap:"1.2rem",style:{marginTop:"2rem"},children:[e.jsx(ao,{isDigital:!0,theme:"indigo",size:14,showTime:!0,showTimeWithSec:!1}),e.jsxs(l,{$gap:"0.4rem",children:[e.jsx(Se,{$online:S}),e.jsxs("span",{style:{fontSize:"1.2rem",color:o.m500},children:["All systems ",S?"operational":"checking…"]})]})]})]}),[{heading:"Product",links:["Features","Pricing","Changelog","Roadmap","API"]},{heading:"Company",links:["About","Blog","Careers","Press","Legal"]},{heading:"Support",links:["Docs","Status","Community","Contact","Security"]}].map(({heading:r,links:d})=>e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"1.3rem",fontWeight:700,color:o.m200,marginBottom:"1.6rem",textTransform:"uppercase",letterSpacing:"0.08em"},children:r}),d.map(g=>e.jsx(je,{onClick:()=>y(L,g,`Navigating to ${g}…`),children:g},g))]},r))]}),e.jsx("div",{style:{maxWidth:"120rem",margin:"4rem auto 0",paddingTop:"3.2rem",borderTop:`1px solid ${o.m800}`},children:e.jsxs(l,{$justify:"space-between",$wrap:!0,$gap:"1.6rem",children:[e.jsx("span",{style:{fontSize:"1.3rem",color:o.m600},children:"© 2026 Axion, Inc. All rights reserved."}),e.jsx(l,{$gap:"0.4rem",children:["Privacy","Terms","Cookies"].map(r=>e.jsx(je,{style:{fontSize:"1.3rem"},onClick:()=>y(L,r+" Policy","Opening document…"),children:r},r))})]})})]})]})})},it={title:"Foundation/SamplePage",parameters:{layout:"fullscreen",docs:{description:{component:"A full-featured interactive landing page built entirely with meticulous-ui components, hooks, utilities, icons, and color tokens. Demonstrates real-world composition: sticky navbar, hero section, live metrics, feature grid with shimmer loading, testimonial carousel, pricing toggle, changelog pagination, FAQ accordion, newsletter, and footer — all with dark-mode support persisted via useLocalStorage."},source:{language:"jsx",code:`
import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';
import { H1, H2, H4, H5 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';
import Carousel from 'meticulous-ui/components/Carousel';
import Modal from 'meticulous-ui/components/Modal';
import Switch from 'meticulous-ui/components/Switch';
import Dropdown from 'meticulous-ui/components/Dropdown';
import { ToastContainer } from 'meticulous-ui/components/Toast';
import Shimmer from 'meticulous-ui/components/Shimmer';
import Pagination from 'meticulous-ui/components/Pagination';
import Timer from 'meticulous-ui/components/Timer';
import Accordion from 'meticulous-ui/components/Accordion';

import useLocalStorage from 'meticulous-ui/hooks/useLocalStorage';
import useToggle from 'meticulous-ui/hooks/useToggle';
import useInterval from 'meticulous-ui/hooks/useInterval';
import useTimeout from 'meticulous-ui/hooks/useTimeout';
import useCopyToClipboard from 'meticulous-ui/hooks/useCopyToClipboard';
import useOnlineStatus from 'meticulous-ui/hooks/useOnlineStatus';
import useWindowSize from 'meticulous-ui/hooks/useWindowSize';

import formatCompactNumber from 'meticulous-ui/utils/formatCompactNumber';
import formatCurrency from 'meticulous-ui/utils/formatCurrency';
import timeAgo from 'meticulous-ui/utils/timeAgo';
import truncate from 'meticulous-ui/utils/truncate';
import getGreetingByTime from 'meticulous-ui/utils/getGreetingByTime';
import capitalize from 'meticulous-ui/utils/capitalize';

// RootComponent is included inside the page itself — no external wrapper needed.
const App = () => <LandingPage />;
        `}}}},W={name:"Axion Analytics — Full Landing Page",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen",docs:{source:{language:"jsx",code:`
import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';
import Switch from 'meticulous-ui/components/Switch';
import Modal from 'meticulous-ui/components/Modal';
import Dropdown from 'meticulous-ui/components/Dropdown';
import { ToastContainer } from 'meticulous-ui/components/Toast';
import Carousel from 'meticulous-ui/components/Carousel';
import Shimmer from 'meticulous-ui/components/Shimmer';
import Pagination from 'meticulous-ui/components/Pagination';
import Timer from 'meticulous-ui/components/Timer';
import { H1, H2, H4 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';

import useLocalStorage from 'meticulous-ui/hooks/useLocalStorage';
import useToggle from 'meticulous-ui/hooks/useToggle';
import useInterval from 'meticulous-ui/hooks/useInterval';
import useTimeout from 'meticulous-ui/hooks/useTimeout';
import useCopyToClipboard from 'meticulous-ui/hooks/useCopyToClipboard';
import useOnlineStatus from 'meticulous-ui/hooks/useOnlineStatus';
import useWindowSize from 'meticulous-ui/hooks/useWindowSize';

import formatCompactNumber from 'meticulous-ui/utils/formatCompactNumber';
import formatCurrency from 'meticulous-ui/utils/formatCurrency';
import timeAgo from 'meticulous-ui/utils/timeAgo';
import truncate from 'meticulous-ui/utils/truncate';
import getGreetingByTime from 'meticulous-ui/utils/getGreetingByTime';
import capitalize from 'meticulous-ui/utils/capitalize';

import indigo from 'meticulous-ui/colors/indigo';
import cyan from 'meticulous-ui/colors/cyan';
import blueGray from 'meticulous-ui/colors/blueGray';
import green from 'meticulous-ui/colors/green';
import white from 'meticulous-ui/colors/white';

// RootComponent is self-contained inside the page component.
// Dark-mode preference is persisted across sessions via useLocalStorage.
const LandingPage = () => {
  const [isDark, setIsDark] = useLocalStorage('axion-dark', false);
  const isOnline = useOnlineStatus();
  const { width: windowWidth } = useWindowSize();
  const isMobile = windowWidth < 768;

  const [isAnnual, toggleAnnual] = useToggle(false);
  const [demoModalOpen, toggleDemoModal] = useToggle(false);
  const [toasts, setToasts] = useState([]);

  const pushToast = (type, title, subtitle) => {
    const id = \`\${type}-\${Math.random().toString(16).slice(2)}\`;
    setToasts((prev) => [
      ...prev,
      { id, type, title, subtitle, onExpire: () => setToasts((p) => p.filter((t) => t.id !== id)) },
    ]);
  };

  return (
    <RootComponent isDark={isDark}>
      <ToastContainer toasts={toasts} />
      <div onWheel={(e) => e.stopPropagation()}>
        <Modal isOpen={demoModalOpen} onClose={() => toggleDemoModal(false)} title="Book a live demo" width="52rem">
          <Dropdown options={roleOptions} value={role} onChange={setRole} placeholder="Select your team" width="100%" theme="indigo" menuHeight="16rem" />
        </Modal>
      </div>
      {/* Sticky Navbar */}
      <nav>
        <Switch checked={isDark} onChange={() => setIsDark(!isDark)} onLabel="Dark" offLabel="Light" onColor={indigo.m600} />
        <Button theme="indigo" size="small" width={13} onClick={() => toggleDemoModal(true)}>Book demo</Button>
      </nav>
      {/* Hero */}
      <section>
        <H1>{getGreetingByTime()} — Analyse everything</H1>
        <P>The analytics platform built for modern data teams.</P>
        <Button theme="indigo" size="large" onClick={() => pushToast('success', 'Welcome!', 'Check your inbox.')}>
          Start for free
        </Button>
      </section>
      {/* Metrics bar */}
      <section>
        <div>{formatCompactNumber(148200)} active users</div>
        <div>{formatCompactNumber(9400000)} queries / day</div>
      </section>
      {/* Testimonials */}
      <Carousel data={testimonials} visibleSlides={isMobile ? 1 : 2} hasArrow loop autoSlide autoSlideSec={5}
        renderCarousel={(item) => (
          <P>"{truncate(item.text, 160)}" — {item.name} · {timeAgo(item.date)}</P>
        )}
      />
      {/* Pricing */}
      <section>
        <Switch checked={isAnnual} onChange={toggleAnnual} onLabel="Annual" offLabel="Monthly" />
        <span style={{ visibility: isAnnual ? 'visible' : 'hidden' }}>Save up to 26% with annual billing</span>
        {plans.map(({ name, monthly, annual }) => (
          <div key={name}>
            <H4>{name}</H4>
            <span>{isAnnual ? formatCurrency(annual) : formatCurrency(monthly)} / mo</span>
          </div>
        ))}
      </section>
      {/* Changelog */}
      <section>
        <P>{capitalize('updated')} every sprint.</P>
        <Pagination pageNumber={page} setPageNumber={setPage} totalPages={3} theme="indigo" />
      </section>
      {/* Footer */}
      <footer>
        <Timer isDigital theme="indigo" size={14} showTime showTimeWithSec={false} />
        <span>{isOnline ? 'All systems operational' : 'Checking…'}</span>
      </footer>
    </RootComponent>
  );
};
        `}}},render:(i,{globals:t})=>e.jsx(tt,{startsDark:t.colorMode==="dark"})};var $e,Te,ze;W.parameters={...W.parameters,docs:{...($e=W.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: 'Axion Analytics — Full Landing Page',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    layout: 'fullscreen',
    docs: {
      source: {
        language: 'jsx',
        // Source shown in the Docs tab — a representative excerpt of the page structure.
        code: \`
import RootComponent from 'meticulous-ui/components/RootComponent';
import Button from 'meticulous-ui/components/Button';
import Switch from 'meticulous-ui/components/Switch';
import Modal from 'meticulous-ui/components/Modal';
import Dropdown from 'meticulous-ui/components/Dropdown';
import { ToastContainer } from 'meticulous-ui/components/Toast';
import Carousel from 'meticulous-ui/components/Carousel';
import Shimmer from 'meticulous-ui/components/Shimmer';
import Pagination from 'meticulous-ui/components/Pagination';
import Timer from 'meticulous-ui/components/Timer';
import { H1, H2, H4 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';

import useLocalStorage from 'meticulous-ui/hooks/useLocalStorage';
import useToggle from 'meticulous-ui/hooks/useToggle';
import useInterval from 'meticulous-ui/hooks/useInterval';
import useTimeout from 'meticulous-ui/hooks/useTimeout';
import useCopyToClipboard from 'meticulous-ui/hooks/useCopyToClipboard';
import useOnlineStatus from 'meticulous-ui/hooks/useOnlineStatus';
import useWindowSize from 'meticulous-ui/hooks/useWindowSize';

import formatCompactNumber from 'meticulous-ui/utils/formatCompactNumber';
import formatCurrency from 'meticulous-ui/utils/formatCurrency';
import timeAgo from 'meticulous-ui/utils/timeAgo';
import truncate from 'meticulous-ui/utils/truncate';
import getGreetingByTime from 'meticulous-ui/utils/getGreetingByTime';
import capitalize from 'meticulous-ui/utils/capitalize';

import indigo from 'meticulous-ui/colors/indigo';
import cyan from 'meticulous-ui/colors/cyan';
import blueGray from 'meticulous-ui/colors/blueGray';
import green from 'meticulous-ui/colors/green';
import white from 'meticulous-ui/colors/white';

// RootComponent is self-contained inside the page component.
// Dark-mode preference is persisted across sessions via useLocalStorage.
const LandingPage = () => {
  const [isDark, setIsDark] = useLocalStorage('axion-dark', false);
  const isOnline = useOnlineStatus();
  const { width: windowWidth } = useWindowSize();
  const isMobile = windowWidth < 768;

  const [isAnnual, toggleAnnual] = useToggle(false);
  const [demoModalOpen, toggleDemoModal] = useToggle(false);
  const [toasts, setToasts] = useState([]);

  const pushToast = (type, title, subtitle) => {
    const id = \\\`\\\${type}-\\\${Math.random().toString(16).slice(2)}\\\`;
    setToasts((prev) => [
      ...prev,
      { id, type, title, subtitle, onExpire: () => setToasts((p) => p.filter((t) => t.id !== id)) },
    ]);
  };

  return (
    <RootComponent isDark={isDark}>
      <ToastContainer toasts={toasts} />
      <div onWheel={(e) => e.stopPropagation()}>
        <Modal isOpen={demoModalOpen} onClose={() => toggleDemoModal(false)} title="Book a live demo" width="52rem">
          <Dropdown options={roleOptions} value={role} onChange={setRole} placeholder="Select your team" width="100%" theme="indigo" menuHeight="16rem" />
        </Modal>
      </div>
      {/* Sticky Navbar */}
      <nav>
        <Switch checked={isDark} onChange={() => setIsDark(!isDark)} onLabel="Dark" offLabel="Light" onColor={indigo.m600} />
        <Button theme="indigo" size="small" width={13} onClick={() => toggleDemoModal(true)}>Book demo</Button>
      </nav>
      {/* Hero */}
      <section>
        <H1>{getGreetingByTime()} — Analyse everything</H1>
        <P>The analytics platform built for modern data teams.</P>
        <Button theme="indigo" size="large" onClick={() => pushToast('success', 'Welcome!', 'Check your inbox.')}>
          Start for free
        </Button>
      </section>
      {/* Metrics bar */}
      <section>
        <div>{formatCompactNumber(148200)} active users</div>
        <div>{formatCompactNumber(9400000)} queries / day</div>
      </section>
      {/* Testimonials */}
      <Carousel data={testimonials} visibleSlides={isMobile ? 1 : 2} hasArrow loop autoSlide autoSlideSec={5}
        renderCarousel={(item) => (
          <P>"{truncate(item.text, 160)}" — {item.name} · {timeAgo(item.date)}</P>
        )}
      />
      {/* Pricing */}
      <section>
        <Switch checked={isAnnual} onChange={toggleAnnual} onLabel="Annual" offLabel="Monthly" />
        <span style={{ visibility: isAnnual ? 'visible' : 'hidden' }}>Save up to 26% with annual billing</span>
        {plans.map(({ name, monthly, annual }) => (
          <div key={name}>
            <H4>{name}</H4>
            <span>{isAnnual ? formatCurrency(annual) : formatCurrency(monthly)} / mo</span>
          </div>
        ))}
      </section>
      {/* Changelog */}
      <section>
        <P>{capitalize('updated')} every sprint.</P>
        <Pagination pageNumber={page} setPageNumber={setPage} totalPages={3} theme="indigo" />
      </section>
      {/* Footer */}
      <footer>
        <Timer isDigital theme="indigo" size={14} showTime showTimeWithSec={false} />
        <span>{isOnline ? 'All systems operational' : 'Checking…'}</span>
      </footer>
    </RootComponent>
  );
};
        \`
      }
    }
  },
  render: (_, {
    globals
  }) => <LandingPage startsDark={globals.colorMode === 'dark'} />
}`,...(ze=(Te=W.parameters)==null?void 0:Te.docs)==null?void 0:ze.source}}};const rt=["Default"],It=Object.freeze(Object.defineProperty({__proto__:null,Default:W,__namedExportsOrder:rt,default:it},Symbol.toStringTag,{value:"Module"}));export{W as D,It as S};
