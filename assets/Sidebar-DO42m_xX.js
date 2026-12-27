import{g as t,j as o,w,B as a,C as I,r as S,D as ee,F as oe}from"./iframe-8L9OTVvQ.js";import"./index-DhQtspSP.js";import{g as ne}from"./getPalette-vIhtmEoo.js";const te=t.li`
  list-style: none;
`,N=t.div`
  display: flex;
  align-items: center;
  gap: ${({$collapsed:e})=>e?"0":"0.9375rem"};
  justify-content: ${({$collapsed:e})=>e?"center":"flex-start"};
  padding: ${({$isChild:e,$collapsed:n})=>e?"0.75rem 1.5rem 0.75rem 4rem":n?"1rem":"1rem 1.5rem"};
  border-radius: 0.75rem;
  cursor: pointer;
  color: ${({$isActive:e,$activeText:n,$text:i})=>e?n:i};
  background: ${({$isActive:e,$activeBg:n,$isHovered:i,$hoverBg:d})=>e?n:i?d:"transparent"};
  transition: background 0.15s;
  font-size: ${({$isChild:e})=>e?"1.375rem":"1.5rem"};
  font-weight: ${({$isChild:e})=>e?"400":"500"};
  user-select: none;
  width: 100%;
  box-sizing: border-box;
  position: relative;
`,re=t.span`
  flex-shrink: 0;
  width: 1.6875rem;
  height: 1.6875rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({$color:e})=>e};
`,se=t.span`
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,ie=t.span`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  flex-shrink: 0;
`,q=t.button`
  color: ${({$color:e})=>e};
  display: flex;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
`,le=t.ul`
  margin-top: 0.125rem;
  display: flex;
  flex-direction: column;
  gap: 1px;
  list-style: none;
  padding: 0;
  margin-left: 0;
`,ae=t.li`
  list-style: none;
`,de=t.span`
  flex: 1;
`,ce=t.svg`
  transform: ${({$direction:e})=>e==="up"?"rotate(180deg)":"none"};
  transition: transform 0.2s;
`,R=({direction:e="down"})=>o.jsx(ce,{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",$direction:e,children:o.jsx("path",{d:"M4 6l4 4 4-4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),W=()=>o.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:o.jsx("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),L=({size:e=16})=>o.jsx("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",children:o.jsx("path",{d:"M2 4h12M2 8h12M2 12h12",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round"})}),F=()=>o.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",children:o.jsx("path",{d:"M2 6h12M2 10h12M6 2l-4 4 4 4M10 14l4-4-4-4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});R.__docgenInfo={description:"",methods:[],displayName:"ChevronIcon",props:{direction:{defaultValue:{value:"'down'",computed:!1},required:!1}}};W.__docgenInfo={description:"",methods:[],displayName:"PlusIcon"};L.__docgenInfo={description:"",methods:[],displayName:"HamburgerIcon",props:{size:{defaultValue:{value:"16",computed:!1},required:!1}}};F.__docgenInfo={description:"",methods:[],displayName:"SwitchIcon"};const he=t.span`
  background: ${({$bg:e})=>e};
  color: ${({$text:e})=>e};
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: 0.25rem;
  padding: 1px 0.375rem;
  min-width: 1.25rem;
  text-align: center;
  line-height: 1.125rem;
  display: inline-block;
`,T=({count:e,colors:n})=>o.jsx(he,{$bg:n.badgeBg,$text:n.badgeText,"aria-label":`${e} items`,children:e});T.__docgenInfo={description:"",methods:[],displayName:"Badge"};const P=({item:e,collapsed:n,isActive:i,isHovered:d,isExpanded:l,hoveredId:x,colors:r,onNavClick:u,onHover:f,onClearHover:g,onToggleExpand:p})=>{const j=e.children&&e.children.length>0,v=i(e.id),b=()=>u(e.id),y=()=>f(e.id),B=s=>p(e.id,s),k=s=>{s.stopPropagation(),e.onAdd()};return o.jsxs(te,{children:[o.jsxs(N,{$collapsed:n,$isChild:!1,$isActive:v,$isHovered:d,$activeText:r.activeText,$text:r.text,$activeBg:r.activeBg,$hoverBg:r.hoverBg,onClick:b,onMouseEnter:y,onMouseLeave:g,"aria-current":v?"page":void 0,children:[o.jsx(re,{$color:v?r.activeIcon:r.subText,"aria-hidden":"true",children:e.icon}),!n&&o.jsxs(o.Fragment,{children:[o.jsx(se,{children:e.label}),o.jsxs(ie,{children:[e.badge!=null&&o.jsx(T,{count:e.badge,colors:r}),j&&o.jsx(q,{$color:r.subText,onClick:B,"aria-label":l?`Collapse ${e.label}`:`Expand ${e.label}`,"aria-expanded":l,children:o.jsx(R,{direction:l?"up":"down"})}),e.onAdd&&o.jsx(q,{$color:r.subText,onClick:k,"aria-label":`Add ${e.label}`,children:o.jsx(W,{})})]})]})]}),!n&&j&&l&&o.jsx(le,{children:e.children.map(s=>{const $=()=>u(s.id),C=()=>f(s.id);return o.jsx(ae,{children:o.jsxs(N,{$collapsed:!1,$isChild:!0,$isActive:i(s.id),$isHovered:x===s.id,$activeText:r.activeText,$text:r.text,$activeBg:r.activeBg,$hoverBg:r.hoverBg,onClick:$,onMouseEnter:C,onMouseLeave:g,"aria-current":i(s.id)?"page":void 0,children:[o.jsx(de,{children:s.label}),s.badge!=null&&o.jsx(T,{count:s.badge,colors:r})]})},s.id)})})]})};P.__docgenInfo={description:"",methods:[],displayName:"NavItem"};const me=t.li`
  list-style: none;
