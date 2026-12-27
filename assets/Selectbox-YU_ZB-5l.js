import{A as u,B as m,E as J,g as l,I as C,w as L,r as n,D as xe,J as ye,j as s,F as ve}from"./iframe-8L9OTVvQ.js";import{P as o}from"./index-Chjan2kp.js";import{g as K}from"./getShades-BcEEA5k7.js";import{C as we}from"./Checkbox-NYNqyWaD.js";import{S as N}from"./Spinner-DAH142iG.js";import{P as Se}from"./index-CirOuCd8.js";import{C as $e}from"./ChevronDown-DWyiOgmh.js";import{S as ke}from"./Search-D_9iLdzu.js";const Ce=u("borderStrong",m.m500),De=u("textPrimary",m.m700),Q=u("textSecondary",m.m500),Ee=J`
  from { transform: rotate(0deg); }
  to { transform: rotate(180deg); }
`,Ie=J`
  from { transform: rotate(180deg); }
  to { transform: rotate(0deg); }
`,je=l.div`
  ${({$scope:t})=>t}
  /* width plus the box's padding and border, so neighbours never overlap it */
  width: calc(${({$width:t})=>t} + 1.92rem + 2px);
  max-width: 100%;
  flex-shrink: ${({$width:t})=>String(t).includes("%")?1:0};
  box-sizing: border-box;
  position: relative;
  outline: none;

  ${({$isDisabled:t})=>t&&C`
      pointer-events: none;
      opacity: 0.7;
    `}

  ${({$isLoading:t})=>t&&C`
      pointer-events: none;
      opacity: 0.7;
    `}
`,qe=l.div`
  box-sizing: border-box;
  height: calc(4.48rem + 2px);
  width: 100%;
  border-radius: 0.96rem;
  outline: none;
  border: ${({$isOpen:t,$isFocused:c,$border:d})=>t||c?`2px solid ${d}`:`1px solid ${Ce}`};
  padding: 0.64rem 0.96rem 0.64rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`,Oe=l(Se)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: calc(100% - 3.2rem);
  pointer-events: none;
`,Pe=l($e)`
  animation: ${({$isOpen:t})=>t?Ee:Ie} 0.15s linear;
  transform: rotate(${({$isOpen:t})=>t?180:0}deg);
`,ze=l.div`
  border: 1px solid ${u("border",m.m700)};
  box-sizing: border-box;
  width: calc(100% - 0.32rem);
  display: flex;
  flex-direction: column;
  position: absolute;
  z-index: 1000;
  background-color: ${u("surface",L)};
  left: 0.24rem;
  max-height: 0;
  transition: max-height 0.15s ease-out;
  opacity: 0;
  overflow: hidden;

  ${({$isOpen:t})=>t&&C`
      max-height: ${({$height:c})=>c};
      opacity: 1;
    `};

  ${({$top:t})=>t?C`
          bottom: 100%;
          flex-direction: column-reverse;
          border-top-right-radius: 0.96rem;
          border-top-left-radius: 0.96rem;
          margin-bottom: 0.16rem;
        `:C`
          top: 100%;
          border-bottom-right-radius: 0.96rem;
          border-bottom-left-radius: 0.96rem;
          margin-top: 0.16rem;
        `}
`,Re=l.div`
  overflow-y: auto;
  flex: 1;
`,Ve=l.div`
  background-color: ${({$isHighlighted:t,$hoverColor:c})=>t?c:"transparent"};
  cursor: ${({$isDisabled:t})=>t?"not-allowed":"pointer"};
  padding: 0.96rem 1.6rem 1.28rem;
  margin-top: 0.16rem;
  display: flex;
  align-items: center;
  gap: 0.96rem;
  pointer-events: ${({$isDisabled:t})=>t?"none":"auto"};

  &:active {
    background-color: ${({$activeColor:t})=>t};
  }
`,Fe=l.div`
  position: relative;
  display: flex;
  align-items: center;
  border-bottom: 1px solid ${u("border",m.m300)};
  background: ${u("surface",L)};

  &:focus-within {
    border-bottom-color: ${u("borderStrong",m.m500)};
  }
`,Te=l.input`
  width: 100%;
  box-sizing: border-box;
  border: none;
  padding: 0.8rem 1.2rem 0.8rem 0;
  font-size: 1.92rem;
  color: ${u("textPrimary",m.m700)};
  background: transparent;
  outline: none;

  &::placeholder {
    color: ${u("textSecondary",m.m400)};
  }
`,Ae=l(ke)`
  margin: 0 1.28rem;
