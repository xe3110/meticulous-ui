import{j as i,a2 as u}from"./iframe-8L9OTVvQ.js";import{T as n}from"./index-UsWq3Kxx.js";import{i as j,d as M}from"./themes-CWwJna3A.js";const m=[{key:"invoice",header:"Invoice",isSortable:!0},{key:"customer",header:"Customer",isSortable:!0},{key:"status",header:"Status",render:e=>i.jsx("span",{style:{color:e==="Paid"?u.success:u.danger},children:e})},{key:"amount",header:"Amount",align:"right",isSortable:!0,render:e=>e==null?"—":`$${e.toFixed(2)}`}],d=[{id:1,invoice:"INV-2",customer:"Northwind",status:"Paid",amount:250},{id:2,invoice:"INV-10",customer:"Acme",status:"Overdue",amount:1200.5},{id:3,invoice:"INV-1",customer:"Globex",status:"Paid",amount:null},{id:4,invoice:"INV-3",customer:"Initech",status:"Paid",amount:90}],C=Array.from({length:30},(e,l)=>({...d[l%d.length],id:l,invoice:`INV-${l+1}`})),E={title:"Organisms/Table",component:n,parameters:{docs:{description:{component:"Displays rows of data with optional sorting, loading and empty states."},source:{language:"jsx",code:`
import Table from 'meticulous-ui/components/Table';

const columns = [
  { key: 'customer', header: 'Customer', isSortable: true },
  { key: 'amount', header: 'Amount', align: 'right', render: (value) => \`$\${value}\` },
];

const App = () => <Table caption='Invoices' columns={columns} data={invoices} />;
        `}}},argTypes:{isDark:j}},a=e=>i.jsx(n,{...e,caption:"Invoices",columns:m,data:d});a.args={size:"medium",isStriped:!1,isLoading:!1};const o=()=>i.jsx(n,{caption:"Invoices",columns:m,data:d,defaultSort:{key:"amount",direction:"desc"}}),s=()=>i.jsx(n,{caption:"Invoices",columns:m,data:C,maxHeight:"30rem",isStriped:!0}),t=()=>i.jsx(n,{"aria-label":"Invoices",columns:m,isLoading:!0}),r=()=>i.jsx(n,{"aria-label":"Invoices",columns:m,emptyMessage:"No invoices yet"}),c=M(a,`
import Table from 'meticulous-ui/components/Table';

const App = () => (
  <Table isDark caption='Invoices' columns={columns} data={invoices} />
);
`);a.__docgenInfo={description:"",methods:[],displayName:"Default"};o.__docgenInfo={description:"",methods:[],displayName:"DefaultSort"};s.__docgenInfo={description:"",methods:[],displayName:"StickyHeader"};t.__docgenInfo={description:"",methods:[],displayName:"Loading"};r.__docgenInfo={description:"",methods:[],displayName:"Empty"};var p,g,S;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:"args => <Table {...args} caption='Invoices' columns={COLUMNS} data={DATA} />",...(S=(g=a.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var y,b,f;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`() => <Table caption='Invoices' columns={COLUMNS} data={DATA} defaultSort={{
  key: 'amount',
  direction: 'desc'
}} />`,...(f=(b=o.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var v,T,I;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:"() => <Table caption='Invoices' columns={COLUMNS} data={MANY_ROWS} maxHeight='30rem' isStriped />",...(I=(T=s.parameters)==null?void 0:T.docs)==null?void 0:I.source}}};var h,N,_;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:"() => <Table aria-label='Invoices' columns={COLUMNS} isLoading />",...(_=(N=t.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var k,D,A;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:"() => <Table aria-label='Invoices' columns={COLUMNS} emptyMessage='No invoices yet' />",...(A=(D=r.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var x,L,O;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`darkStory(Default, \`
import Table from 'meticulous-ui/components/Table';

const App = () => (
  <Table isDark caption='Invoices' columns={columns} data={invoices} />
);
\`)`,...(O=(L=c.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};const U=["Default","DefaultSort","StickyHeader","Loading","Empty","Dark"],$=Object.freeze(Object.defineProperty({__proto__:null,Dark:c,Default:a,DefaultSort:o,Empty:r,Loading:t,StickyHeader:s,__namedExportsOrder:U,default:E},Symbol.toStringTag,{value:"Module"}));export{a as D,r as E,t as L,s as S,$ as T,o as a,c as b};
