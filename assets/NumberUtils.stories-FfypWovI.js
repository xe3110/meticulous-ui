import{g as t,s as x,b as u,j as e,w as Ce,r as v,h as s,x as a,c as h,a as j,t as g,z as b,o as m,i as f,y as $}from"./iframe-8L9OTVvQ.js";import"./formatCompactNumber-BVDwlbBx.js";import"./preload-helper-Dp1pzeXC.js";const Ne=(r,i)=>Math.random()*(i-r+1)+r,we=(r,i)=>Math.floor(Ne(r,i));const Ie=(r,i)=>Math.random()*(i-r)+r;const y=t.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,N=t.div`
  width: 100%;
  max-width: 760px;
`,C=t.div`
  background: ${x};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,w=t.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,I=t.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,R=t.code`
  font-size: 1.3rem;
  color: ${u.m400};
  margin-left: 1.2rem;
`,S=t.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${u.m600};
`,F=t.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,n=t.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,Re=t.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,W=t.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${u.m50};
  color: ${u.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${u.m100};
`,A=t.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${u.m100};
  vertical-align: top;
`,o=t.code`
  background: ${u.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${u.m800};
`,Se=t.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
`,M=({rows:r,outputColor:i})=>e.jsxs(Re,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(W,{children:"Input"}),e.jsx(W,{children:"Output"}),e.jsx(W,{children:"Notes"})]})}),e.jsx("tbody",{children:r.map(({input:p,output:P,note:l},U)=>e.jsxs("tr",{children:[e.jsx(A,{children:e.jsx(o,{children:p})}),e.jsx(A,{children:e.jsx(Se,{$color:i,children:P})}),e.jsx(A,{style:{color:u.m400,fontSize:"1.2rem"},children:l!=null?l:""})]},U))})]}),c=t.pre`
  background: ${u.fill.m900};
  color: ${u.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,H=t.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
`,O=t.label`
  font-size: 1.35rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
`,G=t.input`
  width: 6.4rem;
  font-size: 1.3rem;
  padding: 0.5rem 0.7rem;
  border: 2px solid ${({$border:r})=>r};
  border-radius: 6px;
  outline: none;
  &:focus {
    border-color: ${({$focus:r})=>r};
  }
`,Z=t.button`
  padding: 0.7rem 2.2rem;
  background: ${({$bg:r})=>r};
  color: ${Ce};
  border: none;
  border-radius: 7px;
  font-size: 1.35rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
  &:hover {
    background: ${({$hover:r})=>r};
  }
`,q=t.span`
  font-size: 1.55rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  border-radius: 7px;
  padding: 0.45rem 1.4rem;
  font-family: monospace;
`,Fe=()=>{const[r,i]=v.useState(null),[p,P]=v.useState(1),[l,U]=v.useState(10),K=()=>i(Ne(Number(p),Number(l)).toFixed(4));return e.jsx(y,{$bg:s.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:s.m500,children:[e.jsxs(w,{$bg:x,$border:s.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:s.m900,$bg:s.m100,children:"randomValue"}),e.jsx(R,{children:"(min: number, max: number) → number"})]}),e.jsxs(S,{children:["Returns a pseudo-random ",e.jsx("strong",{children:"floating-point"})," number in the range"," ",e.jsx(o,{children:"[min, max + 1)"}),"."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:s.m700,children:"Examples"}),e.jsx(M,{outputColor:s.m700,rows:[{input:"randomValue(1, 5)",output:"≈ 3.7142",note:"Range [1, 6)"},{input:"randomValue(0, 1)",output:"≈ 0.8213",note:"Range [0, 2)"},{input:"randomValue(100, 200)",output:"≈ 157.43",note:"Range [100, 201)"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:s.m700,children:"Live Demo"}),e.jsxs(H,{children:[e.jsxs(O,{children:["min",e.jsx(G,{type:"number",value:p,onChange:d=>P(d.target.value),$border:s.m200,$focus:s.m500})]}),e.jsxs(O,{children:["max",e.jsx(G,{type:"number",value:l,onChange:d=>U(d.target.value),$border:s.m200,$focus:s.m500})]}),e.jsx(Z,{$bg:s.fill.m500,$hover:s.m700,onClick:K,children:"Run"}),r!==null&&e.jsx(q,{$color:s.m800,$bg:s.m50,children:r})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:s.m700,children:"Usage"}),e.jsx(c,{children:`import randomValue from 'meticulous-ui/utils/randomValue';

const opacity = randomValue(0.2, 0.8);  // random float in [0.2, 1.8)`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:s.m700,children:"Source"}),e.jsx(c,{children:"const randomValue = (min, max) => Math.random() * (max - min + 1) + min;"})]})]})]})})})},Me=()=>{const[r,i]=v.useState(null),[p,P]=v.useState(1),[l,U]=v.useState(10),K=()=>i(we(Number(p),Number(l)));return e.jsx(y,{$bg:a.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:a.m500,children:[e.jsxs(w,{$bg:x,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:a.m900,$bg:a.m100,children:"randomInt"}),e.jsx(R,{children:"(min: number, max: number) → number"})]}),e.jsxs(S,{children:["Returns a pseudo-random ",e.jsx("strong",{children:"integer"})," in the range"," ",e.jsx(o,{children:"[min, floor(max + 1))"}),". Built on top of ",e.jsx(o,{children:"randomValue"}),"."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:a.m700,children:"Examples"}),e.jsx(M,{outputColor:a.m700,rows:[{input:"randomInt(1, 6)",output:"4",note:"One of 1–7 (floor of randomValue range)"},{input:"randomInt(0, 9)",output:"7",note:"Useful for 0-indexed arrays of length 10"},{input:"randomInt(5, 5)",output:"5",note:"min === max"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:a.m700,children:"Live Demo"}),e.jsxs(H,{children:[e.jsxs(O,{children:["min",e.jsx(G,{type:"number",value:p,onChange:d=>P(d.target.value),$border:a.m200,$focus:a.m500})]}),e.jsxs(O,{children:["max",e.jsx(G,{type:"number",value:l,onChange:d=>U(d.target.value),$border:a.m200,$focus:a.m500})]}),e.jsx(Z,{$bg:a.fill.m500,$hover:a.m700,onClick:K,children:"Run"}),r!==null&&e.jsx(q,{$color:a.m800,$bg:a.m50,children:r})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:a.m700,children:"Usage"}),e.jsx(c,{children:`import randomInt from 'meticulous-ui/utils/randomInt';

const index = randomInt(0, items.length - 1);  // random index into array`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:a.m700,children:"Source"}),e.jsx(c,{children:`import randomValue from './randomValue';

const randomInt = (min, max) => Math.floor(randomValue(min, max));`})]})]})]})})})},Pe=()=>e.jsx(y,{$bg:h.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:h.m500,children:[e.jsxs(w,{$bg:x,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:h.m900,$bg:h.m100,children:"formatNumber"}),e.jsx(R,{children:"(num: number, locale?: string) → string"})]}),e.jsxs(S,{children:["Formats a number with locale-appropriate digit grouping using"," ",e.jsx(o,{children:"Intl.NumberFormat"}),". Defaults to ",e.jsx(o,{children:"en-US"}),". Useful for displaying large numbers with the correct thousands separator and decimal style for a region."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Examples"}),e.jsx(M,{outputColor:h.m700,rows:[{input:"formatNumber(1234567.89)",output:"'1,234,567.89'",note:"en-US — comma thousands, dot decimal"},{input:"formatNumber(1234567.89, 'en-IN')",output:"'12,34,567.89'",note:"en-IN — Indian lakh grouping"},{input:"formatNumber(1000)",output:"'1,000'"},{input:"formatNumber(42)",output:"'42'",note:"Small number — no grouping"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Usage"}),e.jsx(c,{children:`import formatNumber from 'meticulous-ui/utils/formatNumber';

formatNumber(1000000);           // → '1,000,000'
formatNumber(1000000, 'en-IN');  // → '10,00,000'`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:h.m700,children:"Source"}),e.jsx(c,{children:`const formatNumber = (num, locale = 'en-US') => {
  if (typeof num !== 'number') return num;
  return new Intl.NumberFormat(locale).format(num);
};`})]})]})]})})}),Ue=()=>e.jsx(y,{$bg:j.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:j.m500,children:[e.jsxs(w,{$bg:x,$border:j.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:j.m900,$bg:j.m100,children:"formatCurrency"}),e.jsx(R,{children:"(num: number, currency?: string, locale?: string) → string"})]}),e.jsxs(S,{children:["Formats a number as a localized currency string using ",e.jsx(o,{children:"Intl.NumberFormat"}),". Defaults to USD / en-US."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Examples"}),e.jsx(M,{outputColor:j.m700,rows:[{input:"formatCurrency(1234.5)",output:"'$1,234.50'"},{input:"formatCurrency(0)",output:"'$0.00'"},{input:"formatCurrency(-99.9)",output:"'-$99.90'",note:"Negative value"},{input:"formatCurrency(1000, 'EUR', 'de-DE')",output:"'1.000,00 €'",note:"German locale"},{input:"formatCurrency(1000, 'INR', 'en-IN')",output:"'₹1,000.00'",note:"Indian locale"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Usage"}),e.jsx(c,{children:`import formatCurrency from 'meticulous-ui/utils/formatCurrency';

formatCurrency(price);          // → '$12.99'
formatCurrency(price, 'GBP');   // → '£12.99'`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:j.m700,children:"Source"}),e.jsx(c,{children:`const formatCurrency = (num, currency = 'USD', locale = 'en-US') => {
  if (typeof num !== 'number') return num;
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(num);
};`})]})]})]})})}),Be=()=>e.jsx(y,{$bg:g.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:g.m500,children:[e.jsxs(w,{$bg:x,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:g.m900,$bg:g.m100,children:"formatCompactNumber"}),e.jsx(R,{children:"(num: number, locale?: string) → string"})]}),e.jsxs(S,{children:["Formats large numbers in short compact notation (",e.jsx(o,{children:"K"}),", ",e.jsx(o,{children:"M"}),","," ",e.jsx(o,{children:"B"}),") using ",e.jsx(o,{children:"Intl.NumberFormat"})," compact display."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Examples"}),e.jsx(M,{outputColor:g.m700,rows:[{input:"formatCompactNumber(1000)",output:"'1K'"},{input:"formatCompactNumber(1500000)",output:"'1.5M'"},{input:"formatCompactNumber(2300000000)",output:"'2.3B'"},{input:"formatCompactNumber(1500000, 'en-In')",output:"'15L'"},{input:"formatCompactNumber(2300000000, 'en-In')",output:"'230Cr'"},{input:"formatCompactNumber(42)",output:"'42'",note:"Small number — unchanged"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Usage"}),e.jsx(c,{children:`import formatCompactNumber from 'meticulous-ui/utils/formatCompactNumber';

