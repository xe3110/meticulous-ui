import{j as e,B as o,A as re,r as n}from"./iframe-8L9OTVvQ.js";import{S as i}from"./Sidebar-DO42m_xX.js";import"./index-DhQtspSP.js";import{i as ne,t as ie,a as le}from"./themes-CWwJna3A.js";const I=()=>e.jsxs("svg",{width:"36",height:"36",viewBox:"0 0 36 36",fill:"none",children:[e.jsx("rect",{width:"36",height:"36",rx:"8",fill:o.m900}),e.jsx("path",{d:"M18 8l8 4.5v9L18 26l-8-4.5v-9L18 8z",stroke:"#fff",strokeWidth:"1.5",strokeLinejoin:"round"}),e.jsx("path",{d:"M18 8v10M10 12.5l8 5.5M26 12.5l-8 5.5",stroke:"#fff",strokeWidth:"1.5"})]}),r=({d:t})=>e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:t,stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})}),a={products:e.jsx(r,{d:"M2 2h5v5H2zM11 2h5v5h-5zM2 11h5v5H2zM11 11h5v5h-5z"}),analytics:e.jsx(r,{d:"M2 14l4-5 3 3 4-6 3 3"}),transactions:e.jsx(r,{d:"M3 9h12M9 3l6 6-6 6"}),orders:e.jsx(r,{d:"M4 3h10l1 3H3L4 3zM3 6l1 10h10l1-10"}),subscribers:e.jsx(r,{d:"M6 7a3 3 0 106 0 3 3 0 00-6 0zM2 16a7 7 0 0114 0"}),payouts:e.jsx(r,{d:"M2 5h14v10H2zM2 9h14M6 13h2"}),posts:e.jsx(r,{d:"M3 3h12M3 7h12M3 11h8M3 15h5"}),pages:e.jsx(r,{d:"M4 2h10l2 3v11H4V2zM8 8h5M8 11h3"}),performance:e.jsx(r,{d:"M9 2a7 7 0 100 14A7 7 0 009 2zM9 6v3l2 2"}),team:e.jsx(r,{d:"M7 8a3 3 0 106 0 3 3 0 00-6 0zM2 16a7 7 0 0114 0"}),customize:e.jsx(r,{d:"M9 2l1.5 4.5H15l-3.75 2.75 1.5 4.5L9 11l-3.75 2.75 1.5-4.5L3 6.5h4.5z"}),bell:e.jsx(r,{d:"M9 2a5 5 0 00-5 5v3l-1.5 2.5h13L14 10V7a5 5 0 00-5-5zM7 14.5a2 2 0 004 0"}),settings:e.jsx(r,{d:"M9 11a2 2 0 100-4 2 2 0 000 4zM15.5 9a6.5 6.5 0 01-.4 2.2l1.5 1.1-1.5 2.6-1.8-.7a6.5 6.5 0 01-1.9 1.1l-.3 1.9h-3l-.3-1.9a6.5 6.5 0 01-1.9-1.1l-1.8.7L2.4 12.3l1.5-1.1A6.5 6.5 0 013.5 9c0-.8.1-1.5.4-2.2L2.4 5.7l1.5-2.6 1.8.7A6.5 6.5 0 017.6 2.7L7.9.8h3l.3 1.9a6.5 6.5 0 011.9 1.1l1.8-.7 1.5 2.6-1.5 1.1c.3.7.4 1.4.4 2.2z"})},S=[{id:"products",label:"Products",icon:a.products},{id:"analytics",label:"Analytics",icon:a.analytics},{id:"transactions",label:"Transactions",icon:a.transactions},{id:"orders",label:"Orders",icon:a.orders},{id:"subscribers",label:"Subscribers",icon:a.subscribers},{id:"payouts",label:"Payouts",icon:a.payouts},{id:"posts",label:"Posts",icon:a.posts,onAdd:()=>alert("Add post"),children:[{id:"drafts",label:"Drafts",badge:10},{id:"scheduled",label:"Scheduled",badge:2},{id:"published",label:"Published",badge:28}]},{id:"pages",label:"Pages",icon:a.pages,onAdd:()=>alert("Add page")},{id:"performance",label:"Performance",icon:a.performance},{id:"team",label:"Team management",icon:a.team},{id:"customize",label:"Customize",icon:a.customize}],ce=[{id:"products",label:"Products",icon:a.products},{id:"orders",label:"Orders",icon:a.orders,badge:4}],x=[{id:"bell",label:"Notifications",icon:a.bell},{id:"settings",label:"Settings",icon:a.settings}],de={title:"Navigation/Sidebar",component:i,parameters:{layout:"fullscreen",docs:{description:{component:"Minimal sidebar navigation inspired by Untitled UI. Supports palette themes, light and dark modes, a collapsed state, collapsible nav sections, badges, and icon-only bottom actions."}}},argTypes:{logo:{table:{disable:!0}},storeName:{control:"text",description:"Primary store or app name shown next to the logo"},storeUrl:{control:"text",description:"Secondary line shown below the store name"},onSwitchStore:{table:{disable:!0}},navItems:{control:"object",description:"Ordered list of NavItem objects"},activeId:{control:"text",description:"id of the currently active nav item"},onNavChange:{table:{disable:!0}},bottomItems:{control:"object",description:"Icon actions pinned to the bottom"},collapsed:{control:"boolean",description:"Renders a narrow 68px icon-only sidebar when true"},hoverExpand:{control:"boolean",description:"Stays collapsed and expands on hover; collapses again after any nav action"},showStoreInfo:{control:"boolean",description:"Shows logo, store name, store URL and small hamburger in the header. When false (default), shows a large hamburger beside the logo only."},onCollapseToggle:{table:{disable:!0}},theme:ie,isDark:ne}},y=({children:t,bg:s})=>e.jsxs("div",{style:{display:"flex",minHeight:"100vh",background:s||re("background",o.m100)},children:[t,e.jsx("div",{style:{flex:1,padding:32,color:o.m600,fontSize:14},children:"Main content area"})]}),v=({storeName:t,storeUrl:s,collapsed:f,theme:k,isDark:h,activeId:T,navItems:M,bottomItems:Z})=>{const[ee,te]=n.useState(f),[se,ae]=n.useState(T);return e.jsx(y,{children:e.jsx(i,{logo:e.jsx(I,{}),storeName:t,storeUrl:s,navItems:M,activeId:se,onNavChange:ae,bottomItems:Z,collapsed:ee,onCollapseToggle:()=>te(oe=>!oe),theme:k,isDark:h})})};v.args={storeName:"Untitled UI",storeUrl:"store.untitleui.com",activeId:"analytics",collapsed:!1,theme:"blue",navItems:S,bottomItems:x};const l=()=>{const[t,s]=n.useState("analytics");return e.jsx(y,{children:e.jsx(i,{logo:e.jsx(I,{}),storeName:"Untitled UI",storeUrl:"store.untitleui.com",onSwitchStore:()=>alert("Switch stores"),navItems:S,activeId:t,onNavChange:s,bottomItems:x,isDark:!1})})};l.storyName="Light – Expanded";l.parameters={controls:{disable:!0},actions:{disable:!0}};const c=()=>{const[t,s]=n.useState("analytics");return e.jsx(y,{bg:o.m900,children:e.jsx(i,{logo:e.jsx(I,{}),storeName:"Untitled UI",storeUrl:"store.untitleui.com",onSwitchStore:()=>alert("Switch stores"),navItems:S,activeId:t,onNavChange:s,bottomItems:x,isDark:!0})})};c.storyName="Dark – Expanded";c.parameters={controls:{disable:!0},actions:{disable:!0}};const d=()=>{const[t,s]=n.useState("analytics");return e.jsx(y,{children:e.jsx(i,{logo:e.jsx(I,{}),navItems:S,activeId:t,onNavChange:s,bottomItems:x,collapsed:!0,isDark:!1})})};d.storyName="Light – Collapsed";d.parameters={controls:{disable:!0},actions:{disable:!0}};const p=()=>{const[t,s]=n.useState("analytics");return e.jsx(y,{bg:o.m900,children:e.jsx(i,{logo:e.jsx(I,{}),navItems:S,activeId:t,onNavChange:s,bottomItems:x,collapsed:!0,isDark:!0})})};p.storyName="Dark – Collapsed";p.parameters={controls:{disable:!0},actions:{disable:!0}};const b=()=>{const[t,s]=n.useState("analytics"),[f,k]=n.useState(!1),[h,T]=n.useState(!1);return e.jsxs(y,{bg:h?o.m900:o.m100,children:[e.jsx(i,{logo:e.jsx(I,{}),storeName:"Untitled UI",storeUrl:"store.untitleui.com",onSwitchStore:()=>alert("Switch stores"),navItems:S,activeId:t,onNavChange:s,bottomItems:x,collapsed:f,onCollapseToggle:()=>k(M=>!M),isDark:h}),e.jsxs("div",{style:{flex:1,padding:32},children:[e.jsxs("button",{onClick:()=>T(M=>!M),style:{padding:"8px 16px",borderRadius:6,border:`1px solid ${o.m300}`,background:h?o.m800:o.m50,color:h?o.m100:o.m900,cursor:"pointer",fontSize:13},children:["Toggle ",h?"light":"dark"," mode"]}),e.jsxs("p",{style:{color:o.m500,fontSize:13,marginTop:16},children:["Active: ",e.jsx("strong",{style:{color:o.m700},children:t})," · ","State:"," ",e.jsx("strong",{style:{color:o.m700},children:f?"collapsed":"expanded"})]})]})]})};b.parameters={controls:{disable:!0},actions:{disable:!0}};const m=()=>{const[t,s]=n.useState("analytics");return e.jsx(y,{children:e.jsx(i,{logo:e.jsx(I,{}),storeName:"Untitled UI",storeUrl:"store.untitleui.com",navItems:S,activeId:t,onNavChange:s,bottomItems:x,hoverExpand:!0})})};m.storyName="Hover Expand";m.parameters={controls:{disable:!0},actions:{disable:!0}};const pe=()=>{},g=({isDark:t})=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:24,padding:24},children:le.map(s=>e.jsx(i,{"aria-label":s,style:{minHeight:0},storeName:s,navItems:ce,activeId:"orders",onNavChange:pe,theme:s,isDark:t},s))});g.parameters={controls:{include:["isDark"]}};const u=()=>e.jsx(g,{isDark:!0});u.storyName="Themes – Dark";u.parameters={controls:{disable:!0},actions:{disable:!0}};v.__docgenInfo={description:"",methods:[],displayName:"Default"};l.__docgenInfo={description:"",methods:[],displayName:"LightExpanded"};c.__docgenInfo={description:"",methods:[],displayName:"DarkExpanded"};d.__docgenInfo={description:"",methods:[],displayName:"LightCollapsed"};p.__docgenInfo={description:"",methods:[],displayName:"DarkCollapsed"};b.__docgenInfo={description:"",methods:[],displayName:"Toggleable"};m.__docgenInfo={description:"",methods:[],displayName:"HoverExpand"};g.__docgenInfo={description:"",methods:[],displayName:"Themes"};u.__docgenInfo={description:"",methods:[],displayName:"DarkThemes"};var N,j,D;v.parameters={...v.parameters,docs:{...(N=v.parameters)==null?void 0:N.docs,source:{originalSource:`({
  storeName,
  storeUrl,
  collapsed: initialCollapsed,
  theme,
  isDark,
  activeId: initialActiveId,
  navItems,
  bottomItems
}) => {
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [activeId, setActiveId] = useState(initialActiveId);
  return <Wrapper>
      <Sidebar logo={<LogoIcon />} storeName={storeName} storeUrl={storeUrl} navItems={navItems} activeId={activeId} onNavChange={setActiveId} bottomItems={bottomItems} collapsed={collapsed} onCollapseToggle={() => setCollapsed(c => !c)} theme={theme} isDark={isDark} />
    </Wrapper>;
}`,...(D=(j=v.parameters)==null?void 0:j.docs)==null?void 0:D.source}}};var A,C,E;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  return <Wrapper>
      <Sidebar logo={<LogoIcon />} storeName='Untitled UI' storeUrl='store.untitleui.com' onSwitchStore={() => alert('Switch stores')} navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} isDark={false} />
    </Wrapper>;
}`,...(E=(C=l.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var _,U,L;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  return <Wrapper bg={grey.m900}>
      <Sidebar logo={<LogoIcon />} storeName='Untitled UI' storeUrl='store.untitleui.com' onSwitchStore={() => alert('Switch stores')} navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} isDark />
    </Wrapper>;
}`,...(L=(U=c.parameters)==null?void 0:U.docs)==null?void 0:L.source}}};var w,z,O;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  return <Wrapper>
      <Sidebar logo={<LogoIcon />} navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} collapsed isDark={false} />
    </Wrapper>;
}`,...(O=(z=d.parameters)==null?void 0:z.docs)==null?void 0:O.source}}};var W,H,P;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  return <Wrapper bg={grey.m900}>
      <Sidebar logo={<LogoIcon />} navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} collapsed isDark />
    </Wrapper>;
}`,...(P=(H=p.parameters)==null?void 0:H.docs)==null?void 0:P.source}}};var B,V,R;b.parameters={...b.parameters,docs:{...(B=b.parameters)==null?void 0:B.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  const [collapsed, setCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);
  return <Wrapper bg={isDark ? grey.m900 : grey.m100}>
      <Sidebar logo={<LogoIcon />} storeName='Untitled UI' storeUrl='store.untitleui.com' onSwitchStore={() => alert('Switch stores')} navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} collapsed={collapsed} onCollapseToggle={() => setCollapsed(c => !c)} isDark={isDark} />
      <div style={{
      flex: 1,
      padding: 32
    }}>
        <button onClick={() => setIsDark(prev => !prev)} style={{
        padding: '8px 16px',
        borderRadius: 6,
        border: \`1px solid \${grey.m300}\`,
        background: isDark ? grey.m800 : grey.m50,
        color: isDark ? grey.m100 : grey.m900,
        cursor: 'pointer',
        fontSize: 13
      }}>
          Toggle {isDark ? 'light' : 'dark'} mode
        </button>
        <p style={{
        color: grey.m500,
        fontSize: 13,
        marginTop: 16
      }}>
          Active: <strong style={{
          color: grey.m700
        }}>{active}</strong>
          {' · '}
          State:{' '}
          <strong style={{
          color: grey.m700
        }}>{collapsed ? 'collapsed' : 'expanded'}</strong>
        </p>
      </div>
    </Wrapper>;
}`,...(R=(V=b.parameters)==null?void 0:V.docs)==null?void 0:R.source}}};var $,q,F;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`() => {
  const [active, setActive] = useState('analytics');
  return <Wrapper>
      <Sidebar logo={<LogoIcon />} storeName='Untitled UI' storeUrl='store.untitleui.com' navItems={NAV_ITEMS} activeId={active} onNavChange={setActive} bottomItems={BOTTOM_ITEMS} hoverExpand />
    </Wrapper>;
}`,...(F=(q=m.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var G,J,K;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`({
  isDark
}) => <div style={{
  display: 'flex',
  flexWrap: 'wrap',
  gap: 24,
  padding: 24
}}>
    {THEMES.map(theme => <Sidebar key={theme} aria-label={theme} style={{
    minHeight: 0
  }} storeName={theme} navItems={THEME_ITEMS} activeId='orders' onNavChange={NOOP} theme={theme} isDark={isDark} />)}
  </div>`,...(K=(J=g.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,X,Y;u.parameters={...u.parameters,docs:{...(Q=u.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <Themes isDark />",...(Y=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};const me=["Default","LightExpanded","DarkExpanded","LightCollapsed","DarkCollapsed","Toggleable","HoverExpand","Themes","DarkThemes"],be=Object.freeze(Object.defineProperty({__proto__:null,DarkCollapsed:p,DarkExpanded:c,DarkThemes:u,Default:v,HoverExpand:m,LightCollapsed:d,LightExpanded:l,Themes:g,Toggleable:b,__namedExportsOrder:me,default:de},Symbol.toStringTag,{value:"Module"}));export{c as D,l as L,be as S,g as T,d as a,p as b,u as c,b as d};
