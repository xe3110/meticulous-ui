import{J as x,E as g,g as m,I as M,D as k,j as i}from"./iframe-8L9OTVvQ.js";import{P as t}from"./index-Chjan2kp.js";import{g as A}from"./getPalette-vIhtmEoo.js";const j="small",r="medium",P="large",f={[j]:{dot:"0.8rem",gap:"0.48rem"},[r]:{dot:"1.2rem",gap:"0.8rem"},[P]:{dot:"1.6rem",gap:"1.12rem"}},R="blue";const v=["m200","m300","m400","m600","m800"],I=["m100","m200","m300","m400","m500"],S=[0,.17,.34,.51,.68],T=e=>{const o=A(e);return o!=null&&o.m500?o:x},w=g`
  0% {
    transform: scale(1);
    animation-timing-function: ease-out;
  }
  20% {
    transform: scale(1.6);
    animation-timing-function: ease-in;
  }
  40%, 100% {
    transform: scale(1);
  }
`,N=g`
  0%, 100% {
    transform: translateY(0) scale(1);
    animation-timing-function: ease-in;
  }
  50% {
    transform: translateY(-160%) scale(1.4);
    animation-timing-function: ease-out;
  }
`,_=m.div`
  display: inline-flex;
  align-items: center;
  gap: ${({$gap:e})=>e};
`,q=m.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,H=m.span`
  display: inline-block;
  width: ${({$size:e})=>e};
  height: ${({$size:e})=>e};
  border-radius: 50%;
  background-color: ${({$color:e})=>e};
  flex-shrink: 0;

  ${({$delay:e,$isBounce:o})=>M`
    animation: ${o?N:w} ${o?1.2:1.3}s ease-in-out infinite;
    animation-delay: ${e}s;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,h=({size:e=r,theme:o=R,isBounce:c,isMini:l,isMiniDark:d,...b})=>{const{isDark:E}=k(),n=E?I:v,{dot:$,gap:y}=f[e]||f[r],p=T(o),u=S,D=(d?n.slice(2,6):l?n.slice(0,3):n).map(s=>{var a;return(a=p[s])!=null?a:p.m500}),L=u.map(()=>$);return i.jsxs(_,{role:"status",$gap:y,$size:e,$theme:o,$isMiniDark:d,$isMini:l,$isBounce:c,...b,children:[i.jsx(q,{children:"Loading"}),L.map((s,a)=>i.jsx(H,{"aria-hidden":"true",$size:s,$color:D[a],$delay:u[a],$isBounce:c},`dot-${a}`))]})};h.propTypes={size:t.string,theme:t.oneOfType([t.string,t.object]),isBounce:t.bool,isMini:t.bool,isMiniDark:t.bool};h.__docgenInfo={description:"",methods:[],displayName:"Loader",props:{size:{defaultValue:{value:"'medium'",computed:!1},description:"Loader size: `'small'`, `'medium'`, or `'large'`. Defaults to `'medium'`",type:{name:"string"},required:!1},theme:{defaultValue:{value:"'blue'",computed:!1},description:"Palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},isBounce:{description:"Switches dots to a bounce animation instead of fade",type:{name:"bool"},required:!1},isMini:{description:"Renders a compact 3-dot variant",type:{name:"bool"},required:!1},isMiniDark:{description:"Renders a compact dark 3-dot variant",type:{name:"bool"},required:!1}}};export{h as L};
