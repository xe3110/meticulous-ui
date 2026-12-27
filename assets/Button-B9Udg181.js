import{g as p,A as n,B as l,I as f,J as m,w as d,G as B,j as i,D as z,r as P}from"./iframe-8L9OTVvQ.js";import{S as M}from"./Spinner-DAH142iG.js";import{R as _}from"./index-D4D1vEFs.js";import{g as H}from"./getPalette-vIhtmEoo.js";import{P as o}from"./index-Chjan2kp.js";const O="small",j="medium",G="large",W="ex-large",K={[O]:{height:4.48,width:8.4,font:1.6},[j]:{height:5.12,width:9.6,font:1.92},[G]:{height:5.76,width:10.8,font:2.24},[W]:{height:6.4,width:12,font:2.56}},U=p.button`
  height: ${({$height:e})=>e}rem;
  width: ${({$width:e})=>e}rem;
  border-radius: 0.96rem;
  border: none;
  padding: 0.96rem 0.64rem;
  position: relative;
  overflow: hidden;
  background-color: ${({$selectedColor:e,disabled:t})=>t?n("border",l.m500):e};
  cursor: ${({disabled:e,$isLoading:t})=>e?"not-allowed":t?"auto":"pointer"};

  ${({$isLoading:e})=>e&&f`
      pointer-events: none;
    `};

  ${({disabled:e,$isLoading:t})=>!(e||t)&&f`
      &:hover {
        background-color: ${({$hoverColor:r})=>r};
      }

      &:active {
        background-color: ${({$activeColor:r})=>r};
      }
    `};

  &:focus-visible {
    outline: none;
  }
`,F=p.div`
  font-size: ${({$font:e})=>e}rem;
  font-weight: 500;
  max-width: 100%;
  overflow: hidden;
  color: ${({$textColor:e})=>e};
  opacity: ${({$isLoading:e})=>e?0:1};
  transition: opacity 0.3s ease;
`,J=p.div`
  height: ${({$height:e})=>e}rem;
  width: ${({$width:e})=>e}rem;
  display: inline-block;
  position: relative;
  border-radius: 0.96rem;

  &:has(:focus-visible) {
    outline: 2px solid ${n("focusRing","transparent")};
    outline-offset: 2px;
  }

  ${({disabled:e,$isLoading:t})=>!(e||t)&&f`
      box-shadow: 0 0.4rem 1.5rem rgba(0, 0, 0, 0.2);
      transition:
        transform 0.2s,
        box-shadow 0.2s;

      &:hover,
      &:focus-within {
        box-shadow: 0 0.6rem 2rem rgba(0, 0, 0, 0.3);
        transform: translateY(-2px);
      }
    `};
`,N=p.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({$isLoading:e})=>e?1:0};
  transition: opacity 0.3s ease;
  pointer-events: none;
`,I={m100:n("surfaceMuted",m.m100),m400:n("primary",m.m400),m500:n("primaryHover",m.m500),m600:n("primaryActive",m.m600)},V={m100:l.m300,m400:d,m500:l.m100,m600:l.m200},X=(e,t)=>{var c;const r=(c=H(e))!=null?c:I;return t&&r===d?V:r},Y=(e,t,r)=>r?n("textSecondary",d):["white","yellow"].includes(e)||t===B.yellow?l.m600:t===I?n("onPrimary",d):d,Z=({rippleColor:e,children:t})=>i.jsx(_,{rippleColor:e,borderRadius:"0.96rem",children:t}),D=e=>{const{children:t,theme:r,size:c=j,width:g,leftIcon:Q,rightIcon:ee,isLoading:s,textColor:b,onKeyDown:h,style:E,...L}=e||{},{isDark:S}=z(),y=P.useRef(0),T=a=>{if(a.key==="Enter"||a.key===" "){const C=Date.now();if(C-y.current<500){a.preventDefault(),a.stopPropagation();return}y.current=C}h==null||h(a)},u=X(r,S),{m400:R,m500:k,m600:q}=u,{height:w,width:$,font:A}=K[c]||{},x=Y(r,u,e.disabled),v=i.jsxs(U,{type:"button",...L,onKeyDown:T,$hoverColor:k,$activeColor:q,$selectedColor:R,$height:w,$width:g||$,disabled:e.disabled,$isLoading:s,children:[i.jsx(N,{$isLoading:s,children:i.jsx(M,{size:"small",color:b||x})}),i.jsx(F,{$isLoading:s,$textColor:b||x,$font:A,children:t})]});return i.jsx(J,{style:E,$height:w,$width:g||$,disabled:e.disabled,$isLoading:s,children:s?v:i.jsx(Z,{rippleColor:u.m100,children:v})})};D.propTypes={children:o.node,theme:o.oneOfType([o.string,o.object]),size:o.string,width:o.oneOfType([o.string,o.number]),leftIcon:o.elementType,rightIcon:o.elementType,isLoading:o.bool,textColor:o.string,disabled:o.bool};D.__docgenInfo={description:"",methods:[],displayName:"Button",props:{children:{description:"Button label or content",type:{name:"node"},required:!1},theme:{description:"Color key (e.g. `'teal'`) or palette object. Defaults to the theme's primary color",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},size:{description:"Button size variant: `'small'`, `'medium'`, `'large'`, or `'ex-large'`",type:{name:"string"},required:!1},width:{description:"Override the button width",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},leftIcon:{description:"Icon component rendered to the left of the label",type:{name:"elementType"},required:!1},rightIcon:{description:"Icon component rendered to the right of the label",type:{name:"elementType"},required:!1},isLoading:{description:"Shows a spinner and disables interaction while true",type:{name:"bool"},required:!1},textColor:{description:"Override the label and icon color",type:{name:"string"},required:!1},disabled:{description:"Disables the button",type:{name:"bool"},required:!1}}};export{D as B};
