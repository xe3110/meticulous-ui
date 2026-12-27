import{g as n,s as i,b as j,j as e,i as x,e as b,k as f,m as g,c as k,d as $,l as v,n as E,p as A,o as B,q as P,u as q,f as w,a as O}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const c=n.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:o})=>o};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,a=n.div`
  width: 100%;
  max-width: 760px;
`,l=n.div`
  background: ${i};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:o})=>o};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,u=n.div`
  background: ${({$bg:o})=>o};
  border-bottom: 2px solid ${({$border:o})=>o};
  padding: 2.8rem 3.2rem;
`,d=n.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
  background: ${({$bg:o})=>o};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,p=n.code`
  font-size: 1.3rem;
  color: ${j.m400};
  margin-left: 1.2rem;
`,m=n.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${j.m600};
`,y=n.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,r=n.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:o})=>o};
  margin: 0 0 1.2rem;
`,Te=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,L=n.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${j.m50};
  color: ${j.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${j.m100};
`,W=n.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${j.m100};
  vertical-align: top;
`,t=n.code`
  background: ${j.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${j.m800};
`,Ke=n.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:o})=>o};
`,h=({rows:o,outputColor:_e})=>e.jsxs(Te,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(L,{children:"Input"}),e.jsx(L,{children:"Output"}),e.jsx(L,{children:"Notes"})]})}),e.jsx("tbody",{children:o.map(({input:Ue,output:ze,note:H},Fe)=>e.jsxs("tr",{children:[e.jsx(W,{children:e.jsx(t,{children:Ue})}),e.jsx(W,{children:e.jsx(Ke,{$color:_e,children:ze})}),e.jsx(W,{style:{color:j.m400,fontSize:"1.2rem"},children:H!=null?H:""})]},Fe))})]}),s=n.pre`
  background: ${j.fill.m900};
  color: ${j.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,Re=()=>e.jsx(c,{$bg:x.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:x.m500,children:[e.jsxs(u,{$bg:i,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:x.m900,$bg:x.m100,children:"deepClone"}),e.jsx(p,{children:"(obj: any) → any"})]}),e.jsxs(m,{children:["Recursively clones an object, array, or ",e.jsx(t,{children:"Date"}),". Primitives and"," ",e.jsx(t,{children:"null"})," are returned as-is. The result shares no references with the original."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Examples"}),e.jsx(h,{outputColor:x.m700,rows:[{input:"deepClone({ a: 1, b: { c: 2 } })",output:"{ a: 1, b: { c: 2 } }",note:"Deep copy — not the same reference"},{input:"deepClone([1, [2, 3]])",output:"[1, [2, 3]]",note:"Arrays cloned recursively"},{input:"deepClone(new Date('2024-01-01'))",output:"Date(2024-01-01)",note:"Date cloned as new instance"},{input:"deepClone(42)",output:"42",note:"Primitives returned as-is"},{input:"deepClone(null)",output:"null",note:"null returned as-is"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Usage"}),e.jsx(s,{children:`import deepClone from 'meticulous-ui/utils/deepClone';

const original = { user: { name: 'Alice', scores: [1, 2, 3] } };
const copy = deepClone(original);
copy.user.name = 'Bob';  // original.user.name is still 'Alice'`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:x.m700,children:"Source"}),e.jsx(s,{children:`const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, deepClone(v)]));
};`})]})]})]})})}),Me=()=>e.jsx(c,{$bg:b.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:b.m500,children:[e.jsxs(u,{$bg:i,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:b.m900,$bg:b.m100,children:"mergeDeep"}),e.jsx(p,{children:"(target: object, source: object) → object"})]}),e.jsxs(m,{children:["Returns a new object with ",e.jsx(t,{children:"source"})," merged into ",e.jsx(t,{children:"target"}),". Nested plain objects are merged recursively; arrays and other values are replaced. The original objects are not mutated."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:b.m700,children:"Examples"}),e.jsx(h,{outputColor:b.m700,rows:[{input:"mergeDeep({ a: 1 }, { b: 2 })",output:"{ a: 1, b: 2 }",note:"Non-overlapping keys merged"},{input:"mergeDeep({ a: { x: 1 } }, { a: { y: 2 } })",output:"{ a: { x: 1, y: 2 } }",note:"Nested objects deep-merged"},{input:"mergeDeep({ a: 1 }, { a: 9 })",output:"{ a: 9 }",note:"Source wins on conflict"},{input:"mergeDeep({ a: [1, 2] }, { a: [3] })",output:"{ a: [3] }",note:"Arrays replaced, not merged"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:b.m700,children:"Usage"}),e.jsx(s,{children:`import mergeDeep from 'meticulous-ui/utils/mergeDeep';

