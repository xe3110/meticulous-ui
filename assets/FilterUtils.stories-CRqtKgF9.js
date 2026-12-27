import{g as a,s as g,b as i,j as e,v as o,t as n,x as c,h as l}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const x=a.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:t})=>t};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,y=a.div`
  width: 100%;
  max-width: 760px;
`,f=a.div`
  background: ${g};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:t})=>t};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,j=a.div`
  background: ${({$bg:t})=>t};
  border-bottom: 2px solid ${({$border:t})=>t};
  padding: 2.8rem 3.2rem;
`,b=a.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  background: ${({$bg:t})=>t};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,$=a.code`
  font-size: 1.3rem;
  color: ${i.m400};
  margin-left: 1.2rem;
`,S=a.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${i.m600};
`,v=a.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,s=a.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:t})=>t};
  margin: 0 0 1.2rem;
`,R=a.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,P=a.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${i.m50};
  color: ${i.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${i.m100};
`,B=a.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${i.m100};
  vertical-align: top;
`,r=a.code`
  background: ${i.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${i.m800};
`,W=a.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
`,z=({rows:t,outputColor:L})=>e.jsxs(R,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(P,{children:"Input"}),e.jsx(P,{children:"Output"}),e.jsx(P,{children:"Notes"})]})}),e.jsx("tbody",{children:t.map(({input:O,output:T,note:k},D)=>e.jsxs("tr",{children:[e.jsx(B,{children:e.jsx(r,{children:O})}),e.jsx(B,{children:e.jsx(W,{$color:L,children:T})}),e.jsx(B,{style:{color:i.m400,fontSize:"1.2rem"},children:k!=null?k:""})]},D))})]}),d=a.pre`
  background: ${i.fill.m900};
  color: ${i.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,J=()=>e.jsx(x,{$bg:o.m50,children:e.jsx(y,{children:e.jsxs(f,{$accent:o.m500,children:[e.jsxs(j,{$bg:g,$border:o.m100,children:[e.jsxs("div",{children:[e.jsx(b,{$color:o.m900,$bg:o.m100,children:"fuzzySearch"}),e.jsx($,{children:"(data: any[], query: string) → any[]"})]}),e.jsxs(S,{children:["Filters an array of strings or objects by fuzzy-matching ",e.jsx(r,{children:"query"}),". Each character in ",e.jsx(r,{children:"query"})," must appear in order somewhere in the target string. Case-insensitive. For objects, all string-valued fields are searched."]})]}),e.jsxs(v,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:o.m700,children:"Examples"}),e.jsx(z,{outputColor:o.m700,rows:[{input:"fuzzySearch(['apple', 'apricot', 'banana'], 'ap')",output:"['apple', 'apricot']",note:"'ap' matches in order"},{input:"fuzzySearch(['apple', 'apricot', 'banana'], 'an')",output:"['banana']",note:"'a'…'n' found in 'banana'"},{input:"fuzzySearch([{name:'Alice'},{name:'Bob'}], 'ali')",output:"[{name:'Alice'}]",note:"Searches string fields of objects"},{input:"fuzzySearch(['apple', 'banana'], '')",output:"['apple', 'banana']",note:"Empty query returns all items"},{input:"fuzzySearch(['apple'], 'xyz')",output:"[]",note:"No match → empty array"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:o.m700,children:"Usage"}),e.jsx(d,{children:`import fuzzySearch from 'meticulous-ui/utils/fuzzySearch';

const users = [
  { name: 'Alice Johnson', role: 'admin' },
  { name: 'Bob Smith',     role: 'user'  },
  { name: 'Alan Turing',   role: 'admin' },
];

