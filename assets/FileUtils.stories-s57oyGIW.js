import{g as c,s as B,b as m,w as re,r as j,j as e,t as h,a as K,i as l,c as z}from"./iframe-8L9OTVvQ.js";import{_ as ne}from"./preload-helper-Dp1pzeXC.js";const W=t=>new Promise((i,o)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n=>o(n),a.readAsDataURL(t)}),oe=t=>new Promise((i,o)=>{const a=new Image;a.onload=()=>{const n=document.createElement("canvas");n.width=a.width*2,n.height=a.height*2;const r=n.getContext("2d");r.filter="grayscale(1) contrast(1.8)",r.drawImage(a,0,0,n.width,n.height),i(n.toDataURL("image/png"))},a.onerror=o,a.src=t}),ae=t=>{var n;const i=((n=t.words)!=null?n:[]).map(r=>{var s;return{text:(s=r.text)==null?void 0:s.trim(),bbox:r.bbox}}).filter(r=>r.text&&r.bbox);if(!i.length)return[];const o=[];for(const r of i){const s=(r.bbox.y0+r.bbox.y1)/2,g=(r.bbox.y1-r.bbox.y0)/2;let d=o.find(b=>Math.abs(b.cy-s)<g);d||(d={cy:s,words:[]},o.push(d)),d.words.push(r)}const a=[];for(const r of o){const s=r.words.slice().sort((u,f)=>u.bbox.x0-f.bbox.x0),g=s.slice(1).map((u,f)=>u.bbox.x0-s[f].bbox.x1),d=g.length?g.reduce((u,f)=>u+f,0)/g.length:0,b=Math.max(d*3,(s[0].bbox.y1-s[0].bbox.y0)*1.5);let x=[s[0]];for(let u=1;u<s.length;u++)s[u].bbox.x0-s[u-1].bbox.x1>b&&(a.push({text:x.map(f=>f.text).join(" "),y:r.cy,x:x[0].bbox.x0}),x=[]),x.push(s[u]);a.push({text:x.map(u=>u.text).join(" "),y:r.cy,x:x[0].bbox.x0})}return a.sort((r,s)=>r.y-s.y||r.x-s.x),a.map(r=>r.text)},ie=t=>{const i={};let o=null,a=0;const n=r=>{let s=r.replace(/^[^A-Za-z0-9"'(]+/,"").trim();return s=s.replace(/[^A-Za-z0-9"')]+$/,"").trim(),s=s.replace(/^[A-Za-z]{1,3}\s+(?=\d)/,""),s};for(const r of t){const s=n(r.trim());if(!s){o=null;continue}const g=s.match(/\b([A-Z][A-Z.]{0,}(?:\s+[A-Z.]+){0,2})\s*[:©]\s*(.+)/);if(g){const d=g[1].trim();i[d]=g[2].trim(),o=d}else o&&/^[A-Z0-9][A-Z0-9\s.,'\-]+$/.test(s)?(i[o]+=" "+s,o=null):(/\w{3,}/.test(s)&&(i[`param_${++a}`]=s),o=null)}return i},le={en:"eng",hi:"hin",fr:"fra",de:"deu",es:"spa",pt:"por",zh:"chi_sim",ja:"jpn",ko:"kor",ar:"ara",ru:"rus",it:"ita",nl:"nld",pl:"pol",tr:"tur",vi:"vie",th:"tha",id:"ind"},ce=t=>t.map(i=>{var o;return(o=le[i])!=null?o:i}).join("+");let P=null;const de=()=>(P||(P=ne(()=>import("https://esm.sh/tesseract.js@5"),[],import.meta.url)),P),me=async(t,i="en")=>{var o;try{const a=t.startsWith("data:")?t:`data:image/png;base64,${t}`,n=i.split("+").filter(Boolean),r=await oe(a),{createWorker:s}=await de(),g=await s(ce(n));try{await g.setParameters({tessedit_pageseg_mode:"3"});const{data:d}=await g.recognize(r),b=d.text.trim();return{success:!0,detectedLanguage:(o=n[0])!=null?o:"en",text:b,confidence:d.confidence,fields:ie(ae(d)),rawJson:d}}finally{await g.terminate()}}catch(a){return{success:!1,error:a.message}}},H=c.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:t})=>t};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,V=c.div`
  width: 100%;
  max-width: 760px;
`,G=c.div`
  background: ${B};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:t})=>t};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,J=c.div`
  background: ${({$bg:t})=>t};
  border-bottom: 2px solid ${({$border:t})=>t};
  padding: 2.8rem 3.2rem;
