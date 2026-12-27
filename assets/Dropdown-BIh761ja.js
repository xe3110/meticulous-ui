import{g as u,A as d,B as f,j as l,J as P,w as B,E as M,I as q,r as n,D as ye,F as $e}from"./iframe-8L9OTVvQ.js";import{P as o}from"./index-Chjan2kp.js";import{P as Z}from"./index-CirOuCd8.js";import{g as X}from"./getShades-BcEEA5k7.js";import{S as Y}from"./Spinner-DAH142iG.js";import{C as Se}from"./ChevronDown-DWyiOgmh.js";import{S as ke}from"./Search-D_9iLdzu.js";const Ce=u.div`
  width: ${({$width:t})=>t};
  background-color: ${({$isSelected:t,$defaultColor:s,$isHighlighted:a,$hoverColor:S,$selectedColor:h})=>t?h:a?S:s};

  cursor: ${({$isSelected:t,$isDisabled:s})=>t?"auto":s?"not-allowed":"pointer"};
  padding: 0.96rem 0 1.28rem 1.6rem;
  margin-top: 0.16rem;
  pointer-events: ${({$isDisabled:t})=>t?"none":"auto"};

  &:active {
    background-color: ${({$isSelected:t,$activeColor:s,$selectedColor:a})=>t?a:s};
  }
`,Ee=u(Z)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: calc(${({$width:t})=>t} - 3.2rem);
`,De=({isSelected:t,isDisabled:s})=>t?d("textPrimary",f.m700):s?d("textDisabled",f.m300):d("textSecondary",f.m500),L=({id:t,value:s,label:a,width:S="32rem",isSelected:h,defaultColor:F=d("surface",B),selectedColor:z=P.m200,hoverColor:v=P.m50,activeColor:y=P.m100,isHighlighted:j,size:$="1.92rem",onSelect:c,isDisabled:m,onMouseEnter:x,...V})=>{const R=()=>{m||c==null||c(s)};return l.jsx(Ce,{$isSelected:h,$width:S,$defaultColor:F,$selectedColor:z,$hoverColor:v,$activeColor:y,$isDisabled:m,$isHighlighted:j,id:t,role:"option",...V,"aria-selected":h,"aria-disabled":m||void 0,onClick:R,onMouseEnter:x,title:a,children:l.jsx(Ee,{size:$,color:De({isSelected:h,isDisabled:m}),$width:S,children:a})})};L.__docgenInfo={description:"",methods:[],displayName:"MenuItem",props:{width:{defaultValue:{value:"'32rem'",computed:!1},required:!1},defaultColor:{defaultValue:{value:"themeVar('surface', white)",computed:!0},required:!1},selectedColor:{defaultValue:{value:"'#90CAF9'",computed:!1},required:!1},hoverColor:{defaultValue:{value:"'#E3F2FD'",computed:!1},required:!1},activeColor:{defaultValue:{value:"'#BBDEFB'",computed:!1},required:!1},size:{defaultValue:{value:"'1.92rem'",computed:!1},required:!1}}};const Ie=d("borderStrong",f.m500),qe=d("textPrimary",f.m700),G=d("textSecondary",f.m500),je=M`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(180deg);
  }
`,Ve=M`
  from {
    transform: rotate(180deg);
  }
  to {
    transform: rotate(0deg);
  }
`,Oe=u.div`
  ${({$scope:t})=>t}
  /* width plus the box's padding and border, so neighbours never overlap it */
  width: calc(${({$width:t})=>t} + 1.92rem + 2px);
  max-width: 100%;
  flex-shrink: ${({$width:t})=>String(t).includes("%")?1:0};
  box-sizing: border-box;
  position: relative;
  outline: none;

  ${({$isLoading:t})=>t&&q`
      pointer-events: none;
      opacity: 0.8;
    `}

  ${({$isDisabled:t})=>t&&q`
      pointer-events: none;
      opacity: 0.7;
    `}
