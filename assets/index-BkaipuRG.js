import{g as a,r as u,j as i}from"./iframe-8L9OTVvQ.js";import"./index-BF5Ucw2C.js";import{S as q}from"./Shimmer-i77cJvTf.js";const I=a.span`
  position: relative;
  display: ${({$isAutoHeight:e})=>e?"block":"inline-block"};
  width: ${({$width:e})=>e};
  height: ${({$height:e})=>e};
  /* aspect-ratio reserves space for shimmer before image bytes arrive */
  aspect-ratio: ${({$aspectRatio:e})=>e||"unset"};
  /* minHeight ensures shimmer is visible even without an aspectRatio hint */
  min-height: ${({$minHeight:e,$isAutoHeight:t,$aspectRatio:r})=>t&&!r?e:"unset"};
  border-radius: ${({$borderRadius:e})=>e};
  overflow: hidden;
`,H=a.img`
  display: block;
  width: 100%;
  /* height: 100% breaks in auto-height parents — use auto instead */
  height: ${({$isAutoHeight:e})=>e?"auto":"100%"};
  /* object-fit: cover requires both dimensions to be set */
  object-fit: ${({$isAutoHeight:e})=>e?"initial":"cover"};
  border-radius: ${({$borderRadius:e})=>e};
  opacity: ${({$loaded:e})=>e?1:0};
  transition: opacity 0.5s ease-in-out;
`,R=a.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  opacity: ${({$loaded:e})=>e?0:1};
  transition: opacity 0.35s ease-out;
  pointer-events: none;
`,S=a.img`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.05);
  filter: ${({$loaded:e})=>e?"blur(0px)":"blur(12px)"};
  opacity: ${({$lowLoaded:e,$loaded:t})=>e&&!t?1:0};
  transition:
    opacity 0.5s ease-in-out,
    filter 0.5s ease-in-out;
`,o=e=>{if(e!=null)return typeof e=="number"?`${e}rem`:e},V=({src:e,alt:t="",width:r="100%",height:l="100%",aspectRatio:f,minHeight:$="12rem",borderRadius:s="0.4rem",loadLow:c=!1,lowSrc:m,...g})=>{const[p,b]=u.useState(!1),[n,v]=u.useState(!1),[d,y]=u.useState(!1),x=()=>b(!0),w=()=>v(!0),j=()=>y(!0),L=c?p:n,h=l==="auto";return i.jsxs(I,{$width:o(r),$height:o(l),$aspectRatio:f,$minHeight:o($),$isAutoHeight:h,$borderRadius:o(s),children:[!d&&i.jsx(R,{$loaded:L,children:i.jsx(q,{borderRadius:s})}),c&&m&&!d&&i.jsx(S,{src:m,alt:"","aria-hidden":"true",$lowLoaded:p,$loaded:n,$borderRadius:o(s),onLoad:x}),!d&&i.jsx(H,{src:e,alt:t,"aria-hidden":t===""?"true":void 0,$loaded:n,$isAutoHeight:h,$borderRadius:o(s),onLoad:w,onError:j,...g})]})};V.__docgenInfo={description:"",methods:[],displayName:"Image",props:{alt:{defaultValue:{value:"''",computed:!1},required:!1},width:{defaultValue:{value:"'100%'",computed:!1},required:!1},height:{defaultValue:{value:"'100%'",computed:!1},required:!1},minHeight:{defaultValue:{value:"'12rem'",computed:!1},required:!1},borderRadius:{defaultValue:{value:"'0.4rem'",computed:!1},required:!1},loadLow:{defaultValue:{value:"false",computed:!1},required:!1}}};export{V as I};
