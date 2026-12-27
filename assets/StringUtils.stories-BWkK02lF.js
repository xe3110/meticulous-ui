import{g as a,s as o,b as t,j as e,z as g,y as j,t as f,h as C,i as $,x as b,v as y,a as v,o as k,c as w,e as S}from"./iframe-8L9OTVvQ.js";import"./capFirstLetter-DOHAyPxm.js";import"./capitalize-Oi0GEZFA.js";import"./truncate-BRC0tWIr.js";import"./preload-helper-Dp1pzeXC.js";const n=a.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:i})=>i};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,l=a.div`
  width: 100%;
  max-width: 760px;
`,c=a.div`
  background: ${o};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:i})=>i};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,d=a.div`
  background: ${({$bg:i})=>i};
  border-bottom: 2px solid ${({$border:i})=>i};
  padding: 2.8rem 3.2rem;
`,p=a.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:i})=>i};
  background: ${({$bg:i})=>i};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,m=a.code`
  font-size: 1.3rem;
  color: ${t.m400};
  margin-left: 1.2rem;
`,u=a.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${t.m600};
`,h=a.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,s=a.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:i})=>i};
  margin: 0 0 1.2rem;
`,ze=a.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,W=a.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${t.m50};
  color: ${t.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${t.m100};
`,D=a.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${t.m100};
  vertical-align: top;
`,E=a.code`
  background: ${t.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${t.m800};
`,Pe=a.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:i})=>i};
`,x=({rows:i,outputColor:we})=>e.jsxs(ze,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(W,{children:"Input"}),e.jsx(W,{children:"Output"}),e.jsx(W,{children:"Notes"})]})}),e.jsx("tbody",{children:i.map(({input:Se,output:Ee,note:O},_e)=>e.jsxs("tr",{children:[e.jsx(D,{children:e.jsx(E,{children:Se})}),e.jsx(D,{children:e.jsx(Pe,{$color:we,children:Ee})}),e.jsx(D,{style:{color:t.m400,fontSize:"1.2rem"},children:O!=null?O:""})]},_e))})]}),r=a.pre`
  background: ${t.fill.m900};
  color: ${t.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,Le=()=>e.jsx(n,{$bg:t.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:t.m500,children:[e.jsxs(d,{$bg:o,$border:t.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:t.m900,$bg:t.m100,children:"capFirstLetter"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Uppercases only the very first character and leaves the rest of the string exactly as-is. Unlike ",e.jsx(E,{children:"capitalize"}),", it does ",e.jsx("em",{children:"not"})," lowercase the remaining characters."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:t.m700,children:"Examples"}),e.jsx(x,{outputColor:t.m700,rows:[{input:"capFirstLetter('hello world')",output:"'Hello world'"},{input:"capFirstLetter('hELLO')",output:"'HELLO'",note:"Rest unchanged — compare capitalize()"},{input:"capFirstLetter('already Capital')",output:"'Already Capital'"},{input:"capFirstLetter('')",output:"''",note:"Empty string — returned as-is"},{input:"capFirstLetter(42)",output:"42",note:"Non-string — returned as-is"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:t.m700,children:"Usage"}),e.jsx(r,{children:`import capFirstLetter from 'meticulous-ui/utils/capFirstLetter';

capFirstLetter('hello world');  // → 'Hello world'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:t.m700,children:"Source"}),e.jsx(r,{children:`const capFirstLetter = (str) => {
  if (typeof str !== 'string' || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};`})]})]})]})})}),Ne=()=>e.jsx(n,{$bg:g.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:g.m500,children:[e.jsxs(d,{$bg:o,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:g.m900,$bg:g.m100,children:"capitalize"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Uppercases the first character and lowercases the rest. Unlike"," ",e.jsx(E,{children:"capFirstLetter"}),", this normalizes the entire string — not just the first character."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Examples"}),e.jsx(x,{outputColor:g.m700,rows:[{input:"capitalize('hello')",output:"'Hello'"},{input:"capitalize('WORLD')",output:"'World'",note:"Lowercases the rest"},{input:"capitalize('jOHN dOE')",output:"'John doe'"},{input:"capitalize('')",output:"''",note:"Empty string — returned as-is"},{input:"capitalize(42)",output:"42",note:"Non-string — returned as-is"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Usage"}),e.jsx(r,{children:`import capitalize from 'meticulous-ui/utils/capitalize';

