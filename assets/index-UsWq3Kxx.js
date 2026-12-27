import{a1 as l,g as u,a2 as i,a3 as M,a4 as $,I as k,j as t,D as X,r as D,F as J}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";import{u as Q}from"./useControlledState-Z9cU-m4-.js";import{C as Y}from"./ChevronDown-DWyiOgmh.js";import{C as Z,S as ee}from"./SortVertical-B83oDgbD.js";import"./index-BF5Ucw2C.js";import{S as re}from"./Shimmer-i77cJvTf.js";const x=e=>e==null||e==="",te=(e,n)=>typeof e=="string"&&typeof n=="string"?e.localeCompare(n,void 0,{numeric:!0,sensitivity:"base"}):e<n?-1:e>n?1:0,oe=(e,n,f)=>{var g;const p=(g=n.sortValue)!=null?g:(m=>m[n.key]),v=f==="desc"?-1:1;return[...e].sort((m,b)=>{const c=p(m),h=p(b);return x(c)||x(h)?Number(x(c))-Number(x(h)):v*te(c,h)})},T={small:`${l.sm} ${l.md}`,medium:`${l.md} ${l.lg}`,large:`${l.lg} ${l.xl}`},ae={asc:"ascending",desc:"descending"},ne={asc:"desc",desc:null},ie=u.div`
  ${({$scope:e})=>e}
  width: 100%;
  max-height: ${({$maxHeight:e})=>e};
  overflow: auto;
  box-sizing: border-box;
  border: 1px solid ${i.border};
  border-radius: ${M.lg};
  background: ${i.surface};

  &:focus-visible {
    outline: 2px solid ${i.focusRing};
    outline-offset: 2px;
  }