const defaults = { theme: { color: 'blue', size: 14 }, debug: false };
const overrides = { theme: { color: 'red' } };

mergeDeep(defaults, overrides);
// → { theme: { color: 'red', size: 14 }, debug: false }`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:b.m700,children:"Source"}),e.jsx(s,{children:`const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const mergeDeep = (target, source) => {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    result[key] =
      isPlainObject(target[key]) && isPlainObject(source[key])
        ? mergeDeep(target[key], source[key])
        : source[key];
  }
  return result;
};`})]})]})]})})}),Ge=()=>e.jsx(c,{$bg:f.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:f.m600,children:[e.jsxs(u,{$bg:i,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:f.m900,$bg:f.m100,children:"pick"}),e.jsx(p,{children:"(obj: object, keys: string[]) → object"})]}),e.jsxs(m,{children:["Returns a new object containing only the specified keys. Keys absent from"," ",e.jsx(t,{children:"obj"})," are silently skipped."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:f.m700,children:"Examples"}),e.jsx(h,{outputColor:f.m700,rows:[{input:"pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])",output:"{ a: 1, c: 3 }"},{input:"pick({ x: 'hi', y: 42 }, ['x'])",output:"{ x: 'hi' }"},{input:"pick({ a: 1 }, ['a', 'z'])",output:"{ a: 1 }",note:"Missing keys silently skipped"},{input:"pick({ a: 1, b: 2 }, [])",output:"{}",note:"Empty key list → empty object"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:f.m700,children:"Usage"}),e.jsx(s,{children:`import pick from 'meticulous-ui/utils/pick';

const user = { id: 1, name: 'Alice', password: 'secret', role: 'admin' };
const safeUser = pick(user, ['id', 'name', 'role']);
// → { id: 1, name: 'Alice', role: 'admin' }`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:f.m700,children:"Source"}),e.jsx(s,{children:`const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));`})]})]})]})})}),He=()=>e.jsx(c,{$bg:g.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:g.m500,children:[e.jsxs(u,{$bg:i,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:g.m900,$bg:g.m100,children:"omit"}),e.jsx(p,{children:"(obj: object, keys: string[]) → object"})]}),e.jsxs(m,{children:["Returns a new object with the specified keys removed. Keys absent from ",e.jsx(t,{children:"obj"})," ","are ignored."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:g.m700,children:"Examples"}),e.jsx(h,{outputColor:g.m700,rows:[{input:"omit({ a: 1, b: 2, c: 3 }, ['b'])",output:"{ a: 1, c: 3 }"},{input:"omit({ x: 1, y: 2 }, ['x', 'y'])",output:"{}"},{input:"omit({ a: 1 }, ['z'])",output:"{ a: 1 }",note:"Missing keys ignored"},{input:"omit({ a: 1, b: 2 }, [])",output:"{ a: 1, b: 2 }",note:"Empty key list → full object returned"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:g.m700,children:"Usage"}),e.jsx(s,{children:`import omit from 'meticulous-ui/utils/omit';