capitalize('hello world');  // → 'Hello world'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Source"}),e.jsx(r,{children:`const capitalize = (str) => {
  if (typeof str !== 'string' || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};`})]})]})]})})}),Ue=()=>e.jsx(n,{$bg:j.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:j.m800,children:[e.jsxs(d,{$bg:o,$border:j.m200,children:[e.jsxs("div",{children:[e.jsx(p,{$color:j.m900,$bg:j.m200,children:"titleCase"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsx(u,{children:"Capitalizes the first letter of every word, lowercasing the rest. Splits on single spaces — multiple spaces are preserved as-is."})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:j.m800,children:"Examples"}),e.jsx(x,{outputColor:j.m800,rows:[{input:"titleCase('hello world')",output:"'Hello World'"},{input:"titleCase('the quick brown fox')",output:"'The Quick Brown Fox'"},{input:"titleCase('ALREADY CAPS')",output:"'Already Caps'",note:"Normalizes existing caps"},{input:"titleCase('')",output:"''"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:j.m800,children:"Usage"}),e.jsx(r,{children:`import titleCase from 'meticulous-ui/utils/titleCase';

titleCase('the great gatsby');  // → 'The Great Gatsby'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:j.m800,children:"Source"}),e.jsx(r,{children:`const titleCase = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};`})]})]})]})})}),Ie=()=>e.jsx(n,{$bg:f.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:f.m500,children:[e.jsxs(d,{$bg:o,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:f.m900,$bg:f.m100,children:"camelCase"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Converts a string to ",e.jsx(E,{children:"camelCase"}),". Handles spaces, hyphens, and underscores as word separators. The first word is entirely lowercased."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Examples"}),e.jsx(x,{outputColor:f.m700,rows:[{input:"camelCase('hello world')",output:"'helloWorld'"},{input:"camelCase('foo-bar-baz')",output:"'fooBarBaz'",note:"Hyphen-separated"},{input:"camelCase('snake_case_string')",output:"'snakeCaseString'",note:"Underscore-separated"},{input:"camelCase('Mixed Case String')",output:"'mixedCaseString'"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Usage"}),e.jsx(r,{children:`import camelCase from 'meticulous-ui/utils/camelCase';

camelCase('background-color');  // → 'backgroundColor'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Source"}),e.jsx(r,{children:`const camelCase = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .trim()
    .toLowerCase()
    .replace(/[-_\\s]+(.)?/g, (_, char) => (char ? char.toUpperCase() : ''));
};`})]})]})]})})}),Ae=()=>e.jsx(n,{$bg:C.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:C.m500,children:[e.jsxs(d,{$bg:o,$border:C.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:C.m900,$bg:C.m100,children:"snakeCase"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Converts a string to ",e.jsx(E,{children:"snake_case"}),". Splits on camelCase boundaries, spaces, and hyphens. Output is fully lowercased."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:C.m700,children:"Examples"}),e.jsx(x,{outputColor:C.m700,rows:[{input:"snakeCase('helloWorld')",output:"'hello_world'",note:"camelCase split"},{input:"snakeCase('Hello World')",output:"'hello_world'"},{input:"snakeCase('foo-bar')",output:"'foo_bar'",note:"Hyphen replaced"},{input:"snakeCase('camelCaseString')",output:"'camel_case_string'"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:C.m700,children:"Usage"}),e.jsx(r,{children:`import snakeCase from 'meticulous-ui/utils/snakeCase';

snakeCase('myVariableName');  // → 'my_variable_name'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:C.m700,children:"Source"}),e.jsx(r,{children:`const snakeCase = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[-\\s]+/g, '_')
    .toLowerCase();
};`})]})]})]})})}),Fe=()=>e.jsx(n,{$bg:$.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:$.m500,children:[e.jsxs(d,{$bg:o,$border:$.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:$.m900,$bg:$.m100,children:"kebabCase"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Converts a string to ",e.jsx(E,{children:"kebab-case"}),". Splits on camelCase boundaries, spaces, and underscores. Output is fully lowercased."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:$.m700,children:"Examples"}),e.jsx(x,{outputColor:$.m700,rows:[{input:"kebabCase('helloWorld')",output:"'hello-world'",note:"camelCase split"},{input:"kebabCase('Hello World')",output:"'hello-world'"},{input:"kebabCase('snake_case_string')",output:"'snake-case-string'",note:"Underscore replaced"},{input:"kebabCase('fontSize')",output:"'font-size'"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:$.m700,children:"Usage"}),e.jsx(r,{children:`import kebabCase from 'meticulous-ui/utils/kebabCase';

