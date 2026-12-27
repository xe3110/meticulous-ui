import{J as T,Z as E,W as S,R as D,B as m,E as u,g as o,w as F,A as M,j as t,D as V,r as i,F as H}from"./iframe-8L9OTVvQ.js";import{r as Q}from"./index-CZNFsoAK.js";import{P as s}from"./index-Chjan2kp.js";import{C as X}from"./Close-B3_f1DrX.js";import{C as ee}from"./Check-D7Mz3_Zg.js";import{W as te,I as re}from"./WarningTriangleFilled-E7kFNWL7.js";const I="success",p="warning",O="info",l="error",se={main:T.m500,side:T.m100,bg:T.m50},G={[I]:{main:D.m500,side:D.m100,bg:D.m50},[p]:{main:S.m500,side:S.m100,bg:S.m50},[O]:se,[l]:{main:E.m500,side:E.m100,bg:E.m50}},ie=({main:e})=>({main:e,side:`color-mix(in srgb, ${e} 45%, ${m.m900})`,bg:`color-mix(in srgb, ${e} 18%, ${m.m900})`}),oe=Object.fromEntries(Object.entries(G).map(([e,r])=>[e,ie(r)])),B=()=>{},ae=u`
  from { transform: scale(0); }
  to   { transform: scale(1); }
`,ne=u`
  from { transform: translate(-50%, -50%) scale(0); }
  to   { transform: translate(-50%, -50%) scale(1); }
`,de=u`
  from {
    opacity: 0;
    transform: translateX(100%); /* Start off-screen to the right */
  }
  to {
    opacity: 1;
    transform: translateX(0); /* Move to its final position */
  }
`,ce=u`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100%); /* Move off-screen to the right */
  }
`,me=o.div`
  ${({$scope:e})=>e}
  position: fixed;
  top: 1.6rem;
  right: 1.6rem;
  z-index: 9999;

  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`,le=o.div`
  ${({$scope:e})=>e}
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${({$bg:e})=>e};
  height: 7.68rem;
  width: 44.8rem;
  border-radius: 1.28rem;
  padding: 0.64rem 2.56rem;
  box-shadow: rgba(0, 0, 0, 0.14) 0px 3px 8px;
  transition: all 0.5s ease;

  &.fade-in {
    opacity: 1;
    animation: ${de} 0.5s ease-out forwards; /* slide down + fade */
  }

  &.fade-out {
    opacity: 0;
    animation: ${ce} 0.5s ease-in forwards; /* slide right */
  }

  @media screen and (max-width: 768px) {
    height: 5.76rem;
    width: 33.6rem;
    border-radius: 0.96rem;
    padding: 0.48rem 1.28rem;
  }

  @media screen and (max-width: 480px) {
    height: 5.2rem;
    width: 30rem;
    border-radius: 0.88rem;
    padding: 0.44rem 1.12rem;
  }

  @media screen and (max-width: 380px) {
    height: 4.8rem;
    width: 27rem;
    border-radius: 0.8rem;
    padding: 0.4rem 1rem;
  }
`,ue=o.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: ${F};
  width: 2.88rem;
  height: 2.88rem;
  border-radius: 50%;

  @media screen and (max-width: 768px) {
    width: 2.16rem;
    height: 2.16rem;
  }

  @media screen and (max-width: 480px) {
    width: 1.92rem;
    height: 1.92rem;
  }

  @media screen and (max-width: 380px) {
    width: 1.76rem;
    height: 1.76rem;
  }
`,fe=o.div`
  position: relative;
  width: 6.4rem;
  height: 6.4rem;
  border-radius: 50%;
  background-color: ${({$side:e})=>e};
  animation: ${ae} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both;

  @media screen and (max-width: 768px) {
    width: 4.8rem;
    height: 4.8rem;
  }

  @media screen and (max-width: 480px) {
    width: 4.3rem;
    height: 4.3rem;
  }

  @media screen and (max-width: 380px) {
    width: 3.9rem;
    height: 3.9rem;
  }
