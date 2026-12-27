import{E as u,g as c,A as a,I as m,w as q,B as i,j as s,D as H,r as o,F as U}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";import{r as W}from"./index-CZNFsoAK.js";import{g as G}from"./getShades-BcEEA5k7.js";const J=u`
  from { opacity: 0; }
  to { opacity: 1; }
`,N=u`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,Q=u`
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.95); }
`,X=u`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,Z=u`
  from { transform: translateY(0); }
  to { transform: translateY(100%); }
`,_=c.div`
  ${({$scope:e})=>e}
  position: fixed;
  inset: 0;
  background-color: ${a("overlay","rgba(0, 0, 0, 0.5)")};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${J} 0.2s ease;
  padding: 1rem;

  ${({$fullOnMobile:e})=>e&&m`
      @media (max-width: 640px) {
        align-items: flex-end;
        padding: 0;
      }
    `}
`,ee=c.div`
  background-color: ${a("surface",q)};
  color: ${a("textPrimary","inherit")};
  border-radius: 1rem;
  box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
  width: ${({$width:e})=>e||"32rem"};
  max-width: 100%;
  animation: ${({$isClosing:e})=>e?Q:N} 0.3s ease forwards;

  ${({$fullOnMobile:e,$isClosing:n})=>e&&m`
      @media (max-width: 640px) {
        width: 100%;
        max-width: 100%;
        max-height: 95dvh;
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
        animation: ${n?Z:X} 0.22s
          cubic-bezier(0.32, 0.72, 0, 1) ${n?"forwards":""};
      }
    `}
`,te=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: ${({$accent:e})=>e?`2px solid ${e}`:`1px solid ${a("border",i.m200)}`};
  flex-shrink: 0;
`,re=c.h2`
  margin: 0;
  font-size: 2.4rem;
  font-weight: 600;
  color: ${a("textPrimary",i.m900)};
  line-height: 1.4;
`,oe=c.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${a("textSecondary",i.m500)};
  border-radius: 0.5rem;
  transition:
    background-color 0.15s,
    color 0.15s;
  flex-shrink: 0;

  &:hover {
    background-color: ${a("surfaceMuted",i.m100)};
    color: ${a("textPrimary",i.m800)};
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e||a("focusRing",i.m400)};
    outline-offset: 2px;
  }
`,ne=c.div`
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
  color: ${a("textSecondary",i.m700)};
  font-size: 0.95rem;
  line-height: 1.6;
`,se=c.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  border-top: 1px solid ${a("border",i.m200)};
  flex-shrink: 0;

  ${({$align:e})=>e==="left"&&m`
      justify-content: flex-start;
    `}

  ${({$align:e})=>e==="center"&&m`
      justify-content: center;
    `}
`,ae='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',R=e=>[...e.querySelectorAll(ae)].filter(n=>n.tabIndex>=0),ie=()=>s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),s.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),ce=({isOpen:e,onClose:n,title:l,children:S,footer:g,footerAlign:B="right",theme:P,width:L,closeOnOverlayClick:O=!0,showCloseButton:p=!0,isFullOnMobile:v=!1,isDark:z,...A})=>{var T;const{isDark:$,scope:C}=H(z,{isPortal:!0}),[k,w]=o.useState(e),[F,x]=o.useState(!1),[Y,K]=o.useState(!1),h=o.useRef(null),d=o.useRef(null),j=o.useRef(null),b=o.useId(),E=(T=G(P,$))==null?void 0:T.accent;o.useEffect(()=>(e?(clearTimeout(h.current),j.current=document.activeElement,w(!0),x(!1)):(x(!0),h.current=setTimeout(()=>{var t;x(!1),w(!1),(t=j.current)==null||t.focus()},220)),()=>clearTimeout(h.current)),[e]),o.useEffect(()=>{if(!e||!d.current)return;const t=R(d.current)[0];(t!=null?t:d.current).focus()},[e,k]);const M=o.useCallback(t=>{if(t.key!=="Tab"||!d.current)return;const f=R(d.current);if(!f.length)return;const D=f[0],I=f[f.length-1];t.shiftKey?document.activeElement===D&&(t.preventDefault(),I.focus()):document.activeElement===I&&(t.preventDefault(),D.focus())},[]),y=o.useCallback(t=>{t.key==="Escape"&&(n==null||n()),M(t)},[n,M]);if(o.useEffect(()=>{if(!e)return;document.addEventListener("keydown",y);const t=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",y),document.body.style.overflow=t}},[e,y]),o.useEffect(()=>{K(!0)},[]),!k||!Y)return null;const V=t=>{O&&t.target===t.currentTarget&&(n==null||n())};return W.createPortal(s.jsx(U,{value:$,children:s.jsx(_,{onClick:V,$fullOnMobile:v,$scope:C,children:s.jsxs(ee,{ref:d,role:"dialog","aria-modal":"true","aria-labelledby":l?b:void 0,tabIndex:-1,$width:L,$fullOnMobile:v,$isClosing:F,...A,children:[(l||p)&&s.jsxs(te,{$accent:E,children:[l&&(o.isValidElement(l)?s.jsx("div",{id:b,children:l}):s.jsx(re,{id:b,children:l})),p&&s.jsx(oe,{onClick:n,"aria-label":"Close modal",$accent:E,children:s.jsx(ie,{})})]}),s.jsx(ne,{children:S}),g&&s.jsx(se,{$align:B,children:g})]})})}),document.body)};ce.propTypes={isDark:r.bool,isOpen:r.bool,onClose:r.func,title:r.oneOfType([r.string,r.node]),children:r.node,footer:r.node,footerAlign:r.string,theme:r.oneOfType([r.string,r.object]),width:r.string,closeOnOverlayClick:r.bool,showCloseButton:r.bool,isFullOnMobile:r.bool};export{ce as M};
