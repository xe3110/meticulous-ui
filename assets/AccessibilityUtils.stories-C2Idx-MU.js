import{g as x,s as y,b as g,w as P,r as f,j as e,d as l,t as c,a as h,o as d}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const X=(r,o="polite")=>{const t=document.createElement("div");t.setAttribute("aria-live",o),t.setAttribute("aria-atomic","true"),t.style.cssText="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0",document.body.appendChild(t),requestAnimationFrame(()=>{t.textContent=r,setTimeout(()=>document.body.removeChild(t),1e3)})},Y='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',Z=r=>{var i;const o=(i=r==null?void 0:r.current)!=null?i:r;if(!o)return()=>{};const t=()=>[...o.querySelectorAll(Y)].filter(s=>s.tabIndex>=0),n=s=>{if(s.key!=="Tab")return;const a=t();if(!a.length)return;const u=a[0],p=a[a.length-1];s.shiftKey?document.activeElement===u&&(s.preventDefault(),p.focus()):document.activeElement===p&&(s.preventDefault(),u.focus())};return o.addEventListener("keydown",n),()=>o.removeEventListener("keydown",n)};let ee=0;const re=(r="aria")=>`${r}-${++ee}`,ne=(r,o,t={})=>{const{onSelect:n,loop:i=!0,orientation:s="vertical"}=t,a=s==="horizontal"?"ArrowLeft":"ArrowUp",u=s==="horizontal"?"ArrowRight":"ArrowDown";return p=>{if(p.key===u){p.preventDefault();const A=o+1>=r.length?i?0:o:o+1;n==null||n(A,r[A])}else if(p.key===a){p.preventDefault();const A=o-1<0?i?r.length-1:o:o-1;n==null||n(A,r[A])}else p.key==="Home"?(p.preventDefault(),n==null||n(0,r[0])):p.key==="End"&&(p.preventDefault(),n==null||n(r.length-1,r[r.length-1]))}},I=x.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,R=x.div`
  width: 100%;
  max-width: 760px;
`,D=x.div`
  background: ${y};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,z=x.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,T=x.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,E=x.code`
  font-size: 1.3rem;
  color: ${g.m400};
  margin-left: 1.2rem;
`,F=x.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${g.m600};
`,C=x.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,b=x.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,m=x.code`
  background: ${g.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${g.m800};
`,v=x.pre`
  background: ${g.fill.m900};
  color: ${g.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,j=x.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${P};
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
`,K=x.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`,Q=x.span`
  display: inline-block;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
`,te=()=>{const[r,o]=f.useState([]),t=(n,i)=>{X(n,i),o(s=>[{msg:n,politeness:i,ts:Date.now()},...s].slice(0,5))};return e.jsx(I,{$bg:l.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:l.m500,children:[e.jsxs(z,{$bg:y,$border:l.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:l.m900,$bg:l.m100,children:"announceToScreenReader"}),e.jsx(E,{children:"(msg, politeness = 'polite') → void"})]}),e.jsxs(F,{children:["Injects a visually hidden ",e.jsx(m,{children:"aria-live"})," region into the DOM, sets its text, then removes it after 1 s. Screen readers announce the message without disrupting visual layout. Pass ",e.jsx(m,{children:"'assertive'"})," for urgent alerts that interrupt the reader immediately."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:l.m700,children:"Demo — trigger an announcement (use a screen reader to hear it)"}),e.jsxs(K,{style:{marginBottom:"1.6rem"},children:[e.jsx(j,{$bg:l.fill.m500,onClick:()=>t("Item saved successfully!","polite"),children:'Polite — "Item saved"'}),e.jsx(j,{$bg:l.fill.m800,onClick:()=>t("Error: form submission failed.","assertive"),children:'Assertive — "Error"'})]}),r.length>0&&e.jsxs("div",{style:{background:l.m50,border:`1px solid ${l.m200}`,borderRadius:10,padding:"1.4rem 1.8rem",fontSize:"1.3rem",color:l.m800},children:[e.jsx("strong",{style:{display:"block",marginBottom:"0.8rem"},children:"Announcement log (last 5):"}),r.map(({msg:n,politeness:i,ts:s})=>e.jsxs("div",{style:{marginBottom:"0.4rem"},children:[e.jsx(Q,{$bg:i==="assertive"?l.fill.m800:l.m200,$color:i==="assertive"?P:l.m800,style:{marginRight:"0.8rem",fontSize:"1.1rem"},children:i}),n]},s))]})]}),e.jsxs("div",{children:[e.jsx(b,{$color:l.m700,children:"Usage"}),e.jsx(v,{children:`import announceToScreenReader from 'meticulous-ui/utils/announceToScreenReader';