const user = { id: 1, name: 'Alice', password: 'secret' };
const safeUser = omit(user, ['password']);
// → { id: 1, name: 'Alice' }`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:g.m700,children:"Source"}),e.jsx(s,{children:`const omit = (obj, keys) => {
  const set = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !set.has(k)));
};`})]})]})]})})}),Le=()=>e.jsx(c,{$bg:k.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:k.m500,children:[e.jsxs(u,{$bg:i,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:k.m900,$bg:k.m100,children:"isEmpty"}),e.jsx(p,{children:"(value: any) → boolean"})]}),e.jsxs(m,{children:["Returns ",e.jsx(t,{children:"true"})," for ",e.jsx(t,{children:"null"}),", ",e.jsx(t,{children:"undefined"}),", empty strings, empty arrays, and empty objects. Numbers and booleans are never considered empty."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:k.m700,children:"Examples"}),e.jsx(h,{outputColor:k.m700,rows:[{input:"isEmpty(null)",output:"true"},{input:"isEmpty(undefined)",output:"true"},{input:"isEmpty('')",output:"true",note:"Empty string"},{input:"isEmpty([])",output:"true",note:"Empty array"},{input:"isEmpty({})",output:"true",note:"Empty object"},{input:"isEmpty('hello')",output:"false"},{input:"isEmpty([1, 2])",output:"false"},{input:"isEmpty({ a: 1 })",output:"false"},{input:"isEmpty(0)",output:"false",note:"Number — never empty"},{input:"isEmpty(false)",output:"false",note:"Boolean — never empty"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:k.m700,children:"Usage"}),e.jsx(s,{children:`import isEmpty from 'meticulous-ui/utils/isEmpty';

function submit(fields) {
  if (isEmpty(fields.name)) throw new Error('Name is required');
}`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:k.m700,children:"Source"}),e.jsx(s,{children:`const isEmpty = (value) => {
  if (value == null) return true;
  if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};`})]})]})]})})}),We=()=>e.jsx(c,{$bg:$.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:$.m500,children:[e.jsxs(u,{$bg:i,$border:$.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:$.m900,$bg:$.m100,children:"isEqual"}),e.jsx(p,{children:"(a: any, b: any) → boolean"})]}),e.jsxs(m,{children:["Performs a deep structural equality check. Handles nested objects, arrays, and"," ",e.jsx(t,{children:"Date"})," instances. Uses strict type comparison — ",e.jsx(t,{children:"1"})," and"," ",e.jsx(t,{children:"'1'"})," are not equal."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:$.m700,children:"Examples"}),e.jsx(h,{outputColor:$.m700,rows:[{input:"isEqual(1, 1)",output:"true"},{input:"isEqual({ a: 1 }, { a: 1 })",output:"true"},{input:"isEqual([1, 2], [1, 2])",output:"true"},{input:"isEqual({ a: { b: 1 } }, { a: { b: 1 } })",output:"true",note:"Deep equality"},{input:"isEqual(new Date('2024'), new Date('2024'))",output:"true",note:"Dates compared by time value"},{input:"isEqual({ a: 1 }, { a: 2 })",output:"false"},{input:"isEqual([1], [1, 2])",output:"false"},{input:"isEqual(1, '1')",output:"false",note:"Strict type check"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:$.m700,children:"Usage"}),e.jsx(s,{children:`import isEqual from 'meticulous-ui/utils/isEqual';

const prev = { filters: { status: 'active', page: 1 } };
const next  = { filters: { status: 'active', page: 1 } };

if (!isEqual(prev, next)) refetch();`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:$.m700,children:"Source"}),e.jsx(s,{children:`const isEqual = (a, b) => {
  if (a === b) return true;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => isEqual(a[k], b[k]));
};`})]})]})]})})}),Je=()=>e.jsx(c,{$bg:v.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:v.m500,children:[e.jsxs(u,{$bg:i,$border:v.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:v.m900,$bg:v.m100,children:"flattenObject"}),e.jsx(p,{children:"(obj: object, prefix?: string) → object"})]}),e.jsx(m,{children:"Collapses a nested object into a single-level object with dot-notation keys. Arrays are treated as leaf values and are not flattened."})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:v.m700,children:"Examples"}),e.jsx(h,{outputColor:v.m700,rows:[{input:"flattenObject({ a: { b: 1 } })",output:"{ 'a.b': 1 }"},{input:"flattenObject({ a: { b: { c: 2 } } })",output:"{ 'a.b.c': 2 }"},{input:"flattenObject({ x: 1, y: { z: 2 } })",output:"{ x: 1, 'y.z': 2 }"},{input:"flattenObject({ tags: ['a', 'b'] })",output:"{ tags: ['a', 'b'] }",note:"Arrays treated as leaf values"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:v.m700,children:"Usage"}),e.jsx(s,{children:`import flattenObject from 'meticulous-ui/utils/flattenObject';

