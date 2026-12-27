import{g as n,s as f,b as i,j as e,w as V,r as v,a,c as d,i as h,f as l}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const w=n.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:t})=>t};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,T=n.div`
  width: 100%;
  max-width: 760px;
`,F=n.div`
  background: ${f};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:t})=>t};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,E=n.div`
  background: ${({$bg:t})=>t};
  border-bottom: 2px solid ${({$border:t})=>t};
  padding: 2.8rem 3.2rem;
`,I=n.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  background: ${({$bg:t})=>t};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,O=n.code`
  font-size: 1.3rem;
  color: ${i.m400};
  margin-left: 1.2rem;
`,P=n.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${i.m600};
`,C=n.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,o=n.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:t})=>t};
  margin: 0 0 1.2rem;
`,K=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,b=n.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${i.m50};
  color: ${i.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${i.m100};
`,$=n.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${i.m100};
  vertical-align: top;
`,r=n.code`
  background: ${i.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${i.m800};
`,D=({rows:t})=>e.jsxs(K,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(b,{children:"Parameter"}),e.jsx(b,{children:"Type"}),e.jsx(b,{children:"Default"}),e.jsx(b,{children:"Description"})]})}),e.jsx("tbody",{children:t.map(({name:m,type:c,defaultVal:s,description:y},k)=>e.jsxs("tr",{children:[e.jsx($,{children:e.jsx(r,{children:m})}),e.jsx($,{style:{color:i.m500},children:c}),e.jsx($,{style:{color:i.m400},children:s!=null?s:"—"}),e.jsx($,{style:{color:i.m600,fontSize:"1.2rem"},children:y})]},k))})]}),p=n.pre`
  background: ${i.fill.m900};
  color: ${i.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,z=n.div`
  background: ${({$bg:t})=>t};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,M=n.div`
  width: 120px;
  height: 64px;
  border-radius: 8px;
  background: ${({$bg:t})=>t};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 700;
  color: ${V};
`,S=n.button`
  padding: 0.7rem 1.6rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  font-weight: 600;
  background: ${({$bg:t})=>t};
  color: ${V};
`,Q=()=>{const t=v.useRef(null),m=()=>{const c=t.current;c.style.display="",c.style.opacity="0",c.style.transition="opacity 300ms ease",requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.opacity="1"}))};return e.jsxs(z,{$bg:a.m50,children:[e.jsx(M,{ref:t,$bg:a.fill.m500,children:"Box"}),e.jsx(S,{$bg:a.fill.m600,onClick:m,children:"Fade In"})]})},Z=()=>e.jsx(w,{$bg:a.m50,children:e.jsx(T,{children:e.jsxs(F,{$accent:a.m500,children:[e.jsxs(E,{$bg:f,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:a.m900,$bg:a.m100,children:"fadeIn"}),e.jsx(O,{children:"(element: HTMLElement, duration?: number) → void"})]}),e.jsxs(P,{children:["Fades an element in by transitioning its ",e.jsx(r,{children:"opacity"})," from ",e.jsx(r,{children:"0"})," to"," ",e.jsx(r,{children:"1"}),". Sets ",e.jsx(r,{children:"display"})," to ",e.jsx(r,{children:"''"})," before animating so hidden elements reappear correctly."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(o,{$color:a.m700,children:"Parameters"}),e.jsx(D,{rows:[{name:"element",type:"HTMLElement",description:"The DOM element to fade in"},{name:"duration",type:"number",defaultVal:"300",description:"Transition duration in milliseconds"}]})]}),e.jsxs("div",{children:[e.jsx(o,{$color:a.m700,children:"Demo"}),e.jsx(Q,{})]}),e.jsxs("div",{children:[e.jsx(o,{$color:a.m700,children:"Usage"}),e.jsx(p,{children:`import fadeIn from 'meticulous-ui/utils/fadeIn';

const modal = document.getElementById('modal');
fadeIn(modal);          // 300 ms default
fadeIn(modal, 500);     // 500 ms`})]}),e.jsxs("div",{children:[e.jsx(o,{$color:a.m700,children:"Source"}),e.jsx(p,{children:`const fadeIn = (element, duration = 300) => {
  element.style.opacity = '0';
  element.style.display = '';
  element.style.transition = \`opacity \${duration}ms ease\`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  });
};`})]})]})]})})}),ee=()=>{const t=v.useRef(null),m=()=>{const s=t.current;s.style.transition="opacity 300ms ease",s.style.opacity="0",setTimeout(()=>{s.style.display="none"},300)},c=()=>{const s=t.current;s.style.display="",s.style.opacity="1"};return e.jsxs(z,{$bg:d.m50,children:[e.jsx(M,{ref:t,$bg:d.fill.m400,children:"Box"}),e.jsx(S,{$bg:d.fill.m500,onClick:m,children:"Fade Out"}),e.jsx(S,{$bg:i.fill.m500,onClick:c,children:"Reset"})]})},te=()=>e.jsx(w,{$bg:d.m50,children:e.jsx(T,{children:e.jsxs(F,{$accent:d.m500,children:[e.jsxs(E,{$bg:f,$border:d.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:d.m900,$bg:d.m100,children:"fadeOut"}),e.jsx(O,{children:"(element: HTMLElement, duration?: number) → void"})]}),e.jsxs(P,{children:["Fades an element out by transitioning its ",e.jsx(r,{children:"opacity"})," to ",e.jsx(r,{children:"0"}),", then sets ",e.jsx(r,{children:"display: none"})," after the transition completes so it no longer occupies layout space."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(o,{$color:d.m700,children:"Parameters"}),e.jsx(D,{rows:[{name:"element",type:"HTMLElement",description:"The DOM element to fade out"},{name:"duration",type:"number",defaultVal:"300",description:"Transition duration in milliseconds"}]})]}),e.jsxs("div",{children:[e.jsx(o,{$color:d.m700,children:"Demo"}),e.jsx(ee,{})]}),e.jsxs("div",{children:[e.jsx(o,{$color:d.m700,children:"Usage"}),e.jsx(p,{children:`import fadeOut from 'meticulous-ui/utils/fadeOut';

const tooltip = document.getElementById('tooltip');
fadeOut(tooltip);        // 300 ms default
fadeOut(tooltip, 600);   // 600 ms`})]}),e.jsxs("div",{children:[e.jsx(o,{$color:d.m700,children:"Source"}),e.jsx(p,{children:`const fadeOut = (element, duration = 300) => {
  element.style.transition = \`opacity \${duration}ms ease\`;
  element.style.opacity = '0';
  setTimeout(() => {
    element.style.display = 'none';
  }, duration);
};`})]})]})]})})}),re=()=>e.jsx(w,{$bg:h.m50,children:e.jsx(T,{children:e.jsxs(F,{$accent:h.m500,children:[e.jsxs(E,{$bg:f,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:h.m900,$bg:h.m100,children:"smoothScroll"}),e.jsx(O,{children:"(target: number | Element | string, duration?: number) → void"})]}),e.jsxs(P,{children:["Animates ",e.jsx(r,{children:"window.scrollY"})," to a ",e.jsx(r,{children:"target"})," using a cubic ease-out curve. ",e.jsx(r,{children:"target"})," can be a pixel offset, an ",e.jsx(r,{children:"Element"}),", or a CSS selector string. The original ",e.jsx(r,{children:"scrollIntoView"})," smooth mode is not supported in all browsers — this util fills that gap."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(o,{$color:h.m700,children:"Parameters"}),e.jsx(D,{rows:[{name:"target",type:"number | Element | string",description:"Scroll destination — pixel offset, DOM element, or CSS selector"},{name:"duration",type:"number",defaultVal:"500",description:"Animation duration in milliseconds"}]})]}),e.jsxs("div",{children:[e.jsx(o,{$color:h.m700,children:"Usage"}),e.jsx(p,{children:`import smoothScroll from 'meticulous-ui/utils/smoothScroll';

// Scroll to a pixel offset
smoothScroll(800);

// Scroll to an element
smoothScroll(document.getElementById('section-2'));

// Scroll to a CSS selector
smoothScroll('#contact', 600);`})]}),e.jsxs("div",{children:[e.jsx(o,{$color:h.m700,children:"Source"}),e.jsx(p,{children:`const smoothScroll = (target, duration = 500) => {
  const start = window.scrollY;
  const end =
    typeof target === 'number'
      ? target
      : (target instanceof Element
          ? target
          : document.querySelector(target)
        )?.getBoundingClientRect().top + window.scrollY ?? 0;
  const distance = end - start;
  let startTime = null;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, start + distance * ease);
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};`})]})]})]})})}),ne=()=>{const t=v.useRef(null),m=v.useRef(null),c=async()=>{const s=t.current,y=m.current;y.textContent="Transition started…",s.style.transition="transform 600ms ease",s.style.transform=s.style.transform==="translateX(120px)"?"":"translateX(120px)",await new Promise(k=>{const A=J=>{s.removeEventListener("transitionend",A),k(J)};s.addEventListener("transitionend",A)}),y.textContent="transitionend fired ✓"};return e.jsxs(z,{$bg:l.m50,style:{flexDirection:"column",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.6rem"},children:[e.jsx(M,{ref:t,$bg:l.fill.m600,children:"Box"}),e.jsx(S,{$bg:l.fill.m700,onClick:c,children:"Run"})]}),e.jsx("code",{ref:m,style:{fontSize:"1.2rem",color:l.m800,marginTop:"0.8rem"}})]})},se=()=>e.jsx(w,{$bg:l.m50,children:e.jsx(T,{children:e.jsxs(F,{$accent:l.m700,children:[e.jsxs(E,{$bg:f,$border:l.m200,children:[e.jsxs("div",{children:[e.jsx(I,{$color:l.m900,$bg:l.m200,children:"waitForTransitionEnd"}),e.jsx(O,{children:"(element: HTMLElement, property?: string) → Promise<TransitionEvent>"})]}),e.jsxs(P,{children:["Returns a ",e.jsx(r,{children:"Promise"})," that resolves when the element's"," ",e.jsx(r,{children:"transitionend"})," event fires. Pass an optional ",e.jsx(r,{children:"property"})," name (e.g. ",e.jsx(r,{children:"'opacity'"}),") to wait only for that specific CSS property to finish transitioning."]})]}),e.jsxs(C,{children:[e.jsxs("div",{children:[e.jsx(o,{$color:l.m800,children:"Parameters"}),e.jsx(D,{rows:[{name:"element",type:"HTMLElement",description:"The element whose transition to await"},{name:"property",type:"string",defaultVal:"undefined",description:"CSS property name to filter on — if omitted the first transitionend resolves"}]})]}),e.jsxs("div",{children:[e.jsx(o,{$color:l.m800,children:"Demo"}),e.jsx(ne,{})]}),e.jsxs("div",{children:[e.jsx(o,{$color:l.m800,children:"Usage"}),e.jsx(p,{children:`import fadeOut from 'meticulous-ui/utils/fadeOut';
import waitForTransitionEnd from 'meticulous-ui/utils/waitForTransitionEnd';

async function removeAfterFade(el) {
  fadeOut(el, 400);
  await waitForTransitionEnd(el, 'opacity');
  el.remove();
}

// Without a property filter — resolves on the first transitionend
await waitForTransitionEnd(panel);
doNextStep();`})]}),e.jsxs("div",{children:[e.jsx(o,{$color:l.m800,children:"Source"}),e.jsx(p,{children:`const waitForTransitionEnd = (element, property) =>
  new Promise((resolve) => {
    const handler = (e) => {
      if (property && e.propertyName !== property) return;
      element.removeEventListener('transitionend', handler);
      resolve(e);
    };
    element.addEventListener('transitionend', handler);
  });`})]})]})]})})}),le={title:"Utilities/Animation Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},x=()=>e.jsx(Z,{});x.storyName="fadeIn";const u=()=>e.jsx(te,{});u.storyName="fadeOut";const j=()=>e.jsx(re,{});j.storyName="smoothScroll";const g=()=>e.jsx(se,{});g.storyName="waitForTransitionEnd";x.__docgenInfo={description:"",methods:[],displayName:"FadeIn"};u.__docgenInfo={description:"",methods:[],displayName:"FadeOut"};j.__docgenInfo={description:"",methods:[],displayName:"SmoothScroll"};g.__docgenInfo={description:"",methods:[],displayName:"WaitForTransitionEnd"};var L,N,_;x.parameters={...x.parameters,docs:{...(L=x.parameters)==null?void 0:L.docs,source:{originalSource:"() => <FadeInPage />",...(_=(N=x.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var B,R,W;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:"() => <FadeOutPage />",...(W=(R=u.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var q,H,U;j.parameters={...j.parameters,docs:{...(q=j.parameters)==null?void 0:q.docs,source:{originalSource:"() => <SmoothScrollPage />",...(U=(H=j.parameters)==null?void 0:H.docs)==null?void 0:U.source}}};var Y,X,G;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:"() => <WaitForTransitionEndPage />",...(G=(X=g.parameters)==null?void 0:X.docs)==null?void 0:G.source}}};const ae=["FadeIn","FadeOut","SmoothScroll","WaitForTransitionEnd"];export{x as FadeIn,u as FadeOut,j as SmoothScroll,g as WaitForTransitionEnd,ae as __namedExportsOrder,le as default};