`,Pe=u.div`
  box-sizing: border-box;
  height: calc(4.48rem + 2px);
  width: 100%;
  border-radius: 0.96rem;
  border: ${({$isOpen:t,$isFocused:s,$border:a})=>t||s?`2px solid ${a}`:`1px solid ${Ie}`};
  padding: 0.64rem 0.96rem 0.64rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`,Fe=u(Z)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: calc(100% - 3.2rem);
  pointer-events: none;
`,ze=u(Se)`
  animation: ${({$isOpen:t})=>t?je:Ve} 0.15s linear;
  transform: rotate(${({$isOpen:t})=>t?180:0}deg);
`,Re=u.div`
  border: 1px solid ${d("border",f.m700)};
  box-sizing: border-box;
  width: calc(100% - 0.32rem);
  /* Remove overflow: auto from here */
  display: flex;
  flex-direction: column;
  position: absolute;
  z-index: 1000;
  background-color: ${d("surface",B)};
  left: 0.24rem;
  max-height: 0;
  transition: max-height 0.15s ease-out;
  opacity: 0;
  overflow: hidden; /* Keep this hidden so the collapse works */

  ${({$isOpen:t})=>t&&q`
      max-height: ${({$height:s})=>s};
      opacity: 1;
    `};

  ${({$top:t})=>t?q`
          bottom: 100%;
          flex-direction: column-reverse; /* Search at bottom if menu opens upward */
          border-top-right-radius: 0.96rem;
          border-top-left-radius: 0.96rem;
          margin-bottom: 0.16rem;
        `:q`
          top: 100%;
          border-bottom-right-radius: 0.96rem;
          border-bottom-left-radius: 0.96rem;
          margin-top: 0.16rem;
        `}
`,Ae=u.div`
  overflow-y: auto;
  flex: 1;
`,Te=u.div`
  position: absolute;
  top: 1.28rem;
  right: 1.92rem;
`,Be=u.div`
  position: relative;
  display: flex;
  align-items: center;
  border-bottom: 1px solid ${d("border",f.m300)};
  background: ${d("surface",B)};

  &:focus-within {
    border-bottom-color: ${d("borderStrong",f.m500)};
  }
`,We=u.input`
  width: 100%;
  box-sizing: border-box;
  border: none;
  /* Add left padding to make room for the icon */
  padding: 0.8rem 1.2rem 0.8rem 0;
  font-size: 1.92rem;
  color: ${d("textPrimary",f.m700)};
  background: transparent;
  outline: none;

  &::placeholder {
    color: ${d("textSecondary",f.m400)};
  }
`,He=u(ke)`
  margin: 0 1.28rem;
`,_e=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.6rem 0;
  min-height: 1.6rem;
  width: 100%;