kebabCase('backgroundColor');  // → 'background-color'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:$.m700,children:"Source"}),e.jsx(r,{children:`const kebabCase = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[_\\s]+/g, '-')
    .toLowerCase();
};`})]})]})]})})}),Te=()=>e.jsx(n,{$bg:b.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:b.m500,children:[e.jsxs(d,{$bg:o,$border:b.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:b.m900,$bg:b.m100,children:"truncate"}),e.jsx(m,{children:"(str: string, limit: number) → string"})]}),e.jsxs(u,{children:["Trims a string to ",e.jsx(E,{children:"limit"})," characters and appends an ellipsis (",e.jsx(E,{children:"…"}),"). Strings at or under the limit are returned unchanged."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:b.m700,children:"Examples"}),e.jsx(x,{outputColor:b.m700,rows:[{input:"truncate('Hello World', 5)",output:"'Hello…'"},{input:"truncate('Short', 10)",output:"'Short'",note:"Within limit — no change"},{input:"truncate('Long string here', 4)",output:"'Long…'"},{input:"truncate('Exact', 5)",output:"'Exact'",note:"Exactly at limit — no ellipsis"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:b.m700,children:"Usage"}),e.jsx(r,{children:`import truncate from 'meticulous-ui/utils/truncate';

const preview = truncate(article.body, 120);
// → 'Lorem ipsum dolor sit amet, consectetur adipiscing elit…'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:b.m700,children:"Source"}),e.jsx(r,{children:`const truncate = (str, limit) => {
  if (typeof str !== 'string') return str;
  return str.length <= limit ? str : str.slice(0, limit) + '…';
};`})]})]})]})})}),Me=()=>e.jsx(n,{$bg:y.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:y.m500,children:[e.jsxs(d,{$bg:o,$border:y.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:y.m900,$bg:y.m100,children:"slugify"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsx(u,{children:"Converts a string into a URL-safe slug. Lowercases, strips diacritics, removes non-alphanumeric characters, and collapses whitespace into hyphens."})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:y.m700,children:"Examples"}),e.jsx(x,{outputColor:y.m700,rows:[{input:"slugify('Hello World')",output:"'hello-world'"},{input:"slugify('  Spaced  Out  ')",output:"'spaced-out'",note:"Trims and collapses spaces"},{input:"slugify('Héllo Wörld')",output:"'hello-world'",note:"Diacritics stripped"},{input:"slugify('100% Organic!')",output:"'100-organic'",note:"Special chars removed"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:y.m700,children:"Usage"}),e.jsx(r,{children:"import slugify from 'meticulous-ui/utils/slugify';\n\nconst url = `/blog/${slugify(post.title)}`;\n// → '/blog/my-awesome-post'"})]}),e.jsxs("div",{children:[e.jsx(s,{$color:y.m700,children:"Source"}),e.jsx(r,{children:`const slugify = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .replace(/[^a-z0-9\\s-]/g, '')
    .replace(/\\s+/g, '-')
    .replace(/-+/g, '-');
};`})]})]})]})})}),He=()=>e.jsx(n,{$bg:v.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:v.m500,children:[e.jsxs(d,{$bg:o,$border:v.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:v.m900,$bg:v.m100,children:"removeExtraSpaces"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsx(u,{children:"Trims leading and trailing whitespace and collapses any internal runs of whitespace (spaces, tabs, newlines) into a single space."})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:v.m700,children:"Examples"}),e.jsx(x,{outputColor:v.m700,rows:[{input:"removeExtraSpaces('  hello   world  ')",output:"'hello world'",note:"Trims + collapses"},{input:"removeExtraSpaces('a  b  c')",output:"'a b c'"},{input:"removeExtraSpaces('no extra spaces')",output:"'no extra spaces'",note:"Already clean — unchanged"},{input:"removeExtraSpaces('   ')",output:"''",note:"Only spaces → empty string"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:v.m700,children:"Usage"}),e.jsx(r,{children:`import removeExtraSpaces from 'meticulous-ui/utils/removeExtraSpaces';

const clean = removeExtraSpaces(userInput);  // sanitize free-text fields`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:v.m700,children:"Source"}),e.jsx(r,{children:`const removeExtraSpaces = (str) => {
  if (typeof str !== 'string') return str;
  return str.trim().replace(/\\s+/g, ' ');
};`})]})]})]})})}),Oe=()=>e.jsx(n,{$bg:k.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:k.m600,children:[e.jsxs(d,{$bg:o,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:k.m900,$bg:k.m100,children:"maskEmail"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsxs(u,{children:["Masks an email address for display, keeping only the first character of the local part and the full domain. Strings without ",e.jsx(E,{children:"@"})," are returned unchanged."]})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:k.m700,children:"Examples"}),e.jsx(x,{outputColor:k.m700,rows:[{input:"maskEmail('john@example.com')",output:"'j***@example.com'"},{input:"maskEmail('alice@gmail.com')",output:"'a***@gmail.com'"},{input:"maskEmail('x@y.co')",output:"'x***@y.co'"},{input:"maskEmail('notanemail')",output:"'notanemail'",note:"No @ — returned as-is"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:k.m700,children:"Usage"}),e.jsx(r,{children:`import maskEmail from 'meticulous-ui/utils/maskEmail';

