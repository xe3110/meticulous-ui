import{g as d,s as v,b as t,w as fe,j as e,h as $,t as j,r as u,d as p,a as g,c as m,i as b,o as h,e as x}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const V=(o="smooth")=>{window.scrollTo({top:0,behavior:o})},ye=(o,r="smooth")=>{const l=document.getElementById(o);l&&l.scrollIntoView({behavior:r,block:"start"})},pe=()=>{document.body.style.overflow="hidden"},be=()=>{document.body.style.overflow=""},W=(o=document.documentElement)=>{var r,l;document.fullscreenElement?(l=document.exitFullscreen)==null||l.call(document):(r=o.requestFullscreen)==null||r.call(o)},$e=o=>{var l;const r=(l=o==null?void 0:o.current)!=null?l:o;r==null||r.focus()},ve=(o,r)=>{const l=c=>{var a;const y=(a=o==null?void 0:o.current)!=null?a:o;y&&!y.contains(c.target)&&r(c)};return document.addEventListener("mousedown",l),()=>document.removeEventListener("mousedown",l)},ke=o=>{var l;const r=(l=o==null?void 0:o.current)!=null?l:o;return r?r.getBoundingClientRect():null},k=d.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:o})=>o};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,S=d.div`
  width: 100%;
  max-width: 760px;
`,E=d.div`
  background: ${v};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:o})=>o};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,w=d.div`
  background: ${({$bg:o})=>o};
  border-bottom: 2px solid ${({$border:o})=>o};
  padding: 2.8rem 3.2rem;
`,T=d.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
  background: ${({$bg:o})=>o};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,R=d.code`
  font-size: 1.3rem;
  color: ${t.m400};
  margin-left: 1.2rem;
`,C=d.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${t.m600};
`,B=d.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,n=d.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:o})=>o};
  margin: 0 0 1.2rem;
`,s=d.code`
  background: ${t.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${t.m800};
`,i=d.pre`
  background: ${t.fill.m900};
  color: ${t.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,f=d.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:o})=>o};
  color: ${fe};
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
`,F=d.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,q=d.span`
  display: inline-block;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:o})=>o};
  color: ${({$color:o})=>o};
