import{g as a,j as e,r as n,w as c,I as b,C as Te,Z as De,E as $,D as Ae}from"./iframe-8L9OTVvQ.js";import{P as o}from"./index-Chjan2kp.js";import{A as Re,M as Me,b as Ce,a as Ie,C as Pe}from"./MediaStopFilled-Ep3h88mk.js";import{g as Ee}from"./getPalette-vIhtmEoo.js";const ze=a.div`
  width: 100%;
  height: 100%;
  border-radius: ${({$borderRadius:t})=>t};
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  background:
    radial-gradient(
      60rem 22rem at 50% 45%,
      rgba(20, 40, 20, 0.06),
      rgba(10, 25, 10, 0.02) 50%,
      transparent 70%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.18) 0%,
      rgba(255, 255, 255, 0.06) 40%,
      rgba(255, 255, 255, 0.03) 100%
    );

  box-shadow:
    0 3rem 6rem rgba(7, 22, 10, 0.3),
    0 2px 0 rgba(255, 255, 255, 0.03) inset;

  border: 1px solid rgba(255, 255, 255, 0.25);
  color: rgba(8, 34, 16, 0.95);

  ::before {
    content: '';
    position: absolute;
    left: -12%;
    top: -24%;
    width: 62%;
    height: 62%;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.24),
      rgba(255, 255, 255, 0.06) 40%,
      transparent 60%
    );
    filter: blur(4.6rem);
    opacity: 0.85;
    pointer-events: none;
    transform: translateZ(0);
  }

  ::after {
    content: '';
    position: absolute;
    right: -6%;
    bottom: -18%;
    width: 68%;
    height: 68%;
    border-radius: 50%;
    background: radial-gradient(
      circle at 30% 40%,
      rgba(255, 255, 255, 0.08),
      rgba(255, 255, 255, 0.01) 40%,
      transparent 70%
    );
    filter: blur(5.4rem);
    opacity: 0.45;
    pointer-events: none;
    transform: translateZ(0);
  }
`,J=({border:t="none",borderRadius:s=0,...l})=>e.jsx(ze,{$border:t,$borderRadius:s,...l});J.__docgenInfo={description:"",methods:[],displayName:"Glass",props:{border:{defaultValue:{value:"'none'",computed:!1},required:!1},borderRadius:{defaultValue:{value:"0",computed:!1},required:!1}}};const Ne=a.svg``,x=33,k=2*Math.PI*x,Q=({progress:t})=>{const s=n.useRef(null),l=2*Math.PI*t,u=50+x*Math.cos(l),d=48+x*Math.sin(l);return n.useEffect(()=>{const p=k*(1-t);s.current.style.strokeDashoffset=p},[t]),e.jsxs(Ne,{viewBox:"0 0 100 100",width:"100%",height:"100%",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:"ambient-glow",x:"-40%",y:"-40%",width:"180%",height:"180%",children:[e.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"3.5",result:"blur"}),e.jsx("feComposite",{in:"blur",in2:"SourceGraphic",operator:"over"})]}),e.jsxs("filter",{id:"arc-glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"0.7",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),e.jsxs("filter",{id:"head-glow",x:"-150%",y:"-150%",width:"400%",height:"400%",children:[e.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"1.6",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),e.jsxs("g",{transform:"rotate(-90, 50, 48)",children:[t>.005&&e.jsx("circle",{cx:50,cy:48,r:x,stroke:"rgba(255,255,255,0.09)",strokeWidth:6,fill:"none",strokeDasharray:k,strokeDashoffset:k*(1-t),filter:"url(#ambient-glow)"}),e.jsx("circle",{cx:50,cy:48,r:x,stroke:"rgba(0,0,0,0.28)",strokeWidth:4,fill:"none"}),e.jsx("circle",{cx:50,cy:48,r:x,stroke:"rgba(255,255,255,.14)",strokeWidth:1.4,fill:"none"}),e.jsx("circle",{ref:s,cx:50,cy:48,r:x,stroke:c,strokeWidth:2,fill:"none",strokeLinecap:"round",strokeDasharray:k,strokeDashoffset:k,filter:"url(#arc-glow)",style:{transition:"stroke-dashoffset 0.2s linear"}}),t>.005&&e.jsx("circle",{cx:u,cy:d,r:1.8,fill:c,filter:"url(#head-glow)",style:{transition:"cx 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), cy 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)"}})]})]})};Q.__docgenInfo={description:"",methods:[],displayName:"TimerRing"};const r=t=>({$size:s})=>s/t,Y=1,qe=16.67,U=1.67,We=3.404,_e=({$theme:t,$isDark:s})=>{var l;return(l=Ee(t))==null?void 0:l[s?"m800":"m500"]},N=b`
  position: absolute;
  bottom: 50%;
  transform-origin: bottom;
  border-radius: 4px;
  transition: rotate 0.3s ease-in-out;
  rotate: var(--hand-rotate);
`,Ve=a.div`
  position: relative;
  height: ${r(Y)}rem;
  width: ${r(Y)}rem;
  border-radius: ${r(qe)}rem;
  background-color: ${_e};
`,Ge=a.div`
  position: absolute;
  left: 50%;
  top: 48%;
  width: ${r(U)}rem;
  height: ${r(U)}rem;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.16);
  pointer-events: none;
`,K=a.div`
  position: absolute;
  left: 50%;
  top: 48%;
  transform: translate(-50%, -50%);
`,Z=a.div`
  color: ${c};
  font-size: ${r(13.33)}rem;
  font-weight: 650;
  text-align: center;
  opacity: 0.84;
`,Fe=a.span`
  position: absolute;
  width: ${r(120)}rem;
  height: ${r(120)}rem;
  background: rgba(255, 255, 255, 0.4);
  transform-origin: ${r(We)}rem;
  border-radius: 2px;
  rotate: ${({$i:t})=>`${t*6}deg`};

  &:nth-child(5n) {
    width: ${r(90)}rem;
    height: ${r(90)}rem;
    background: rgba(255, 255, 255, 0.7);
  }

  &:nth-child(15n) {
    width: ${r(50)}rem;
    height: ${r(130)}rem;
    background: rgba(255, 255, 255);
  }
`,Oe=a.div`
  position: relative;
  height: 100%;
  width: 100%;
`,Be=a.div`
  position: absolute;
  left: 1.6%;
  top: 43.8%;
  transform: translate(-50%, -50%) rotate(6.7deg);
`,He=a.div`
  ${N};
  width: ${r(50)}rem;
  height: ${r(5.33)}rem;
  background: ${c};
`,Xe=a.div`
  ${N};
  width: ${r(80)}rem;
  height: ${r(4)}rem;
  background: ${Te.m200};
`,Le=a.div`
  ${N};
  width: ${r(133.33)}rem;
  height: ${r(3.64)}rem;
  background: ${De.m800};
`,ee=$`
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.9); }
`,Ye=$`
  from { opacity: 0; transform: translateY(-5px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ue=$`
  from { opacity: 0; transform: translateX(-50%) translateY(calc(-100% + 8px)) scale(0.9); }
  to   { opacity: 1; transform: translateX(-50%) translateY(-100%) scale(1); }
`,Ke=$`
  from { opacity: 1; transform: translateX(-50%) translateY(-100%) scale(1); }
  to   { opacity: 0; transform: translateX(-50%) translateY(calc(-100% + 8px)) scale(0.85); }
`,yt=a.span`
  display: inline-block;
  animation: ${Ye} 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) both;
`,Ze=$`
  0%   { opacity: 0; }
  100% { opacity: 1; }
`,Je=a.span`
  animation: ${Ze} 0.35s ease-out forwards;
`,Qe=$`
  0%   { transform: perspective(200px) rotateX(0deg); }
  100% { transform: perspective(200px) rotateX(-90deg); }
`,et=$`
  0%   { transform: perspective(200px) rotateX(90deg); }
  100% { transform: perspective(200px) rotateX(0deg); }
`,tt=a.span`
  display: inline-block;
  ${({$phase:t})=>t==="out"&&b`
      animation: ${Qe} 0.14s ease-in forwards;
    `}
  ${({$phase:t})=>t==="in"&&b`
      animation: ${et} 0.14s ease-out forwards;
    `}
`,rt=a.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(
    ellipse 88% 88% at 50% 48%,
    rgba(0, 0, 0, 0) 18%,
    rgba(0, 0, 0, 0.05) 42%,
    rgba(0, 0, 0, 0.16) 65%,
    rgba(0, 0, 0, 0.3) 85%,
    rgba(0, 0, 0, 0.42) 100%
  );
  ${({$dismissing:t})=>t&&b`
      animation: ${ee} 0.6s ease-out forwards;
    `}
`,at=a.div`
  position: absolute;
  left: 50%;
  top: calc(${r(100/12)}rem - ${r(55)}rem);
  display: flex;
  align-items: center;
  gap: 0.3em;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.82);
  font-size: ${r(21)}rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 0.22em 0.6em;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  pointer-events: none;
  animation: ${({$dismissing:t})=>t?b`
          ${Ke} 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards
        `:b`
          ${Ue} 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both
        `};
`,it=a.div`
  position: absolute;
  bottom: 6%;
  left: 8%;
  display: flex;
  align-items: center;
  gap: ${r(50)}rem;

  ${({$noActions:t})=>t&&b`
      pointer-events: none;
      opacity: 0.5;
    `}
`,ot=a.div`
  position: absolute;
  bottom: 6%;
  right: 8%;
  border-radius: ${r(50)}rem;
`,T=a.button`
  position: relative;
  height: ${r(8.33)}rem;
  width: ${r(8.33)}rem;
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${r(50)}rem;
  padding: 0;

  &:focus-visible {
    outline: 2px solid ${c};
    outline-offset: 2px;
  }
`,st=a(Re)`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`,nt=a(Me)`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`,lt=a(Ce)`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`,dt=a(Ie)`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`,ct=a.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,ut=a.div`
  position: absolute;
  width: ${r(35)}rem;
  height: ${r(35)}rem;
  border-radius: 50%;
  background-color: ${c};
  left: calc(-${r(70)}rem);
  top: calc(-${r(100/33)}rem - ${r(70)}rem);
`,mt=a.div`
  position: absolute;
  left: 50%;
  top: 48%;
  width: 0;
  height: 0;
  rotate: var(--bullet-rotate);
  transform-origin: 0 0;
  transition: rotate 0.3s ease;
  ${({$dismissing:t})=>t&&b`
      animation: ${ee} 0.6s ease-out forwards;
    `}
`,pt=({value:t})=>{const[s,l]=n.useState(t),[u,d]=n.useState(null);n.useEffect(()=>{t!==s&&d("out")},[t]);const p=()=>{u==="out"?(l(t),d("in")):d(null)};return e.jsx(tt,{$phase:u,onAnimationEnd:p,children:s})},v=()=>{},ht=t=>()=>{const u=new Date().toLocaleString("en-Us",{hour12:!0,timeZone:t}).split(", ")[1].split(" ")[0],[d,p,h]=u.split(":").map(Number);return{second:h*6,minute:p*6+h*.1,hour:d%12*30+p*.5}},te=({theme:t,color:s="green",showTime:l=!0,showTimeWithSec:u=!0,timeZone:d="Asia/Kolkata",isDigital:p=!0,timerSeconds:h=0,onTimerAdd:re=v,onTimerComplete:ae=v,onTimerRemove:ie=v,onTimerPause:oe=v,onTimerPlay:se=v,size:q=30,isDark:ne,...le})=>{const{isDark:de}=Ae(ne),[D,ce]=n.useState(new Date),[m,A]=n.useState(0),[S,R]=n.useState(!1),[M,ue]=n.useState(ht(d)),[me,C]=n.useState(0),[y,I]=n.useState(!1),W=n.useRef(S),i=Math.round(q),P=Math.round(14*q/20);n.useEffect(()=>{W.current=S},[S]);const pe=()=>{A(h),C(h%60*6),R(!1),re()},he=()=>{I(!0),ie()},fe=()=>{A(0),C(0),I(!1)},be=()=>{R(!0),oe()},ge=()=>{R(!1),se()};n.useEffect(()=>{const j=setInterval(()=>{const g=new Date;ce(g),ue(f=>{const ye=g.toLocaleString("en-Us",{hour12:!0,timeZone:d}).split(", ")[1].split(" ")[0],[je,O,B]=ye.split(":").map(Number),ke=B*6,ve=O*6+B*.1,Se=je%12*30+O*.5,z=(H,X)=>{const L=H%360;return H-L+X+(X<L?360:0)};return{second:z(f.second,ke),minute:z(f.minute,ve),hour:z(f.hour,Se)}}),W.current||(A(f=>(f-1===0&&(ae(),I(!0)),f-1)),C(f=>f-6))},1e3);return()=>clearInterval(j)},[]);const E=D.toLocaleString("en-Us",{hour12:!0,timeZone:d}).split(", ")[1],_=E.split(" ")[0],V=E.split(" ")[1],G=E.split(":").slice(0,2).join(":"),w=!(Number.isInteger(m)&&m>0),xe=String(Math.floor(m/60)).padStart(2,"0"),$e=String(m%60).padStart(2,"0"),we=`${xe}:${$e}`,F=`${u?_:G} ${V}`;return e.jsxs(Ve,{$theme:t!=null?t:s,$isDark:de,role:"region","aria-label":"Clock",$size:i,...le,children:[e.jsx(J,{borderRadius:`${r(16.67)({$size:i})}rem`,"aria-hidden":"true"}),(!w||y)&&e.jsxs(e.Fragment,{children:[e.jsx(rt,{$dismissing:y,onAnimationEnd:fe,"aria-hidden":"true",children:e.jsx(Q,{progress:m>=60?1:m%60/60})}),e.jsx(mt,{$size:i,style:{"--bullet-rotate":`${me}deg`},$dismissing:y,"aria-hidden":"true",children:e.jsx(ut,{$size:i})}),e.jsx(ct,{role:"timer","aria-live":"polite","aria-label":`${m} seconds remaining`})]}),l&&e.jsxs(e.Fragment,{children:[e.jsx(Ge,{"aria-hidden":"true",$size:i,children:e.jsx(Oe,{children:e.jsx(Be,{"aria-hidden":"true",children:[...Array(60)].map((j,g)=>e.jsx(Fe,{$i:g,$size:i},g))})})}),p?e.jsxs(K,{as:"time",dateTime:D.toISOString(),"aria-label":F,children:[e.jsx(Z,{$size:i,"aria-hidden":"true",children:u?_:G}),e.jsx(Z,{$size:i,"aria-hidden":"true",children:V})]}):e.jsxs(K,{as:"time",dateTime:D.toISOString(),"aria-label":F,children:[e.jsx(He,{$size:i,style:{"--hand-rotate":`${M.hour}deg`},"aria-hidden":"true"}),e.jsx(Xe,{$size:i,style:{"--hand-rotate":`${M.minute}deg`},"aria-hidden":"true"}),e.jsx(Le,{$size:i,style:{"--hand-rotate":`${M.second}deg`},"aria-hidden":"true"})]})]}),h>0&&e.jsxs(it,{$size:i,$noActions:w,role:"group","aria-label":"Timer controls",children:[e.jsx(T,{type:"button",onClick:he,$size:i,"aria-label":"Stop timer","aria-disabled":w,children:e.jsx(nt,{color:c,size:P,"aria-hidden":"true"})}),w||!S?e.jsx(T,{type:"button",onClick:be,$size:i,"aria-label":"Pause timer","aria-disabled":w,children:e.jsx(lt,{color:c,size:P,"aria-hidden":"true"})}):e.jsx(T,{type:"button",onClick:ge,"aria-label":"Resume timer",$size:i,children:e.jsx(dt,{color:c,size:P,"aria-hidden":"true"})})]}),(!w||y)&&e.jsxs(at,{$size:i,$dismissing:y,"aria-label":`${m} seconds remaining`,children:[e.jsx(Pe,{color:"rgba(255,255,255,0.82)",style:{width:"1em",height:"1em",flexShrink:0}}),we.split("").map((j,g)=>j===":"?e.jsx(Je,{children:":"},`colon-${m}`):e.jsx(pt,{value:j},g))]}),h>0&&e.jsx(ot,{role:"group",$size:i,"aria-label":"Start timer",children:e.jsx(T,{type:"button",onClick:pe,$size:i,"aria-label":`Start ${h} second timer`,children:e.jsx(st,{color:c,size:i,"aria-hidden":"true"})})})]})};te.propTypes={isDark:o.bool,theme:o.oneOfType([o.string,o.object]),color:o.string,size:o.number,showTime:o.bool,showTimeWithSec:o.bool,timeZone:o.string,isDigital:o.bool,timerSeconds:o.number,onTimerAdd:o.func,onTimerComplete:o.func,onTimerRemove:o.func,onTimerPause:o.func,onTimerPlay:o.func};te.__docgenInfo={description:"",methods:[],displayName:"Timer",props:{color:{defaultValue:{value:"'green'",computed:!1},description:"Alias of `theme`, which takes precedence",type:{name:"string"},required:!1},showTime:{defaultValue:{value:"true",computed:!1},description:"Whether to display the time readout. Defaults to `true`",type:{name:"bool"},required:!1},showTimeWithSec:{defaultValue:{value:"true",computed:!1},description:"Includes seconds in the digital readout when true. Defaults to `true`",type:{name:"bool"},required:!1},timeZone:{defaultValue:{value:"'Asia/Kolkata'",computed:!1},description:"IANA timezone string (e.g. `'Asia/Kolkata'`). Defaults to `'Asia/Kolkata'`",type:{name:"string"},required:!1},isDigital:{defaultValue:{value:"true",computed:!1},description:"Shows a digital readout when true; analog hands when false. Defaults to `true`",type:{name:"bool"},required:!1},timerSeconds:{defaultValue:{value:"0",computed:!1},description:"Countdown duration in seconds. Shows timer controls when > 0",type:{name:"number"},required:!1},onTimerAdd:{defaultValue:{value:"() => {}",computed:!1},description:"Called when the timer is started",type:{name:"func"},required:!1},onTimerComplete:{defaultValue:{value:"() => {}",computed:!1},description:"Called when the countdown reaches zero",type:{name:"func"},required:!1},onTimerRemove:{defaultValue:{value:"() => {}",computed:!1},description:"Called when the timer is stopped",type:{name:"func"},required:!1},onTimerPause:{defaultValue:{value:"() => {}",computed:!1},description:"Called when the timer is paused",type:{name:"func"},required:!1},onTimerPlay:{defaultValue:{value:"() => {}",computed:!1},description:"Called when a paused timer is resumed",type:{name:"func"},required:!1},size:{defaultValue:{value:"30",computed:!1},description:"Diameter of the clock in pixels. Defaults to `30`",type:{name:"number"},required:!1},isDark:{description:"Uses a darker clock face. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},theme:{description:"Clock color: a palette name (e.g. `'teal'`) or palette object. Defaults to `'green'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1}}};export{te as T};
