import{E as z,g as B,a7 as V,a1 as T,a3 as A,a2 as D,a5 as C,a4 as k,a6 as L,r as s,j as w,D as M}from"./iframe-8L9OTVvQ.js";import{P as d}from"./index-Chjan2kp.js";import{r as S}from"./index-CZNFsoAK.js";const v=8,g=8,F=100,W={top:"bottom",bottom:"top",left:"right",right:"left"},_=z`
  from { opacity: 0; }
  to   { opacity: 1; }
`,H=B.span`
  display: inline-flex;
  max-width: 100%;
`,N=B.div`
  ${({$scope:e})=>e}
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${V.tooltip};
  width: max-content;
  max-width: min(${({$maxWidth:e})=>e}, calc(100vw - ${g*2}px));
  box-sizing: border-box;
  padding: ${T.sm} ${T.md};
  border-radius: ${A.md};
  background: ${D.surfaceInverse};
  color: ${D.textInverse};
  box-shadow: ${C.md};
  font-size: ${k.fontSize.xs};
  line-height: ${k.lineHeight.normal};
  overflow-wrap: break-word;
  animation: ${_} ${L.duration.fast} ${L.easing.standard};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,I=(e,t,o)=>Math.max(g,Math.min(e,o-t-g)),G=(e,t,o)=>{const{clientWidth:l,clientHeight:a}=document.documentElement,n={top:e.top,bottom:a-e.bottom,left:e.left,right:l-e.right},m=(o==="top"||o==="bottom"?t.height:t.width)+v+g,u=W[o],y=n[o]<m&&n[u]>n[o]?u:o,f=e.left+(e.width-t.width)/2,p=e.top+(e.height-t.height)/2,[x,b]={top:[f,e.top-t.height-v],bottom:[f,e.bottom+v],left:[e.left-t.width-v,p],right:[e.right+v,p]}[y];return[I(x,t.width,l),I(b,t.height,a)]},K=({triggerRef:e,placement:t,children:o,...l})=>{const a=s.useRef(null);return s.useLayoutEffect(()=>{const n=()=>{const c=a.current;if(!c||!e.current)return;const[m,u]=G(e.current.getBoundingClientRect(),c.getBoundingClientRect(),t);c.style.transform=`translate(${Math.round(m)}px, ${Math.round(u)}px)`};return n(),window.addEventListener("scroll",n,!0),window.addEventListener("resize",n),()=>{window.removeEventListener("scroll",n,!0),window.removeEventListener("resize",n)}},[e,t,o]),S.createPortal(w.jsx(N,{ref:a,role:"tooltip",...l,children:o}),document.body)},R=({content:e,children:t,placement:o="top",openDelay:l=300,maxWidth:a="28rem",isDisabled:n=!1,isDark:c,...m})=>{const{scope:u}=M(c,{isPortal:!0}),y=s.useId(),f=s.useRef(null),p=s.useRef(null),[x,b]=s.useState(!1),E=x&&!n&&e!=null&&e!=="",r=s.useCallback((i,h)=>{clearTimeout(p.current),h?p.current=setTimeout(()=>b(i),h):b(i)},[]);s.useEffect(()=>()=>clearTimeout(p.current),[]),s.useEffect(()=>{if(!E)return;const i=h=>{h.key==="Escape"&&(h.stopPropagation(),r(!1))};return document.addEventListener("keydown",i,!0),()=>document.removeEventListener("keydown",i,!0)},[E,r]);const q=i=>{i.pointerType!=="touch"&&r(!0,x?0:l)},P=()=>r(!1,F),O=i=>{i.target.matches(":focus-visible")&&r(!0)},$=s.Children.only(t),j=[$.props["aria-describedby"],E&&y].filter(Boolean).join(" ");return w.jsxs(w.Fragment,{children:[w.jsx(H,{...m,ref:f,onPointerEnter:q,onPointerLeave:P,onPointerDown:()=>r(!1),onFocus:O,onBlur:()=>r(!1),children:s.cloneElement($,{"aria-describedby":j||void 0})}),E&&w.jsx(K,{id:y,triggerRef:f,placement:o,$maxWidth:a,$scope:u,onPointerEnter:()=>r(!0),onPointerLeave:P,children:e})]})};R.propTypes={isDark:d.bool,content:d.node,children:d.element.isRequired,placement:d.oneOf(["top","bottom","left","right"]),openDelay:d.number,maxWidth:d.string,isDisabled:d.bool};R.__docgenInfo={description:"",methods:[],displayName:"Tooltip",props:{placement:{defaultValue:{value:"'top'",computed:!1},description:"Preferred side. Flips to the opposite side when there is not enough room",type:{name:"enum",value:[{value:"'top'",computed:!1},{value:"'bottom'",computed:!1},{value:"'left'",computed:!1},{value:"'right'",computed:!1}]},required:!1},openDelay:{defaultValue:{value:"300",computed:!1},description:"Hover delay in ms before opening. Keyboard focus opens immediately",type:{name:"number"},required:!1},maxWidth:{defaultValue:{value:"'28rem'",computed:!1},description:"Maximum CSS width of the tooltip. Defaults to `'28rem'`",type:{name:"string"},required:!1},isDisabled:{defaultValue:{value:"false",computed:!1},description:"Prevents the tooltip from opening",type:{name:"bool"},required:!1},isDark:{description:"The bubble is light when true and dark when false, to stand out from the page. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},content:{description:"Tooltip content. Nothing is shown when empty. Avoid interactive elements",type:{name:"node"},required:!1},children:{description:"A single focusable element that the tooltip describes",type:{name:"element"},required:!0}}};export{R as T};