`,Be=l.div`
  position: absolute;
  top: 1.28rem;
  right: 1.92rem;
`,We=l.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.6rem 0;
  min-height: 1.6rem;
  width: 100%;
`,He=t=>{if(typeof t!="string")return t;if(t.endsWith("px"))return parseFloat(t);if(t.endsWith("rem")){const c=parseFloat(t),d=parseFloat(getComputedStyle(document.documentElement).fontSize);return c*d}return parseFloat(t)},Ue=[],_e=typeof window!="undefined"?n.useLayoutEffect:n.useEffect,X=({options:t=Ue,onChange:c,value:d=[],width:Y="32rem",menuHeight:q="32rem",placeholder:G,theme:Z="blue",isDisabled:y,isLoading:D,searchable:v=!1,searchPh:R="Search...",onLoadMore:f,hasMore:w=!1,isLoadingMore:h=!1,loaderColor:V,isDark:M,...ee})=>{var _;const{isDark:E,scope:te}=xe(M),[i,S]=n.useState(!1),[re,F]=n.useState(!1),[oe,ne]=n.useState("bottom"),[I,T]=n.useState(""),[p,$]=n.useState(-1),j=n.useId(),A=n.useId(),b=n.useRef(null),k=n.useRef(null),O=n.useRef(null),B=n.useRef(null),se=()=>!y&&!D&&S(e=>!e),P=e=>{const r=d.includes(e)?d.filter(a=>a!==e):[...d,e];c==null||c(r)},g=n.useMemo(()=>{if(!v||!I.trim())return t;const e=I.toLowerCase();return t.filter(({label:r})=>r.toLowerCase().includes(e))},[t,I,v]);n.useEffect(()=>{if(i){const e=g.findIndex(r=>!r.disabled);$(e)}else T(""),$(-1)},[i]),n.useEffect(()=>{if(i&&p!==-1&&k.current){const e=k.current.children[p];e&&e.scrollIntoView({block:"nearest",behavior:"auto"})}},[p,i]),n.useEffect(()=>{i&&v&&O.current&&O.current.focus()},[i,v]),n.useEffect(()=>{const e=r=>{b.current&&!b.current.contains(r.target)&&S(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]),_e(()=>{if(i&&k.current&&b.current){const e=b.current.getBoundingClientRect(),r=window.innerHeight,a=He(q),x=r-e.bottom;ne(x<a+8&&e.top>x?"top":"bottom")}},[i,q]);const ie=e=>{let r=e+1;for(;r<g.length;){if(!g[r].disabled)return r;r++}return e},ae=e=>{let r=e-1;for(;r>=0;){if(!g[r].disabled)return r;r--}return e},W=n.useCallback(()=>{w&&!h&&f&&f()},[w,h,f]);n.useEffect(()=>{const e=B.current;if(!e||!f||!w)return;const r=new IntersectionObserver(([a])=>{a.isIntersecting&&!h&&W()},{root:k.current,threshold:.1,rootMargin:"20px"});return r.observe(e),()=>r.disconnect()},[W,f,w,h]);const le=e=>{if(!(y||D)){if(!i){(e.key===" "||e.key==="Enter"||e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),S(!0));return}switch(e.key){case"ArrowDown":{e.preventDefault();const a=ie(p);a===p&&w&&!h&&(f==null||f()),$(a);break}case"ArrowUp":{e.preventDefault(),$(ae(p));break}case"Enter":case" ":e.preventDefault();const r=g[p];r&&!r.disabled&&P(r.value);break;case"Escape":S(!1);break;default:break}}},{m50:ce,m100:de,accent:H,m500:ue,m800:pe}=(_=K(Z,E))!=null?_:K(ye,E),fe=(e,r)=>()=>!e&&$(r),U=e=>`${j}-opt-${e}`,me=d.length===0?G:`${d.length} selected`,he=({value:e,label:r,disabled:a},x)=>{const z=d.includes(e);return s.jsx(Ve,{id:U(x),role:"option","aria-selected":z,"aria-disabled":a||void 0,$isHighlighted:x===p,$isDisabled:a,$hoverColor:ce,$activeColor:de,onClick:()=>P(e),onMouseEnter:fe(a,x),title:r,children:s.jsx("div",{onClick:ge=>ge.stopPropagation(),children:s.jsx(we,{value:z,onChange:()=>P(e),label:r,disabled:a,innerShade:ue,outerShade:E?H:pe,tabIndex:-1})})},e)},be=e=>{var r;(r=b.current)!=null&&r.contains(e.relatedTarget)||(F(!1),S(!1))};return s.jsx(ve,{value:E,children:s.jsxs(je,{$scope:te,ref:b,$width:Y,$isDisabled:y,$isLoading:D,onKeyDown:le,onBlur:be,onFocus:()=>F(!0),...ee,children:[s.jsxs(qe,{id:A,role:"button",onClick:se,$isOpen:i,$border:H,$isFocused:re&&!i,tabIndex:y?-1:0,"aria-haspopup":"listbox","aria-expanded":i,"aria-controls":j,"aria-disabled":y||void 0,"aria-activedescendant":p!==-1?U(p):void 0,children:[s.jsx(Oe,{color:d.length>0?De:Q,size:"1.92rem",children:me}),s.jsx(Pe,{color:Q,size:22,$isOpen:i,"aria-hidden":!0})]}),s.jsxs(ze,{$isOpen:i,$height:q,$top:oe==="top",children:[v&&s.jsxs(Fe,{onClick:e=>e.stopPropagation(),children:[s.jsx(Ae,{size:20,color:u("textSecondary",m.m600),"aria-hidden":!0}),s.jsx(Te,{ref:O,value:I,onChange:e=>T(e.target.value),placeholder:R,"aria-label":R,"aria-controls":j,"aria-autocomplete":"list","aria-expanded":i,role:"combobox",tabIndex:i?0:-1})]}),s.jsxs(Re,{ref:k,role:"listbox",id:j,tabIndex:-1,"aria-multiselectable":!0,"aria-labelledby":A,children:[g.map(he),f&&s.jsx(We,{ref:B,children:h&&s.jsx(N,{size:"small",color:V})})]})]}),D&&s.jsx(Be,{children:s.jsx(N,{size:"small",color:V})})]})})};X.propTypes={isDark:o.bool,options:o.arrayOf(o.shape({value:o.any,label:o.string,disabled:o.bool})),value:o.arrayOf(o.any),onChange:o.func,width:o.string,menuHeight:o.string,placeholder:o.string,theme:o.oneOfType([o.string,o.object]),isDisabled:o.bool,isLoading:o.bool,loaderColor:o.string,searchable:o.bool,searchPh:o.string,onLoadMore:o.func,hasMore:o.bool,isLoadingMore:o.bool};X.__docgenInfo={description:"",methods:[],displayName:"Selectbox",props:{options:{defaultValue:{value:"[]",computed:!1},description:"Array of option objects: `{ value, label, disabled? }`",type:{name:"arrayOf",value:{name:"shape",value:{value:{name:"any",required:!1},label:{name:"string",required:!1},disabled:{name:"bool",required:!1}}}},required:!1},value:{defaultValue:{value:"[]",computed:!1},description:"Array of currently selected values (controlled multi-select). Defaults to `[]`",type:{name:"arrayOf",value:{name:"any"}},required:!1},width:{defaultValue:{value:"'32rem'",computed:!1},description:"CSS width of the selectbox trigger. Defaults to `'32rem'`",type:{name:"string"},required:!1},menuHeight:{defaultValue:{value:"'32rem'",computed:!1},description:"Maximum CSS height of the dropdown menu. Defaults to `'32rem'`",type:{name:"string"},required:!1},theme:{defaultValue:{value:"'blue'",computed:!1},description:"Palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},searchable:{defaultValue:{value:"false",computed:!1},description:"Adds a search input inside the dropdown menu",type:{name:"bool"},required:!1},searchPh:{defaultValue:{value:"'Search...'",computed:!1},description:"Placeholder text for the search input. Defaults to `'Search...'`",type:{name:"string"},required:!1},hasMore:{defaultValue:{value:"false",computed:!1},description:"Whether more options are available to load",type:{name:"bool"},required:!1},isLoadingMore:{defaultValue:{value:"false",computed:!1},description:"Shows a spinner at the bottom while loading more options",type:{name:"bool"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},onChange:{description:"Called with the updated array of selected values on each change",type:{name:"func"},required:!1},placeholder:{description:"Placeholder text shown when nothing is selected",type:{name:"string"},required:!1},isDisabled:{description:"Disables the selectbox",type:{name:"bool"},required:!1},isLoading:{description:"Shows a spinner inside the trigger and disables interaction",type:{name:"bool"},required:!1},loaderColor:{description:"Color key for the loading spinner",type:{name:"string"},required:!1},onLoadMore:{description:"Called when the user scrolls to the bottom of the list (infinite scroll)",type:{name:"func"},required:!1}}};export{X as S};