`,Y=c.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  background: ${({$bg:t})=>t};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,q=c.code`
  font-size: 1.3rem;
  color: ${m.m400};
  margin-left: 1.2rem;
`,Q=c.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${m.m600};
`,X=c.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,y=c.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:t})=>t};
  margin: 0 0 1.2rem;
`,p=c.code`
  background: ${m.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${m.m800};
`,I=c.pre`
  background: ${m.fill.m900};
  color: ${m.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,ee=c.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:t})=>t};
  color: ${re};
  transition: opacity 0.15s;
  &:hover {
    opacity: 0.85;
  }
  &:active {
    opacity: 0.7;
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,te=c.input`
  font-size: 1.35rem;
  color: ${m.m700};
`,T=c.div`
  margin-top: 1.6rem;
  background: ${({$bg:t})=>t||m.m50};
  border-left: 3px solid ${({$border:t})=>t||m.m200};
  border-radius: 8px;
  padding: 1.4rem 1.8rem;
  font-size: 1.3rem;
  font-family: monospace;
  color: ${({$color:t})=>t||m.m800};
  word-break: break-all;
  white-space: pre-wrap;
  max-height: 28rem;
  overflow-y: auto;
`,ge=c.img`
  display: block;
  margin-top: 1.4rem;
  max-width: 100%;
  max-height: 22rem;
  border-radius: 8px;
  border: 1px solid ${m.m100};
  object-fit: contain;
`,se=c.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 1.4rem;
`,k=c.div`
  background: ${({$bg:t})=>t};
  border-radius: 10px;
  padding: 1.2rem 2rem;
  min-width: 11rem;
`,L=c.div`
  font-size: 2.6rem;
  font-weight: 800;
  color: ${({$color:t})=>t};
  line-height: 1;
`,R=c.div`
  font-size: 1.1rem;
  color: ${m.m500};
  margin-top: 0.4rem;
`,xe=()=>{var d;const[t,i]=j.useState(null),[o,a]=j.useState(null),[n,r]=j.useState(!1),s=async()=>{if(!t)return;r(!0),a(null);const b=await W(t);a(b),r(!1)},g=(d=t==null?void 0:t.type)==null?void 0:d.startsWith("image/");return e.jsx(H,{$bg:h.m50,children:e.jsx(V,{children:e.jsxs(G,{$accent:h.m500,children:[e.jsxs(J,{$bg:B,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx(Y,{$color:h.m900,$bg:h.m100,children:"fileToBase64"}),e.jsx(q,{children:"(file: File) → Promise<string>"})]}),e.jsxs(Q,{children:["Reads a ",e.jsx(p,{children:"File"})," object via the browser ",e.jsx(p,{children:"FileReader"})," API and resolves with a base64-encoded ",e.jsx(p,{children:"data:"})," URL. Works with any file type — images, PDFs, text, etc. The returned string can be fed directly into"," ",e.jsx(p,{children:"recognizeImageContent"})," or an ",e.jsx(p,{children:"<img src>"}),"."]})]}),e.jsxs(X,{children:[e.jsxs("div",{children:[e.jsx(y,{$color:h.m700,children:"Demo"}),e.jsx(te,{type:"file",onChange:b=>{var x;i((x=b.target.files[0])!=null?x:null),a(null)}}),e.jsx(ee,{$bg:h.fill.m500,style:{marginTop:"1.2rem"},onClick:s,disabled:!t||n,children:n?"Converting…":"fileToBase64(file)"}),o&&e.jsxs(e.Fragment,{children:[g&&e.jsx(ge,{src:o,alt:"preview"}),e.jsxs(se,{children:[e.jsxs(k,{$bg:h.m50,children:[e.jsx(L,{$color:h.m700,children:(o.length/1024).toFixed(1)}),e.jsx(R,{children:"KB (base64)"})]}),e.jsxs(k,{$bg:m.m50,children:[e.jsx(L,{$color:m.m500,children:t.type||"—"}),e.jsx(R,{children:"MIME type"})]})]}),e.jsxs(T,{$bg:h.m50,$border:h.m200,$color:h.m900,children:[o.slice(0,300),o.length>300?"…":""]})]})]}),e.jsxs("div",{children:[e.jsx(y,{$color:h.m700,children:"Usage"}),e.jsx(I,{children:`import fileToBase64 from 'meticulous-ui/utils/fileToBase64';

const onChange = async (e) => {
  const file = e.target.files[0];
  const base64 = await fileToBase64(file);
  // base64 = "data:image/png;base64,iVBORw0..."
};`})]}),e.jsxs("div",{children:[e.jsx(y,{$color:h.m700,children:"Source"}),e.jsx(I,{children:`const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });`})]})]})]})})})},ue=[{value:"en",label:"English (en)"},{value:"hi",label:"Hindi (hi)"},{value:"en+hi",label:"English + Hindi"},{value:"fr",label:"French (fr)"},{value:"de",label:"German (de)"}],he=c.select`
  font-size: 1.35rem;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  border: 1px solid ${m.m200};
  background: ${B};
  color: ${m.m800};
  margin-left: 1rem;
