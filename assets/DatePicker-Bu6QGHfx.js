import{A as b,E as Ie,g as a,I as Ye,j as o,D as Pe,r as f,J as Fe}from"./iframe-8L9OTVvQ.js";import{P as d}from"./index-Chjan2kp.js";import{g as se}from"./getShades-BcEEA5k7.js";const ie=["January","February","March","April","May","June","July","August","September","October","November","December"],_e=["Su","Mo","Tu","We","Th","Fr","Sa"],c={SINGLE:"single",RANGE:"range"},qe=(e,n)=>new Date(e,n+1,0).getDate(),ze=(e,n)=>new Date(e,n,1).getDay(),E=(e,n)=>e&&n&&e.getFullYear()===n.getFullYear()&&e.getMonth()===n.getMonth()&&e.getDate()===n.getDate(),He=e=>E(e,new Date),Be=(e,n,r)=>{if(!n||!r)return!1;const[l,s]=n<=r?[n,r]:[r,n];return e>l&&e<s},We=(e,n,r)=>!n||!r?!1:E(e,n<=r?n:r),Je=(e,n,r)=>!n||!r?!1:E(e,n<=r?r:n),H=e=>e?e.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"—";const Ue=(e,n)=>{const r=qe(e,n),l=ze(e,n),s=[];for(let x=0;x<l;x++)s.push(null);for(let x=1;x<=r;x++)s.push(new Date(e,n,x));return s},j=b("surfaceMuted","#f1f3f4"),W=b("textPrimary","#202124"),J=b("textSecondary","#5f6368"),Ve=Ie`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`,Xe=a.div`
  ${({$scope:e})=>e}
  display: inline-flex;
  flex-direction: column;
  background: ${b("surface","#ffffff")};
  border-radius: 20px;
  box-shadow:
    0 8px 40px rgba(0, 0, 0, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 20px;
  width: 320px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  animation: ${Ve} 0.22s ease;
  user-select: none;
`,Ke=a.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,B=a.div`
  box-sizing: border-box;
  flex: 1;
  background: ${({$active:e,$primary:n})=>e?n:j};
  color: ${({$active:e})=>e?"#fff":J};
  border-radius: 12px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 500;
  transition:
    background 0.18s,
    color 0.18s;

  span {
    display: block;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    opacity: 0.7;
    margin-bottom: 2px;
  }
`,Qe=a.div`
  color: ${b("textSecondary","#bdc1c6")};
  font-size: 16px;
  flex-shrink: 0;
`,Ze=a.div`
  display: flex;
  background: ${j};
  border-radius: 10px;
  padding: 3px;
  margin-bottom: 16px;
`,ae=a.button`
  flex: 1;
  border: none;
  background: ${({$active:e})=>e?b("surface","#fff"):"transparent"};
  color: ${({$active:e,$accentText:n})=>e?n:J};
  border-radius: 8px;
  padding: 6px 0;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;
  box-shadow: ${({$active:e})=>e?"0 1px 4px rgba(0,0,0,0.1)":"none"};

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
    outline-offset: 2px;
  }
`,et=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`,le=a.button`
  background: none;
  border: none;
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${J};
  transition:
    background 0.15s,
    color 0.15s;

  &:hover {
    background: ${j};
    color: ${({$accentText:e})=>e};
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
  }
`,ce=a.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  color: ${W};
  padding: 4px 8px;
  border-radius: 8px;
  transition: background 0.15s;

  &:hover {
    background: ${j};
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
  }
`,tt=a.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0;
`,nt=a.div`
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  color: ${b("textSecondary","#9aa0a6")};
  padding: 4px 0 8px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
`,ot=a.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;

  &::before {
    content: '';
    position: absolute;
    inset: 4px 0;
    background: ${({$inRange:e,$primaryLight:n})=>e?n:"transparent"};
    border-radius: ${({$rangeStart:e,$rangeEnd:n})=>e?"50% 0 0 50%":n?"0 50% 50% 0":"0"};
    pointer-events: none;
  }
`,rt=a.button`
  position: relative;
  z-index: 1;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  cursor: ${({$empty:e,disabled:n})=>e||n?"default":"pointer"};
  background: ${({$selected:e,$hovered:n,$primary:r,$primaryLight:l})=>e?r:n?l:"transparent"};
  color: ${({$selected:e,$today:n,disabled:r,$accentText:l})=>e?"#fff":r?b("textDisabled","#dadce0"):n?l:W};
  outline: ${({$today:e,$selected:n,$accent:r})=>e&&!n?`2px solid ${r}`:"none"};
  outline-offset: -2px;
  transition:
    background 0.12s,
    color 0.12s;
  pointer-events: ${({$empty:e,disabled:n})=>e||n?"none":"auto"};

  ${({$empty:e})=>e&&Ye`
      visibility: hidden;
    `}

  &:hover {
    background: ${({$selected:e,$primary:n,$primaryDark:r,$primaryLight:l})=>e?r:l};
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
  }
`,st=a.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 4px 0;
`,pe=a.button`
  border: none;
  background: ${({$active:e,$primary:n})=>e?n:"transparent"};
  color: ${({$active:e})=>e?"#fff":W};
  border-radius: 10px;
  padding: 8px 4px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 0.13s,
    color 0.13s;

  &:hover {
    background: ${({$active:e,$primaryDark:n})=>e?n:j};
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
  }
