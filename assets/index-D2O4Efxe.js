import{A as l,B as T,Z as oe,g as i,C as se,I as n,r as y,D as ae,j as s,w as ie}from"./iframe-8L9OTVvQ.js";import{g as ne}from"./getShades-BcEEA5k7.js";import{S as E}from"./SvgIcon-BF3no7jA.js";const f=l("textSecondary",T.m500),C=l("danger",oe.m400),le=(e,t)=>{var o,r;return(r=(o=ne(e,t))==null?void 0:o.accent)!=null?r:T.m500},j=({$hasError:e,$shade:t,$isFocused:o,value:r,$onlyPh:m})=>e?typeof r=="string"&&!r&&!o?f:C:o&&!m?t:f,de=i.textarea`
  border-radius: 0.64rem;
  font-size: 2.24rem;
  border: 2px solid
    ${({$hasError:e})=>e?C:l("borderStrong",se.m200)};
  color: ${l("textPrimary","fieldtext")};
  padding: 0.96rem;
  font-weight: 400;
  transition: border-color 0.3s ease;
  background-color: ${({$background:e})=>e} !important;
  min-height: 2.24rem;
  min-width: 4.8rem;

  ${({$hasLeftIcon:e})=>e&&n`
      padding-left: 3.52rem;
    `}

  ${({$hasRightIcon:e})=>e&&n`
      padding-right: 3.52rem;
    `}

  ${({$isResizeNone:e})=>e&&n`
      resize: none;
    `}

  ${({$isDynamic:e})=>e&&n`
      resize: none;
    `}

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px var(--input-bg) inset;
    -webkit-text-fill-color: var(--input-text);
    transition: background-color 9999s ease-in-out 0s;
  }

  &::placeholder {
    color: ${f};
    font-weight: 300;
    font-size: 2.24rem;
    background-color: ${({$background:e})=>e};
    pointer-events: none;
  }

  &:focus {
    border: 2px solid
      ${({$shade:e,$hasError:t})=>j({$shade:e,$hasError:t,$isFocused:!0})};
    outline: none;
  }
`,ce=i.p`
  margin-top: 0.64rem;
  margin-left: 0.64rem;
  font-size: 1.28rem;
  color: ${j};
`,ue=i.div`
  ${({$scope:e})=>e}
  position: relative;
  width: fit-content;
`,fe=i.div`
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
  color: ${j};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: -moz-available; /* Firefox */
  max-width: -webkit-fill-available; /* Chrome, Safari, Edge */
  max-width: stretch; /* Modern Standard */

  ${({$isFocused:e,$value:t,$onlyPh:o})=>!o&&(e||t)?n`
          top: -0.64rem;
          left: 0.8rem;
          padding: 0 0.64rem;
          margin: 0;
        `:n`
          top: 1.28rem;
          left: ${({$hasLeftIcon:r})=>r?"3.52rem":"0.8rem"};
          font-size: 2.24rem;
        `}
`,me=i.div`
  overflow: hidden;
`,pe=i.div`
  position: absolute;
  top: 1.28rem;
  left: 0.96rem;
`,he=i.div`
  position: absolute;
  top: 1.28rem;
  right: 0.96rem;
`,ge=({label:e,onChange:t,value:o,defaultValue:r,type:m,hasError:H,name:S="textarea",theme:p,color:A="blue",helperText:h="",background:z="transparent",outerBackground:L=l("surface",ie),isDynamic:I,isResizeNone:M,rows:N="2",cols:P="20",leftIcon:g,rightIcon:x,placeholder:v,isDark:W,..._})=>{const[d,V]=y.useState(!1),[G,O]=y.useState(r!=null?r:""),q=o!==void 0,c=q?o:G,{isDark:U,scope:Z}=ae(W),b=le(p!=null?p:A,U),$=y.useRef(null),J=a=>{a.style.height="";const D=a.scrollHeight-a.clientHeight;if(D>0){const re=parseFloat(window.getComputedStyle(a).height);a.style.height=`${re+D}px`}},K=()=>V(!0),Q=()=>V(!1),X=a=>{I&&$.current&&J($.current),q||O(a.target.value),t==null||t(a)},F={color:f,size:20},w=!!g,R=!!x,u=H,Y=I,ee=z,te={rows:N},k=`textarea-${S}`,B=h?`${k}-helper`:void 0;return s.jsxs(ue,{$scope:Z,children:[s.jsx(de,{type:m,name:S,$hasError:u,value:c,$isFocused:d,$shade:b,$isDynamic:Y,$background:ee,cols:P,$hasLeftIcon:w,$hasRightIcon:R,$isResizeNone:M,...te,id:k,"aria-invalid":u?!0:void 0,"aria-describedby":B,ref:$,onFocus:K,onBlur:Q,onChange:X,..._}),g&&s.jsx(pe,{"aria-hidden":"true",style:{top:"1.2rem",transform:"none"},children:s.jsx(E,{svgIcon:g,iconStyles:F})}),x&&s.jsx(he,{"aria-hidden":"true",style:{top:"1.2rem",transform:"none"},children:s.jsx(E,{svgIcon:x,iconStyles:F})}),s.jsxs(me,{children:[(e||v&&!c)&&s.jsx(fe,{as:"label",htmlFor:k,$hasError:u,$isFocused:d,$shade:b,$value:c,$outerBackground:d||c?L:z,$hasLeftIcon:w,$hasRightIcon:R,$onlyPh:v&&!e,children:e||v}),h&&s.jsx(ce,{id:B,$hasError:u,$isFocused:d,$shade:b,$hasLeftIcon:w,children:h})]})]})};ge.__docgenInfo={description:"",methods:[],displayName:"Textarea",props:{name:{defaultValue:{value:"'textarea'",computed:!1},required:!1},color:{defaultValue:{value:"'blue'",computed:!1},required:!1},helperText:{defaultValue:{value:"''",computed:!1},required:!1},background:{defaultValue:{value:"'transparent'",computed:!1},required:!1},outerBackground:{defaultValue:{value:"themeVar('surface', white)",computed:!0},required:!1},rows:{defaultValue:{value:"'2'",computed:!1},required:!1},cols:{defaultValue:{value:"'20'",computed:!1},required:!1}}};export{ge as T};