`,be=()=>{var S,_,A,F,E;const[t,i]=j.useState(null),[o,a]=j.useState("eng"),[n,r]=j.useState(null),[s,g]=j.useState(!1),d=async()=>{if(!t)return;g(!0),r(null);const w=await W(t),$=await me(w,o);r($),g(!1)},b=n==null?void 0:n.success,x=(S=n==null?void 0:n.confidence)!=null?S:null,u=x>=80?K.m700:x>=50?l.m600:z.m600,f=x>=80?K.m50:x>=50?l.m50:z.m50;return e.jsx(H,{$bg:l.m50,children:e.jsx(V,{children:e.jsxs(G,{$accent:l.m500,children:[e.jsxs(J,{$bg:B,$border:l.m100,children:[e.jsxs("div",{children:[e.jsx(Y,{$color:l.m900,$bg:l.m100,children:"recognizeImageContent"}),e.jsx(q,{children:"(base64: string, lang?: string) → Promise<object>"})]}),e.jsxs(Q,{children:["Runs OCR on a base64 image in all browsers with no npm dependency. Powered by"," ",e.jsx(p,{children:"Tesseract.js"})," loaded on demand from a CDN (fetched once on first use, then browser-cached). Preprocesses the image (grayscale + 2× upscale + contrast boost) before recognition. Returns the detected ",e.jsx(p,{children:"text"}),", a ",e.jsx(p,{children:"confidence"})," ","score (0–100), the primary ",e.jsx(p,{children:"detectedLanguage"}),", a structured"," ",e.jsx(p,{children:"fields"})," object with extracted key-value pairs, and ",e.jsx(p,{children:"rawJson"})," ","with full word-level bounding-box metadata. Use BCP-47 multi-language hints like"," ",e.jsx(p,{children:"en+hi"})," for mixed content."]})]}),e.jsxs(X,{children:[e.jsxs("div",{children:[e.jsx(y,{$color:l.m700,children:"Demo"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap"},children:[e.jsx(te,{type:"file",accept:"image/*",onChange:w=>{var $;i(($=w.target.files[0])!=null?$:null),r(null)}}),e.jsxs("label",{style:{fontSize:"1.35rem",color:m.m600},children:["Language:",e.jsx(he,{value:o,onChange:w=>a(w.target.value),children:ue.map(({value:w,label:$})=>e.jsx("option",{value:w,children:$},w))})]})]}),e.jsx(ee,{$bg:l.fill.m500,style:{marginTop:"1.2rem"},onClick:d,disabled:!t||s,children:s?"Running OCR…":"recognizeImageContent(base64)"}),s&&e.jsx(T,{$bg:l.m50,$border:l.m200,$color:l.m700,children:"Running OCR… (first run fetches Tesseract.js from CDN — subsequent runs are instant)"}),n&&b&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{children:[e.jsxs(k,{$bg:f,children:[e.jsxs(L,{$color:u,children:[(_=x==null?void 0:x.toFixed(1))!=null?_:"—","%"]}),e.jsx(R,{children:"confidence"})]}),e.jsxs(k,{$bg:l.m50,children:[e.jsx(L,{$color:l.m600,style:{fontSize:"2rem"},children:(A=n.detectedLanguage)!=null?A:"—"}),e.jsx(R,{children:"language"})]}),e.jsxs(k,{$bg:m.m50,children:[e.jsx(L,{$color:m.m600,children:Object.keys((F=n.fields)!=null?F:{}).length}),e.jsx(R,{children:"fields found"})]})]}),e.jsx(T,{$bg:l.m50,$border:l.m200,$color:l.m900,children:Object.keys((E=n.fields)!=null?E:{}).length>0?JSON.stringify(n.fields,null,2):n.text.trim()||"(no text detected)"})]}),n&&!b&&e.jsxs(T,{$bg:z.m50,$border:z.m300,$color:z.m800,children:["Error: ",n.error]})]}),e.jsxs("div",{children:[e.jsx(y,{$color:l.m700,children:"Usage"}),e.jsx(I,{children:`import fileToBase64 from 'meticulous-ui/utils/fileToBase64';
import recognizeImageContent from 'meticulous-ui/utils/getImageContentAsJson';