// politely tell the screen reader something changed
announceToScreenReader('3 results found');

// interrupt immediately for errors
announceToScreenReader('Session expired. Please log in again.', 'assertive');`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:l.m700,children:"Source"}),e.jsx(v,{children:`const announceToScreenReader = (msg, politeness = 'polite') => {
  const el = document.createElement('div');
  el.setAttribute('aria-live', politeness);
  el.setAttribute('aria-atomic', 'true');
  el.style.cssText =
    'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.textContent = msg;
    setTimeout(() => document.body.removeChild(el), 1000);
  });
};`})]})]})]})})})},oe=()=>{const[r,o]=f.useState(!1),t=f.useRef(null),n=f.useRef(null),i=f.useRef(null);return f.useEffect(()=>{var s,a,u,p;r?(i.current=document.activeElement,n.current=Z(t),(a=(s=t.current)==null?void 0:s.querySelector("button, input, [tabindex]"))==null||a.focus()):((u=n.current)==null||u.call(n),(p=i.current)==null||p.focus())},[r]),f.useEffect(()=>()=>{var s;return(s=n.current)==null?void 0:s.call(n)},[]),e.jsx(I,{$bg:c.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:c.m500,children:[e.jsxs(z,{$bg:y,$border:c.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:c.m900,$bg:c.m100,children:"trapFocus"}),e.jsx(E,{children:"(element) → cleanup"})]}),e.jsxs(F,{children:["Listens for ",e.jsx(m,{children:"Tab"})," / ",e.jsx(m,{children:"Shift+Tab"})," inside an element and wraps focus back to the first or last focusable child, preventing keyboard focus from escaping a modal or dialog. Returns a cleanup function to remove the listener."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:c.m700,children:"Demo — open the dialog and Tab through its elements"}),e.jsxs(K,{children:[e.jsx(j,{$bg:c.fill.m500,onClick:()=>o(!0),children:"Open dialog"}),e.jsx(Q,{$bg:r?c.m100:g.m100,$color:r?c.m800:g.m500,children:r?"Focus trapped":"Idle"})]}),r&&e.jsxs("div",{ref:t,role:"dialog","aria-modal":"true","aria-label":"Demo dialog",style:{marginTop:"1.6rem",padding:"2.4rem",background:y,border:`2px solid ${c.m400}`,borderRadius:12,boxShadow:"0 4px 24px rgba(0,0,0,0.12)",display:"flex",flexDirection:"column",gap:"1.2rem"},children:[e.jsx("p",{style:{margin:0,fontSize:"1.4rem",color:c.m800,fontWeight:700},children:"Focus is trapped inside this dialog. Tab cycles through the three elements below."}),e.jsx("input",{placeholder:"First focusable — input",style:{padding:"0.8rem 1.2rem",fontSize:"1.4rem",border:`2px solid ${c.m200}`,borderRadius:8,outline:"none"}}),e.jsx("input",{placeholder:"Second focusable — input",style:{padding:"0.8rem 1.2rem",fontSize:"1.4rem",border:`2px solid ${c.m200}`,borderRadius:8,outline:"none"}}),e.jsx(j,{$bg:g.fill.m500,onClick:()=>o(!1),children:"Close (last focusable)"})]})]}),e.jsxs("div",{children:[e.jsx(b,{$color:c.m700,children:"Usage"}),e.jsx(v,{children:`import trapFocus from 'meticulous-ui/utils/trapFocus';

const modalRef = useRef(null);