// Display in account settings
maskEmail(user.email);  // → 'j***@example.com'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:k.m700,children:"Source"}),e.jsx(r,{children:`const maskEmail = (str) => {
  if (typeof str !== 'string') return str;
  const [local, domain] = str.split('@');
  if (!domain) return str;
  return local.charAt(0) + '***@' + domain;
};`})]})]})]})})}),We=()=>e.jsx(n,{$bg:w.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:w.m500,children:[e.jsxs(d,{$bg:o,$border:w.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:w.m900,$bg:w.m100,children:"maskPhone"}),e.jsx(m,{children:"(str: string) → string"})]}),e.jsx(u,{children:"Masks all digits in a phone string except the last four, preserving formatting characters (spaces, hyphens, parentheses) in place."})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:w.m700,children:"Examples"}),e.jsx(x,{outputColor:w.m700,rows:[{input:"maskPhone('(555) 123-4567')",output:"'(***) ***-4567'",note:"Formatting preserved"},{input:"maskPhone('1234567890')",output:"'******7890'"},{input:"maskPhone('+1 555-867-5309')",output:"'+* ***-***-5309'",note:"Country code masked too"},{input:"maskPhone('1234')",output:"'1234'",note:"≤4 digits — nothing masked"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:w.m700,children:"Usage"}),e.jsx(r,{children:`import maskPhone from 'meticulous-ui/utils/maskPhone';

maskPhone(user.phone);  // → '(***) ***-4567'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:w.m700,children:"Source"}),e.jsx(r,{children:`const maskPhone = (str) => {
  if (typeof str !== 'string') return str;
  const digits = str.replace(/\\D/g, '');
  const maskUntil = Math.max(0, digits.length - 4);
  let count = 0;
  return str.replace(/\\d/g, () => (count++ < maskUntil ? '*' : digits[count - 1]));
};`})]})]})]})})}),De=()=>e.jsx(n,{$bg:S.m50,children:e.jsx(l,{children:e.jsxs(c,{$accent:S.m500,children:[e.jsxs(d,{$bg:o,$border:S.m100,children:[e.jsxs("div",{children:[e.jsx(p,{$color:S.m900,$bg:S.m100,children:"generateInitials"}),e.jsx(m,{children:"(name: string) → string"})]}),e.jsx(u,{children:"Extracts the uppercased first letter of each word in a name. Multiple spaces between words are collapsed. Useful for avatar placeholders."})]}),e.jsxs(h,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:S.m700,children:"Examples"}),e.jsx(x,{outputColor:S.m700,rows:[{input:"generateInitials('John Doe')",output:"'JD'"},{input:"generateInitials('Alice Bob Carol')",output:"'ABC'"},{input:"generateInitials('Maria')",output:"'M'",note:"Single word"},{input:"generateInitials('  Jane   Smith  ')",output:"'JS'",note:"Extra spaces collapsed"},{input:"generateInitials('')",output:"''",note:"Empty string"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:S.m700,children:"Usage"}),e.jsx(r,{children:`import generateInitials from 'meticulous-ui/utils/generateInitials';

