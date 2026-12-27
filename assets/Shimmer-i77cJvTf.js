import{E as d,g as p,B as t,D as f,j as h}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";const g=d`
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%); }
`,b=p.div`
  position: relative;
  overflow: hidden;
  background-color: ${({$isDark:e})=>e?t.m800:t.m300};
  border-radius: ${({$borderRadius:e})=>e};
  width: ${({$width:e})=>e};
  height: ${({$height:e})=>e};

  &:after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      120deg,
      rgba(245, 245, 245, 0) 30%,
      ${({$isDark:e})=>e?t.m700:t.m100} 50%,
      rgba(245, 245, 245, 0) 70%
    );
    animation: ${g} 1.8s infinite;
  }
`,o=e=>{if(e!=null)return typeof e=="number"?`${e}rem`:e},i=({width:e="100%",height:n="100%",borderRadius:a="0.64rem",label:s="Loading...",isDark:m,...u})=>{const{isDark:l}=f(m);return h.jsx(b,{role:"status","aria-label":s,$isDark:l,$width:o(e),$height:o(n),$borderRadius:o(a),...u})};i.propTypes={isDark:r.bool,width:r.oneOfType([r.string,r.number]),height:r.oneOfType([r.string,r.number]),borderRadius:r.oneOfType([r.string,r.number]),label:r.string};i.__docgenInfo={description:"",methods:[],displayName:"Shimmer",props:{width:{defaultValue:{value:"'100%'",computed:!1},description:"Width of the shimmer block (rem string or number). Defaults to `'100%'`",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},height:{defaultValue:{value:"'100%'",computed:!1},description:"Height of the shimmer block (rem string or number). Defaults to `'100%'`",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},borderRadius:{defaultValue:{value:"'0.64rem'",computed:!1},description:"Border-radius of the shimmer block. Defaults to `'0.64rem'`",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},label:{defaultValue:{value:"'Loading...'",computed:!1},description:"Accessible label for screen readers. Defaults to `'Loading...'`",type:{name:"string"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1}}};export{i as S};
