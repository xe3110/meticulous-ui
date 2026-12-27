import{r,g as h,I as k,a2 as i,D as g,j as c,F as b}from"./iframe-8L9OTVvQ.js";import{P as d}from"./index-Chjan2kp.js";const a=typeof window!="undefined"?r.useLayoutEffect:r.useEffect,S=h.div`
  ${({$scope:o})=>o}
  -webkit-text-size-adjust: 100%;

  ${({$scope:o})=>o&&k`
      min-height: 100vh;
      background-color: ${i.background};
      color: ${i.textPrimary};
    `}
`,u=({isDark:o,children:p,...l})=>{const{isDark:m,scope:n}=g(o),s=r.useRef(null);return a(()=>{const e=document.documentElement,{body:t}=document,f=e.style.fontSize,y=t.style.fontSize;return e.style.fontSize="62.5%",t.style.fontSize="1.6rem",()=>{e.style.fontSize=f,t.style.fontSize=y}},[]),a(()=>{if(!n)return;const{style:e}=document.body,t=e.backgroundColor;return e.backgroundColor=getComputedStyle(s.current).backgroundColor,()=>{e.backgroundColor=t}},[n]),c.jsx(b,{value:m,children:c.jsx(S,{ref:s,$scope:n,...l,children:p})})};u.propTypes={isDark:d.bool,children:d.node};u.__docgenInfo={description:"",methods:[],displayName:"RootComponent",props:{isDark:{description:"Sets the page background and the mode of every component inside. Follows the ThemeProvider when not set",type:{name:"bool"},required:!1},children:{description:"",type:{name:"node"},required:!1}}};export{u as R};
