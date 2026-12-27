import{A as i,B as V,Z as K,J as O,g as n,C as Q,I as E,r as B,D as X,j as s,w as Y}from"./iframe-8L9OTVvQ.js";import{g as ee}from"./getShades-BcEEA5k7.js";import{S as F}from"./SvgIcon-BF3no7jA.js";const d=i("textSecondary",V.m500),q=i("danger",K.m400),te=i("primary",O.m500),re=(e,t)=>{var o,r;return e?(r=(o=ee(e,t))==null?void 0:o.accent)!=null?r:V.m500:te},x=({$hasError:e,$shade:t,$isFocused:o,value:r,$onlyPh:l})=>e?typeof r=="string"&&!r&&!o?d:q:o&&!l?t:d,oe=({$hasLeftIcon:e,$hasRightIcon:t})=>e&&t?"0 3.84rem":e?"0 0.96rem 0 3.84rem":t?"0 3.84rem 0 0.96rem":"0 0.96rem",se=n.input`
  height: 4.8rem;
  border-radius: 0.64rem;
  font-size: 2.24rem;
  border: 2px solid
    ${({$hasError:e})=>e?q:i("borderStrong",Q.m200)};
  color: ${i("textPrimary","fieldtext")};
  padding: ${oe};
  font-weight: 400;
  transition: border-color 0.3s ease;
  background-color: ${({$background:e})=>e} !important;
  overflow: hidden;

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px var(--input-bg) inset;
    -webkit-text-fill-color: var(--input-text);
    transition: background-color 9999s ease-in-out 0s;
  }

  &::placeholder {
    color: ${d};
    font-weight: 300;
    font-size: 2.24rem;
    background-color: ${({$background:e})=>e};
    pointer-events: none;
  }

  &:focus {
    border: 2px solid
      ${({$shade:e,$hasError:t})=>x({$shade:e,$hasError:t,$isFocused:!0})};
    outline: none;
  }
`,ne=n.p`
  margin-top: 0.64rem;
  margin-left: 0.64rem;
  font-size: 1.28rem;
  color: ${x};
`,ie=n.div`
  ${({$scope:e})=>e}
  position: relative;
  width: fit-content;
`,ae=n.div`
  position: absolute;
  top: 1.28rem;
  left: 0.96rem;
`,ue=n.div`
  position: absolute;
  top: 1.28rem;
  right: 0.96rem;
`,fe=n.div`
  position: relative;
  width: 100%;
`,ce=n.div`
  position: absolute;
  top: -0.64rem;
  left: 0.8rem;
  font-size: 1.28rem;
  background-color: ${({$outerBackground:e})=>e};
  border-radius: 0.64rem;
  margin: 0 0.64rem;
  transition: 0.25s;
  font-weight: 400;
  pointer-events: none;
  color: ${x};

  ${({$isFocused:e,value:t,$onlyPh:o})=>!o&&(e||t)?E`
          top: -0.64rem;
          left: ${({$hasLeftIcon:r})=>r?3.52:.8}rem;
          padding: 0 0.64rem;
          margin: 0;
        `:E`
          top: 1.28rem;
          left: ${({$hasLeftIcon:r})=>r?3.52:.8}rem;
          font-size: 2.24rem;
        `}
`,de=({label:e,onChange:t,value:o,defaultValue:r,type:l,hasError:A,name:k="input",theme:p,color:P,size:R="20",disableAutoComplete:C,helperText:m="",background:w="transparent",outerBackground:L=i("surface",Y),leftIcon:f,rightIcon:g,placeholder:v,isDark:W,..._})=>{const[a,I]=B.useState(!1),[H,M]=B.useState(r!=null?r:""),j=o!==void 0,u=j?o:H,{isDark:N,scope:T}=X(W),b=re(p!=null?p:P,N),U=()=>I(!0),G=()=>I(!1),J=z=>{j||M(z.target.value),t==null||t(z)},S={color:d,size:22},h=!!f,y=!!g,c=A,Z=w,$=`input-${k}`,D=m?`${$}-helper`:void 0;return s.jsxs(ie,{$scope:T,children:[s.jsx(se,{type:l,name:k,$hasError:c,size:R,value:u,$isFocused:a,$shade:b,$background:Z,$hasLeftIcon:h,$hasRightIcon:y,id:$,"aria-invalid":c?!0:void 0,"aria-describedby":D,onFocus:U,onBlur:G,onChange:J,autoComplete:C?"off":"on",..._}),f&&s.jsx(ae,{"aria-hidden":"true",children:s.jsx(F,{svgIcon:f,iconStyles:S})}),g&&s.jsx(ue,{"aria-hidden":"true",children:s.jsx(F,{svgIcon:g,iconStyles:S})}),(e||v&&!u)&&s.jsx(ce,{as:"label",htmlFor:$,$hasError:c,$isFocused:a,$shade:b,value:u,$outerBackground:a||u?L:w,$hasLeftIcon:h,$hasRightIcon:y,$onlyPh:v&&!e,children:e||v}),m&&s.jsx(ne,{id:D,$hasError:c,$isFocused:a,$shade:b,$hasLeftIcon:h,children:m})]})};de.__docgenInfo={description:"",methods:[],displayName:"Input",props:{name:{defaultValue:{value:"'input'",computed:!1},required:!1},size:{defaultValue:{value:"'20'",computed:!1},required:!1},helperText:{defaultValue:{value:"''",computed:!1},required:!1},background:{defaultValue:{value:"'transparent'",computed:!1},required:!1},outerBackground:{defaultValue:{value:"themeVar('surface', white)",computed:!0},required:!1}}};export{de as I};