`,it=a.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  max-height: 210px;
  overflow-y: auto;
  padding: 4px 0;
  scrollbar-width: thin;
`,at=a.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid ${b("border","#f1f3f4")};
`,de=a.button`
  border: none;
  background: ${({$isPrimary:e,$primary:n})=>e?n:"transparent"};
  color: ${({$isPrimary:e,$accentText:n})=>e?"#fff":n};
  border-radius: 8px;
  padding: 7px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.14s,
    opacity 0.14s;

  &:hover {
    background: ${({$isPrimary:e,$primaryDark:n,$primaryLight:r})=>e?n:r};
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
  }
`,lt=()=>o.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:o.jsx("polyline",{points:"15 18 9 12 15 6"})}),ct=()=>o.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:o.jsx("polyline",{points:"9 18 15 12 9 6"})}),u={CALENDAR:"calendar",MONTH:"month",YEAR:"year"},pt=new Date,ue=1924,dt=pt.getFullYear()+20,ut=Array.from({length:dt-ue+1},(e,n)=>ue+n),fe=({theme:e="blue",mode:n=c.SINGLE,value:r,rangeValue:l,onChange:s,minDate:x,maxDate:C,showModeToggle:ge=!0,showFooter:O=!0,showSelectedDisplay:xe=!0,isDark:me,...he})=>{var ee,te;const{isDark:I,scope:be}=Pe(me),k=f.useMemo(()=>{var t;return(t=se(e,I))!=null?t:se(Fe,I)},[e,I]),A=k.m500,ye=k.m700,U=k.m100,g={$primary:A,$primaryDark:ye,$primaryLight:U,$accent:k.accent,$accentText:k.accentText},V=new Date,[p,De]=f.useState(n),[Y,P]=f.useState(V.getFullYear()),[$,S]=f.useState(V.getMonth()),[D,N]=f.useState(u.CALENDAR),[w,F]=f.useState(r!=null?r:null),[i,_]=f.useState((ee=l==null?void 0:l[0])!=null?ee:null),[y,R]=f.useState((te=l==null?void 0:l[1])!=null?te:null),[M,L]=f.useState(null),[T,G]=f.useState(!1),ve=Ue(Y,$),X=f.useCallback(t=>!!(!t||x&&t<x||C&&t>C),[x,C]),ke=()=>{$===0?(S(11),P(t=>t-1)):S(t=>t-1)},$e=()=>{$===11?(S(0),P(t=>t+1)):S(t=>t+1)},Se=t=>{if(!(!t||X(t))){if(p===c.SINGLE){F(t),O||s==null||s(t);return}!T||!i?(_(t),R(null),G(!0)):(R(t),G(!1),O||s==null||s([t<=i?t:i,t<=i?i:t]))}},q=t=>{De(t),F(null),_(null),R(null),G(!1),L(null)};f.useEffect(()=>{q(n)},[n]);const we=()=>{if(p===c.SINGLE)s==null||s(w);else if(i&&y){const[t,v]=i<=y?[i,y]:[y,i];s==null||s([t,v])}},Ee=()=>{F(null),_(null),R(null),G(!1),L(null),s==null||s(p===c.SINGLE?null:[null,null])},m=T&&M?M:y,K=t=>p===c.RANGE&&We(t,i,m),Q=t=>p===c.RANGE&&Je(t,i,m),je=t=>p===c.RANGE&&Be(t,i,m),Ae=t=>p===c.SINGLE?E(t,w):K(t)||Q(t),Z=p===c.SINGLE?H(w):H(i?i<=(m!=null?m:i)?i:m:null),Ne=p===c.RANGE?H(m?m>=i?m:i:null):null,Re=p===c.SINGLE?!w:!i||!y,Me=()=>o.jsx(st,{children:ie.map((t,v)=>o.jsx(pe,{type:"button",$active:v===$,...g,onClick:()=>{S(v),N(u.CALENDAR)},children:t.slice(0,3)},t))}),Le=()=>o.jsx(it,{children:ut.map(t=>o.jsx(pe,{type:"button",$active:t===Y,...g,onClick:()=>{P(t),N(u.CALENDAR)},children:t},t))}),Te=()=>o.jsxs(tt,{children:[_e.map(t=>o.jsx(nt,{children:t},t)),ve.map((t,v)=>{const h=!t,ne=X(t),z=!h&&Ae(t),Ge=!h&&He(t),oe=!h&&K(t),re=!h&&Q(t),Ce=!h&&je(t),Oe=!h&&M&&E(t,M);return o.jsx(ot,{$inRange:Ce||oe||re,$rangeStart:oe,$rangeEnd:re,$primaryLight:U,children:o.jsx(rt,{type:"button",$empty:h,$selected:z,$today:Ge,$hovered:Oe&&!z,disabled:ne,...g,onClick:()=>Se(t),onMouseEnter:()=>!h&&L(t),onMouseLeave:()=>L(null),"aria-label":t?t.toDateString():void 0,"aria-pressed":z,tabIndex:h||ne?-1:0,children:t==null?void 0:t.getDate()})},v)})]});return o.jsxs(Xe,{$scope:be,...he,children:[xe&&o.jsx(Ke,{children:p===c.RANGE?o.jsxs(o.Fragment,{children:[o.jsxs(B,{$active:T||!i&&!y,$primary:A,children:[o.jsx("span",{children:"From"}),Z]}),o.jsx(Qe,{children:"→"}),o.jsxs(B,{$active:!T&&!!y,$primary:A,children:[o.jsx("span",{children:"To"}),Ne]})]}):o.jsxs(B,{$active:!!w,$primary:A,style:{flex:"none",width:"100%"},children:[o.jsx("span",{children:"Selected"}),Z]})}),ge&&o.jsxs(Ze,{children:[o.jsx(ae,{type:"button",$active:p===c.SINGLE,...g,onClick:()=>q(c.SINGLE),children:"Single"}),o.jsx(ae,{type:"button",$active:p===c.RANGE,...g,onClick:()=>q(c.RANGE),children:"Range"})]}),o.jsxs(et,{children:[o.jsx(le,{type:"button",...g,onClick:ke,"aria-label":"Previous month",children:o.jsx(lt,{})}),o.jsxs("div",{style:{display:"flex",gap:4},children:[o.jsx(ce,{type:"button",...g,onClick:()=>N(D===u.MONTH?u.CALENDAR:u.MONTH),children:ie[$]}),o.jsx(ce,{type:"button",...g,onClick:()=>N(D===u.YEAR?u.CALENDAR:u.YEAR),children:Y})]}),o.jsx(le,{type:"button",...g,onClick:$e,"aria-label":"Next month",children:o.jsx(ct,{})})]}),D===u.CALENDAR&&Te(),D===u.MONTH&&Me(),D===u.YEAR&&Le(),O&&D===u.CALENDAR&&o.jsxs(at,{children:[o.jsx(de,{type:"button",...g,onClick:Ee,children:"Clear"}),o.jsx(de,{type:"button",$isPrimary:!0,...g,disabled:Re,onClick:we,children:"Apply"})]})]})};fe.propTypes={isDark:d.bool,theme:d.oneOfType([d.string,d.object]),mode:d.oneOf(["single","range"]),value:d.instanceOf(Date),rangeValue:d.arrayOf(d.instanceOf(Date)),onChange:d.func,minDate:d.instanceOf(Date),maxDate:d.instanceOf(Date),showModeToggle:d.bool,showFooter:d.bool};fe.__docgenInfo={description:`@param {object}   props
@param {string}   [props.theme='blue']                  Color theme key from the meticulous-ui color map
@param {'single'|'range'} [props.mode='single']         Initial selection mode
@param {Date}     [props.value]                         Controlled value (single mode)
@param {Date[]}   [props.rangeValue]                    Controlled value (range mode) [start, end]
@param {Function} [props.onChange]                      Called with Date (single) or [Date, Date] (range) on confirm
@param {Date}     [props.minDate]                       Disable dates before this
@param {Date}     [props.maxDate]                       Disable dates after this
@param {boolean}  [props.showModeToggle=true]           Show the single/range mode toggle
@param {boolean}  [props.isDark]                        Dark colors; follows the ThemeProvider when not set
@param {boolean}  [props.showFooter=true]               Show Clear/Apply buttons`,methods:[],displayName:"DatePicker",props:{theme:{defaultValue:{value:"'blue'",computed:!1},description:"Palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},mode:{defaultValue:{value:"'single'",computed:!1},description:"Initial selection mode. Can be switched via the built-in toggle unless `showModeToggle` is false.",type:{name:"enum",value:[{value:"'single'",computed:!1},{value:"'range'",computed:!1}]},required:!1},showModeToggle:{defaultValue:{value:"true",computed:!1},description:"Shows or hides the Single / Range mode toggle pill",type:{name:"bool"},required:!1},showFooter:{defaultValue:{value:"true",computed:!1},description:"Shows or hides the Clear / Apply footer. When false, `onChange` fires immediately on each click.",type:{name:"bool"},required:!1},showSelectedDisplay:{defaultValue:{value:"true",computed:!1},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},value:{description:"Controlled selected date for single mode",type:{name:"instanceOf",value:"Date"},required:!1},rangeValue:{description:"Controlled selected range for range mode — `[start, end]`",type:{name:"arrayOf",value:{name:"instanceOf",value:"Date"}},required:!1},onChange:{description:"Called with a `Date` in single mode or `[Date, Date]` tuple in range mode",type:{name:"func"},required:!1},minDate:{description:"Dates before this value are disabled",type:{name:"instanceOf",value:"Date"},required:!1},maxDate:{description:"Dates after this value are disabled",type:{name:"instanceOf",value:"Date"},required:!1}}};export{fe as D};
