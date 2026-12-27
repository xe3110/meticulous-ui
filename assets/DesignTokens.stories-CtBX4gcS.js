import{g as h,a1 as u,a4 as l,A as k,B as x,J as U,j as e,a3 as X,w as Y,a5 as ee,a9 as se,aa as oe,ab as ae,a7 as re,a6 as S}from"./iframe-8L9OTVvQ.js";const te=h.dl`
  display: grid;
  grid-template-columns: max-content max-content 1fr;
  gap: ${u.md} ${u.xl};
  align-items: center;
  margin: 0;
  font-family: ${l.fontFamily.sans};
  font-size: ${l.fontSize.sm};
  color: ${k("textPrimary",x.m900)};
`,ne=h.dt`
  font-weight: ${l.fontWeight.semibold};
`,w=h.dd`
  margin: 0;
  font-family: ${l.fontFamily.mono};
  color: ${k("textSecondary",x.m700)};
`,g=h.div`
  width: 8rem;
  height: 4.8rem;
  background: ${U.m100};
`,o=({tokens:s,preview:Q=()=>null})=>e.jsx(te,{children:Object.entries(s).map(([y,f])=>e.jsxs("div",{style:{display:"contents"},children:[e.jsx(ne,{children:y}),e.jsx(w,{children:String(f)}),e.jsx(w,{children:Q(f)})]},y))}),ie={title:"Tokens/Design Tokens",parameters:{controls:{disable:!0},actions:{disable:!0}}},a=()=>e.jsx(o,{tokens:u,preview:s=>e.jsx(g,{style:{width:s,height:"1.6rem"}})}),r=()=>e.jsx(o,{tokens:X,preview:s=>e.jsx(g,{style:{borderRadius:s}})}),t=()=>e.jsx(o,{tokens:ee,preview:s=>e.jsx(g,{style:{boxShadow:s,background:k("surface",Y),margin:"1.6rem"}})}),n=()=>e.jsx(o,{tokens:l.fontSize,preview:s=>e.jsx("span",{style:{fontSize:s,fontFamily:l.fontFamily.sans},children:"Aa"})}),K=s=>e.jsx(g,{style:{background:s,height:"2.4rem",border:`1px solid ${x.m400}`}}),i=()=>e.jsx(o,{tokens:se,preview:K}),c=()=>e.jsx(o,{tokens:oe,preview:K}),d=()=>e.jsx(o,{tokens:ae}),m=()=>e.jsx(o,{tokens:re}),p=()=>e.jsx(o,{tokens:{...S.duration,...S.easing}});a.__docgenInfo={description:"",methods:[],displayName:"Spacing"};r.__docgenInfo={description:"",methods:[],displayName:"Radii"};t.__docgenInfo={description:"",methods:[],displayName:"Shadows"};n.__docgenInfo={description:"",methods:[],displayName:"FontSizes"};i.__docgenInfo={description:"",methods:[],displayName:"LightTheme"};c.__docgenInfo={description:"",methods:[],displayName:"DarkTheme"};d.__docgenInfo={description:"",methods:[],displayName:"Breakpoints"};m.__docgenInfo={description:"",methods:[],displayName:"ZIndex"};p.__docgenInfo={description:"",methods:[],displayName:"Motion"};var T,_,j;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`() => <TokenList tokens={spacing} preview={value => <Box style={{
  width: value,
  height: '1.6rem'
}} />} />`,...(j=(_=a.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};var v,b,L;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`() => <TokenList tokens={radii} preview={value => <Box style={{
  borderRadius: value
}} />} />`,...(L=(b=r.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};var I,z,F;t.parameters={...t.parameters,docs:{...(I=t.parameters)==null?void 0:I.docs,source:{originalSource:`() => <TokenList tokens={shadows} preview={value => <Box style={{
  boxShadow: value,
  background: themeVar('surface', white),
  margin: '1.6rem'
}} />} />`,...(F=(z=t.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var $,B,N;n.parameters={...n.parameters,docs:{...($=n.parameters)==null?void 0:$.docs,source:{originalSource:`() => <TokenList tokens={typography.fontSize} preview={value => <span style={{
  fontSize: value,
  fontFamily: typography.fontFamily.sans
}}>Aa</span>} />`,...(N=(B=n.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var R,D,M;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:"() => <TokenList tokens={lightTheme} preview={swatch} />",...(M=(D=i.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};var O,Z,A;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:"() => <TokenList tokens={darkTheme} preview={swatch} />",...(A=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:A.source}}};var V,E,P;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:"() => <TokenList tokens={breakpoints} />",...(P=(E=d.parameters)==null?void 0:E.docs)==null?void 0:P.source}}};var J,W,q;m.parameters={...m.parameters,docs:{...(J=m.parameters)==null?void 0:J.docs,source:{originalSource:"() => <TokenList tokens={zIndex} />",...(q=(W=m.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};var C,G,H;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`() => <TokenList tokens={{
  ...motion.duration,
  ...motion.easing
}} />`,...(H=(G=p.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};const ce=["Spacing","Radii","Shadows","FontSizes","LightTheme","DarkTheme","Breakpoints","ZIndex","Motion"],me=Object.freeze(Object.defineProperty({__proto__:null,Breakpoints:d,DarkTheme:c,FontSizes:n,LightTheme:i,Motion:p,Radii:r,Shadows:t,Spacing:a,ZIndex:m,__namedExportsOrder:ce,default:ie},Symbol.toStringTag,{value:"Module"}));export{d as B,c as D,n as F,i as L,p as M,r as R,a as S,me as T,m as Z,t as a};
