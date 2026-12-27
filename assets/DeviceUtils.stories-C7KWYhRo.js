import{g as d,s as h,b as l,w as ye,j as e,h as v,u as $,a as S,l as y,r as O,d as I,t as k,i as m,c as ke,o as a,e as C,p as P}from"./iframe-8L9OTVvQ.js";import"./preload-helper-Dp1pzeXC.js";const Ce=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),Pe=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Oe=()=>/Android/i.test(navigator.userAgent),Te=()=>/^((?!chrome|android).)*safari/i.test(navigator.userAgent),Me=()=>window.matchMedia("(prefers-color-scheme: dark)").matches,Ae=()=>navigator.onLine,Ne=async r=>{var o;if((o=navigator.clipboard)!=null&&o.writeText){await navigator.clipboard.writeText(r);return}const s=document.createElement("textarea");s.value=r,s.style.cssText="position:fixed;opacity:0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)},ze=(r,s)=>{const o=document.createElement("a");o.href=r,o.download=s||r.split("/").pop()||"download",document.body.appendChild(o),o.click(),document.body.removeChild(o)},De=r=>{window.open(r,"_blank","noopener,noreferrer")},q=()=>({width:window.innerWidth,height:window.innerHeight,deviceWidth:screen.width,deviceHeight:screen.height,pixelRatio:window.devicePixelRatio||1}),x=d.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:r})=>r};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,p=d.div`
  width: 100%;
  max-width: 760px;
`,u=d.div`
  background: ${h};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:r})=>r};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,g=d.div`
  background: ${({$bg:r})=>r};
  border-bottom: 2px solid ${({$border:r})=>r};
  padding: 2.8rem 3.2rem;
`,j=d.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:r})=>r};
  background: ${({$bg:r})=>r};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,b=d.code`
  font-size: 1.3rem;
  color: ${l.m400};
  margin-left: 1.2rem;
`,w=d.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${l.m600};
`,f=d.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,i=d.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:r})=>r};
  margin: 0 0 1.2rem;
`,n=d.code`
  background: ${l.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${l.m800};
`,c=d.pre`
  background: ${l.fill.m900};
  color: ${l.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,Le=d.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,Re=d.span`
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${l.m400};
`,Ue=d.span`
  font-size: 1.5rem;
  font-weight: 700;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  background: ${({$true:r,$trueColor:s,$falseColor:o})=>r?s:o};
  color: ${ye};
`,B=({value:r,trueColor:s,falseColor:o})=>e.jsxs(Le,{children:[e.jsx(Re,{children:"Live value on this device:"}),e.jsx(Ue,{$true:r,$trueColor:s,$falseColor:l.m300,children:String(r)})]}),G=d.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r};
  color: ${ye};
  transition: opacity 0.15s;
  &:hover {
    opacity: 0.85;
  }
  &:active {
    opacity: 0.7;
  }
`,Ie=d.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`,V=d.span`
  font-size: 1.3rem;
  padding: 0.4rem 1.2rem;
  border-radius: 6px;
  background: ${({$color:r})=>r}22;
  color: ${({$color:r})=>r};
  font-weight: 600;
`,_e=d.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,W=d.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${l.m50};
  color: ${l.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${l.m100};
`,H=d.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${l.m100};
`,Ee=d.code`
  font-weight: 700;
  color: ${({$color:r})=>r};
`,Be=()=>e.jsx(x,{$bg:v.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:v.m500,children:[e.jsxs(g,{$bg:h,$border:v.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:v.m900,$bg:v.m100,children:"isMobile"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"true"})," when the browser's User-Agent matches any known mobile platform (Android, iOS, BlackBerry, Opera Mini, etc.). Useful for conditionally rendering mobile-specific UI."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:v.m700,children:"Live Result"}),e.jsx(B,{value:Ce(),trueColor:v.m500})]}),e.jsxs("div",{children:[e.jsx(i,{$color:v.m700,children:"Usage"}),e.jsx(c,{children:`import isMobile from 'meticulous-ui/utils/isMobile';

