import{E as i,g as l,D as f,j as n}from"./iframe-8L9OTVvQ.js";import{g as h}from"./getShades-BcEEA5k7.js";import{P as e}from"./index-Chjan2kp.js";const k=i`
  100% {
    transform: rotate(360deg);
  }
`,y=i`
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -15;
  }
  100% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -125;
  }
`,S=l.svg`
  animation: ${k} 1.4s linear infinite;
  transform-origin: center;
`,v=l.circle`
  animation: ${y} 1.4s ease-in-out infinite;
`,j={small:{strokeWidth:6,$length:"2.4rem"},medium:{strokeWidth:5,$length:"3.6rem"},large:{strokeWidth:5,$length:"5rem"}},d=({theme:r,color:t="green",size:c="medium",...m})=>{var o,a;const{isDark:p}=f(),{strokeWidth:u,$length:s}=j[c],g=(a=(o=h(r!=null?r:t,p))==null?void 0:o.accent)!=null?a:t;return n.jsx(S,{viewBox:"0 0 50 50",width:s,height:s,role:"status","aria-label":"Loading","aria-live":"polite",...m,children:n.jsx(v,{cx:"25",cy:"25",r:"20",fill:"none",stroke:g,strokeWidth:u,strokeLinecap:"round"})})};d.propTypes={theme:e.oneOfType([e.string,e.object]),color:e.string,size:e.string};d.__docgenInfo={description:"",methods:[],displayName:"Spinner",props:{color:{defaultValue:{value:"'green'",computed:!1},description:"Color theme key (e.g. `'green'`, `'blue'`) or a raw color value. Defaults to `'green'`",type:{name:"string"},required:!1},size:{defaultValue:{value:"'medium'",computed:!1},description:"Spinner size: `'small'`, `'medium'`, or `'large'`. Defaults to `'medium'`",type:{name:"string"},required:!1},theme:{description:"Palette name (e.g. `'teal'`) or palette object. Takes precedence over `color`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1}}};export{d as S};