useEffect(() => {
  if (isOpen) {
    const cleanup = trapFocus(modalRef);
    return cleanup;
  }
}, [isOpen]);`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:c.m700,children:"Source"}),e.jsx(v,{children:`const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const trapFocus = (element) => {
  const el = element?.current ?? element;
  if (!el) return () => {};
  const focusable = () => [...el.querySelectorAll(FOCUSABLE)];
  const handler = (e) => {
    if (e.key !== 'Tab') return;
    const items = focusable();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  el.addEventListener('keydown', handler);
  return () => el.removeEventListener('keydown', handler);
};`})]})]})]})})})},ie=()=>{const[r,o]=f.useState([]),t=n=>{o(i=>[...i,re(n)])};return e.jsx(I,{$bg:h.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:h.m500,children:[e.jsxs(z,{$bg:y,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:h.m900,$bg:h.m100,children:"generateAriaId"}),e.jsx(E,{children:"(prefix = 'aria') → string"})]}),e.jsxs(F,{children:["Returns a unique, incrementing ID string like ",e.jsx(m,{children:"aria-1"}),", ",e.jsx(m,{children:"aria-2"})," ","— useful for wiring ",e.jsx(m,{children:"aria-labelledby"}),", ",e.jsx(m,{children:"aria-describedby"}),", and"," ",e.jsx(m,{children:"htmlFor"})," pairs without collisions. Accepts an optional prefix to group related IDs semantically."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:h.m700,children:"Demo — generate IDs and see them used in label/input pairs"}),e.jsxs(K,{style:{marginBottom:"1.6rem"},children:[e.jsx(j,{$bg:h.fill.m500,onClick:()=>t("aria"),children:"generateAriaId()"}),e.jsx(j,{$bg:h.fill.m700,onClick:()=>t("tooltip"),children:"generateAriaId('tooltip')"}),e.jsx(j,{$bg:g.fill.m500,onClick:()=>o([]),children:"Clear"})]}),r.length>0&&e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:r.map(n=>{const i=n;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",background:h.m50,border:`1px solid ${h.m200}`,borderRadius:8,padding:"1rem 1.4rem"},children:[e.jsxs("label",{id:i,htmlFor:`input-${n}`,style:{fontSize:"1.3rem",fontWeight:600,color:h.m800,minWidth:"14rem"},children:["Label ",e.jsx(m,{children:n})]}),e.jsx("input",{id:`input-${n}`,"aria-labelledby":i,placeholder:`input linked to ${n}`,style:{flex:1,padding:"0.7rem 1rem",fontSize:"1.3rem",border:`1.5px solid ${h.m300}`,borderRadius:6,outline:"none"}})]},n)})})]}),e.jsxs("div",{children:[e.jsx(b,{$color:h.m700,children:"Usage"}),e.jsx(v,{children:`import generateAriaId from 'meticulous-ui/utils/generateAriaId';

function FormField({ label }) {
  const id = useRef(generateAriaId('field')).current;
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </>
  );
}`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:h.m700,children:"Source"}),e.jsx(v,{children:"let counter = 0;\n\nconst generateAriaId = (prefix = 'aria') => `${prefix}-${++counter}`;"})]})]})]})})})},N=["Apple","Banana","Cherry","Date","Elderberry","Fig","Grape"],se=()=>{const[r,o]=f.useState(0),[t,n]=f.useState("vertical"),i=f.useRef(null);f.useEffect(()=>{var a;(a=i.current)==null||a.focus()},[]);const s=ne(N,r,{onSelect:a=>o(a),loop:!0,orientation:t});return e.jsx(I,{$bg:d.m50,children:e.jsx(R,{children:e.jsxs(D,{$accent:d.m500,children:[e.jsxs(z,{$bg:y,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(T,{$color:d.m900,$bg:d.m100,children:"handleKeyboardNavigation"}),e.jsx(E,{children:"(items, currentIndex, options) → (e: KeyboardEvent) → void"})]}),e.jsxs(F,{children:["Returns a ",e.jsx(m,{children:"keydown"})," handler that moves selection through an"," ",e.jsx(m,{children:"items"})," array using arrow keys, ",e.jsx(m,{children:"Home"}),", and ",e.jsx(m,{children:"End"}),". Supports both vertical (↑↓) and horizontal (←→) orientations and optional focus looping. Calls ",e.jsx(m,{children:"options.onSelect(newIndex, item)"})," when the index changes."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(b,{$color:d.m700,children:"Demo — click the list and navigate with arrow keys, Home, End"}),e.jsxs(K,{style:{marginBottom:"1.6rem"},children:[e.jsx("span",{style:{fontSize:"1.3rem",color:g.m600},children:"Orientation:"}),e.jsx(j,{$bg:t==="vertical"?d.fill.m500:g.m300,onClick:()=>n("vertical"),children:"Vertical (↑↓)"}),e.jsx(j,{$bg:t==="horizontal"?d.fill.m500:g.m300,onClick:()=>n("horizontal"),children:"Horizontal (←→)"})]}),e.jsx("div",{ref:i,role:"listbox","aria-label":"Fruit list",tabIndex:0,onKeyDown:s,style:{display:"flex",flexDirection:t==="horizontal"?"row":"column",flexWrap:t==="horizontal"?"wrap":"nowrap",gap:"0.6rem",outline:"none",padding:"1.2rem",border:`2px solid ${d.m200}`,borderRadius:10,background:y},children:N.map((a,u)=>e.jsx("div",{role:"option","aria-selected":u===r,onClick:()=>o(u),style:{padding:"0.8rem 1.4rem",borderRadius:8,fontSize:"1.4rem",cursor:"pointer",background:u===r?d.fill.m500:d.m50,color:u===r?P:d.m800,fontWeight:u===r?700:400,transition:"background 0.15s, color 0.15s",border:u===r?`2px solid ${d.m600}`:"2px solid transparent"},children:a},a))}),e.jsxs("p",{style:{marginTop:"1rem",fontSize:"1.3rem",color:d.m700},children:["Selected: ",e.jsx("strong",{children:N[r]})," (index ",r,")"]})]}),e.jsxs("div",{children:[e.jsx(b,{$color:d.m700,children:"Usage"}),e.jsx(v,{children:`import handleKeyboardNavigation from 'meticulous-ui/utils/handleKeyboardNavigation';