`,ue=t.span`
  width: 1.6875rem;
  height: 1.6875rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({$color:e})=>e};
`,xe=t.span`
  flex: 1;
  font-size: 1.3125rem;
  font-weight: 500;
  color: ${({$color:e})=>e};
`,G=({item:e,collapsed:n,isActive:i,isHovered:d,colors:l,onClearHover:x,onHover:r})=>{const u=()=>e.onClick&&e.onClick(),f=()=>r(e.id);return o.jsx(me,{children:o.jsxs(N,{$collapsed:n,$isChild:!1,$isActive:i(e.id),$isHovered:d,$activeText:l.activeText,$text:l.text,$activeBg:l.activeBg,$hoverBg:l.hoverBg,onClick:u,onMouseEnter:f,onMouseLeave:x,"aria-label":e.label,children:[o.jsx(ue,{$color:l.subText,"aria-hidden":"true",children:e.icon}),!n&&o.jsx(xe,{$color:l.text,children:e.label})]})})};G.__docgenInfo={description:"",methods:[],displayName:"BottomItem"};const ge=t.ul`
  border-top: 1px solid ${({$divider:e})=>e};
  padding: ${({$collapsed:e})=>e?"1.125rem 0":"1.125rem 0.75rem"};
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  list-style: none;
  margin: 0;
`,J=({items:e,collapsed:n,isActive:i,hoveredId:d,colors:l,onHover:x,onClearHover:r})=>!e.length||n?null:o.jsx(ge,{$divider:l.divider,$collapsed:n,children:e.map(u=>o.jsx(G,{item:u,collapsed:n,isActive:i,isHovered:d===u.id,colors:l,onHover:x,onClearHover:r},u.id))});J.__docgenInfo={description:"",methods:[],displayName:"BottomNav"};const pe=t.nav`
  ${({$scope:e})=>e}
  display: flex;
  flex-direction: column;
  width: ${({$collapsed:e})=>e?"7.5rem":"28.5rem"};
  min-height: 100vh;
  background: ${({$bg:e})=>e};
  border-right: 1px solid ${({$border:e})=>e};
  transition: width 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  box-sizing: border-box;
  overflow: hidden;
