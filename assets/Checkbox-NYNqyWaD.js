import{g as m,I as B,A as D,B as $,r as w,D as H,J as u,j as n,w as R}from"./iframe-8L9OTVvQ.js";import{P as e}from"./index-Chjan2kp.js";import{g as q}from"./getShades-BcEEA5k7.js";import{P as F}from"./index-CirOuCd8.js";import{C as K}from"./Check-D7Mz3_Zg.js";const _=m.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 1.28rem;
  width: max-content;
  position: relative;

  ${({$disabled:t})=>t&&B`
      pointer-events: none;
      opacity: 0.4;
    `}
`,J=m(K)`
  width: 1.92rem;
  height: 1.92rem;
  border: 1px solid
    ${({$value:t,$outerShade:o})=>t?o:D("borderStrong",$.m800)};
  border-radius: 0.32rem;
  background-color: ${({$value:t,$innerShade:o})=>t?o:"transparent"};
  transition:
    background-color 0.5s ease,
    border-color 0.5s ease,
    box-shadow 0.5s ease;
  flex-shrink: 0;
  box-shadow: 0 0 0 1px ${({$focused:t,$outerShade:o})=>t?o:"transparent"};

  path {
    stroke-width: 3;
    transform-box: fill-box;
    transform-origin: center;
    transform: scale(${({$value:t})=>t?1:0});
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
`,M=m.input`
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  whitespace: nowrap;
`,j=({label:t,value:o,theme:i,color:P="blue",textColor:I=D("textPrimary",$.m700),disabled:f,onChange:s,tabIndex:S,innerShade:c,outerShade:l,...T})=>{var h,y,k;const[v,p]=w.useState(!1),{isDark:d}=H(),a=(h=q(i!=null?i:P,d))!=null?h:q(u,d),E=(y=c!=null?c:a==null?void 0:a.m500)!=null?y:u.m500,V=(k=l!=null?l:d?a.accent:a.m600)!=null?k:u.m600,b=w.useRef(0),z=r=>s==null?void 0:s(r.target.checked),A=r=>{if(r.key==="Enter"||r.key===" "){const g=Date.now();if(g-b.current<500){r.preventDefault(),r.stopPropagation();return}if(b.current=g,r.key===" "){r.preventDefault(),s==null||s(!o);return}s==null||s(!o),p(!1)}r.key==="Escape"&&p(!1)},x=r=>()=>p(r);return n.jsxs(_,{as:"label",$disabled:f,...T,children:[n.jsx(M,{type:"checkbox",checked:o,onChange:z,onKeyDown:A,onFocus:x(!0),onBlur:x(!1),disabled:f,tabIndex:S}),n.jsx(J,{$value:o,$focused:v,size:6,color:R,$innerShade:E,$outerShade:V,"aria-hidden":"true"}),n.jsx(F,{color:I,size:"1.92rem",children:t})]})};j.propTypes={label:e.string,value:e.bool,theme:e.oneOfType([e.string,e.object]),color:e.string,textColor:e.string,disabled:e.bool,onChange:e.func,tabIndex:e.number,innerShade:e.string,outerShade:e.string};j.__docgenInfo={description:"",methods:[],displayName:"Checkbox",props:{color:{defaultValue:{value:"'blue'",computed:!1},description:"Alias of `theme`, which takes precedence",type:{name:"string"},required:!1},textColor:{defaultValue:{value:"themeVar('textPrimary', grey.m700)",computed:!0},description:"Color of the label text",type:{name:"string"},required:!1},label:{description:"Text label rendered next to the checkbox",type:{name:"string"},required:!1},value:{description:"Controlled checked state",type:{name:"bool"},required:!1},theme:{description:"Accent color: a palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},disabled:{description:"Disables the checkbox",type:{name:"bool"},required:!1},onChange:{description:"Called with the new boolean value on change",type:{name:"func"},required:!1},tabIndex:{description:"Tab order index for the checkbox input",type:{name:"number"},required:!1},innerShade:{description:"Override the inner fill color (checked state)",type:{name:"string"},required:!1},outerShade:{description:"Override the outer border/ring color (checked state)",type:{name:"string"},required:!1}}};export{j as C};
