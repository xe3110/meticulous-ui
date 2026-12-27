import{C as B,g as f,I as C,w as P,A as k,B as V,j as t,D as z,r as A,_ as N}from"./iframe-8L9OTVvQ.js";import{C as H,a as J}from"./ChevronRight-CKQ_MS98.js";import{R as G}from"./index-D4D1vEFs.js";import{g as T}from"./getShades-BcEEA5k7.js";const Q=()=>{},W=3.4,X=4.2,Y=5,ee=1.5,ne=1.7,te=1.9,oe=23,re=25,se=27,g="small",S="medium",F="large",O={[g]:W,[S]:X,[F]:Y},ie={[g]:ee,[S]:ne,[F]:te},ce={[g]:oe,[S]:re,[F]:se},b="selected_bg",U="not_selected_bg",q="active_not_selected_bg",$=e=>({$shades:o})=>{if(["#FFFFFF"].includes(o))return B.m900;if(e===b)return o.m600;if(e===U)return o.m50;if(e===q)return o.m100},y=f.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  min-width: 100%;
  width: 100%;

  ${({$isDisabled:e})=>e&&C`
      pointer-events: none;
      opacity: 0.4;
    `};
`,le=f.button`
  border: none;
  padding: 0;
  font-family: inherit;
  outline-offset: 2px;

  height: ${({$individualRemSize:e})=>`${e}rem`};
  width: ${({$individualRemSize:e})=>`${e}rem`};
  border-radius: 50%;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  font-size: ${({$fontRemSize:e})=>e}rem;
  ${({$isSelected:e})=>e?C`
          cursor: auto;
          color: ${P};
          background-color: ${$(b)};

          &:focus-visible {
            outline: 1px solid ${$(b)};
          }
        `:C`
          cursor: pointer;
          color: ${k("textSecondary",V.m500)};
          background-color: transparent;

          &:hover {
            background-color: ${$(U)};
          }

          &:active {
            background-color: ${$(q)};
            color: ${P};
          }

          &:focus-visible {
            outline: 1px solid ${({$shades:o})=>o.pageFocus};
          }
        `}
`,ae=f.span`
  color: ${k("textSecondary",V.m700)};
  font-size: 1.4rem;
  user-select: none;
`,K=f.button`
  border: none;
  background: none;
  color: ${k("textPrimary","buttontext")};
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  outline-offset: 2px;

  &:focus-visible {
    outline: 1px solid ${({$shades:e})=>e.arrowFocus};
  }
`,de=f(H)`
  cursor: pointer;
`,ue=f(J)`
  cursor: pointer;
`,R=f.div`
  min-width: ${({size:e})=>e};
  display: flex;
  align-items: center;
  justify-content: space-between;
`,x=({size:e,selected:o,shades:n,changePage:v})=>r=>{const E=O[e],h=ie[e],m=n,c=o===r,d=()=>{v(r)},i=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),d())};return t.jsx(le,{"data-testid":c?"current-page":`test-${r}`,$isSelected:c,onClick:d,onKeyDown:i,tabIndex:c?0:-1,"aria-label":`Page ${r}`,"aria-current":c?"page":void 0,$shades:m,$individualRemSize:E,$fontRemSize:h,children:r},`page_${r}`)},M=()=>t.jsx(ae,{"aria-hidden":"true",children:"…"}),w=({iconSize:e,shades:o,setPrevPage:n})=>t.jsx(K,{onClick:n,"aria-label":"Previous page",$shades:o,children:t.jsx(G,{rippleColor:o.m50,borderRadius:"50%",children:t.jsx(de,{size:e,"aria-hidden":"true"})})}),L=({iconSize:e,shades:o,setNextPage:n})=>t.jsx(K,{onClick:n,"aria-label":"Next page",$shades:o,children:t.jsx(G,{rippleColor:o.m50,borderRadius:"50%",children:t.jsx(ue,{size:e,"aria-hidden":"true"})})}),fe=({pageNumber:e=1,setPageNumber:o=Q,totalPages:n=1,theme:v="lime",size:r=S,isDisabled:E=!1,...h})=>{var Z;const{isDark:m}=z(),c=A.useRef(null),d=A.useRef(!1);A.useEffect(()=>{var l,I;d.current&&(d.current=!1,(I=(l=c.current)==null?void 0:l.querySelector('[aria-current="page"]'))==null||I.focus())},[e]);const i=l=>{l!==e&&o(l)},a=()=>{e>1&&i(e-1)},p=()=>{e<n&&i(e+1)},j=l=>{["ArrowLeft","ArrowUp"].includes(l.code)&&(d.current=!0,a()),["ArrowRight","ArrowDown"].includes(l.code)&&(d.current=!0,p())},u=(Z=T(v,m))!=null?Z:T(N,m),s=typeof u=="object"?{...u,pageFocus:m?u.accent:u.m50,arrowFocus:m?u.accent:u.m600}:u,D=O[r],_=ce[r];return n<=7?t.jsxs(y,{ref:c,onKeyDown:j,"aria-label":"Pagination",$isDisabled:E,...h,children:[t.jsx(w,{iconSize:_,shades:s,setPrevPage:a}),t.jsx(R,{size:`${n*D}rem`,children:Array.from({length:n},(l,I)=>I+1).map(x({size:r,selected:e,shades:s,changePage:i}))}),t.jsx(L,{iconSize:_,shades:s,setNextPage:p})]}):n<10||e<4||e>n-3&&e<=n?t.jsxs(y,{ref:c,onKeyDown:j,"aria-label":"Pagination",$isDisabled:E,...h,children:[t.jsx(w,{iconSize:_,shades:s,setPrevPage:a}),t.jsxs(R,{size:`${9*D}rem`,children:[[1,2,3,4].map(x({size:r,selected:e,shades:s,changePage:i})),M(),[n-3,n-2,n-1,n].map(x({size:r,selected:e,shades:s,changePage:i}))]}),t.jsx(L,{iconSize:_,shades:s,setNextPage:p})]}):t.jsxs(y,{ref:c,onKeyDown:j,"aria-label":"Pagination",$isDisabled:E,...h,children:[t.jsx(w,{iconSize:_,shades:s,setPrevPage:a}),t.jsxs(R,{size:`${9*D}rem`,children:[[1,2].map(x({size:r,selected:e,shades:s,changePage:i})),e>4&&M(),[e-1,e,e+1].map(x({size:r,selected:e,shades:s,changePage:i})),e<n-3&&M(),[n-1,n].map(x({size:r,selected:e,shades:s,changePage:i}))]}),t.jsx(L,{iconSize:_,shades:s,setNextPage:p})]})};fe.__docgenInfo={description:"",methods:[],displayName:"Pagination",props:{pageNumber:{defaultValue:{value:"1",computed:!1},required:!1},setPageNumber:{defaultValue:{value:"() => {}",computed:!1},required:!1},totalPages:{defaultValue:{value:"1",computed:!1},required:!1},theme:{defaultValue:{value:"'lime'",computed:!1},required:!1},size:{defaultValue:{value:"'medium'",computed:!1},required:!1},isDisabled:{defaultValue:{value:"false",computed:!1},required:!1}}};export{fe as P};