formatCompactNumber(followerCount);  // → '12.4K'`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:g.m700,children:"Source"}),e.jsx(c,{children:`const formatCompactNumber = (num, locale = 'en-US') => {
  if (typeof num !== 'number') return num;
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(num);
};`})]})]})]})})}),Te=()=>e.jsx(y,{$bg:b.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:b.m500,children:[e.jsxs(w,{$bg:x,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:b.m900,$bg:b.m100,children:"roundTo"}),e.jsx(R,{children:"(num: number, decimals?: number) → number"})]}),e.jsxs(S,{children:["Rounds a number to a given number of decimal places. Defaults to ",e.jsx(o,{children:"0"})," (integer rounding). Returns the same type as the input — a number, not a formatted string."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Examples"}),e.jsx(M,{outputColor:b.m700,rows:[{input:"roundTo(3.14159, 2)",output:"3.14"},{input:"roundTo(1.005, 2)",output:"1.01",note:"Rounds up correctly"},{input:"roundTo(42.7)",output:"43",note:"Default 0 decimals"},{input:"roundTo(1234.5678, 1)",output:"1234.6"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Usage"}),e.jsx(c,{children:`import roundTo from 'meticulous-ui/utils/roundTo';

const price = roundTo(rawPrice, 2);   // → 9.99
const score = roundTo(98.456, 1);     // → 98.5`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:b.m700,children:"Source"}),e.jsx(c,{children:`const roundTo = (num, decimals = 0) => {
  if (typeof num !== 'number') return num;
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
};`})]})]})]})})}),Ve=()=>{const[r,i]=v.useState(null),[p,P]=v.useState(1),[l,U]=v.useState(10),K=()=>i(Ie(Number(p),Number(l)).toFixed(4));return e.jsx(y,{$bg:m.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:m.m600,children:[e.jsxs(w,{$bg:x,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:m.m900,$bg:m.m100,children:"randomBetween"}),e.jsx(R,{children:"(min: number, max: number) → number"})]}),e.jsxs(S,{children:["Returns a pseudo-random ",e.jsx("strong",{children:"float"})," in the strictly bounded range"," ",e.jsx(o,{children:"[min, max]"}),". Unlike ",e.jsx(o,{children:"randomValue"}),", the upper bound is"," ",e.jsx(o,{children:"max"}),", not ",e.jsx(o,{children:"max + 1"}),"."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Examples"}),e.jsx(M,{outputColor:m.m700,rows:[{input:"randomBetween(0, 1)",output:"≈ 0.6231",note:"Range [0, 1]"},{input:"randomBetween(10, 20)",output:"≈ 14.87",note:"Range [10, 20]"},{input:"randomBetween(-5, 5)",output:"≈ -1.34",note:"Negative min"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Live Demo"}),e.jsxs(H,{children:[e.jsxs(O,{children:["min",e.jsx(G,{type:"number",value:p,onChange:d=>P(d.target.value),$border:m.m200,$focus:m.m500})]}),e.jsxs(O,{children:["max",e.jsx(G,{type:"number",value:l,onChange:d=>U(d.target.value),$border:m.m200,$focus:m.m500})]}),e.jsx(Z,{$bg:m.fill.m500,$hover:m.m700,onClick:K,children:"Run"}),r!==null&&e.jsx(q,{$color:m.m800,$bg:m.m50,children:r})]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Usage"}),e.jsx(c,{children:`import randomBetween from 'meticulous-ui/utils/randomBetween';

