import{g as i,A as o,E as xe,j as r,D as be,r as a,F as ge}from"./iframe-8L9OTVvQ.js";import{C as me,a as ve}from"./ChevronRight-CKQ_MS98.js";const $e=i.div`
  ${({$scope:t})=>t}
  color: ${o("textPrimary","inherit")};
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 12px;
  outline: none;
`,we=i.div`
  position: relative;
  width: 100%;
`,ke=i.div`
  overflow: hidden;
  width: 100%;
  outline: none;
  cursor: ${({$draggable:t})=>t?"grab":"default"};

  &:active {
    cursor: ${({$draggable:t})=>t?"grabbing":"default"};
  }
`,je=i.div`
  display: flex;
  width: 100%;
  transform: translateX(${({$translateX:t})=>t}%);
  transition: ${({$dragging:t})=>t?"none":"transform 0.35s ease"};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  & > * {
    flex: 0 0 ${({$visibleSlides:t})=>100/t}%;
    min-width: 0;
    box-sizing: border-box;
  }
`,K=i.button`
  position: absolute;
  top: ${({$arrowTop:t})=>t!=null?t:"50%"};
  transform: translateY(-50%);
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid ${o("border","#e0e0e0")};
  background: ${o("surface","#fff")};
  cursor: pointer;
  color: ${o("textPrimary","#333")};
  transition:
    background 0.15s,
    opacity 0.3s;
  padding: 0;

  ${({$direction:t,$overlay:c})=>t==="prev"?`left: ${c?"12px":"-16px"};`:`right: ${c?"12px":"-16px"};`}

  &:hover:not(:disabled) {
    background: ${o("surfaceMuted","#f5f5f5")};
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }

  &:focus-visible {
    outline: none;
    background: ${({$isDark:t})=>t?"#5c2a3a":"#ffe4ec"};
    border-color: #f9a8c0;
  }

  ${({$viewportFocused:t})=>t&&`
    border-color: ${o("borderStrong","#bdbdbd")};
  `}

  ${({$overlay:t,$visible:c})=>t&&!c&&`
    opacity: 0;
    pointer-events: none;
  `}
`,Me=i.div`
  display: flex;
  gap: 6px;
  align-items: center;
`,ye=i.button`
  width: ${({$active:t})=>t?"20px":"8px"};
  height: 8px;
  border-radius: 4px;
  border: none;
  background: ${({$active:t})=>t?o("textPrimary","#333"):o("border","#ccc")};
  cursor: pointer;
  padding: 0;
  transition:
    width 0.2s ease,
    background 0.2s ease;
`,Ve=xe`
  from { width: 0%; }
  to { width: 100%; }
`,Ee=i.div`
  width: 100%;
  height: 3px;
  background: ${o("border","#e0e0e0")};
  border-radius: 2px;
  overflow: hidden;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    width: 0%;
    background: ${o("textPrimary","#333")};
    animation: ${Ve} ${({$duration:t})=>t}s linear forwards;
    animation-play-state: ${({$paused:t})=>t?"paused":"running"};

    @media (prefers-reduced-motion: reduce) {
      animation: none;
      width: 100%;
    }
  }
`,De=i.button`
  position: absolute;
  bottom: 8px;
  right: 8px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
  cursor: pointer;
  padding: 0;
  backdrop-filter: blur(2px);
  transition: background 0.15s;

  &:hover {
    background: rgba(0, 0, 0, 0.55);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
`,E=50,R=2e3,qe=()=>r.jsxs("svg",{width:12,height:12,viewBox:"0 0 12 12",fill:"currentColor","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"1",width:"3",height:"10",rx:"1"}),r.jsx("rect",{x:"7",y:"1",width:"3",height:"10",rx:"1"})]}),Ie=()=>r.jsx("svg",{width:12,height:12,viewBox:"0 0 12 12",fill:"currentColor","aria-hidden":"true",children:r.jsx("path",{d:"M2 1.5l9 4.5-9 4.5V1.5z"})}),Pe=[],Te=()=>null,Ce=({data:t=Pe,renderCarousel:c=Te,visibleSlides:D=1,hasArrow:X=!0,overlayArrows:u=!1,arrowTop:$,areDotsHidden:G=!1,autoSlide:w=!1,autoSlideSec:q=3,loop:p=!1,dragToSlide:k=!1,liveDrag:j=!1,liveDragMobile:I=!0,showProgress:J=!1,defaultIndex:Q=0,onSlideChange:P,isDark:Z,...ee})=>{var U,Y;const{isDark:T,scope:te}=be(Z),[n,M]=a.useState(Q),[L,x]=a.useState(!0),[O,_]=a.useState(!1),[b,g]=a.useState(!1),[re,m]=a.useState(0),[z,v]=a.useState(!1),[C,B]=a.useState(!1),f=a.useRef(null),d=a.useRef(null),h=a.useRef(null),F=a.useRef(null);a.useEffect(()=>{const e=window.matchMedia("(max-width: 1024px)");B(e.matches);const s=pe=>B(pe.matches);return e.addEventListener("change",s),()=>e.removeEventListener("change",s)},[]);const l=Math.max(t.length-D,0),y=()=>M(e=>p&&e===0?l:Math.max(e-1,0)),V=()=>M(e=>p&&e>=l?0:Math.min(e+1,l));a.useEffect(()=>{P==null||P(n)},[n]);const W=()=>{u&&(clearTimeout(h.current),x(!0),h.current=setTimeout(()=>x(!1),R))},se=()=>{g(!0),u&&(clearTimeout(h.current),x(!0))},ae=()=>{g(!1),u&&(h.current=setTimeout(()=>x(!1),R))};a.useEffect(()=>{if(u)return h.current=setTimeout(()=>x(!1),R),()=>clearTimeout(h.current)},[u]),a.useEffect(()=>{if(!w||b)return;const e=setInterval(()=>{M(s=>s>=l?0:s+1)},q*1e3);return()=>clearInterval(e)},[w,q,b,l]);const A=e=>p?e:n===0&&e>0||n===l&&e<0?e*.3:e,ne=e=>{f.current=e.touches[0].clientX,I&&C&&v(!0),W()},oe=e=>{!I||!C||f.current===null||m(A(e.touches[0].clientX-f.current))},ie=e=>{if(I&&C&&(v(!1),m(0)),f.current===null)return;const s=f.current-e.changedTouches[0].clientX;s>E?V():s<-E&&y(),f.current=null},le=e=>{k&&(d.current=e.clientX,j&&v(!0))},ue=e=>{!k||!j||d.current===null||m(A(e.clientX-d.current))},de=e=>{if(!k||d.current===null)return;j&&(v(!1),m(0));const s=d.current-e.clientX;s>E?V():s<-E&&y(),d.current=null},ce=e=>{e.key==="ArrowLeft"?(e.preventDefault(),y()):e.key==="ArrowRight"&&(e.preventDefault(),V())},H=(Y=(U=F.current)==null?void 0:U.clientWidth)!=null?Y:0,fe=H>0?re/H*100:0,he=-(n*(100/D))+fe,N=$!==void 0?typeof $=="number"?`${$}px`:$:void 0,S=l+1;return t.length?r.jsx(ge,{value:T,children:r.jsxs($e,{$scope:te,onClick:W,onMouseEnter:se,onMouseLeave:ae,onMouseMove:ue,onMouseUp:de,onKeyDown:ce,role:"region","aria-label":"Carousel",...ee,children:[r.jsxs(we,{onTouchStart:ne,onTouchMove:oe,onTouchEnd:ie,children:[X&&r.jsx(K,{onClick:y,disabled:!p&&n===0,"aria-label":"Previous slide",$direction:"prev",$overlay:u,$isDark:T,$visible:L,$arrowTop:N,$viewportFocused:O,children:r.jsx(me,{size:20,"aria-hidden":"true"})}),r.jsx(ke,{ref:F,tabIndex:0,"aria-label":"Carousel slides. Use arrow keys to navigate.",$draggable:k,onFocus:()=>{_(!0),g(!0)},onBlur:()=>{_(!1),g(!1)},onMouseDown:le,onMouseLeave:e=>{e.buttons!==1&&(j&&z&&(v(!1),m(0)),d.current=null)},children:r.jsx(je,{$translateX:he,$visibleSlides:D,$dragging:z,children:t.map(c)})}),X&&r.jsx(K,{onClick:V,disabled:!p&&n===l,"aria-label":"Next slide",$direction:"next",$overlay:u,$isDark:T,$visible:L,$arrowTop:N,$viewportFocused:O,children:r.jsx(ve,{size:20,"aria-hidden":"true"})}),w&&r.jsx(De,{onClick:()=>g(e=>!e),"aria-label":b?"Play slideshow":"Pause slideshow",children:b?r.jsx(Ie,{}):r.jsx(qe,{})})]}),r.jsxs("div",{"aria-live":"polite","aria-atomic":"true",style:{position:"absolute",width:1,height:1,overflow:"hidden",clip:"rect(0,0,0,0)",whiteSpace:"nowrap"},children:["Slide ",n+1," of ",S]}),w&&J&&r.jsx(Ee,{$duration:q,$paused:b},n),!G&&r.jsx(Me,{children:Array.from({length:S}).map((e,s)=>r.jsx(ye,{$active:s===n,onClick:()=>M(s),"aria-label":`Slide ${s+1} of ${S}`,"aria-current":s===n?"true":void 0},s))})]})}):null};Ce.__docgenInfo={description:"",methods:[],displayName:"Carousel",props:{data:{defaultValue:{value:"[]",computed:!1},required:!1},renderCarousel:{defaultValue:{value:"() => null",computed:!1},required:!1},visibleSlides:{defaultValue:{value:"1",computed:!1},required:!1},hasArrow:{defaultValue:{value:"true",computed:!1},required:!1},overlayArrows:{defaultValue:{value:"false",computed:!1},required:!1},areDotsHidden:{defaultValue:{value:"false",computed:!1},required:!1},autoSlide:{defaultValue:{value:"false",computed:!1},required:!1},autoSlideSec:{defaultValue:{value:"3",computed:!1},required:!1},loop:{defaultValue:{value:"false",computed:!1},required:!1},dragToSlide:{defaultValue:{value:"false",computed:!1},required:!1},liveDrag:{defaultValue:{value:"false",computed:!1},required:!1},liveDragMobile:{defaultValue:{value:"true",computed:!1},required:!1},showProgress:{defaultValue:{value:"false",computed:!1},required:!1},defaultIndex:{defaultValue:{value:"0",computed:!1},required:!1}}};export{Ce as C};