`,Ue=t=>{if(typeof t!="string")return t;if(t.endsWith("px"))return parseFloat(t);if(t.endsWith("rem")){const s=parseFloat(t),a=parseFloat(getComputedStyle(document.documentElement).fontSize);return s*a}return parseFloat(t)},Ke=[],Ne=typeof window!="undefined"?n.useLayoutEffect:n.useEffect,ee=({options:t=Ke,onChange:s,value:a,width:S="32rem",menuHeight:h="32rem",placeholder:F,theme:z="blue",isLoading:v,isDisabled:y,loaderColor:j,searchable:$=!1,onLoadMore:c,hasMore:m=!1,isLoadingMore:x=!1,searchPh:V="Search...",isDark:R,...te})=>{var Q,J;const{isDark:A,scope:re}=ye(R),[i,k]=n.useState(!1),[oe,W]=n.useState(!1),[ne,se]=n.useState("bottom"),[D,H]=n.useState(""),[b,C]=n.useState(-1),O=n.useId(),E=n.useRef(null),I=n.useRef(null),T=n.useRef(null),_=n.useRef(null),ae=n.useRef(!0),ie=()=>!v&&!y&&k(e=>!e),U=e=>{e!==a&&(s==null||s(e),k(!1))},g=n.useMemo(()=>{if(!$||!D.trim())return t;const e=D.toLowerCase();return t.filter(({label:r})=>r.toLowerCase().includes(e))},[t,D,$]);n.useEffect(()=>{if(i){const e=g.findIndex(r=>r.value===a);if(e!==-1&&!g[e].disabled)C(e);else{const r=g.findIndex(p=>!p.disabled);C(r)}}else H(""),C(-1)},[i,D,g,a]),n.useEffect(()=>{if(i&&b!==-1&&I.current){const e=I.current.children[b];e&&e.scrollIntoView({block:"nearest",behavior:"auto"})}},[b,i]),n.useEffect(()=>{i&&$&&T.current&&T.current.focus()},[i,$]),n.useEffect(()=>{i||(ae.current=!0)},[i]),n.useEffect(()=>{const e=r=>{E.current&&!E.current.contains(r.target)&&k(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]),Ne(()=>{if(i&&I.current&&E.current){const e=E.current.getBoundingClientRect(),r=window.innerHeight,p=Ue(h),w=r-e.bottom;se(w<p+8&&e.top>w?"top":"bottom")}},[i,h]);const le=e=>{let r=e+1;for(;r<g.length;){if(!g[r].disabled)return r;r++}return e},de=e=>{let r=e-1;for(;r>=0;){if(!g[r].disabled)return r;r--}return e},ce=e=>{if(!(v||y)){if(!i){(e.key===" "||e.key==="Enter"||e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),k(!0));return}switch(e.key){case"ArrowDown":e.preventDefault();const r=le(b);r===b&&m&&!x&&(c==null||c()),C(r);break;case"ArrowUp":e.preventDefault(),C(w=>de(w));break;case"Enter":e.preventDefault();const p=g[b];p&&!p.disabled&&U(p.value);break;case"Escape":k(!1);break;default:break}}},K=n.useCallback(()=>{m&&!x&&c&&c()},[m,x,c]);n.useEffect(()=>{const e=_.current;if(!e||!c||!m)return;const r=new IntersectionObserver(([p])=>{p.isIntersecting&&!x&&K()},{root:I.current,threshold:.1,rootMargin:"20px"});return r.observe(e),()=>r.disconnect()},[K,c,m,x]);const{m50:ue,m100:pe,m200:fe,accent:me}=(Q=X(z,A))!=null?Q:X(P,A),he=(e,r)=>()=>!e&&C(r),N=e=>`${O}-opt-${e}`,be=({value:e,label:r,disabled:p},w)=>n.createElement(L,{value:e,label:r,isDisabled:p,onSelect:U,onMouseEnter:he(p,w),isSelected:e===a,isHighlighted:w===b,key:e,id:N(w),width:"100%",style:{boxSizing:"border-box"},selectedColor:fe,hoverColor:ue,activeColor:pe}),ge=e=>()=>{W(e)},xe=e=>{var r;W(!1),(r=E.current)!=null&&r.contains(e.relatedTarget)||k(!1)},we=e=>{H(e.target.value)},ve=e=>{e.stopPropagation()};return l.jsx($e,{value:A,children:l.jsxs(Oe,{$scope:re,ref:E,$width:S,...te,tabIndex:y||v?-1:0,onKeyDown:ce,$isLoading:v,$isDisabled:y,role:"combobox","aria-expanded":i,"aria-haspopup":"listbox","aria-controls":O,"aria-disabled":y||void 0,"aria-activedescendant":b!==-1?N(b):void 0,onFocus:ge(!0),onBlur:xe,children:[l.jsxs(Pe,{onClick:ie,$isOpen:i,$border:me,$isFocused:oe&&!i,children:[l.jsx(Fe,{color:a?qe:G,size:"1.92rem",children:a?(J=t.find(({value:e})=>a===e))==null?void 0:J.label:F}),l.jsx(ze,{color:G,size:22,$isOpen:i,"aria-hidden":!0})]}),l.jsxs(Re,{$isOpen:i,$height:h,$top:ne==="top",children:[$&&l.jsxs(Be,{onClick:ve,children:[l.jsx(He,{size:20,color:d("textSecondary",f.m600),"aria-hidden":!0}),l.jsx(We,{ref:T,value:D,onChange:we,placeholder:V,"aria-label":V,"aria-controls":O,"aria-autocomplete":"list","aria-expanded":i,role:"combobox",tabIndex:i?0:-1})]}),l.jsxs(Ae,{ref:I,role:"listbox",id:O,tabIndex:-1,children:[g.map(be),c&&l.jsx(_e,{ref:_,children:x&&l.jsx(Y,{size:"small",color:j})})]})]}),v&&l.jsx(Te,{children:l.jsx(Y,{size:"small",color:j})})]})})};ee.propTypes={isDark:o.bool,options:o.arrayOf(o.shape({value:o.any,label:o.string,disabled:o.bool})),value:o.any,onChange:o.func,width:o.string,menuHeight:o.string,placeholder:o.string,theme:o.oneOfType([o.string,o.object]),isLoading:o.bool,isDisabled:o.bool,loaderColor:o.string,searchable:o.bool,searchPh:o.string,onLoadMore:o.func,hasMore:o.bool,isLoadingMore:o.bool};ee.__docgenInfo={description:"",methods:[],displayName:"Dropdown",props:{options:{defaultValue:{value:"[]",computed:!1},description:"Array of option objects: `{ value, label, disabled? }`",type:{name:"arrayOf",value:{name:"shape",value:{value:{name:"any",required:!1},label:{name:"string",required:!1},disabled:{name:"bool",required:!1}}}},required:!1},width:{defaultValue:{value:"'32rem'",computed:!1},description:"CSS width of the dropdown trigger. Defaults to `'32rem'`",type:{name:"string"},required:!1},menuHeight:{defaultValue:{value:"'32rem'",computed:!1},description:"Maximum CSS height of the dropdown menu. Defaults to `'32rem'`",type:{name:"string"},required:!1},theme:{defaultValue:{value:"'blue'",computed:!1},description:"Palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},searchable:{defaultValue:{value:"false",computed:!1},description:"Adds a search input inside the dropdown menu",type:{name:"bool"},required:!1},hasMore:{defaultValue:{value:"false",computed:!1},description:"Whether more options are available to load",type:{name:"bool"},required:!1},isLoadingMore:{defaultValue:{value:"false",computed:!1},description:"Shows a spinner at the bottom while loading more options",type:{name:"bool"},required:!1},searchPh:{defaultValue:{value:"'Search...'",computed:!1},description:"Placeholder text for the search input. Defaults to `'Search...'`",type:{name:"string"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},value:{description:"Currently selected value (controlled)",type:{name:"any"},required:!1},onChange:{description:"Called with the selected value when an option is picked",type:{name:"func"},required:!1},placeholder:{description:"Placeholder text shown when no value is selected",type:{name:"string"},required:!1},isLoading:{description:"Shows a spinner inside the trigger and disables interaction",type:{name:"bool"},required:!1},isDisabled:{description:"Disables the dropdown",type:{name:"bool"},required:!1},loaderColor:{description:"Color key for the loading spinner",type:{name:"string"},required:!1},onLoadMore:{description:"Called when the user scrolls to the bottom of the list (infinite scroll)",type:{name:"func"},required:!1}}};export{ee as D};