const opacity = randomBetween(0.2, 0.9);  // float in [0.2, 0.9]`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:m.m700,children:"Source"}),e.jsx(c,{children:"const randomBetween = (min, max) => Math.random() * (max - min) + min;"})]})]})]})})})},_e=()=>e.jsx(y,{$bg:f.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:f.m500,children:[e.jsxs(w,{$bg:x,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx(I,{$color:f.m900,$bg:f.m100,children:"clamp"}),e.jsx(R,{children:"(value: number, min: number, max: number) → number"})]}),e.jsxs(S,{children:["Constrains a value to the range ",e.jsx(o,{children:"[min, max]"}),". If the value is below"," ",e.jsx(o,{children:"min"})," it returns ",e.jsx(o,{children:"min"}),"; above ",e.jsx(o,{children:"max"})," it returns"," ",e.jsx(o,{children:"max"}),"; otherwise the value is returned unchanged."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:f.m700,children:"Examples"}),e.jsx(M,{outputColor:f.m700,rows:[{input:"clamp(5, 0, 10)",output:"5",note:"Within range — unchanged"},{input:"clamp(-3, 0, 10)",output:"0",note:"Below min → min"},{input:"clamp(15, 0, 10)",output:"10",note:"Above max → max"},{input:"clamp(0.5, 0, 1)",output:"0.5",note:"Works with floats"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:f.m700,children:"Usage"}),e.jsx(c,{children:`import clamp from 'meticulous-ui/utils/clamp';