if (isMobile()) {
  showMobileNav();
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:v.m700,children:"Source"}),e.jsx(c,{children:`const isMobile = () =>
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);`})]})]})]})})}),Fe=()=>e.jsx(x,{$bg:$.m100,children:e.jsx(p,{children:e.jsxs(u,{$accent:$.m600,children:[e.jsxs(g,{$bg:h,$border:$.m200,children:[e.jsxs("div",{children:[e.jsx(j,{$color:$.m900,$bg:$.m200,children:"isIOS"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"true"})," on iPhone, iPad, and iPod. Also handles iPadOS 13+ which reports as ",e.jsx(n,{children:"MacIntel"})," with touch points — a quirk Apple introduced when iPads gained desktop-class Safari."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:$.m700,children:"Live Result"}),e.jsx(B,{value:Pe(),trueColor:$.m600})]}),e.jsxs("div",{children:[e.jsx(i,{$color:$.m700,children:"Usage"}),e.jsx(c,{children:`import isIOS from 'meticulous-ui/utils/isIOS';

if (isIOS()) {
  // use WKWebView-safe workaround
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:$.m700,children:"Source"}),e.jsx(c,{children:`const isIOS = () =>
  /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);`})]})]})]})})}),We=()=>e.jsx(x,{$bg:S.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:S.m500,children:[e.jsxs(g,{$bg:h,$border:S.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:S.m900,$bg:S.m100,children:"isAndroid"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"true"})," when the User-Agent string contains ",e.jsx(n,{children:"Android"}),". Covers Chrome for Android, Samsung Browser, and all standard Android WebViews."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:S.m700,children:"Live Result"}),e.jsx(B,{value:Oe(),trueColor:S.m500})]}),e.jsxs("div",{children:[e.jsx(i,{$color:S.m700,children:"Usage"}),e.jsx(c,{children:`import isAndroid from 'meticulous-ui/utils/isAndroid';

if (isAndroid()) {
  requestAndroidPermission('camera');
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:S.m700,children:"Source"}),e.jsx(c,{children:"const isAndroid = () => /Android/i.test(navigator.userAgent);"})]})]})]})})}),He=()=>e.jsx(x,{$bg:y.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:y.m500,children:[e.jsxs(g,{$bg:h,$border:y.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:y.m900,$bg:y.m100,children:"isSafari"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"true"})," only for genuine Safari. Chrome and Android browsers also include ",e.jsx(n,{children:"Safari"})," in their UA strings — this regex excludes them by requiring the absence of ",e.jsx(n,{children:"Chrome"})," and ",e.jsx(n,{children:"Android"}),"."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:y.m700,children:"Live Result"}),e.jsx(B,{value:Te(),trueColor:y.m500})]}),e.jsxs("div",{children:[e.jsx(i,{$color:y.m700,children:"Usage"}),e.jsx(c,{children:`import isSafari from 'meticulous-ui/utils/isSafari';

if (isSafari()) {
  // apply webkit-specific audio workaround
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:y.m700,children:"Source"}),e.jsx(c,{children:"const isSafari = () => /^((?!chrome|android).)*safari/i.test(navigator.userAgent);"})]})]})]})})}),Ve=()=>{const[r,s]=O.useState(Me());return O.useEffect(()=>{const o=window.matchMedia("(prefers-color-scheme: dark)"),t=T=>s(T.matches);return o.addEventListener("change",t),()=>o.removeEventListener("change",t)},[]),e.jsx(x,{$bg:I.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:I.m500,children:[e.jsxs(g,{$bg:h,$border:I.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:I.m900,$bg:I.m100,children:"isDarkMode"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"true"})," when the OS/browser is set to dark color scheme, using the"," ",e.jsx(n,{children:"prefers-color-scheme"})," media query. The live badge below reacts in real time — toggle your OS theme to see it update."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:I.m700,children:"Live Result"}),e.jsx(B,{value:r,trueColor:I.m500})]}),e.jsxs("div",{children:[e.jsx(i,{$color:I.m700,children:"Usage"}),e.jsx(c,{children:`import isDarkMode from 'meticulous-ui/utils/isDarkMode';

const theme = isDarkMode() ? darkTheme : lightTheme;`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:I.m700,children:"Source"}),e.jsx(c,{children:"const isDarkMode = () => window.matchMedia('(prefers-color-scheme: dark)').matches;"})]})]})]})})})},Ge=()=>{const[r,s]=O.useState(Ae());return O.useEffect(()=>{const o=()=>s(!0),t=()=>s(!1);return window.addEventListener("online",o),window.addEventListener("offline",t),()=>{window.removeEventListener("online",o),window.removeEventListener("offline",t)}},[]),e.jsx(x,{$bg:k.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:k.m500,children:[e.jsxs(g,{$bg:h,$border:k.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:k.m900,$bg:k.m100,children:"isOnline"}),e.jsx(b,{children:"() → boolean"})]}),e.jsxs(w,{children:["Returns ",e.jsx(n,{children:"navigator.onLine"}),". The live badge below listens to the browser's"," ",e.jsx(n,{children:"online"})," and ",e.jsx(n,{children:"offline"})," events and updates automatically — disconnect your network to see it flip."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:k.m700,children:"Live Result"}),e.jsx(B,{value:r,trueColor:k.m500})]}),e.jsxs("div",{children:[e.jsx(i,{$color:k.m700,children:"Usage"}),e.jsx(c,{children:`import isOnline from 'meticulous-ui/utils/isOnline';

if (!isOnline()) {
  showOfflineBanner();
}`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:k.m700,children:"Source"}),e.jsx(c,{children:"const isOnline = () => navigator.onLine;"})]})]})]})})})},qe=()=>{const[r,s]=O.useState(null),o="Hello from meticulous-ui!",t=async()=>{try{await Ne(o),s("copied")}catch(T){s("error")}setTimeout(()=>s(null),2e3)};return e.jsx(x,{$bg:m.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:m.m500,children:[e.jsxs(g,{$bg:h,$border:m.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:m.m900,$bg:m.m100,children:"copyToClipboard"}),e.jsx(b,{children:"(text: string) → Promise<void>"})]}),e.jsxs(w,{children:["Copies text to the clipboard using the async ",e.jsx(n,{children:"navigator.clipboard"})," API when available, falling back to ",e.jsx(n,{children:"document.execCommand('copy')"})," for older browsers."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Demo"}),e.jsxs(Ie,{children:[e.jsxs(G,{$bg:m.fill.m500,onClick:t,children:['Copy "',o,'"']}),r==="copied"&&e.jsx(V,{$color:m.m600,children:"Copied to clipboard!"}),r==="error"&&e.jsx(V,{$color:ke.m600,children:"Failed — check permissions"})]})]}),e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Usage"}),e.jsx(c,{children:`import copyToClipboard from 'meticulous-ui/utils/copyToClipboard';

await copyToClipboard('https://example.com/share/abc123');`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:m.m700,children:"Source"}),e.jsx(c,{children:`const copyToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const el = document.createElement('textarea');
  el.value = text;
  el.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(el);
  el.select();
  document.execCommand('copy');
  document.body.removeChild(el);
};`})]})]})]})})})},Ke=()=>{const[r,s]=O.useState(!1),o=()=>{const t=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><circle cx="50" cy="50" r="40" fill="${a.m500}"/></svg>`,T=new Blob([t],{type:"image/svg+xml"}),F=URL.createObjectURL(T);ze(F,"sample.svg"),URL.revokeObjectURL(F),s(!0),setTimeout(()=>s(!1),2e3)};return e.jsx(x,{$bg:a.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:a.m500,children:[e.jsxs(g,{$bg:h,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:a.m900,$bg:a.m100,children:"downloadFile"}),e.jsx(b,{children:"(url: string, filename?: string) → void"})]}),e.jsxs(w,{children:["Triggers a file download by creating a temporary ",e.jsx(n,{children:"<a>"})," element with the ",e.jsx(n,{children:"download"})," attribute. ",e.jsx(n,{children:"filename"})," is optional — when omitted it is inferred from the URL path."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Demo"}),e.jsxs(Ie,{children:[e.jsx(G,{$bg:a.fill.m500,onClick:o,children:"Download sample.svg"}),r&&e.jsx(V,{$color:a.m700,children:"Download triggered!"})]})]}),e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Usage"}),e.jsx(c,{children:`import downloadFile from 'meticulous-ui/utils/downloadFile';

// with explicit filename
downloadFile('https://api.example.com/report', 'report-2024.pdf');

// filename inferred from URL → 'invoice.pdf'
downloadFile('https://cdn.example.com/files/invoice.pdf');`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:a.m700,children:"Source"}),e.jsx(c,{children:`const downloadFile = (url, filename) => {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || url.split('/').pop() || 'download';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};`})]})]})]})})})},Je=()=>e.jsx(x,{$bg:C.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:C.m500,children:[e.jsxs(g,{$bg:h,$border:C.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:C.m900,$bg:C.m100,children:"openInNewTab"}),e.jsx(b,{children:"(url: string) → void"})]}),e.jsxs(w,{children:["Opens a URL in a new browser tab with ",e.jsx(n,{children:"noopener,noreferrer"})," set to prevent the new page from accessing ",e.jsx(n,{children:"window.opener"})," — a simple security best practice for external links."]})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:C.m700,children:"Demo"}),e.jsx(G,{$bg:C.fill.m600,onClick:()=>De("https://meticulous-ui.vercel.app"),children:"Open meticulous-ui docs in new tab"})]}),e.jsxs("div",{children:[e.jsx(i,{$color:C.m700,children:"Usage"}),e.jsx(c,{children:`import openInNewTab from 'meticulous-ui/utils/openInNewTab';

openInNewTab('https://docs.example.com');`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:C.m700,children:"Source"}),e.jsx(c,{children:`const openInNewTab = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};`})]})]})]})})}),Qe=()=>{const[r,s]=O.useState(q());O.useEffect(()=>{const t=()=>s(q());return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]);const o=[{key:"width",label:"Viewport width",desc:"window.innerWidth"},{key:"height",label:"Viewport height",desc:"window.innerHeight"},{key:"deviceWidth",label:"Device screen width",desc:"screen.width"},{key:"deviceHeight",label:"Device screen height",desc:"screen.height"},{key:"pixelRatio",label:"Device pixel ratio",desc:"window.devicePixelRatio"}];return e.jsx(x,{$bg:P.m50,children:e.jsx(p,{children:e.jsxs(u,{$accent:P.m500,children:[e.jsxs(g,{$bg:h,$border:P.m100,children:[e.jsxs("div",{children:[e.jsx(j,{$color:P.m900,$bg:P.m100,children:"getScreenSize"}),e.jsx(b,{children:"() → { width, height, deviceWidth, deviceHeight, pixelRatio }"})]}),e.jsx(w,{children:"Returns an object with the current viewport dimensions, physical screen dimensions, and device pixel ratio. The live table below updates as you resize the window."})]}),e.jsxs(f,{children:[e.jsxs("div",{children:[e.jsx(i,{$color:P.m700,children:"Live Values"}),e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(W,{children:"Property"}),e.jsx(W,{children:"Live Value"}),e.jsx(W,{children:"Source"})]})}),e.jsx("tbody",{children:o.map(({key:t,label:T,desc:F})=>e.jsxs("tr",{children:[e.jsx(H,{children:T}),e.jsx(H,{children:e.jsx(Ee,{$color:P.m700,children:r[t]})}),e.jsx(H,{style:{color:l.m400,fontSize:"1.2rem"},children:F})]},t))})]})]}),e.jsxs("div",{children:[e.jsx(i,{$color:P.m700,children:"Usage"}),e.jsx(c,{children:`import getScreenSize from 'meticulous-ui/utils/getScreenSize';

const { width, height, pixelRatio } = getScreenSize();

if (width < 768) renderMobileLayout();`})]}),e.jsxs("div",{children:[e.jsx(i,{$color:P.m700,children:"Source"}),e.jsx(c,{children:`const getScreenSize = () => ({
  width: window.innerWidth,
  height: window.innerHeight,
  deviceWidth: screen.width,
  deviceHeight: screen.height,
  pixelRatio: window.devicePixelRatio || 1,
});`})]})]})]})})})},Ze={title:"Utilities/Device Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},M=()=>e.jsx(Be,{});M.storyName="isMobile";const A=()=>e.jsx(Fe,{});A.storyName="isIOS";const N=()=>e.jsx(We,{});N.storyName="isAndroid";const z=()=>e.jsx(He,{});z.storyName="isSafari";const D=()=>e.jsx(Ve,{});D.storyName="isDarkMode";const L=()=>e.jsx(Ge,{});L.storyName="isOnline";const R=()=>e.jsx(qe,{});R.storyName="copyToClipboard";const U=()=>e.jsx(Ke,{});U.storyName="downloadFile";const _=()=>e.jsx(Je,{});_.storyName="openInNewTab";const E=()=>e.jsx(Qe,{});E.storyName="getScreenSize";M.__docgenInfo={description:"",methods:[],displayName:"IsMobile"};A.__docgenInfo={description:"",methods:[],displayName:"IsIOS"};N.__docgenInfo={description:"",methods:[],displayName:"IsAndroid"};z.__docgenInfo={description:"",methods:[],displayName:"IsSafari"};D.__docgenInfo={description:"",methods:[],displayName:"IsDarkMode"};L.__docgenInfo={description:"",methods:[],displayName:"IsOnline"};R.__docgenInfo={description:"",methods:[],displayName:"CopyToClipboard"};U.__docgenInfo={description:"",methods:[],displayName:"DownloadFile"};_.__docgenInfo={description:"",methods:[],displayName:"OpenInNewTab"};E.__docgenInfo={description:"",methods:[],displayName:"GetScreenSize"};var K,J,Q;M.parameters={...M.parameters,docs:{...(K=M.parameters)==null?void 0:K.docs,source:{originalSource:"() => <IsMobilePage />",...(Q=(J=M.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Y,Z;A.parameters={...A.parameters,docs:{...(X=A.parameters)==null?void 0:X.docs,source:{originalSource:"() => <IsIOSPage />",...(Z=(Y=A.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,re,ie;N.parameters={...N.parameters,docs:{...(ee=N.parameters)==null?void 0:ee.docs,source:{originalSource:"() => <IsAndroidPage />",...(ie=(re=N.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var se,oe,ne;z.parameters={...z.parameters,docs:{...(se=z.parameters)==null?void 0:se.docs,source:{originalSource:"() => <IsSafariPage />",...(ne=(oe=z.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};var de,ce,te;D.parameters={...D.parameters,docs:{...(de=D.parameters)==null?void 0:de.docs,source:{originalSource:"() => <IsDarkModePage />",...(te=(ce=D.parameters)==null?void 0:ce.docs)==null?void 0:te.source}}};var le,ae,he;L.parameters={...L.parameters,docs:{...(le=L.parameters)==null?void 0:le.docs,source:{originalSource:"() => <IsOnlinePage />",...(he=(ae=L.parameters)==null?void 0:ae.docs)==null?void 0:he.source}}};var me,xe,pe;R.parameters={...R.parameters,docs:{...(me=R.parameters)==null?void 0:me.docs,source:{originalSource:"() => <CopyToClipboardPage />",...(pe=(xe=R.parameters)==null?void 0:xe.docs)==null?void 0:pe.source}}};var ue,ge,je;U.parameters={...U.parameters,docs:{...(ue=U.parameters)==null?void 0:ue.docs,source:{originalSource:"() => <DownloadFilePage />",...(je=(ge=U.parameters)==null?void 0:ge.docs)==null?void 0:je.source}}};var be,we,fe;_.parameters={..._.parameters,docs:{...(be=_.parameters)==null?void 0:be.docs,source:{originalSource:"() => <OpenInNewTabPage />",...(fe=(we=_.parameters)==null?void 0:we.docs)==null?void 0:fe.source}}};var ve,$e,Se;E.parameters={...E.parameters,docs:{...(ve=E.parameters)==null?void 0:ve.docs,source:{originalSource:"() => <GetScreenSizePage />",...(Se=($e=E.parameters)==null?void 0:$e.docs)==null?void 0:Se.source}}};const er=["IsMobile","IsIOS","IsAndroid","IsSafari","IsDarkMode","IsOnline","CopyToClipboard","DownloadFile","OpenInNewTab","GetScreenSize"];export{R as CopyToClipboard,U as DownloadFile,E as GetScreenSize,N as IsAndroid,D as IsDarkMode,A as IsIOS,M as IsMobile,L as IsOnline,z as IsSafari,_ as OpenInNewTab,er as __namedExportsOrder,Ze as default};
