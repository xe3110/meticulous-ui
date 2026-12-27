import{E as D,g as a,A as i,B as l,C as p,D as j,r as O,j as n,F as S}from"./iframe-8L9OTVvQ.js";import{P as o}from"./index-Chjan2kp.js";import{C as A}from"./ChevronDown-DWyiOgmh.js";const T=D`
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
`,P=a.div`
  ${({$scope:e})=>e}
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,R=a.div`
  border: 1.5px solid
    ${({$isOpen:e,$activeBackground:t,$itemBorderColor:c})=>e&&t?"transparent":c||i("border",l.m200)};
  border-radius: 12px;
  overflow: hidden;
  background: ${({$isOpen:e,$activeBackground:t,$itemBackground:c})=>e&&t?t:c};
  transition:
    background 0.22s ease,
    border-color 0.22s ease;
`,E=a.h3`
  margin: 0;
  font: inherit;
`,I=a.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${i("focusRing",p.m700)};
    outline-offset: -2px;
    border-radius: 12px;
  }
`,V=a.div`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border: 1.5px solid
    ${({$iconBackground:e,$borderColor:t})=>e?"transparent":t||i("border",l.m200)};
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({$iconColor:e})=>e};
  background: ${({$iconBackground:e})=>e||"none"};
`,M=a.span`
  flex: 1;
  font-size: 15px;
  font-weight: 600;
  color: ${({$titleColor:e})=>e||i("textPrimary",p.m700)};
  line-height: 1.4;
`,_=a.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  color: ${({$chevronColor:e})=>e||i("textSecondary",l.m600)};
  transform: rotate(${({$isOpen:e})=>e?"180deg":"0deg"});
  transition: transform 0.22s ease;
`,z=a.div`
  padding: 0 20px 18px calc(20px + 40px + 16px);
  font-size: 14px;
  line-height: 1.65;
  color: ${({$bodyColor:e})=>e||i("textSecondary",l.m700)};
  animation: ${T} 0.22s ease both;

  a {
    color: ${({$bodyColor:e})=>e||i("textPrimary",p.m700)};
    text-decoration: underline;
  }
`,F=i("textPrimary",p.m700),x=({items:e=[],allowMultiple:t=!1,activeBackground:c,iconColor:h,iconBackground:y,itemBackground:b=i("surface","#fff"),itemBorderColor:u,titleColor:f,bodyColor:k,isDark:$})=>{const{isDark:v,scope:C}=j($),[B,q]=O.useState(new Set),w=r=>{q(s=>{const d=t?new Set(s):new Set;return s.has(r)?d.delete(r):d.add(r),d})};return n.jsx(S,{value:v,children:n.jsx(P,{$scope:C,children:e.map(r=>{var d,m,g;const s=B.has(r.id);return n.jsxs(R,{$isOpen:s,$activeBackground:c,$itemBackground:b,$itemBorderColor:u,children:[n.jsx(E,{children:n.jsxs(I,{type:"button","aria-expanded":s,"aria-controls":`accordion-body-${r.id}`,id:`accordion-header-${r.id}`,onClick:()=>w(r.id),children:[r.icon&&n.jsx(V,{"aria-hidden":"true",$iconColor:(m=(d=r.iconColor)!=null?d:h)!=null?m:F,$iconBackground:(g=r.iconBackground)!=null?g:y,$borderColor:u,children:r.icon}),n.jsx(M,{$titleColor:f,children:r.title}),n.jsx(_,{"aria-hidden":"true",$isOpen:s,$chevronColor:f,children:n.jsx(A,{size:18})})]})}),n.jsx(z,{id:`accordion-body-${r.id}`,role:"region","aria-labelledby":`accordion-header-${r.id}`,hidden:!s,$bodyColor:k,children:r.content})]},r.id)})})})};x.propTypes={isDark:o.bool,items:o.arrayOf(o.shape({id:o.oneOfType([o.string,o.number]).isRequired,title:o.node.isRequired,content:o.node.isRequired,icon:o.node,iconColor:o.string,iconBackground:o.string})),allowMultiple:o.bool,activeBackground:o.string,iconColor:o.string,iconBackground:o.string,itemBackground:o.string,itemBorderColor:o.string,titleColor:o.string,bodyColor:o.string};x.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{items:{defaultValue:{value:"[]",computed:!1},description:"Array of accordion items",type:{name:"arrayOf",value:{name:"shape",value:{id:{name:"union",value:[{name:"string"},{name:"number"}],description:"Unique identifier for the item",required:!0},title:{name:"node",description:"Question / heading text",required:!0},content:{name:"node",description:"Answer / expanded content (string or JSX)",required:!0},icon:{name:"node",description:"Optional icon node rendered in the icon box",required:!1},iconColor:{name:"string",description:"Color applied to the icon — defaults to the title color",required:!1},iconBackground:{name:"string",description:"Background color of the icon box for this item — overrides accordion-level iconBackground",required:!1}}}},required:!1},allowMultiple:{defaultValue:{value:"false",computed:!1},description:"When true, multiple items can be open simultaneously",type:{name:"bool"},required:!1},itemBackground:{defaultValue:{value:"themeVar('surface', '#fff')",computed:!0},description:"Background color for resting (closed) items. Defaults to white, or the dark surface when `isDark`",type:{name:"string"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},activeBackground:{description:"Background color applied to the expanded item — use a token from the colors palette e.g. blue.m50",type:{name:"string"},required:!1},iconColor:{description:"Default icon color for all items — overridden per-item via item.iconColor. Defaults to the title color",type:{name:"string"},required:!1},iconBackground:{description:"Default icon box background for all items — overridden per-item via item.iconBackground",type:{name:"string"},required:!1},itemBorderColor:{description:"Border color for all items",type:{name:"string"},required:!1},titleColor:{description:"Title and chevron text color",type:{name:"string"},required:!1},bodyColor:{description:"Body content text color",type:{name:"string"},required:!1}}};export{x as A};