const items = ['Home', 'About', 'Contact'];
const [activeIndex, setActiveIndex] = useState(0);

const onKeyDown = handleKeyboardNavigation(items, activeIndex, {
  onSelect: (idx, item) => setActiveIndex(idx),
  loop: true,
  orientation: 'vertical', // or 'horizontal'
});

<ul role="listbox" tabIndex={0} onKeyDown={onKeyDown}>
  {items.map((item, i) => (
    <li key={item} role="option" aria-selected={i === activeIndex}>{item}</li>
  ))}
</ul>`})]}),e.jsxs("div",{children:[e.jsx(b,{$color:d.m700,children:"Source"}),e.jsx(v,{children:`const handleKeyboardNavigation = (items, currentIndex, options = {}) => {
  const { onSelect, loop = true, orientation = 'vertical' } = options;
  const prevKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
  return (e) => {
    if (e.key === nextKey) {
      e.preventDefault();
      const next = currentIndex + 1 >= items.length ? (loop ? 0 : currentIndex) : currentIndex + 1;
      onSelect?.(next, items[next]);
    } else if (e.key === prevKey) {
      e.preventDefault();
      const prev = currentIndex - 1 < 0 ? (loop ? items.length - 1 : currentIndex) : currentIndex - 1;
      onSelect?.(prev, items[prev]);
    } else if (e.key === 'Home') {
      e.preventDefault(); onSelect?.(0, items[0]);
    } else if (e.key === 'End') {
      e.preventDefault(); onSelect?.(items.length - 1, items[items.length - 1]);
    }
  };
};`})]})]})]})})})},de={title:"Utilities/Accessibility Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},$=()=>e.jsx(te,{});$.storyName="announceToScreenReader";const w=()=>e.jsx(oe,{});w.storyName="trapFocus";const S=()=>e.jsx(ie,{});S.storyName="generateAriaId";const k=()=>e.jsx(se,{});k.storyName="handleKeyboardNavigation";$.__docgenInfo={description:"",methods:[],displayName:"AnnounceToScreenReader"};w.__docgenInfo={description:"",methods:[],displayName:"TrapFocus"};S.__docgenInfo={description:"",methods:[],displayName:"GenerateAriaId"};k.__docgenInfo={description:"",methods:[],displayName:"HandleKeyboardNavigation"};var L,B,H;$.parameters={...$.parameters,docs:{...(L=$.parameters)==null?void 0:L.docs,source:{originalSource:"() => <AnnounceToScreenReaderPage />",...(H=(B=$.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};var U,O,_;w.parameters={...w.parameters,docs:{...(U=w.parameters)==null?void 0:U.docs,source:{originalSource:"() => <TrapFocusPage />",...(_=(O=w.parameters)==null?void 0:O.docs)==null?void 0:_.source}}};var G,q,W;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:"() => <GenerateAriaIdPage />",...(W=(q=S.parameters)==null?void 0:q.docs)==null?void 0:W.source}}};var M,V,J;k.parameters={...k.parameters,docs:{...(M=k.parameters)==null?void 0:M.docs,source:{originalSource:"() => <HandleKeyboardNavigationPage />",...(J=(V=k.parameters)==null?void 0:V.docs)==null?void 0:J.source}}};const ce=["AnnounceToScreenReader","TrapFocus","GenerateAriaId","HandleKeyboardNavigation"];export{$ as AnnounceToScreenReader,S as GenerateAriaId,k as HandleKeyboardNavigation,w as TrapFocus,ce as __namedExportsOrder,de as default};