const config = { db: { host: 'localhost', port: 5432 }, debug: true };
flattenObject(config);
// → { 'db.host': 'localhost', 'db.port': 5432, debug: true }`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:v.m700,children:"Source"}),e.jsx(s,{children:`const flattenObject = (obj, prefix = '') =>
  Object.entries(obj).reduce((acc, [key, val]) => {
    const fullKey = prefix ? \`\${prefix}.\${key}\` : key;
    if (val !== null && typeof val === 'object' && !Array.isArray(val)) {
      Object.assign(acc, flattenObject(val, fullKey));
    } else {
      acc[fullKey] = val;
    }
    return acc;
  }, {});`})]})]})]})})}),Qe=()=>e.jsx(c,{$bg:E.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:E.m700,children:[e.jsxs(u,{$bg:i,$border:E.m200,children:[e.jsxs("div",{children:[e.jsx(d,{$color:E.m900,$bg:E.m200,children:"groupBy"}),e.jsx(p,{children:"(array: any[], key: string | Function) → object"})]}),e.jsxs(m,{children:["Groups array items into an object of arrays, keyed by the result of ",e.jsx(t,{children:"key"}),". Accepts a property name string or a function."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:E.m800,children:"Examples"}),e.jsx(h,{outputColor:E.m800,rows:[{input:"groupBy([{r:'a'},{r:'b'},{r:'a'}], 'r')",output:"{ a: [{r:'a'},{r:'a'}], b: [{r:'b'}] }"},{input:"groupBy([1.1, 2.2, 1.5], Math.floor)",output:"{ 1: [1.1, 1.5], 2: [2.2] }",note:"Accepts a function as key"},{input:"groupBy([], 'type')",output:"{}",note:"Empty array → empty object"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:E.m800,children:"Usage"}),e.jsx(s,{children:`import groupBy from 'meticulous-ui/utils/groupBy';

const users = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob',   role: 'user'  },
  { name: 'Carol', role: 'admin' },
];

groupBy(users, 'role');
// → { admin: [Alice, Carol], user: [Bob] }`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:E.m800,children:"Source"}),e.jsx(s,{children:`const groupBy = (array, key) =>
  array.reduce((acc, item) => {
    const group = typeof key === 'function' ? key(item) : item[key];
    (acc[group] ??= []).push(item);
    return acc;
  }, {});`})]})]})]})})}),Ve=()=>e.jsx(c,{$bg:A.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:A.m500,children:[e.jsxs(u,{$bg:i,$border:A.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:A.m900,$bg:A.m100,children:"keyBy"}),e.jsx(p,{children:"(array: any[], key: string | Function) → object"})]}),e.jsx(m,{children:"Converts an array into a lookup object keyed by a property or function result. If multiple items share the same key, the last one wins."})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:A.m700,children:"Examples"}),e.jsx(h,{outputColor:A.m700,rows:[{input:"keyBy([{id:1,n:'A'},{id:2,n:'B'}], 'id')",output:"{ '1': {id:1,n:'A'}, '2': {id:2,n:'B'} }"},{input:"keyBy([{code:'US'},{code:'UK'}], item => item.code.toLowerCase())",output:"{ us: {code:'US'}, uk: {code:'UK'} }",note:"Accepts a function as key"},{input:"keyBy([], 'id')",output:"{}",note:"Empty array → empty object"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:A.m700,children:"Usage"}),e.jsx(s,{children:`import keyBy from 'meticulous-ui/utils/keyBy';

const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
const byId  = keyBy(users, 'id');

byId[1].name;  // → 'Alice'  (O(1) lookup)`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:A.m700,children:"Source"}),e.jsx(s,{children:`const keyBy = (array, key) =>
  array.reduce((acc, item) => {
    acc[typeof key === 'function' ? key(item) : item[key]] = item;
    return acc;
  }, {});`})]})]})]})})}),Xe=()=>e.jsx(c,{$bg:B.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:B.m600,children:[e.jsxs(u,{$bg:i,$border:B.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:B.m900,$bg:B.m100,children:"uniqueBy"}),e.jsx(p,{children:"(array: any[], key: string | Function) → any[]"})]}),e.jsx(m,{children:"Returns a new array with duplicate items removed, based on a property name or function. The first occurrence of each key is kept; later duplicates are dropped."})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:B.m700,children:"Examples"}),e.jsx(h,{outputColor:B.m700,rows:[{input:"uniqueBy([{id:1},{id:2},{id:1}], 'id')",output:"[{id:1},{id:2}]",note:"First occurrence kept"},{input:"uniqueBy([{n:'a',v:1},{n:'a',v:2},{n:'b'}], 'n')",output:"[{n:'a',v:1},{n:'b'}]",note:"Second {n:'a'} dropped"},{input:"uniqueBy([1.1, 1.9, 2.2], Math.floor)",output:"[1.1, 2.2]",note:"Accepts a function as key"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:B.m700,children:"Usage"}),e.jsx(s,{children:`import uniqueBy from 'meticulous-ui/utils/uniqueBy';

const events = [
  { userId: 1, action: 'click' },
  { userId: 2, action: 'click' },
  { userId: 1, action: 'submit' },
];

uniqueBy(events, 'userId');
// → [{ userId: 1, action: 'click' }, { userId: 2, action: 'click' }]`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:B.m700,children:"Source"}),e.jsx(s,{children:`const uniqueBy = (array, key) => {
  const seen = new Set();
  return array.filter((item) => {
    const k = typeof key === 'function' ? key(item) : item[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};`})]})]})]})})}),Ye=()=>e.jsx(c,{$bg:P.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:P.m500,children:[e.jsxs(u,{$bg:i,$border:P.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:P.m900,$bg:P.m100,children:"sortBy"}),e.jsx(p,{children:"(array: any[], key: string | Function) → any[]"})]}),e.jsx(m,{children:"Returns a new array sorted ascending by a property name or function result. The original array is not mutated."})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:P.m700,children:"Examples"}),e.jsx(h,{outputColor:P.m700,rows:[{input:"sortBy([{n:'Bob'},{n:'Alice'},{n:'Carol'}], 'n')",output:"[{n:'Alice'},{n:'Bob'},{n:'Carol'}]"},{input:"sortBy([{age:30},{age:25},{age:35}], 'age')",output:"[{age:25},{age:30},{age:35}]"},{input:"sortBy([3, 1, 2], x => x)",output:"[1, 2, 3]",note:"Works on primitives via function key"},{input:"sortBy([], 'name')",output:"[]",note:"Empty array returned unchanged"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:P.m700,children:"Usage"}),e.jsx(s,{children:`import sortBy from 'meticulous-ui/utils/sortBy';

const products = [
  { name: 'Chair', price: 120 },
  { name: 'Desk',  price: 350 },
  { name: 'Lamp',  price: 45  },
];

sortBy(products, 'price');
// → [Lamp(45), Chair(120), Desk(350)]`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:P.m700,children:"Source"}),e.jsx(s,{children:`const sortBy = (array, key) =>
  [...array].sort((a, b) => {
    const av = typeof key === 'function' ? key(a) : a[key];
    const bv = typeof key === 'function' ? key(b) : b[key];
    return av < bv ? -1 : av > bv ? 1 : 0;
  });`})]})]})]})})}),Ze=()=>e.jsx(c,{$bg:q.m200,children:e.jsx(a,{children:e.jsxs(l,{$accent:q.m600,children:[e.jsxs(u,{$bg:i,$border:q.m200,children:[e.jsxs("div",{children:[e.jsx(d,{$color:q.m900,$bg:q.m200,children:"chunk"}),e.jsx(p,{children:"(array: any[], size: number) → any[][]"})]}),e.jsxs(m,{children:["Splits an array into consecutive chunks of the given ",e.jsx(t,{children:"size"}),". The last chunk may be smaller if the array length is not evenly divisible."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:q.m700,children:"Examples"}),e.jsx(h,{outputColor:q.m700,rows:[{input:"chunk([1, 2, 3, 4, 5], 2)",output:"[[1,2],[3,4],[5]]",note:"Last chunk may be smaller"},{input:"chunk([1, 2, 3, 4], 2)",output:"[[1,2],[3,4]]"},{input:"chunk([1, 2, 3], 1)",output:"[[1],[2],[3]]"},{input:"chunk([1, 2, 3], 3)",output:"[[1,2,3]]",note:"Size ≥ length → single chunk"},{input:"chunk([], 2)",output:"[]",note:"Empty array → empty result"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:q.m700,children:"Usage"}),e.jsx(s,{children:`import chunk from 'meticulous-ui/utils/chunk';

const items = [1, 2, 3, 4, 5, 6, 7];
const pages = chunk(items, 3);
// → [[1,2,3],[4,5,6],[7]]

pages.forEach((page, i) => renderPage(i, page));`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:q.m700,children:"Source"}),e.jsx(s,{children:`const chunk = (array, size) => {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
};`})]})]})]})})}),er=()=>e.jsx(c,{$bg:w.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:w.m700,children:[e.jsxs(u,{$bg:i,$border:w.m200,children:[e.jsxs("div",{children:[e.jsx(d,{$color:w.m900,$bg:w.m200,children:"hasEqualProps"}),e.jsx(p,{children:"(oldProps: object, newProps: object) → boolean"})]}),e.jsxs(m,{children:["Performs a deep equality check between two props objects,"," ",e.jsx("strong",{children:"ignoring function-valued keys"}),". Designed for use as a custom comparator in ",e.jsx(t,{children:"React.memo"})," to prevent re-renders when only callbacks change."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:w.m800,children:"Examples"}),e.jsx(h,{outputColor:w.m800,rows:[{input:"hasEqualProps({ a: 1 }, { a: 1 })",output:"true"},{input:"hasEqualProps({ a: 1 }, { a: 2 })",output:"false"},{input:"hasEqualProps({ a: 1, onClick: fn1 }, { a: 1, onClick: fn2 })",output:"true",note:"Functions are stripped before comparison"},{input:"hasEqualProps({ a: { b: 1 } }, { a: { b: 1 } })",output:"true",note:"Deep object equality"},{input:"hasEqualProps({ a: { b: 1 } }, { a: { b: 2 } })",output:"false"},{input:"hasEqualProps({ a: 1 }, { a: 1, b: 2 })",output:"false",note:"Different key count"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:w.m800,children:"Usage"}),e.jsx(s,{children:`import React from 'react';
import hasEqualProps from 'meticulous-ui/utils/hasEqualProps';

const MyComponent = React.memo(({ label, onClick }) => (
  <button onClick={onClick}>{label}</button>
), hasEqualProps);
// Will NOT re-render when only onClick reference changes.`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:w.m800,children:"Source"}),e.jsx(s,{children:`const omitFunctions = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => typeof v !== 'function'));

const deepEqual = (a, b) => {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => deepEqual(a[k], b[k]));
};

const hasEqualProps = (oldProps, newProps) =>
  deepEqual(omitFunctions(oldProps), omitFunctions(newProps));`})]})]})]})})}),rr=()=>e.jsx(c,{$bg:O.m50,children:e.jsx(a,{children:e.jsxs(l,{$accent:O.m500,children:[e.jsxs(u,{$bg:i,$border:O.m100,children:[e.jsxs("div",{children:[e.jsx(d,{$color:O.m900,$bg:O.m100,children:"isNonEmptyArray"}),e.jsx(p,{children:"(arr: any) → boolean"})]}),e.jsxs(m,{children:["Returns ",e.jsx(t,{children:"true"})," only when the value is an ",e.jsx(t,{children:"Array"})," with at least one element. Safe to call with any type — never throws."]})]}),e.jsxs(y,{children:[e.jsxs("div",{children:[e.jsx(r,{$color:O.m700,children:"Examples"}),e.jsx(h,{outputColor:O.m700,rows:[{input:"isNonEmptyArray([1, 2, 3])",output:"true"},{input:"isNonEmptyArray(['a'])",output:"true"},{input:"isNonEmptyArray([])",output:"false",note:"Empty array"},{input:"isNonEmptyArray(null)",output:"false"},{input:"isNonEmptyArray(undefined)",output:"false"},{input:"isNonEmptyArray('hello')",output:"false",note:"String, not an array"},{input:"isNonEmptyArray(42)",output:"false"},{input:"isNonEmptyArray({})",output:"false",note:"Object, not an array"}]})]}),e.jsxs("div",{children:[e.jsx(r,{$color:O.m700,children:"Usage"}),e.jsx(s,{children:`import isNonEmptyArray from 'meticulous-ui/utils/isNonEmptyArray';

const items = fetchItems();

if (isNonEmptyArray(items)) {
  items.forEach(render);
}`})]}),e.jsxs("div",{children:[e.jsx(r,{$color:O.m700,children:"Source"}),e.jsx(s,{children:"const isNonEmptyArray = (arr) => Array.isArray(arr) && arr.length > 0;"})]})]})]})})}),or={title:"Utilities/Data Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},C=()=>e.jsx(Re,{});C.storyName="deepClone";const N=()=>e.jsx(Me,{});N.storyName="mergeDeep";const S=()=>e.jsx(Ge,{});S.storyName="pick";const D=()=>e.jsx(He,{});D.storyName="omit";const I=()=>e.jsx(Le,{});I.storyName="isEmpty";const _=()=>e.jsx(We,{});_.storyName="isEqual";const U=()=>e.jsx(Je,{});U.storyName="flattenObject";const z=()=>e.jsx(Qe,{});z.storyName="groupBy";const F=()=>e.jsx(Ve,{});F.storyName="keyBy";const T=()=>e.jsx(Xe,{});T.storyName="uniqueBy";const K=()=>e.jsx(Ye,{});K.storyName="sortBy";const R=()=>e.jsx(Ze,{});R.storyName="chunk";const M=()=>e.jsx(er,{});M.storyName="hasEqualProps";const G=()=>e.jsx(rr,{});G.storyName="isNonEmptyArray";C.__docgenInfo={description:"",methods:[],displayName:"DeepClone"};N.__docgenInfo={description:"",methods:[],displayName:"MergeDeep"};S.__docgenInfo={description:"",methods:[],displayName:"Pick"};D.__docgenInfo={description:"",methods:[],displayName:"Omit"};I.__docgenInfo={description:"",methods:[],displayName:"IsEmpty"};_.__docgenInfo={description:"",methods:[],displayName:"IsEqual"};U.__docgenInfo={description:"",methods:[],displayName:"FlattenObject"};z.__docgenInfo={description:"",methods:[],displayName:"GroupBy"};F.__docgenInfo={description:"",methods:[],displayName:"KeyBy"};T.__docgenInfo={description:"",methods:[],displayName:"UniqueBy"};K.__docgenInfo={description:"",methods:[],displayName:"SortBy"};R.__docgenInfo={description:"",methods:[],displayName:"Chunk"};M.__docgenInfo={description:"",methods:[],displayName:"HasEqualProps"};G.__docgenInfo={description:"",methods:[],displayName:"IsNonEmptyArray"};var J,Q,V;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:"() => <DeepClonePage />",...(V=(Q=C.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var X,Y,Z;N.parameters={...N.parameters,docs:{...(X=N.parameters)==null?void 0:X.docs,source:{originalSource:"() => <MergeDeepPage />",...(Z=(Y=N.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,re,se;S.parameters={...S.parameters,docs:{...(ee=S.parameters)==null?void 0:ee.docs,source:{originalSource:"() => <PickPage />",...(se=(re=S.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var te,oe,ne;D.parameters={...D.parameters,docs:{...(te=D.parameters)==null?void 0:te.docs,source:{originalSource:"() => <OmitPage />",...(ne=(oe=D.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};var ie,ce,ae;I.parameters={...I.parameters,docs:{...(ie=I.parameters)==null?void 0:ie.docs,source:{originalSource:"() => <IsEmptyPage />",...(ae=(ce=I.parameters)==null?void 0:ce.docs)==null?void 0:ae.source}}};var le,ue,de;_.parameters={..._.parameters,docs:{...(le=_.parameters)==null?void 0:le.docs,source:{originalSource:"() => <IsEqualPage />",...(de=(ue=_.parameters)==null?void 0:ue.docs)==null?void 0:de.source}}};var pe,me,ye;U.parameters={...U.parameters,docs:{...(pe=U.parameters)==null?void 0:pe.docs,source:{originalSource:"() => <FlattenObjectPage />",...(ye=(me=U.parameters)==null?void 0:me.docs)==null?void 0:ye.source}}};var he,je,xe;z.parameters={...z.parameters,docs:{...(he=z.parameters)==null?void 0:he.docs,source:{originalSource:"() => <GroupByPage />",...(xe=(je=z.parameters)==null?void 0:je.docs)==null?void 0:xe.source}}};var be,fe,ge;F.parameters={...F.parameters,docs:{...(be=F.parameters)==null?void 0:be.docs,source:{originalSource:"() => <KeyByPage />",...(ge=(fe=F.parameters)==null?void 0:fe.docs)==null?void 0:ge.source}}};var ke,$e,ve;T.parameters={...T.parameters,docs:{...(ke=T.parameters)==null?void 0:ke.docs,source:{originalSource:"() => <UniqueByPage />",...(ve=($e=T.parameters)==null?void 0:$e.docs)==null?void 0:ve.source}}};var Ee,Ae,Be;K.parameters={...K.parameters,docs:{...(Ee=K.parameters)==null?void 0:Ee.docs,source:{originalSource:"() => <SortByPage />",...(Be=(Ae=K.parameters)==null?void 0:Ae.docs)==null?void 0:Be.source}}};var Pe,qe,we;R.parameters={...R.parameters,docs:{...(Pe=R.parameters)==null?void 0:Pe.docs,source:{originalSource:"() => <ChunkPage />",...(we=(qe=R.parameters)==null?void 0:qe.docs)==null?void 0:we.source}}};var Oe,Ce,Ne;M.parameters={...M.parameters,docs:{...(Oe=M.parameters)==null?void 0:Oe.docs,source:{originalSource:"() => <HasEqualPropsPage />",...(Ne=(Ce=M.parameters)==null?void 0:Ce.docs)==null?void 0:Ne.source}}};var Se,De,Ie;G.parameters={...G.parameters,docs:{...(Se=G.parameters)==null?void 0:Se.docs,source:{originalSource:"() => <IsNonEmptyArrayPage />",...(Ie=(De=G.parameters)==null?void 0:De.docs)==null?void 0:Ie.source}}};const nr=["DeepClone","MergeDeep","Pick","Omit","IsEmpty","IsEqual","FlattenObject","GroupBy","KeyBy","UniqueBy","SortBy","Chunk","HasEqualProps","IsNonEmptyArray"];export{R as Chunk,C as DeepClone,U as FlattenObject,z as GroupBy,M as HasEqualProps,I as IsEmpty,_ as IsEqual,G as IsNonEmptyArray,F as KeyBy,N as MergeDeep,D as Omit,S as Pick,K as SortBy,T as UniqueBy,nr as __namedExportsOrder,or as default};
