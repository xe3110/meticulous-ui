import{g as m,A as $,B as q,I as b,J as v,j as o,D as P,r as R}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";import{g as j}from"./getShades-BcEEA5k7.js";import{P as S}from"./index-CirOuCd8.js";const T=m.div`
  position: absolute;
  width: 1.12rem;
  height: 1.12rem;
  border-radius: 50%;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background-color: ${({$isSelected:e,$shade:a})=>e?a:"transparent"};
  transition: background-color 0.35s ease;
`,k=m.div`
  width: 1.76rem;
  height: 1.76rem;
  border: 1px solid
    ${({$isSelected:e,$shade:a})=>e?a:$("borderStrong",q.m900)};
  border-radius: 50%;
  position: relative;
  transition:
    border-color 0.5s ease,
    box-shadow 0.5s ease;
`,V=m.input`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  opacity: 0;
  margin: 0;
`,A=m.label`
  display: flex;
  align-items: center;
  gap: 1.28rem;
  width: max-content;

  &:focus-within ${k} {
    box-shadow: 0 0 0 1px ${({$focusShade:e})=>e||q.m900};
  }

  ${({$disabled:e})=>e?b`
          pointer-events: none;
          opacity: 0.4;
          cursor: not-allowed;
        `:b`
          cursor: pointer;
        `}
`,D=({label:e,value:a,name:y,color:t,textColor:d=$("textPrimary","inherit"),isSelected:c,disabled:n,onChange:s,...g})=>{var f,h;const x=(f=t==null?void 0:t.m500)!=null?f:v.m500,l=(h=t==null?void 0:t.m800)!=null?h:v.m800,p=()=>s==null?void 0:s(a),w=u=>{u.key==="Enter"&&(u.preventDefault(),n||s==null||s(a))};return o.jsxs(A,{$disabled:n,$focusShade:l,...g,children:[o.jsx(V,{type:"radio",name:y,value:a,checked:c,disabled:n,onChange:p,onKeyDown:w}),o.jsx(k,{"aria-hidden":"true",$isSelected:c,$shade:l,children:o.jsx(T,{$isSelected:c,$shade:x})}),o.jsx(S,{color:d,size:"1.92rem",children:e})]})};D.__docgenInfo={description:"",methods:[],displayName:"Radio",props:{textColor:{defaultValue:{value:"themeVar('textPrimary', 'inherit')",computed:!0},required:!1}}};const E=m.fieldset`
  color: ${$("textPrimary","inherit")};
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: ${({$isHorizonatal:e})=>e?"row":"column"};

  ${({$isHorizonatal:e})=>e?b`
          flex-wrap: wrap;
          justify-content: space-between;
        `:b`
          gap: 1.92rem;
        `};
`,I=[],H=({options:e=I,theme:a,color:y="blue",value:t,onChange:d,isHorizonatal:c,label:n,ariaLabel:s,name:g,...x})=>{var u;const{isDark:l}=P(),p=(u=j(a!=null?a:y,l))!=null?u:j(v,l),w=l?{m500:p.accent,m800:p.accent}:p,f=i=>{i!==t&&(d==null||d(i))},h=i=>R.createElement(D,{...i,key:i==null?void 0:i.value,name:g,color:w,isSelected:t===(i==null?void 0:i.value),onChange:f});return o.jsxs(E,{role:"radiogroup","aria-label":n?void 0:s,$isHorizonatal:c,...x,children:[n&&o.jsx("legend",{children:n}),e.map(h)]})};H.propTypes={options:r.arrayOf(r.shape({value:r.any,label:r.string,disabled:r.bool})),value:r.any,onChange:r.func,theme:r.oneOfType([r.string,r.object]),color:r.string,isHorizonatal:r.bool,label:r.string,ariaLabel:r.string,name:r.string};H.__docgenInfo={description:"",methods:[],displayName:"RadioGroup",props:{options:{defaultValue:{value:"[]",computed:!1},description:"Array of option objects, each with { value, label, disabled? }",type:{name:"arrayOf",value:{name:"shape",value:{value:{name:"any",required:!1},label:{name:"string",required:!1},disabled:{name:"bool",required:!1}}}},required:!1},color:{defaultValue:{value:"'blue'",computed:!1},description:"Alias of `theme`, which takes precedence",type:{name:"string"},required:!1},value:{description:"Currently selected value",type:{name:"any"},required:!1},onChange:{description:"Called with the selected value when a radio is clicked",type:{name:"func"},required:!1},theme:{description:"Accent color: a palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},isHorizonatal:{description:"Renders options in a row when true",type:{name:"bool"},required:!1},label:{description:"Visible legend text for the radio group",type:{name:"string"},required:!1},ariaLabel:{description:"Accessible label when no visible label is provided",type:{name:"string"},required:!1},name:{description:"HTML name attribute shared by all radio inputs in the group",type:{name:"string"},required:!1}}};export{H as R};