`,he=o.div`
  position: absolute;
  top: ${({$isWarning:e})=>e?"49%":"50%"};
  left: 50%;
  transform: translate(-50%, -50%);
  width: ${({size:e})=>e}rem;
  height: ${({size:e})=>e}rem;
  display: flex;
  align-items: center;
  justify-content: center;

  @media screen and (max-width: 768px) {
    top: 42.8%;
    left: 42.8%;
    transform: translate(
      ${({$isWarning:e})=>e?"-45.8%":"-42.8%"},
      ${({$isWarning:e})=>e?"-50.8%":"-42.8%"}
    );
    scale: 0.75;
  }
`,pe=o.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  background-color: ${({$main:e})=>e};
  animation: ${ne} 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.65s both;

  @media screen and (max-width: 768px) {
    width: 3.6rem;
    height: 3.6rem;
  }

  @media screen and (max-width: 480px) {
    width: 3.2rem;
    height: 3.2rem;
  }

  @media screen and (max-width: 380px) {
    width: 2.9rem;
    height: 2.9rem;
  }
`,z=75.4,ge=u`
  from { stroke-dashoffset: ${z}; }
  to   { stroke-dashoffset: 0; }
`,xe=o.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.8rem;
  height: 2.8rem;
  cursor: pointer;
`,we=o.svg`
  position: absolute;
  inset: 0;
  transform: ${({$hasClockwiseRotation:e})=>e?"rotate(-90deg)":"rotate(90deg) scaleX(-1)"};
  pointer-events: none;

  circle {
    fill: none;
    stroke: ${({$color:e})=>e};
    stroke-width: 2;
    stroke-linecap: round;
    stroke-dasharray: ${z};
  }

  circle:first-child {
    opacity: 0.15;
    stroke-dashoffset: 0;
  }

  circle:last-child {
    stroke-dashoffset: ${z};
    animation: ${ge} ${({$duration:e})=>e-.5}s linear forwards;
    animation-play-state: ${({$paused:e})=>e?"paused":"running"};
  }
`,be=o.div`
  font-weight: 600;
  font-size: 1.92rem;
  color: ${M("textPrimary",m.m800)};

  @media screen and (max-width: 480px) {
    font-size: 1.72rem;
  }

  @media screen and (max-width: 380px) {
    font-size: 1.56rem;
  }
`,$e=o.div`
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
  width: 33.6rem;

  @media screen and (max-width: 768px) {
    width: 24rem;
  }

  @media screen and (max-width: 480px) {
    width: 21rem;
  }

  @media screen and (max-width: 380px) {
    max-width: 18rem;
    width: auto;
  }
`,ye=o.div`
  font-weight: 400;
  font-size: 1.6rem;
  color: ${M("textSecondary",m.m700)};

  @media screen and (max-width: 480px) {
    font-size: 1.44rem;
  }

  @media screen and (max-width: 380px) {
    font-size: 1.32rem;
  }