`,Se=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: 1.2rem;
  margin-top: 1.4rem;
`,Ee=d.div`
  background: ${({$bg:o})=>o};
  border-radius: 10px;
  padding: 1.2rem 1.6rem;
`,we=d.div`
  font-size: 2rem;
  font-weight: 800;
  color: ${({$color:o})=>o};
  font-family: monospace;
`,Te=d.div`
  font-size: 1.1rem;
  color: ${t.m500};
  margin-top: 0.3rem;
`,Re=()=>e.jsx(k,{$bg:$.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:$.m500,children:[e.jsxs(w,{$bg:v,$border:$.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:$.m900,$bg:$.m100,children:"scrollToTop"}),e.jsx(R,{children:"(behavior = 'smooth') → void"})]}),e.jsxs(C,{children:["Calls ",e.jsxs(s,{children:["window.scrollTo(","{ top: 0, behavior }",")"]}),". Defaults to"," ",e.jsx(s,{children:"'smooth'"})," for an animated scroll — pass"," ",e.jsx(s,{children:"'instant'"})," to jump without animation."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:$.m700,children:"Demo — scroll down, then click the button"}),Array.from({length:8},(o,r)=>e.jsxs("div",{style:{height:"6rem",marginBottom:"1rem",background:r%2===0?$.m50:$.m100,borderRadius:8,display:"flex",alignItems:"center",paddingLeft:"1.6rem",color:$.m700,fontSize:"1.3rem"},children:["Section ",r+1]},r)),e.jsxs(F,{style:{marginTop:"1.6rem"},children:[e.jsx(f,{$bg:$.fill.m500,onClick:()=>V(),children:"scrollToTop() — smooth"}),e.jsx(f,{$bg:t.fill.m500,onClick:()=>V("instant"),children:"scrollToTop('instant')"})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:$.m700,children:"Usage"}),e.jsx(i,{children:`import scrollToTop from 'meticulous-ui/utils/scrollToTop';

// smooth scroll (default)
scrollToTop();

// instant jump
scrollToTop('instant');`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:$.m700,children:"Source"}),e.jsx(i,{children:`const scrollToTop = (behavior = 'smooth') => {
  window.scrollTo({ top: 0, behavior });
};`})]})]})]})})}),H=[{id:"section-intro",label:"Introduction",color:j.m100},{id:"section-features",label:"Features",color:j.m200},{id:"section-pricing",label:"Pricing",color:j.m100},{id:"section-faq",label:"FAQ",color:j.m200},{id:"section-contact",label:"Contact",color:j.m100}],Ce=()=>e.jsx(k,{$bg:j.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:j.m500,children:[e.jsxs(w,{$bg:v,$border:j.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:j.m900,$bg:j.m100,children:"scrollToElement"}),e.jsx(R,{children:"(id, behavior = 'smooth') → void"})]}),e.jsxs(C,{children:["Finds a DOM element by ",e.jsx(s,{children:"id"})," and calls ",e.jsx(s,{children:"scrollIntoView"}),". Silently no-ops if the element doesn't exist — safe to call before the DOM is fully rendered."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Demo — jump to a section"}),e.jsx(F,{style:{flexWrap:"wrap"},children:H.map(({id:o,label:r})=>e.jsxs(f,{$bg:j.fill.m500,onClick:()=>ye(o),children:["→ ",r]},o))}),e.jsx("div",{style:{marginTop:"2rem",display:"flex",flexDirection:"column",gap:"1.2rem"},children:H.map(({id:o,label:r,color:l})=>e.jsx("div",{id:o,style:{minHeight:"12rem",background:l,borderRadius:10,padding:"2rem 2.4rem",display:"flex",alignItems:"center",color:j.m900,fontSize:"1.6rem",fontWeight:700,scrollMarginTop:"2rem"},children:r},o))})]}),e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Usage"}),e.jsx(i,{children:`import scrollToElement from 'meticulous-ui/utils/scrollToElement';

scrollToElement('hero-section');         // smooth (default)
scrollToElement('pricing-section', 'instant'); // instant jump`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Source"}),e.jsx(i,{children:`const scrollToElement = (id, behavior = 'smooth') => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior, block: 'start' });
};`})]})]})]})})}),Be=()=>{const[o,r]=u.useState(!1),l=()=>{pe(),r(!0)},c=()=>{be(),r(!1)};return e.jsx(k,{$bg:p.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:p.m500,children:[e.jsxs(w,{$bg:v,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:p.m900,$bg:p.m100,children:"lockBodyScroll"}),e.jsx(R,{children:"() → void"})]}),e.jsxs(C,{children:["Sets ",e.jsx(s,{children:"document.body.style.overflow = 'hidden'"})," to prevent page scrolling — typically used when a modal or drawer is open. Call"," ",e.jsx(s,{children:"unlockBodyScroll()"})," to restore."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:p.m700,children:"Demo"}),e.jsxs(F,{children:[e.jsx(f,{$bg:p.fill.m500,onClick:l,disabled:o,children:"Lock body scroll"}),e.jsx(f,{$bg:t.fill.m500,onClick:c,disabled:!o,children:"Unlock body scroll"}),e.jsx(q,{$bg:o?p.m100:t.m100,$color:o?p.m800:t.m500,children:o?"overflow: hidden":"overflow: auto"})]}),o&&e.jsx("div",{style:{marginTop:"1.6rem",padding:"1.4rem 1.8rem",background:p.m50,border:`2px dashed ${p.m300}`,borderRadius:8,color:p.m700,fontSize:"1.35rem"},children:'Body scroll is now locked. Try scrolling the page — it should be frozen. Click "Unlock" to restore.'})]}),e.jsxs("div",{children:[e.jsx(n,{$color:p.m700,children:"Usage"}),e.jsx(i,{children:`import lockBodyScroll from 'meticulous-ui/utils/lockBodyScroll';
import unlockBodyScroll from 'meticulous-ui/utils/unlockBodyScroll';

function Modal({ onClose }) {
  useEffect(() => {
    lockBodyScroll();
    return () => unlockBodyScroll(); // restore on unmount
  }, []);
}`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Source"}),e.jsx(i,{children:`const unlockBodyScroll = () => {
  document.body.style.overflow = '';
};`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:p.m700,children:"Source"}),e.jsx(i,{children:`const lockBodyScroll = () => {
  document.body.style.overflow = 'hidden';
};`})]})]})]})})})},Fe=()=>{const[o,r]=u.useState(!1),l=()=>{pe(),r(!0)},c=()=>{be(),r(!1)};return e.jsx(k,{$bg:g.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:g.m500,children:[e.jsxs(w,{$bg:v,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:g.m900,$bg:g.m100,children:"unlockBodyScroll"}),e.jsx(R,{children:"() → void"})]}),e.jsxs(C,{children:["Clears the ",e.jsx(s,{children:"overflow"})," style on ",e.jsx(s,{children:"document.body"})," set by"," ",e.jsx(s,{children:"lockBodyScroll"}),", restoring the page to its natural scroll behaviour. Typically called in a modal's cleanup or ",e.jsx(s,{children:"onClose"})," handler."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Demo"}),e.jsxs(F,{children:[e.jsx(f,{$bg:t.fill.m500,onClick:l,disabled:o,children:"Lock first"}),e.jsx(f,{$bg:g.fill.m500,onClick:c,disabled:!o,children:"unlockBodyScroll()"}),e.jsx(q,{$bg:o?m.m50:g.m100,$color:o?m.m700:g.m800,children:o?"LOCKED":"UNLOCKED"})]}),!o&&e.jsxs("div",{style:{marginTop:"1.6rem",padding:"1.4rem 1.8rem",background:g.m50,border:`2px dashed ${g.m300}`,borderRadius:8,color:g.m800,fontSize:"1.35rem"},children:["Body scroll is restored. ",e.jsx(s,{children:"document.body.style.overflow"})," is now empty."]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Usage"}),e.jsx(i,{children:`import unlockBodyScroll from 'meticulous-ui/utils/unlockBodyScroll';

function closeModal() {
  unlockBodyScroll();
  setModalOpen(false);
}`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Source"}),e.jsx(i,{children:`const unlockBodyScroll = () => {
  document.body.style.overflow = '';
};`})]})]})]})})})},De=()=>{const[o,r]=u.useState(!1),l=u.useRef(null);return u.useEffect(()=>{const c=()=>r(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",c),()=>document.removeEventListener("fullscreenchange",c)},[]),e.jsx(k,{$bg:b.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:b.m500,children:[e.jsxs(w,{$bg:v,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:b.m900,$bg:b.m100,children:"toggleFullscreen"}),e.jsx(R,{children:"(element = document.documentElement) → void"})]}),e.jsxs(C,{children:["Enters fullscreen on the given element via ",e.jsx(s,{children:"requestFullscreen"}),", or exits if already fullscreen via ",e.jsx(s,{children:"document.exitFullscreen"}),". Defaults to the entire document. Optional chaining makes it safe in environments where the API isn't available."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Demo"}),e.jsxs("div",{ref:l,style:{background:o?b.fill.m900:b.m50,border:`2px solid ${b.m200}`,borderRadius:10,padding:"3rem",display:"flex",flexDirection:"column",alignItems:"center",gap:"1.6rem",transition:"background 0.3s"},children:[e.jsx(q,{$bg:o?b.fill.m500:t.m100,$color:o?fe:t.m500,style:{fontSize:"1.4rem"},children:o?"FULLSCREEN":"windowed"}),e.jsxs(F,{children:[e.jsx(f,{$bg:b.fill.m500,onClick:()=>W(),children:o?"Exit fullscreen":"Enter fullscreen (document)"}),e.jsx(f,{$bg:b.fill.m700,onClick:()=>W(l.current),children:o?"Exit":"Fullscreen this box"})]})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Usage"}),e.jsx(i,{children:`import toggleFullscreen from 'meticulous-ui/utils/toggleFullscreen';

// toggle the whole page
toggleFullscreen();

// toggle a specific element (e.g. a video player)
toggleFullscreen(videoRef.current);`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Source"}),e.jsx(i,{children:`const toggleFullscreen = (element = document.documentElement) => {
  if (!document.fullscreenElement) {
    element.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
};`})]})]})]})})})},ze=()=>{const o=u.useRef(null),r=u.useRef(null),l=u.useRef(null),[c,y]=u.useState(null),a=(N,A)=>{$e(N),y(A)};return e.jsx(k,{$bg:h.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:h.m500,children:[e.jsxs(w,{$bg:v,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:h.m900,$bg:h.m100,children:"focusElement"}),e.jsx(R,{children:"(ref) → void"})]}),e.jsxs(C,{children:["Calls ",e.jsx(s,{children:".focus()"})," on a React ref or a raw DOM element. Accepts both"," ",e.jsx(s,{children:"ref.current"})," objects and direct element references — null-safe, so it won't throw if the ref isn't yet attached."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Demo — programmatically focus an element"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.2rem",marginBottom:"1.6rem"},children:[e.jsx("input",{ref:o,placeholder:"Input field",style:{padding:"1rem 1.4rem",fontSize:"1.4rem",border:`2px solid ${h.m200}`,borderRadius:8,outline:"none"},onFocus:()=>y("Input")}),e.jsx("textarea",{ref:r,placeholder:"Textarea",rows:3,style:{padding:"1rem 1.4rem",fontSize:"1.4rem",border:`2px solid ${h.m200}`,borderRadius:8,outline:"none",resize:"vertical"},onFocus:()=>y("Textarea")}),e.jsx("button",{ref:l,style:{padding:"1rem 1.4rem",fontSize:"1.4rem",border:`2px solid ${h.m200}`,borderRadius:8,background:v,cursor:"pointer",textAlign:"left"},onFocus:()=>y("Button"),children:"A focusable button"})]}),e.jsxs(F,{children:[e.jsx(f,{$bg:h.fill.m500,onClick:()=>a(o,"Input"),children:"Focus input"}),e.jsx(f,{$bg:h.fill.m600,onClick:()=>a(r,"Textarea"),children:"Focus textarea"}),e.jsx(f,{$bg:h.fill.m700,onClick:()=>a(l,"Button"),children:"Focus button"})]}),c&&e.jsxs("div",{style:{marginTop:"1.2rem",fontSize:"1.35rem",color:h.m700},children:["Last focused: ",e.jsx("strong",{children:c})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Usage"}),e.jsx(i,{children:`import focusElement from 'meticulous-ui/utils/focusElement';

// with React ref
const inputRef = useRef(null);
focusElement(inputRef); // uses ref.current

// with raw DOM element
focusElement(document.getElementById('search-input'));`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Source"}),e.jsx(i,{children:`const focusElement = (ref) => {
  const el = ref?.current ?? ref;
  el?.focus();
};`})]})]})]})})})},Ie=()=>{const o=u.useRef(null),[r,l]=u.useState(0),[c,y]=u.useState(!1),a=u.useRef(null),N=()=>{y(!0),l(0),a.current=ve(o,()=>{l(D=>D+1)})},A=()=>{var D;(D=a.current)==null||D.call(a),y(!1)};return u.useEffect(()=>()=>{var D;return(D=a.current)==null?void 0:D.call(a)},[]),e.jsx(k,{$bg:m.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:m.m500,children:[e.jsxs(w,{$bg:v,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:m.m900,$bg:m.m100,children:"detectOutsideClick"}),e.jsx(R,{children:"(ref, callback) → cleanup"})]}),e.jsxs(C,{children:["Attaches a ",e.jsx(s,{children:"mousedown"})," listener to ",e.jsx(s,{children:"document"})," and calls"," ",e.jsx(s,{children:"callback"})," whenever a click lands outside the referenced element. Returns a cleanup function to remove the listener — call it in ",e.jsx(s,{children:"useEffect"}),"'s return."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Demo — click outside the red box"}),e.jsxs(F,{style:{marginBottom:"1.6rem"},children:[e.jsx(f,{$bg:m.fill.m500,onClick:N,disabled:c,children:"Start detecting"}),e.jsx(f,{$bg:t.fill.m500,onClick:A,disabled:!c,children:"Stop"}),e.jsx(q,{$bg:c?m.m100:t.m100,$color:c?m.m700:t.m500,children:c?"Listening…":"Idle"})]}),e.jsxs("div",{ref:o,style:{border:`3px dashed ${c?m.m400:t.m200}`,borderRadius:12,padding:"3rem",textAlign:"center",color:c?m.m700:t.m400,fontSize:"1.4rem",transition:"border-color 0.2s, color 0.2s",background:c?m.m50:v},children:[c?"Click outside this box →":'Press "Start detecting" first',c&&r>0&&e.jsxs("div",{style:{marginTop:"1rem",fontSize:"2.4rem",fontWeight:800,color:m.m600},children:[r," outside click",r!==1?"s":""," detected"]})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Usage"}),e.jsx(i,{children:`import detectOutsideClick from 'meticulous-ui/utils/detectOutsideClick';

const menuRef = useRef(null);

useEffect(() => {
  const cleanup = detectOutsideClick(menuRef, () => setMenuOpen(false));
  return cleanup;
}, []);`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Source"}),e.jsx(i,{children:`const detectOutsideClick = (ref, callback) => {
  const handler = (e) => {
    const el = ref?.current ?? ref;
    if (el && !el.contains(e.target)) callback(e);
  };
  document.addEventListener('mousedown', handler);
  return () => document.removeEventListener('mousedown', handler);
};`})]})]})]})})})},Le=()=>{const o=u.useRef(null),[r,l]=u.useState(null),c=()=>l(ke(o)),y=r?[{key:"width",label:"width",unit:"px"},{key:"height",label:"height",unit:"px"},{key:"top",label:"top",unit:"px"},{key:"left",label:"left",unit:"px"},{key:"right",label:"right",unit:"px"},{key:"bottom",label:"bottom",unit:"px"}]:[];return e.jsx(k,{$bg:x.m50,children:e.jsx(S,{children:e.jsxs(E,{$accent:x.m500,children:[e.jsxs(w,{$bg:v,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:x.m900,$bg:x.m100,children:"measureElement"}),e.jsx(R,{children:"(ref) → DOMRect | null"})]}),e.jsxs(C,{children:["Returns ",e.jsx(s,{children:"getBoundingClientRect()"})," for a React ref or raw element — giving you ",e.jsx(s,{children:"width"}),", ",e.jsx(s,{children:"height"}),", ",e.jsx(s,{children:"top"}),", ",e.jsx(s,{children:"left"}),","," ",e.jsx(s,{children:"right"})," and ",e.jsx(s,{children:"bottom"})," relative to the viewport. Returns"," ",e.jsx(s,{children:"null"})," if the ref isn't attached."]})]}),e.jsxs(B,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:x.m700,children:"Demo — resize the box then measure"}),e.jsx("div",{ref:o,style:{background:x.m100,border:`2px solid ${x.m300}`,borderRadius:10,width:"100%",minHeight:"10rem",resize:"both",overflow:"auto",display:"flex",alignItems:"center",justifyContent:"center",color:x.m700,fontSize:"1.3rem",cursor:"se-resize"},children:"Resize me (drag corner) then click Measure"}),e.jsx(F,{style:{marginTop:"1.2rem"},children:e.jsx(f,{$bg:x.fill.m600,onClick:c,children:"Measure element"})}),r&&e.jsx(Se,{children:y.map(({key:a,label:N,unit:A})=>e.jsxs(Ee,{$bg:x.m50,children:[e.jsxs(we,{$color:x.m700,children:[Math.round(r[a]),A]}),e.jsx(Te,{children:N})]},a))})]}),e.jsxs("div",{children:[e.jsx(n,{$color:x.m700,children:"Usage"}),e.jsx(i,{children:`import measureElement from 'meticulous-ui/utils/measureElement';

const cardRef = useRef(null);

const { width, height, top } = measureElement(cardRef);

// position a tooltip relative to its anchor
const anchorRect = measureElement(anchorRef);
setTooltipPos({ x: anchorRect.left, y: anchorRect.bottom + 8 });`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:x.m700,children:"Source"}),e.jsx(i,{children:`const measureElement = (ref) => {
  const el = ref?.current ?? ref;
  if (!el) return null;
  return el.getBoundingClientRect();
};`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:x.m700,children:"Source"}),e.jsx(i,{children:`const measureElement = (ref) => {
  const el = ref?.current ?? ref;
  if (!el) return null;
  return el.getBoundingClientRect();
};`})]})]})]})})})},Oe={title:"Utilities/UI Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},z=()=>e.jsx(Re,{});z.storyName="scrollToTop";const I=()=>e.jsx(Ce,{});I.storyName="scrollToElement";const L=()=>e.jsx(Be,{});L.storyName="lockBodyScroll";const U=()=>e.jsx(Fe,{});U.storyName="unlockBodyScroll";const M=()=>e.jsx(De,{});M.storyName="toggleFullscreen";const O=()=>e.jsx(ze,{});O.storyName="focusElement";const P=()=>e.jsx(Ie,{});P.storyName="detectOutsideClick";const _=()=>e.jsx(Le,{});_.storyName="measureElement";z.__docgenInfo={description:"",methods:[],displayName:"ScrollToTop"};I.__docgenInfo={description:"",methods:[],displayName:"ScrollToElement"};L.__docgenInfo={description:"",methods:[],displayName:"LockBodyScroll"};U.__docgenInfo={description:"",methods:[],displayName:"UnlockBodyScroll"};M.__docgenInfo={description:"",methods:[],displayName:"ToggleFullscreen"};O.__docgenInfo={description:"",methods:[],displayName:"FocusElement"};P.__docgenInfo={description:"",methods:[],displayName:"DetectOutsideClick"};_.__docgenInfo={description:"",methods:[],displayName:"MeasureElement"};var G,K,Q;z.parameters={...z.parameters,docs:{...(G=z.parameters)==null?void 0:G.docs,source:{originalSource:"() => <ScrollToTopPage />",...(Q=(K=z.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var J,X,Y;I.parameters={...I.parameters,docs:{...(J=I.parameters)==null?void 0:J.docs,source:{originalSource:"() => <ScrollToElementPage />",...(Y=(X=I.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,oe;L.parameters={...L.parameters,docs:{...(Z=L.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <LockBodyScrollPage />",...(oe=(ee=L.parameters)==null?void 0:ee.docs)==null?void 0:oe.source}}};var re,le,se;U.parameters={...U.parameters,docs:{...(re=U.parameters)==null?void 0:re.docs,source:{originalSource:"() => <UnlockBodyScrollPage />",...(se=(le=U.parameters)==null?void 0:le.docs)==null?void 0:se.source}}};var ne,ce,te;M.parameters={...M.parameters,docs:{...(ne=M.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <ToggleFullscreenPage />",...(te=(ce=M.parameters)==null?void 0:ce.docs)==null?void 0:te.source}}};var ie,de,ae;O.parameters={...O.parameters,docs:{...(ie=O.parameters)==null?void 0:ie.docs,source:{originalSource:"() => <FocusElementPage />",...(ae=(de=O.parameters)==null?void 0:de.docs)==null?void 0:ae.source}}};var me,ue,he;P.parameters={...P.parameters,docs:{...(me=P.parameters)==null?void 0:me.docs,source:{originalSource:"() => <DetectOutsideClickPage />",...(he=(ue=P.parameters)==null?void 0:ue.docs)==null?void 0:he.source}}};var xe,ge,je;_.parameters={..._.parameters,docs:{...(xe=_.parameters)==null?void 0:xe.docs,source:{originalSource:"() => <MeasureElementPage />",...(je=(ge=_.parameters)==null?void 0:ge.docs)==null?void 0:je.source}}};const Pe=["ScrollToTop","ScrollToElement","LockBodyScroll","UnlockBodyScroll","ToggleFullscreen","FocusElement","DetectOutsideClick","MeasureElement"];export{P as DetectOutsideClick,O as FocusElement,L as LockBodyScroll,_ as MeasureElement,I as ScrollToElement,z as ScrollToTop,M as ToggleFullscreen,U as UnlockBodyScroll,Pe as __namedExportsOrder,Oe as default};