const volume = clamp(userInput, 0, 100);   // always 0–100
const alpha  = clamp(rawAlpha,  0, 1);     // always 0–1`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:f.m700,children:"Source"}),e.jsx(c,{children:"const clamp = (value, min, max) => Math.min(Math.max(value, min), max);"})]})]})]})})}),ke=()=>e.jsx(y,{$bg:$.m50,children:e.jsx(N,{children:e.jsxs(C,{$accent:$.m800,children:[e.jsxs(w,{$bg:x,$border:$.m200,children:[e.jsxs("div",{children:[e.jsx(I,{$color:$.m900,$bg:$.m200,children:"percentage"}),e.jsx(R,{children:"(part: number, total: number, decimals?: number) → number"})]}),e.jsxs(S,{children:["Computes ",e.jsx(o,{children:"(part / total) × 100"}),", rounded to ",e.jsx(o,{children:"decimals"})," places (default 2). Returns ",e.jsx(o,{children:"0"})," when ",e.jsx(o,{children:"total"})," is 0 to avoid division by zero."]})]}),e.jsxs(F,{children:[e.jsxs("div",{children:[e.jsx(n,{$color:$.m800,children:"Examples"}),e.jsx(M,{outputColor:$.m800,rows:[{input:"percentage(25, 200)",output:"12.5"},{input:"percentage(1, 3)",output:"33.33"},{input:"percentage(1, 3, 0)",output:"33",note:"0 decimal places"},{input:"percentage(50, 0)",output:"0",note:"Zero total → safe 0"}]})]}),e.jsxs("div",{children:[e.jsx(n,{$color:$.m800,children:"Usage"}),e.jsx(c,{children:`import percentage from 'meticulous-ui/utils/percentage';