fuzzySearch(users, 'al');
// → [{ name: 'Alice Johnson', ... }, { name: 'Alan Turing', ... }]`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:o.m700,children:"Source"}),e.jsx(d,{children:`const fuzzySearch = (data, query) => {
  if (!query) return data;
  const q = query.toLowerCase();
  const matches = (str) => {
    let i = 0;
    const s = str.toLowerCase();
    for (const ch of q) {
      i = s.indexOf(ch, i);
      if (i === -1) return false;
      i++;
    }
    return true;
  };
  return data.filter((item) => {
    if (typeof item === 'string') return matches(item);
    return Object.values(item).some((v) => typeof v === 'string' && matches(v));
  });
};`})]})]})]})})}),G=()=>e.jsx(x,{$bg:n.m50,children:e.jsx(y,{children:e.jsxs(f,{$accent:n.m500,children:[e.jsxs(j,{$bg:g,$border:n.m100,children:[e.jsxs("div",{children:[e.jsx(b,{$color:n.m900,$bg:n.m100,children:"filterByKey"}),e.jsx($,{children:"(data: object[], key: string, value: any) → object[]"})]}),e.jsxs(S,{children:["Returns items from ",e.jsx(r,{children:"data"})," where ",e.jsx(r,{children:"item[key] === value"}),". Uses strict equality so types must match."]})]}),e.jsxs(v,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:n.m700,children:"Examples"}),e.jsx(z,{outputColor:n.m700,rows:[{input:"filterByKey([{r:'admin'},{r:'user'},{r:'admin'}], 'r', 'admin')",output:"[{r:'admin'},{r:'admin'}]",note:"Strict equality match"},{input:"filterByKey([{active:true},{active:false}], 'active', true)",output:"[{active:true}]",note:"Works with booleans"},{input:"filterByKey([{id:1},{id:2},{id:1}], 'id', 1)",output:"[{id:1},{id:1}]",note:"Works with numbers"},{input:"filterByKey([{r:'admin'}], 'r', 'guest')",output:"[]",note:"No match → empty array"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:n.m700,children:"Usage"}),e.jsx(d,{children:`import filterByKey from 'meticulous-ui/utils/filterByKey';

const products = [
  { name: 'Chair', category: 'furniture' },
  { name: 'Lamp',  category: 'lighting'  },
  { name: 'Desk',  category: 'furniture' },
];

filterByKey(products, 'category', 'furniture');
// → [{ name: 'Chair', ... }, { name: 'Desk', ... }]`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:n.m700,children:"Source"}),e.jsx(d,{children:`const filterByKey = (data, key, value) =>
  data.filter((item) => item[key] === value);`})]})]})]})})}),H=()=>e.jsx(x,{$bg:c.m50,children:e.jsx(y,{children:e.jsxs(f,{$accent:c.m500,children:[e.jsxs(j,{$bg:g,$border:c.m100,children:[e.jsxs("div",{children:[e.jsx(b,{$color:c.m900,$bg:c.m100,children:"multiSort"}),e.jsxs($,{children:["(data: object[], config: ","{ key, order? }[]",") → object[]"]})]}),e.jsxs(S,{children:["Sorts an array by multiple keys in priority order. Each config entry specifies a"," ",e.jsx(r,{children:"key"})," (string or function) and an optional ",e.jsx(r,{children:"order"})," (",e.jsx(r,{children:"'asc'"})," or ",e.jsx(r,{children:"'desc'"}),", defaulting to ",e.jsx(r,{children:"'asc'"}),"). The original array is not mutated."]})]}),e.jsxs(v,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:c.m700,children:"Examples"}),e.jsx(z,{outputColor:c.m700,rows:[{input:"multiSort([{a:2,b:1},{a:1,b:2},{a:1,b:1}], [{key:'a'},{key:'b'}])",output:"[{a:1,b:1},{a:1,b:2},{a:2,b:1}]",note:"Sort by a asc, then b asc"},{input:"multiSort([{n:'B',age:25},{n:'A',age:25},{n:'A',age:30}], [{key:'age',order:'desc'},{key:'n'}])",output:"[{n:'A',age:30},{n:'A',age:25},{n:'B',age:25}]",note:"age desc, then name asc"},{input:"multiSort([{x:1},{x:2}], [{key:'x',order:'desc'}])",output:"[{x:2},{x:1}]",note:"Single key descending"},{input:"multiSort([], [{key:'name'}])",output:"[]",note:"Empty array returned unchanged"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:c.m700,children:"Usage"}),e.jsx(d,{children:`import multiSort from 'meticulous-ui/utils/multiSort';

const employees = [
  { name: 'Carol', dept: 'Engineering', salary: 90000 },
  { name: 'Alice', dept: 'Engineering', salary: 95000 },
  { name: 'Bob',   dept: 'Design',      salary: 80000 },
];