const base64 = await fileToBase64(file);
const result = await recognizeImageContent(base64, 'en');

if (result.success) {
  console.log(result.fields);      // { NAME: 'REESE MILLER', ID: '123-456-7890', ... }
  console.log(result.text);        // full raw OCR text
  console.log(result.confidence);  // 0–100
  console.log(result.rawJson);     // bounding boxes + metadata
}`})]}),e.jsxs("div",{children:[e.jsx(y,{$color:l.m700,children:"Multi-language"}),e.jsx(I,{children:`// Hindi + English mixed image
const result = await recognizeImageContent(base64, 'hi+en');`})]}),e.jsxs("div",{children:[e.jsx(y,{$color:l.m700,children:"Source"}),e.jsx(I,{children:`// Image preprocessing: 2× upscale + grayscale + contrast boost
const preprocessImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width * 2;
      canvas.height = img.height * 2;
      const ctx = canvas.getContext('2d');
      ctx.filter = 'grayscale(1) contrast(1.8)';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = src;
  });

// data.text merges unrelated blocks that share a Y position (e.g. a header and
// a corner logo). Rebuild lines from word bounding boxes instead, splitting on
// outsized horizontal gaps — that's the signal two distinct blocks were merged.
const segmentLines = (data) => {
  const words = (data.words ?? [])
    .map((w) => ({ text: w.text?.trim(), bbox: w.bbox }))
    .filter((w) => w.text && w.bbox);
  if (!words.length) return [];

  const lines = [];
  for (const word of words) {
    const cy = (word.bbox.y0 + word.bbox.y1) / 2;
    const halfHeight = (word.bbox.y1 - word.bbox.y0) / 2;
    let line = lines.find((l) => Math.abs(l.cy - cy) < halfHeight);
    if (!line) { line = { cy, words: [] }; lines.push(line); }
    line.words.push(word);
  }

  const segments = [];
  for (const line of lines) {
    const sorted = line.words.slice().sort((a, b) => a.bbox.x0 - b.bbox.x0);
    const gaps = sorted.slice(1).map((w, i) => w.bbox.x0 - sorted[i].bbox.x1);
    const avgGap = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0;
    const threshold = Math.max(avgGap * 3, (sorted[0].bbox.y1 - sorted[0].bbox.y0) * 1.5);
    let current = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i].bbox.x0 - sorted[i - 1].bbox.x1 > threshold) {
        segments.push({ text: current.map((w) => w.text).join(' '), y: line.cy, x: current[0].bbox.x0 });
        current = [];
      }
      current.push(sorted[i]);
    }
    segments.push({ text: current.map((w) => w.text).join(' '), y: line.cy, x: current[0].bbox.x0 });
  }
  segments.sort((a, b) => a.y - b.y || a.x - b.x);
  return segments.map((s) => s.text);
};

