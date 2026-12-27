import{g as p,I as d,D as x,j as c}from"./iframe-8L9OTVvQ.js";import{P as t}from"./index-Chjan2kp.js";import{g as k}from"./getShades-BcEEA5k7.js";const q=(e,r,i)=>{const o=k(e,i);return o?r?o[r]:o.accentText:e},a=p.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  font-size: 1.4rem;
  font-weight: 500;
  text-decoration: none;
  color: ${({$color:e})=>e};
  position: relative;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${({$color:e})=>e};
    transition: width 0.3s ease;
  }

  ${({$underline:e})=>e&&d`
      &:hover::after,
      &:focus-visible::after {
        width: 100%;
      }
    `}

  &:focus,
  &:focus-visible,
  &:hover {
    outline: none;
  }

  ${({disabled:e})=>e&&d`
      opacity: 0.45;
      pointer-events: none;
      cursor: not-allowed;
    `}
`,w=p.span`
  display: inline-flex;
  align-items: center;
  font-size: 0.75em;
  transform: translateX(0);
  transition: transform 0.3s ease;

  ${a}:hover &,
  ${a}:focus-visible & {
    transform: translateX(5px);
  }
`,f=({children:e,label:r,theme:i="red",shade:o,href:u="#",target:l,rel:n,disabled:s=!1,underline:m=!1,onClick:g,...h})=>{const{isDark:v}=x(),b=q(i,o,v),y=l==="_blank"?n!=null?n:"noopener noreferrer":n;return c.jsxs(a,{href:s?void 0:u,target:l,rel:y,$color:b,$underline:m,disabled:s,"aria-disabled":s||void 0,onClick:s?void 0:g,...h,children:[e!=null?e:r,c.jsx(w,{"aria-hidden":"true",children:"►"})]})};f.propTypes={children:t.node,label:t.string,theme:t.oneOfType([t.string,t.object]),shade:t.string,href:t.string,target:t.string,rel:t.string,disabled:t.bool,underline:t.bool,onClick:t.func};f.__docgenInfo={description:"",methods:[],displayName:"Link",props:{theme:{defaultValue:{value:"'red'",computed:!1},description:"Palette name (e.g. `'teal'`), palette object, or raw CSS color. Defaults to `'red'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},href:{defaultValue:{value:"'#'",computed:!1},description:"",type:{name:"string"},required:!1},disabled:{defaultValue:{value:"false",computed:!1},description:"",type:{name:"bool"},required:!1},underline:{defaultValue:{value:"false",computed:!1},description:"",type:{name:"bool"},required:!1},children:{description:"Link content. Takes precedence over `label`.",type:{name:"node"},required:!1},label:{description:"Text content, used when `children` is not provided",type:{name:"string"},required:!1},shade:{description:"Palette shade. Defaults to `'m500'`, or `'m200'` in dark mode",type:{name:"string"},required:!1},target:{description:"",type:{name:"string"},required:!1},rel:{description:"",type:{name:"string"},required:!1},onClick:{description:"",type:{name:"func"},required:!1}}};export{f as L};