const progress = percentage(completed, total);  // → 66.67
const share    = percentage(votes, totalVotes, 1);  // → 42.3`})]}),e.jsxs("div",{children:[e.jsx(n,{$color:$.m800,children:"Source"}),e.jsx(c,{children:`const percentage = (part, total, decimals = 2) => {
  if (typeof part !== 'number' || typeof total !== 'number' || total === 0) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((part / total) * 100 * factor) / factor;
};`})]})]})]})})}),Le={title:"Utilities/Number Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},B=()=>e.jsx(Pe,{});B.storyName="formatNumber";const T=()=>e.jsx(Ue,{});T.storyName="formatCurrency";const V=()=>e.jsx(Be,{});V.storyName="formatCompactNumber";const _=()=>e.jsx(Te,{});_.storyName="roundTo";const k=()=>e.jsx(Ve,{});k.storyName="randomBetween";const z=()=>e.jsx(_e,{});z.storyName="clamp";const E=()=>e.jsx(ke,{});E.storyName="percentage";const D=()=>e.jsx(Fe,{});D.storyName="randomValue";const L=()=>e.jsx(Me,{});L.storyName="randomInt";B.__docgenInfo={description:"",methods:[],displayName:"FormatNumber"};T.__docgenInfo={description:"",methods:[],displayName:"FormatCurrency"};V.__docgenInfo={description:"",methods:[],displayName:"FormatCompactNumber"};_.__docgenInfo={description:"",methods:[],displayName:"RoundTo"};k.__docgenInfo={description:"",methods:[],displayName:"RandomBetween"};z.__docgenInfo={description:"",methods:[],displayName:"Clamp"};E.__docgenInfo={description:"",methods:[],displayName:"Percentage"};D.__docgenInfo={description:"",methods:[],displayName:"RandomValue"};L.__docgenInfo={description:"",methods:[],displayName:"RandomInt"};var J,Q,X;B.parameters={...B.parameters,docs:{...(J=B.parameters)==null?void 0:J.docs,source:{originalSource:"() => <FormatNumberPage />",...(X=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,ee,re;T.parameters={...T.parameters,docs:{...(Y=T.parameters)==null?void 0:Y.docs,source:{originalSource:"() => <FormatCurrencyPage />",...(re=(ee=T.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ne,oe,te;V.parameters={...V.parameters,docs:{...(ne=V.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <FormatCompactNumberPage />",...(te=(oe=V.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var se,ae,me;_.parameters={..._.parameters,docs:{...(se=_.parameters)==null?void 0:se.docs,source:{originalSource:"() => <RoundToPage />",...(me=(ae=_.parameters)==null?void 0:ae.docs)==null?void 0:me.source}}};var ce,ie,le;k.parameters={...k.parameters,docs:{...(ce=k.parameters)==null?void 0:ce.docs,source:{originalSource:"() => <RandomBetweenPage />",...(le=(ie=k.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};var de,ue,pe;z.parameters={...z.parameters,docs:{...(de=z.parameters)==null?void 0:de.docs,source:{originalSource:"() => <ClampPage />",...(pe=(ue=z.parameters)==null?void 0:ue.docs)==null?void 0:pe.source}}};var xe,he,je;E.parameters={...E.parameters,docs:{...(xe=E.parameters)==null?void 0:xe.docs,source:{originalSource:"() => <PercentagePage />",...(je=(he=E.parameters)==null?void 0:he.docs)==null?void 0:je.source}}};var ge,be,fe;D.parameters={...D.parameters,docs:{...(ge=D.parameters)==null?void 0:ge.docs,source:{originalSource:"() => <RandomValuePage />",...(fe=(be=D.parameters)==null?void 0:be.docs)==null?void 0:fe.source}}};var $e,ve,ye;L.parameters={...L.parameters,docs:{...($e=L.parameters)==null?void 0:$e.docs,source:{originalSource:"() => <RandomIntPage />",...(ye=(ve=L.parameters)==null?void 0:ve.docs)==null?void 0:ye.source}}};const Oe=["FormatNumber","FormatCurrency","FormatCompactNumber","RoundTo","RandomBetween","Clamp","Percentage","RandomValue","RandomInt"];export{z as Clamp,V as FormatCompactNumber,T as FormatCurrency,B as FormatNumber,E as Percentage,k as RandomBetween,L as RandomInt,D as RandomValue,_ as RoundTo,Oe as __namedExportsOrder,Le as default};