// Named keys (KEY : VALUE) allow one continuation line; param_N keys do not.
const parseKeyValuePairs = (lines) => {
  const result = {};
  let namedLastKey = null;
  let paramCount = 0;
  const clean = (s) => s.replace(/^[^A-Za-z0-9"'(]+/, '').trim();
  for (const raw of lines) {
    const line = clean(raw.trim());
    if (!line) { namedLastKey = null; continue; }
    const m = line.match(/\\b([A-Z][A-Z.]{0,}(?:\\s+[A-Z.]+){0,2})\\s*[:©]\\s*(.+)/);
    if (m) {
      result[m[1].trim()] = m[2].trim();
      namedLastKey = m[1].trim();
    } else if (namedLastKey && /^[A-Z0-9][A-Z0-9\\s.,'-]+$/.test(line)) {
      result[namedLastKey] += ' ' + line;
      namedLastKey = null;
    } else if (/\\w{2,}/.test(line)) {
      result[\`param_\${++paramCount}\`] = line;
      namedLastKey = null;
    } else { namedLastKey = null; }
  }
  return result;
};

const recognizeImageContent = async (base64Image, lang = 'en') => {
  const src = base64Image.startsWith('data:')
    ? base64Image
    : \`data:image/png;base64,\${base64Image}\`;
  const langs = lang.split('+').filter(Boolean);
  const preprocessed = await preprocessImage(src);

  const { createWorker } = await loadTesseract();
  const worker = await createWorker(toTesseractLang(langs));
  try {
    await worker.setParameters({ tessedit_pageseg_mode: '3' });
    const { data } = await worker.recognize(preprocessed);
    const text = data.text.trim();
    return {
      success: true,
      detectedLanguage: langs[0],
      text,
      confidence: data.confidence, // 0–100
      fields: parseKeyValuePairs(segmentLines(data)),
      rawJson: data,
    };
  } finally {
    await worker.terminate();
  }
};`})]})]})]})})})},we={title:"Utilities/File Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},v=()=>e.jsx(xe,{});v.storyName="fileToBase64";const C=()=>e.jsx(be,{});C.storyName="recognizeImageContent";v.__docgenInfo={description:"",methods:[],displayName:"FileToBase64"};C.__docgenInfo={description:"",methods:[],displayName:"RecognizeImageContent"};var Z,D,N;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:"() => <FileToBase64Page />",...(N=(D=v.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var O,U,M;C.parameters={...C.parameters,docs:{...(O=C.parameters)==null?void 0:O.docs,source:{originalSource:"() => <RecognizeImagePage />",...(M=(U=C.parameters)==null?void 0:U.docs)==null?void 0:M.source}}};const je=["FileToBase64","RecognizeImageContent"];export{v as FileToBase64,C as RecognizeImageContent,je as __namedExportsOrder,we as default};