`,se=u.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: ${$.fontSize.sm};
  line-height: ${$.lineHeight.normal};
  color: ${i.textPrimary};
`,le=u.caption`
  padding: ${l.md} ${l.lg};
  text-align: left;
  font-weight: ${$.fontWeight.semibold};
`,N=k`
  padding: ${({$size:e})=>{var n;return(n=T[e])!=null?n:T.medium}};
  text-align: ${({$align:e})=>e||"left"};
`,de=u.th`
  ${N}
  width: ${({$width:e})=>e};
  background: ${i.surfaceMuted};
  border-bottom: 1px solid ${i.border};
  color: ${i.textSecondary};
  font-weight: ${$.fontWeight.semibold};
  white-space: nowrap;

  ${({$isSticky:e})=>e&&k`
      position: sticky;
      top: 0;
      z-index: 1;
    `}
`,ue=u.button`
  display: inline-flex;
  align-items: center;
  gap: ${l.xs};
  padding: 0;
  border: none;
  border-radius: ${M.sm};
  background: none;
  font: inherit;
  color: ${({$isSorted:e})=>e?i.textPrimary:"inherit"};
  cursor: pointer;

  &:hover {
    color: ${i.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${i.focusRing};
    outline-offset: 2px;
  }
`,I=u.tr`
  ${({$isStriped:e})=>e&&k`
      &:nth-child(even) {
        background: ${i.surfaceMuted};
      }
    `}

  &:not(:last-child) > td {
    border-bottom: 1px solid ${i.border};
  }
`,z=u.td`
  ${N}
`,ce=u.td`
  padding: ${l["3xl"]} ${l.lg};
  text-align: center;
  color: ${i.textSecondary};
`,pe=({direction:e})=>e==="asc"?t.jsx(Z,{size:16,"aria-hidden":"true"}):e==="desc"?t.jsx(Y,{size:16,"aria-hidden":"true"}):t.jsx(ee,{size:16,"aria-hidden":"true"}),P=({columns:e=[],data:n=[],rowKey:f="id",caption:p,sort:v,defaultSort:g=null,onSortChange:m,isManualSort:b=!1,size:c="medium",isStriped:h=!1,isLoading:C=!1,loadingRows:A=5,emptyMessage:E="No data",maxHeight:w,isDark:_,"aria-label":S,...B})=>{const{isDark:H,scope:F}=X(_),R=D.useId(),[s,L]=Q(v,g,m),V=D.useMemo(()=>{const o=s&&e.find(({key:a})=>a===s.key);return!o||b?n:oe(n,o,s.direction)},[n,e,s,b]),W=(o,a)=>{var d;return(d=typeof f=="function"?f(o,a):o[f])!=null?d:a},G=o=>{const a=(s==null?void 0:s.key)===o?ne[s.direction]:"asc";L(a?{key:o,direction:a}:null)},K=()=>C?Array.from({length:A},(o,a)=>t.jsx(I,{"aria-hidden":"true",children:e.map(({key:d})=>t.jsx(z,{$size:c,children:t.jsx(re,{height:"1.6rem",role:"presentation",label:null})},d))},a)):V.length?V.map((o,a)=>t.jsx(I,{$isStriped:h,children:e.map(({key:d,render:y,align:q})=>t.jsx(z,{$size:c,$align:q,children:y?y(o[d],o,a):o[d]},d))},W(o,a))):t.jsx("tr",{children:t.jsx(ce,{colSpan:e.length||1,children:E})}),U=w&&{role:"region",tabIndex:0,"aria-label":S,"aria-labelledby":!S&&p?R:void 0};return t.jsx(J,{value:H,children:t.jsx(ie,{...B,...U,$maxHeight:w,$scope:F,children:t.jsxs(se,{"aria-label":S,"aria-busy":C||void 0,children:[p&&t.jsx(le,{id:R,children:p}),t.jsx("thead",{children:t.jsx("tr",{children:e.map(({key:o,header:a,align:d,width:y,isSortable:q})=>{const j=(s==null?void 0:s.key)===o?s.direction:void 0;return t.jsx(de,{scope:"col","aria-sort":ae[j],$size:c,$align:d,$width:y,$isSticky:!!w,children:q?t.jsxs(ue,{type:"button",onClick:()=>G(o),$isSorted:!!j,children:[a,t.jsx(pe,{direction:j})]}):a},o)})})}),t.jsx("tbody",{children:K()})]})})})},O=r.shape({key:r.string.isRequired,direction:r.oneOf(["asc","desc"]).isRequired});P.propTypes={isDark:r.bool,columns:r.arrayOf(r.shape({key:r.string.isRequired,header:r.node,render:r.func,align:r.oneOf(["left","center","right"]),width:r.string,isSortable:r.bool,sortValue:r.func})),data:r.arrayOf(r.object),rowKey:r.oneOfType([r.string,r.func]),caption:r.node,sort:O,defaultSort:O,onSortChange:r.func,isManualSort:r.bool,size:r.oneOf(["small","medium","large"]),isStriped:r.bool,isLoading:r.bool,loadingRows:r.number,emptyMessage:r.node,maxHeight:r.string,"aria-label":r.string};P.__docgenInfo={description:"",methods:[],displayName:"Table",props:{columns:{defaultValue:{value:"[]",computed:!1},description:"Column definitions",type:{name:"arrayOf",value:{name:"shape",value:{key:{name:"string",description:"Row property shown in the column; also identifies the column when sorting",required:!0},header:{name:"node",description:"Header cell content",required:!1},render:{name:"func",description:"Custom cell renderer: `(value, row, rowIndex) => node`",required:!1},align:{name:"enum",value:[{value:"'left'",computed:!1},{value:"'center'",computed:!1},{value:"'right'",computed:!1}],description:"Text alignment. Defaults to `'left'`",required:!1},width:{name:"string",description:"CSS width of the column",required:!1},isSortable:{name:"bool",description:"Adds a sort button to the header",required:!1},sortValue:{name:"func",description:"Returns the value to sort a row by. Defaults to `row[key]`",required:!1}}}},required:!1},data:{defaultValue:{value:"[]",computed:!1},description:"Row objects",type:{name:"arrayOf",value:{name:"object"}},required:!1},rowKey:{defaultValue:{value:"'id'",computed:!1},description:"Row property, or `(row, index) => key`, that uniquely identifies a row. Defaults to `'id'`",type:{name:"union",value:[{name:"string"},{name:"func"}]},required:!1},defaultSort:{defaultValue:{value:"null",computed:!1},description:"Initial sort when uncontrolled",type:{name:"shape",value:{key:{name:"string",required:!0},direction:{name:"enum",value:[{value:"'asc'",computed:!1},{value:"'desc'",computed:!1}],required:!0}}},required:!1},isManualSort:{defaultValue:{value:"false",computed:!1},description:"Leaves row order to the caller, for server-side sorting",type:{name:"bool"},required:!1},size:{defaultValue:{value:"'medium'",computed:!1},description:"Cell density. Defaults to `'medium'`",type:{name:"enum",value:[{value:"'small'",computed:!1},{value:"'medium'",computed:!1},{value:"'large'",computed:!1}]},required:!1},isStriped:{defaultValue:{value:"false",computed:!1},description:"Tints alternate rows",type:{name:"bool"},required:!1},isLoading:{defaultValue:{value:"false",computed:!1},description:"Replaces rows with placeholders",type:{name:"bool"},required:!1},loadingRows:{defaultValue:{value:"5",computed:!1},description:"Number of placeholder rows while loading. Defaults to `5`",type:{name:"number"},required:!1},emptyMessage:{defaultValue:{value:"'No data'",computed:!1},description:"Shown when there are no rows",type:{name:"node"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},caption:{description:"Visible table title, also used as its accessible name",type:{name:"node"},required:!1},sort:{description:"Current sort when controlled. Pass `null` for unsorted",type:{name:"shape",value:{key:{name:"string",required:!0},direction:{name:"enum",value:[{value:"'asc'",computed:!1},{value:"'desc'",computed:!1}],required:!0}}},required:!1},onSortChange:{description:"Called with `{ key, direction }`, or `null` when sorting is cleared",type:{name:"func"},required:!1},maxHeight:{description:"Maximum CSS height. The body scrolls under a fixed header when set",type:{name:"string"},required:!1},"aria-label":{description:"Accessible name when there is no caption",type:{name:"string"},required:!1}}};export{P as T};
