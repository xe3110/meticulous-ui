import{g as h,a1 as s,I as $,a2 as i,a3 as C,a5 as ee,a4 as p,a6 as u,D as te,r as x,j as f,F as ae}from"./iframe-8L9OTVvQ.js";import{P as a}from"./index-Chjan2kp.js";import{g as oe}from"./getShades-BcEEA5k7.js";import{u as ne}from"./useControlledState-Z9cU-m4-.js";const ie=h.div`
  ${({$scope:e})=>e}
  display: flex;
  flex-direction: ${({$isVertical:e})=>e?"row":"column"};
  gap: ${s.lg};
  width: 100%;
`,le=$`
  gap: ${s.xs};
  ${({$isVertical:e})=>e?"border-right":"border-bottom"}: 1px solid
    ${i.border};
`,re=$`
  gap: ${s.xs};
  padding: ${s.xs};
  border-radius: ${C.lg};
  background: ${i.surfaceMuted};
`,se=h.div`
  display: flex;
  flex-shrink: 0;
  flex-direction: ${({$isVertical:e})=>e?"column":"row"};
  align-self: ${({$isVertical:e,$isFitted:o})=>e||!o?"flex-start":"stretch"};
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: auto;
  ${({$variant:e})=>e==="pill"?re:le}
  ${({$variant:e,$isVertical:o})=>e==="line"&&!o&&"align-self: stretch;"}
`,de=$`
  box-shadow: ${({$isVertical:e})=>e?"inset -0.2rem 0 0":"inset 0 -0.2rem 0"}
    ${({$isActive:e,$activeColor:o})=>e?o:"transparent"};
`,ce=$`
  border-radius: ${C.md};
  background: ${({$isActive:e})=>e?i.surface:"transparent"};
  box-shadow: ${({$isActive:e})=>e?ee.sm:"none"};
`,ue=h.button`
  display: inline-flex;
  align-items: center;
  justify-content: ${({$isVertical:e})=>e?"flex-start":"center"};
  gap: ${s.sm};
  flex: ${({$isFitted:e})=>e?"1 1 0":"0 0 auto"};
  padding: ${s.sm} ${s.lg};
  border: none;
  background: none;
  font-family: inherit;
  font-size: ${p.fontSize.sm};
  font-weight: ${p.fontWeight.semibold};
  line-height: ${p.lineHeight.normal};
  white-space: nowrap;
  cursor: pointer;
  color: ${({$isActive:e,$activeColor:o})=>e?o:i.textSecondary};
  transition:
    color ${u.duration.fast} ${u.easing.standard},
    background-color ${u.duration.fast} ${u.easing.standard},
    box-shadow ${u.duration.fast} ${u.easing.standard};
  ${({$variant:e})=>e==="pill"?ce:de}

  &:hover:not(:disabled) {
    color: ${({$isActive:e,$activeColor:o})=>e?o:i.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${i.focusRing};
    outline-offset: -2px;
  }

  &:disabled {
    cursor: not-allowed;
    color: ${i.textDisabled};
  }
`,fe=h.div`
  flex: 1;
  min-width: 0;
  font-size: ${p.fontSize.sm};
  line-height: ${p.lineHeight.relaxed};
  color: ${i.textPrimary};

  &:focus-visible {
    outline: 2px solid ${i.focusRing};
    outline-offset: 2px;
  }
`,F=({items:e=[],value:o,defaultValue:K,onChange:M,variant:q="line",orientation:k="horizontal",activationMode:L="automatic",isFitted:D=!1,keepMounted:T=!1,theme:H,isDark:E,"aria-label":_,"aria-labelledby":U,...B})=>{var j,O;const{isDark:g,scope:N}=te(E),b=x.useId(),y=x.useRef([]),[S,V]=ne(o,K,M),[W,I]=x.useState(null),d=oe(H,g),G=(j=g?d==null?void 0:d.accentText:d==null?void 0:d.m700)!=null?j:i.primary,m=k==="vertical",c=e.find(t=>!t.disabled),v=e.some(t=>t.id===S)||o!==void 0?S:c==null?void 0:c.id,J=t=>e.some(n=>n.id===t&&!n.disabled),Q=(O=[W,v].find(J))!=null?O:c==null?void 0:c.id,X=t=>{var R;const[n,l]=m?["ArrowUp","ArrowDown"]:["ArrowLeft","ArrowRight"];if(![n,l,"Home","End"].includes(t.key))return;const r=e.map((P,Z)=>Z).filter(P=>!e[P].disabled);if(!r.length)return;t.preventDefault();const z=r.indexOf(y.current.indexOf(document.activeElement)),Y={[n]:(z-1+r.length)%r.length,[l]:(z+1)%r.length,Home:0,End:r.length-1}[t.key],A=r[Y];(R=y.current[A])==null||R.focus(),L==="automatic"&&V(e[A].id)};return f.jsx(ae,{value:g,children:f.jsxs(ie,{...B,$isVertical:m,$scope:N,children:[f.jsx(se,{role:"tablist","aria-label":_,"aria-labelledby":U,"aria-orientation":k,onKeyDown:X,onBlur:()=>I(null),$variant:q,$isVertical:m,$isFitted:D,children:e.map((t,n)=>{const l=t.id===v;return f.jsxs(ue,{ref:r=>{y.current[n]=r},type:"button",role:"tab",id:`${b}-tab-${n}`,"aria-selected":l,"aria-controls":l||T?`${b}-panel-${n}`:void 0,tabIndex:t.id===Q?0:-1,disabled:t.disabled,onClick:()=>V(t.id),onFocus:()=>I(t.id),$variant:q,$isActive:l,$isVertical:m,$isFitted:D,$activeColor:G,children:[t.icon,t.label]},t.id)})}),e.map((t,n)=>{const l=t.id===v;return!l&&!T?null:f.jsx(fe,{role:"tabpanel",id:`${b}-panel-${n}`,"aria-labelledby":`${b}-tab-${n}`,tabIndex:0,hidden:!l,children:t.content},t.id)})]})})},w=a.oneOfType([a.string,a.number]);F.propTypes={isDark:a.bool,items:a.arrayOf(a.shape({id:w.isRequired,label:a.node.isRequired,content:a.node,icon:a.node,disabled:a.bool})),value:w,defaultValue:w,onChange:a.func,variant:a.oneOf(["line","pill"]),orientation:a.oneOf(["horizontal","vertical"]),activationMode:a.oneOf(["automatic","manual"]),isFitted:a.bool,keepMounted:a.bool,theme:a.oneOfType([a.string,a.object]),"aria-label":a.string,"aria-labelledby":a.string};F.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{items:{defaultValue:{value:"[]",computed:!1},description:"Array of tabs",type:{name:"arrayOf",value:{name:"shape",value:{id:{name:"custom",raw:"idType.isRequired",description:"Unique identifier for the tab",required:!0},label:{name:"node",description:"Tab button content",required:!0},content:{name:"node",description:"Panel content",required:!1},icon:{name:"node",description:"Optional icon rendered before the label",required:!1},disabled:{name:"bool",description:"Prevents the tab from being selected",required:!1}}}},required:!1},variant:{defaultValue:{value:"'line'",computed:!1},description:"Visual style of the tab list. Defaults to `'line'`",type:{name:"enum",value:[{value:"'line'",computed:!1},{value:"'pill'",computed:!1}]},required:!1},orientation:{defaultValue:{value:"'horizontal'",computed:!1},description:"Layout direction, which also sets the arrow keys used. Defaults to `'horizontal'`",type:{name:"enum",value:[{value:"'horizontal'",computed:!1},{value:"'vertical'",computed:!1}]},required:!1},activationMode:{defaultValue:{value:"'automatic'",computed:!1},description:"`'automatic'` selects on arrow key focus; `'manual'` waits for Enter or Space",type:{name:"enum",value:[{value:"'automatic'",computed:!1},{value:"'manual'",computed:!1}]},required:!1},isFitted:{defaultValue:{value:"false",computed:!1},description:"Stretches tabs to share the full width equally",type:{name:"bool"},required:!1},keepMounted:{defaultValue:{value:"false",computed:!1},description:"Keeps inactive panels in the DOM so their state is preserved",type:{name:"bool"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},value:{description:"Selected tab id when controlled",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},defaultValue:{description:"Initially selected tab id when uncontrolled. Defaults to the first enabled tab",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},onChange:{description:"Called with the id of the newly selected tab",type:{name:"func"},required:!1},theme:{description:"Selected tab color: a palette name or palette object. Defaults to the theme's primary color",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},"aria-label":{description:"Accessible name for the tab list",type:{name:"string"},required:!1},"aria-labelledby":{description:"Id of an element that names the tab list",type:{name:"string"},required:!1}}};export{F as T};