// Avatar fallback
<Avatar>{generateInitials(user.name)}</Avatar>
// → <Avatar>JD</Avatar>`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:S.m700,children:"Source"}),e.jsx(r,{children:`const generateInitials = (name) => {
  if (typeof name !== 'string') return name;
  return name
    .trim()
    .split(/\\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
};`})]})]})]})})}),Ze={title:"Utilities/String Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},_=()=>e.jsx(Le,{});_.storyName="capFirstLetter";const z=()=>e.jsx(Ne,{});z.storyName="capitalize";const P=()=>e.jsx(Ue,{});P.storyName="titleCase";const L=()=>e.jsx(Ie,{});L.storyName="camelCase";const N=()=>e.jsx(Ae,{});N.storyName="snakeCase";const U=()=>e.jsx(Fe,{});U.storyName="kebabCase";const I=()=>e.jsx(Te,{});I.storyName="truncate";const A=()=>e.jsx(Me,{});A.storyName="slugify";const F=()=>e.jsx(He,{});F.storyName="removeExtraSpaces";const T=()=>e.jsx(Oe,{});T.storyName="maskEmail";const M=()=>e.jsx(We,{});M.storyName="maskPhone";const H=()=>e.jsx(De,{});H.storyName="generateInitials";_.__docgenInfo={description:"",methods:[],displayName:"CapFirstLetter"};z.__docgenInfo={description:"",methods:[],displayName:"Capitalize"};P.__docgenInfo={description:"",methods:[],displayName:"TitleCase"};L.__docgenInfo={description:"",methods:[],displayName:"CamelCase"};N.__docgenInfo={description:"",methods:[],displayName:"SnakeCase"};U.__docgenInfo={description:"",methods:[],displayName:"KebabCase"};I.__docgenInfo={description:"",methods:[],displayName:"Truncate"};A.__docgenInfo={description:"",methods:[],displayName:"Slugify"};F.__docgenInfo={description:"",methods:[],displayName:"RemoveExtraSpaces"};T.__docgenInfo={description:"",methods:[],displayName:"MaskEmail"};M.__docgenInfo={description:"",methods:[],displayName:"MaskPhone"};H.__docgenInfo={description:"",methods:[],displayName:"GenerateInitials"};var R,B,G;_.parameters={..._.parameters,docs:{...(R=_.parameters)==null?void 0:R.docs,source:{originalSource:"() => <CapFirstLetterPage />",...(G=(B=_.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};var J,K,Z;z.parameters={...z.parameters,docs:{...(J=z.parameters)==null?void 0:J.docs,source:{originalSource:"() => <CapitalizePage />",...(Z=(K=z.parameters)==null?void 0:K.docs)==null?void 0:Z.source}}};var q,Q,V;P.parameters={...P.parameters,docs:{...(q=P.parameters)==null?void 0:q.docs,source:{originalSource:"() => <TitleCasePage />",...(V=(Q=P.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var Y,X,ee;L.parameters={...L.parameters,docs:{...(Y=L.parameters)==null?void 0:Y.docs,source:{originalSource:"() => <CamelCasePage />",...(ee=(X=L.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var se,re,te;N.parameters={...N.parameters,docs:{...(se=N.parameters)==null?void 0:se.docs,source:{originalSource:"() => <SnakeCasePage />",...(te=(re=N.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};var ie,ae,oe;U.parameters={...U.parameters,docs:{...(ie=U.parameters)==null?void 0:ie.docs,source:{originalSource:"() => <KebabCasePage />",...(oe=(ae=U.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var ne,le,ce;I.parameters={...I.parameters,docs:{...(ne=I.parameters)==null?void 0:ne.docs,source:{originalSource:"() => <TruncatePage />",...(ce=(le=I.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,pe,me;A.parameters={...A.parameters,docs:{...(de=A.parameters)==null?void 0:de.docs,source:{originalSource:"() => <SlugifyPage />",...(me=(pe=A.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var ue,he,xe;F.parameters={...F.parameters,docs:{...(ue=F.parameters)==null?void 0:ue.docs,source:{originalSource:"() => <RemoveExtraSpacesPage />",...(xe=(he=F.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var ge,je,fe;T.parameters={...T.parameters,docs:{...(ge=T.parameters)==null?void 0:ge.docs,source:{originalSource:"() => <MaskEmailPage />",...(fe=(je=T.parameters)==null?void 0:je.docs)==null?void 0:fe.source}}};var Ce,$e,be;M.parameters={...M.parameters,docs:{...(Ce=M.parameters)==null?void 0:Ce.docs,source:{originalSource:"() => <MaskPhonePage />",...(be=($e=M.parameters)==null?void 0:$e.docs)==null?void 0:be.source}}};var ye,ve,ke;H.parameters={...H.parameters,docs:{...(ye=H.parameters)==null?void 0:ye.docs,source:{originalSource:"() => <GenerateInitialsPage />",...(ke=(ve=H.parameters)==null?void 0:ve.docs)==null?void 0:ke.source}}};const qe=["CapFirstLetter","Capitalize","TitleCase","CamelCase","SnakeCase","KebabCase","Truncate","Slugify","RemoveExtraSpaces","MaskEmail","MaskPhone","GenerateInitials"];export{L as CamelCase,_ as CapFirstLetter,z as Capitalize,H as GenerateInitials,U as KebabCase,T as MaskEmail,M as MaskPhone,F as RemoveExtraSpaces,A as Slugify,N as SnakeCase,P as TitleCase,I as Truncate,qe as __namedExportsOrder,Ze as default};