`,ve=(e,r)=>e===l?t.jsx(X,{size:16,color:r}):e===I?t.jsx(ee,{size:18,color:r}):e===p?t.jsx(te,{size:28,color:F}):t.jsx(re,{size:22,color:r}),ke=e=>e===l?1.6:e===I?1.76:e===p?2.8:2.08,je=({type:e,$main:r,$side:a})=>{const n=ve(e,r),d=e===p;return t.jsxs(fe,{"aria-hidden":"true",$side:a,children:[t.jsx(pe,{$main:r}),!d&&t.jsx(ue,{$main:r,type:e}),t.jsx(he,{size:ke(e),$isWarning:d,children:n})]})},Ce=[],Re=({toasts:e=Ce,isDark:r,...a})=>{const{isDark:n,scope:d}=V(r,{isPortal:!0}),[g,f]=i.useState(e),[x,w]=i.useState(!1);if(i.useEffect(()=>{w(!0)},[]),i.useEffect(()=>{f(e)},[e]),!x)return null;const b=({type:$,id:y,title:c,subtitle:v,duration:h,onExpire:k=B},j)=>i.createElement(P,{type:$,title:c,subtitle:v,duration:h,key:y,onExpire:k});return Q.createPortal(t.jsx(H,{value:n,children:t.jsx(me,{$scope:d,...a,children:[...g].reverse().map(b)})}),document.body)};Re.propTypes={isDark:s.bool,toasts:s.arrayOf(s.shape({id:s.any,type:s.string,title:s.string,subtitle:s.string,duration:s.number,onExpire:s.func}))};const _=(e,r,a)=>()=>{e(!0),setTimeout(()=>{r(!1),a()},500)},P=({type:e=O,visible:r=!0,duration:a=5,onExpire:n=B,hasClockwiseRotation:d=!1,title:g,subtitle:f,isDark:x,...w})=>{var W;const{isDark:b,scope:$}=V(x),[y,c]=i.useState(r),[v,h]=i.useState(!1),[k,j]=i.useState(!1),C=i.useRef(null),R=i.useRef((a-.5)*1e3),L=i.useRef(null),N=Z=>{L.current=Date.now(),C.current=setTimeout(_(h,c,n),Z)};i.useEffect(()=>{c(r)},[r]),i.useEffect(()=>(N(R.current),()=>clearTimeout(C.current)),[]);const U=()=>{clearTimeout(C.current),R.current-=Date.now()-L.current,j(!0)},J=()=>{j(!1),N(R.current)},q=b?oe:G,{main:A,side:K,bg:Y}=(W=q[e])!=null?W:q[O];if(y)return t.jsxs(le,{$bg:Y,$scope:$,role:e===l?"alert":"status","aria-live":e===l?"assertive":"polite","aria-atomic":"true",className:`${v?"fade-out":"fade-in"}`,onMouseEnter:U,onMouseLeave:J,...w,children:[t.jsx(je,{type:e,$main:A,$side:K}),t.jsxs($e,{children:[t.jsx(be,{children:g}),f&&t.jsx(ye,{children:f})]}),t.jsxs(xe,{onClick:_(h,c,n),children:[t.jsxs(we,{"aria-hidden":"true",viewBox:"0 0 28 28",$duration:a,$color:A,$paused:k,$hasClockwiseRotation:d,children:[t.jsx("circle",{cx:"14",cy:"14",r:"12"}),t.jsx("circle",{cx:"14",cy:"14",r:"12"})]}),t.jsx(X,{"aria-label":"Close notification",size:13,color:M("textSecondary",m.m600)})]})]})};P.propTypes={isDark:s.bool,type:s.string,visible:s.bool,duration:s.number,onExpire:s.func,hasClockwiseRotation:s.bool,title:s.string,subtitle:s.string};P.__docgenInfo={description:"",methods:[],displayName:"Toast",props:{type:{defaultValue:{value:"'info'",computed:!1},description:"Notification variant: `'info'`, `'success'`, `'warning'`, or `'error'`. Defaults to `'info'`",type:{name:"string"},required:!1},visible:{defaultValue:{value:"true",computed:!1},description:"Controls initial visibility. Defaults to `true`",type:{name:"bool"},required:!1},duration:{defaultValue:{value:"5",computed:!1},description:"Auto-dismiss delay in seconds. Defaults to `5`",type:{name:"number"},required:!1},onExpire:{defaultValue:{value:"() => {}",computed:!1},description:"Called when the toast auto-dismisses or is closed",type:{name:"func"},required:!1},hasClockwiseRotation:{defaultValue:{value:"false",computed:!1},description:"Reverses the progress ring rotation direction",type:{name:"bool"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},title:{description:"Primary notification text",type:{name:"string"},required:!1},subtitle:{description:"Secondary detail text shown below the title",type:{name:"string"},required:!1}}};export{l as E,O as I,I as S,P as T,p as W,Re as a};