`,fe=t.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: ${({$collapsed:e})=>e?"1.875rem 0":"1.875rem 1.5rem"};
  justify-content: ${({$collapsed:e})=>e?"center":"flex-start"};
  border-bottom: 1px solid ${({$divider:e})=>e};
  min-height: 6.75rem;
  box-sizing: border-box;
`,U=t.div`
  flex-shrink: 0;
  width: 3.375rem;
  height: 3.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
`,ve=t.div`
  flex: 1;
  overflow: hidden;
`,V=t.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({$color:e})=>e};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,be=t.div`
  font-size: 1.25rem;
  color: ${({$color:e})=>e};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=t.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({$color:e})=>e};
  padding: 0.125rem;
  flex-shrink: 0;
  ${({$marginRight:e})=>e&&`margin-right: ${e}rem;`}
`,$e=t.div`
  padding: 0.9375rem 1.5rem;
  border-bottom: 1px solid ${({$divider:e})=>e};
`,je=t.button`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({$color:e})=>e};
  font-size: 1.3125rem;
  font-weight: 500;
  padding: 0.375rem 0;
`,we=t.ul`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1.5rem 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  list-style: none;
  margin: 0;
`,Ie=(e,n)=>{const i={bg:e?I.m800:w,border:e?I.m700:a.m200,text:e?a.m100:a.m800,subText:a.m500,activeBg:e?a.m700:a.m100,activeText:e?w:a.m900,activeIcon:e?w:a.m900,hoverBg:e?I.m700:a.m50,divider:e?I.m700:a.m200,badgeBg:e?a.m600:a.m900,badgeText:w};if(!n)return i;const d=e?{activeBg:a.m800,activeIcon:n.m200}:{border:n.m100,divider:n.m100,activeBg:n.m100,hoverBg:n.m50};return{...i,...d,badgeBg:n.m200,badgeText:a.m900}},ye=({logo:e,storeName:n="Untitled UI",storeUrl:i="store.untitleui.com",onSwitchStore:d,navItems:l=[],activeId:x,onNavChange:r,bottomItems:u=[],collapsed:f=!1,onCollapseToggle:g,hoverExpand:p=!1,showStoreInfo:j=!1,theme:v,isDark:b,...y})=>{const[B,k]=S.useState({}),[s,$]=S.useState(null),[C,M]=S.useState(!1),c=p?!C:f,K={light:!1,dark:!0}[v],{isDark:_,scope:O}=ee(b!=null?b:K),h=Ie(_,ne(v)),Q=()=>M(!0),X=()=>M(!1),E=()=>$(null),Y=m=>{r&&r(m),p&&M(!1)},H=m=>x===m,Z=(m,D)=>{D.stopPropagation(),k(z=>({...z,[m]:!z[m]}))};return o.jsx(oe,{value:_,children:o.jsxs(pe,{$scope:O,"aria-label":"Sidebar navigation",$collapsed:c,$bg:h.bg,$border:h.border,onMouseEnter:p?Q:void 0,onMouseLeave:p?X:void 0,...y,children:[o.jsx(fe,{$collapsed:c,$divider:h.divider,children:j?o.jsxs(o.Fragment,{children:[e&&o.jsx(U,{children:e}),!c&&o.jsxs(ve,{children:[o.jsx(V,{$color:h.text,children:n}),o.jsx(be,{$color:h.subText,children:i})]}),g&&o.jsx(A,{onClick:g,$color:h.subText,"aria-label":c?"Expand sidebar":"Collapse sidebar","aria-expanded":!c,children:o.jsx(L,{})})]}):o.jsxs(o.Fragment,{children:[g&&o.jsx(A,{onClick:g,$color:h.subText,$marginRight:.25,"aria-label":c?"Expand sidebar":"Collapse sidebar","aria-expanded":!c,children:o.jsx(L,{size:20})}),e&&(!c||p)&&o.jsx(U,{"aria-label":n||void 0,children:e}),!c&&n&&o.jsx(V,{$color:h.text,children:n})]})}),!c&&d&&o.jsx($e,{$divider:h.divider,children:o.jsxs(je,{onClick:d,$color:h.subText,children:[o.jsx(F,{}),"Switch stores"]})}),o.jsx(we,{children:l.map(m=>o.jsx(P,{item:m,collapsed:c,isActive:H,isHovered:s===m.id,isExpanded:!!B[m.id],hoveredId:s,colors:h,onNavClick:Y,onHover:$,onClearHover:E,onToggleExpand:Z},m.id))}),o.jsx(J,{items:u,collapsed:c,isActive:H,hoveredId:s,colors:h,onHover:$,onClearHover:E})]})})};ye.__docgenInfo={description:`Sidebar

Props:
  logo             – ReactNode    — logo icon/image shown at top
  storeName        – string       — primary store name
  storeUrl         – string       — store URL shown below name
  onSwitchStore    – () => void   — called when "Switch stores" is clicked
  navItems         – NavItem[]    — main navigation items
  activeId         – string       — id of the currently active item
  onNavChange      – (id) => void
  bottomItems      – BottomItem[] — icon-only items pinned to the bottom
  collapsed        – boolean      — icon-only collapsed mode
  onCollapseToggle – () => void
  hoverExpand      – boolean      — stays collapsed, expands on hover
  showStoreInfo    – boolean      — shows full store header; default shows large hamburger + logo only
  theme            – string | object — palette name or object for the accent; neutral when omitted
  isDark           – boolean      — dark colors; follows the ThemeProvider when omitted

NavItem:  { id, label, icon, badge?, children?: { id, label, badge? }[], onAdd? }
BottomItem: { id, icon, onClick? }`,methods:[],displayName:"Sidebar",props:{storeName:{defaultValue:{value:"'Untitled UI'",computed:!1},required:!1},storeUrl:{defaultValue:{value:"'store.untitleui.com'",computed:!1},required:!1},navItems:{defaultValue:{value:"[]",computed:!1},required:!1},bottomItems:{defaultValue:{value:"[]",computed:!1},required:!1},collapsed:{defaultValue:{value:"false",computed:!1},required:!1},hoverExpand:{defaultValue:{value:"false",computed:!1},required:!1},showStoreInfo:{defaultValue:{value:"false",computed:!1},required:!1}}};export{ye as S};