multiSort(employees, [
  { key: 'dept' },
  { key: 'salary', order: 'desc' },
]);
// → [Bob(Design,80k), Alice(Eng,95k), Carol(Eng,90k)]`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:c.m700,children:"Source"}),e.jsx(d,{children:`const multiSort = (data, config) =>
  [...data].sort((a, b) => {
    for (const { key, order = 'asc' } of config) {
      const av = typeof key === 'function' ? key(a) : a[key];
      const bv = typeof key === 'function' ? key(b) : b[key];
      if (av < bv) return order === 'asc' ? -1 : 1;
      if (av > bv) return order === 'asc' ? 1 : -1;
    }
    return 0;
  });`})]})]})]})})}),Q=()=>e.jsx(x,{$bg:l.m50,children:e.jsx(y,{children:e.jsxs(f,{$accent:l.m500,children:[e.jsxs(j,{$bg:g,$border:l.m100,children:[e.jsxs("div",{children:[e.jsx(b,{$color:l.m900,$bg:l.m100,children:"paginate"}),e.jsxs($,{children:["(data: any[], page: number, limit: number) →"," ","{ data, total, page, limit, totalPages }"]})]}),e.jsxs(S,{children:["Slices ",e.jsx(r,{children:"data"})," for the given 1-indexed ",e.jsx(r,{children:"page"})," and"," ",e.jsx(r,{children:"limit"}),". Returns the page slice alongside pagination metadata:"," ",e.jsx(r,{children:"total"}),", ",e.jsx(r,{children:"totalPages"}),", ",e.jsx(r,{children:"page"}),", and ",e.jsx(r,{children:"limit"}),"."]})]}),e.jsxs(v,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:l.m700,children:"Examples"}),e.jsx(z,{outputColor:l.m700,rows:[{input:"paginate([1,2,3,4,5], 1, 2)",output:"{ data:[1,2], total:5, page:1, limit:2, totalPages:3 }",note:"First page"},{input:"paginate([1,2,3,4,5], 2, 2)",output:"{ data:[3,4], total:5, page:2, limit:2, totalPages:3 }",note:"Second page"},{input:"paginate([1,2,3,4,5], 3, 2)",output:"{ data:[5], total:5, page:3, limit:2, totalPages:3 }",note:"Last page may be smaller"},{input:"paginate([], 1, 10)",output:"{ data:[], total:0, page:1, limit:10, totalPages:0 }",note:"Empty array"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:l.m700,children:"Usage"}),e.jsx(d,{children:`import paginate from 'meticulous-ui/utils/paginate';

const allItems = fetchAllProducts(); // 250 items

const { data, total, totalPages } = paginate(allItems, 3, 20);
// data      → items 41–60
// total     → 250
// totalPages → 13`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:l.m700,children:"Source"}),e.jsx(d,{children:`const paginate = (data, page, limit) => {
  const total = data.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  return {
    data: data.slice(start, start + limit),
    total,
    page,
    limit,
    totalPages,
  };
};`})]})]})]})})}),Y={title:"Utilities/Filter Utils",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},m=()=>e.jsx(J,{});m.storyName="fuzzySearch";const u=()=>e.jsx(G,{});u.storyName="filterByKey";const p=()=>e.jsx(H,{});p.storyName="multiSort";const h=()=>e.jsx(Q,{});h.storyName="paginate";m.__docgenInfo={description:"",methods:[],displayName:"FuzzySearch"};u.__docgenInfo={description:"",methods:[],displayName:"FilterByKey"};p.__docgenInfo={description:"",methods:[],displayName:"MultiSort"};h.__docgenInfo={description:"",methods:[],displayName:"Paginate"};var w,C,E;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:"() => <FuzzySearchPage />",...(E=(C=m.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var F,K,A;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:"() => <FilterByKeyPage />",...(A=(K=u.parameters)==null?void 0:K.docs)==null?void 0:A.source}}};var N,q,_;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:"() => <MultiSortPage />",...(_=(q=p.parameters)==null?void 0:q.docs)==null?void 0:_.source}}};var M,U,I;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:"() => <PaginatePage />",...(I=(U=h.parameters)==null?void 0:U.docs)==null?void 0:I.source}}};const Z=["FuzzySearch","FilterByKey","MultiSort","Paginate"];export{u as FilterByKey,m as FuzzySearch,p as MultiSort,h as Paginate,Z as __namedExportsOrder,Y as default};
