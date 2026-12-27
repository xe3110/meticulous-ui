import{g as t,v as D,s as W,b as o,w as Ie,c as Y,r as f,j as e,t as R}from"./iframe-8L9OTVvQ.js";import{_ as ce}from"./preload-helper-Dp1pzeXC.js";let te=null;const Ee=()=>(te||(te=ce(()=>import("https://esm.sh/qrcode@1"),[],import.meta.url)),te),de=r=>/^#[0-9a-fA-F]{6}$/.test(r)?r+"ff":r,Ge=async(r,i={})=>{var p,m;try{const{width:a=256,errorCorrectionLevel:h="M",margin:w=2,darkColor:C="#000000ff",lightColor:s="#ffffffff"}=i,b=JSON.stringify(r);if(!b||b==="undefined")return{success:!1,error:"Input is not JSON-serialisable."};const c=await Ee();return{success:!0,dataUrl:await((m=(p=c.default)==null?void 0:p.toDataURL)!=null?m:c.toDataURL)(b,{width:a,margin:w,errorCorrectionLevel:h,color:{dark:de(C),light:de(s)}}),text:b,byteSize:new TextEncoder().encode(b).length}}catch(a){return{success:!1,error:a.message}}};let re=null;const Ae=()=>(re||(re=ce(()=>import("https://esm.sh/@zxing/library@0.21.3"),[],import.meta.url)),re);let ne=null;const Oe=()=>(ne||(ne=ce(()=>import("https://esm.sh/jsqr@1"),[],import.meta.url)),ne),Be=r=>new Promise((i,p)=>{if(typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement&&r.complete&&r.naturalWidth>0)return i({img:r,revoke:!1});let m,a;if(typeof r=="string")m=r,a=!1;else if(typeof Blob!="undefined"&&r instanceof Blob)m=URL.createObjectURL(r),a=!0;else if(typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement)m=r.toDataURL(),a=!1;else if(typeof ImageData!="undefined"&&r instanceof ImageData){const w=document.createElement("canvas");w.width=r.width,w.height=r.height,w.getContext("2d").putImageData(r,0,0),m=w.toDataURL(),a=!1}else if(typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement)m=r.src,a=!1;else return p(new TypeError("Unsupported source type."));const h=new Image;h.onload=()=>i({img:h,revoke:a,objectUrl:m}),h.onerror=()=>{a&&URL.revokeObjectURL(m),p(new Error("Image failed to load."))},h.src=m}),me=(r,i=1)=>{const p=(r.naturalWidth||r.width)*i,m=(r.naturalHeight||r.height)*i,a=document.createElement("canvas");a.width=p,a.height=m;const h=a.getContext("2d");return h.imageSmoothingEnabled=!1,h.fillStyle="#ffffff",h.fillRect(0,0,p,m),h.drawImage(r,0,0,p,m),{canvas:a,ctx:h,w:p,h:m}},ue=async r=>{var p,m,a,h,w,C,s,b;const i=[];try{if(r==null)return{success:!1,error:"No source provided."};let c,k,v;try{({img:c,revoke:k,objectUrl:v}=await Be(r))}catch(d){return{success:!1,error:`Could not load image: ${d.message}`}}const S=c.naturalWidth||c.width,g=c.naturalHeight||c.height;if(i.push(`img ${S}×${g}`),S===0||g===0)return k&&URL.revokeObjectURL(v),{success:!1,error:"Image has zero dimensions."};const{canvas:j,ctx:$,w:x,h:y}=me(c,1),{canvas:A,ctx:q}=me(c,4);k&&URL.revokeObjectURL(v);const l=$.getImageData(0,0,x,y).data,T=(d,Q)=>{const n=(Q*x+d)*4;return`(${l[n]},${l[n+1]},${l[n+2]})`};i.push(`pixels tl=${T(0,0)} center=${T(Math.floor(x/2),Math.floor(y/2))} m10%=${T(Math.round(x*.1),Math.round(y*.1))}`);{const d=Math.floor(y/2);let Q=0,n=l[d*x*4]>127;for(let u=1;u<x;u++){const U=l[(d*x+u)*4]>127;U!==n&&(Q++,n=U)}i.push(`mid-row transitions: ${Q}`)}let L=null,O=null;if(typeof BarcodeDetector=="undefined")i.push("BarcodeDetector: not available");else try{if(!(await BarcodeDetector.getSupportedFormats()).includes("qr_code"))i.push("BarcodeDetector: qr_code not in supported formats");else{const Q=new BarcodeDetector({formats:["qr_code"]});let n=await Q.detect(c);if(n.length)L=n[0].rawValue,O="BarcodeDetector",i.push("BarcodeDetector: found via img");else{i.push("BarcodeDetector (img): 0 results");try{const u=await createImageBitmap(c);n=await Q.detect(u),n.length?(L=n[0].rawValue,O="BarcodeDetector",i.push("BarcodeDetector: found via ImageBitmap(img)")):i.push("BarcodeDetector (ImageBitmap): 0 results")}catch(u){i.push(`BarcodeDetector ImageBitmap: threw "${(p=u==null?void 0:u.message)!=null?p:u}"`)}}}}catch(d){i.push(`BarcodeDetector: threw "${(m=d==null?void 0:d.message)!=null?m:d}"`)}if(L===null)try{const d=await Ae(),{MultiFormatReader:Q,BinaryBitmap:n,HybridBinarizer:u,HTMLCanvasElementLuminanceSource:U,DecodeHintType:z,BarcodeFormat:J}=d,E=(B,ee)=>{var le;if(typeof U!="function")return null;const Z=new Q;try{const I=new Map;z&&J&&(I.set(z.POSSIBLE_FORMATS,[J.QR_CODE]),I.set(z.TRY_HARDER,!0)),I.size&&Z.setHints(I)}catch(I){}try{const I=new U(B),N=new n(new u(I)),K=Z.decode(N);if(K)return i.push(`@zxing ${ee}: found QR`),K.getText()}catch(I){const N=(le=I==null?void 0:I.message)!=null?le:String(I),K=N.includes("Not Found")||N.includes("NotFoundException")||N.includes("No Multi");i.push(`@zxing ${ee}: ${K?"no QR found":`threw "${N}"`}`)}return null};L=(a=E(j,"1×"))!=null?a:E(A,"4×"),L!==null&&(O="@zxing/library")}catch(d){i.push(`@zxing/library: load failed — "${(h=d==null?void 0:d.message)!=null?h:d}"`)}if(L===null)try{const d=await Oe(),Q=(w=d.default)!=null?w:d;if(typeof Q!="function")i.push(`jsQR: not a function (got ${typeof((C=d.default)!=null?C:d)})`);else{const n=(u,U,z,J)=>{const E=u.getImageData(0,0,U,z),B=(Math.floor(z/2)*U+Math.floor(U/2))*4;if(E.data[B]>200)return i.push(`jsQR ${J}: canvas appears blank (center pixel white), skipping`),null;const Z=Q(E.data,U,z,{inversionAttempts:"attemptBoth"});return Z?(i.push(`jsQR ${J}: found QR`),Z.data):(i.push(`jsQR ${J}: null`),null)};L=(s=n($,x,y,"1×"))!=null?s:n(q,A.width,A.height,"4×"),L!==null&&(O="jsQR")}}catch(d){i.push(`jsQR: threw "${(b=d==null?void 0:d.message)!=null?b:String(d)}"`)}if(L===null)return{success:!1,error:`No QR code detected. Details: ${i.join(" | ")}`};let V;try{V=JSON.parse(L)}catch(d){return{success:!1,error:`QR decoded, but content is not valid JSON: ${L.slice(0,120)}`}}return{success:!0,json:V,text:L,source:O}}catch(c){return{success:!1,error:c.message}}},_e=t.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${D.m50};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,Ne=t.div`
  width: 100%;
  max-width: 760px;
`,Pe=t.div`
  background: ${W};
  border-radius: 14px;
  border-left: 6px solid ${D.m500};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,Fe=t.div`
  background: ${W};
  border-bottom: 2px solid ${D.m100};
  padding: 2.8rem 3.2rem;
`,He=t.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${D.m900};
  background: ${D.m100};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,Me=t.code`
  font-size: 1.3rem;
  color: ${o.m400};
  margin-left: 1.2rem;
`,ge=t.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${o.m600};
`,We=t.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,qe=t.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${D.m700};
  margin: 0 0 1.2rem;
`,G=t.code`
  background: ${o.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${o.m800};
`,oe=t.pre`
  background: ${o.fill.m900};
  color: ${o.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,Ve=t.button`
  padding: 1rem 2.4rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: 600;
  background: ${({$bg:r})=>r!=null?r:D.m500};
  color: ${Ie};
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
`,Je=t.textarea`
  width: 100%;
  min-height: 14rem;
  padding: 1.2rem 1.6rem;
  font-size: 1.3rem;
  font-family: monospace;
  border: 1.5px solid ${o.m200};
  border-radius: 8px;
  background: ${o.m50};
  color: ${o.m900};
  resize: vertical;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${D.m400};
  }
`,se=t.div`
  margin-top: 1.6rem;
  background: ${Y.m50};
  border-left: 3px solid ${Y.m300};
  border-radius: 8px;
  padding: 1.4rem 1.8rem;
  font-size: 1.3rem;
  color: ${Y.m800};
`,Ze=t.p`
  font-size: 1.2rem;
  color: ${Y.m600};
  margin: 0.6rem 0 0;
`,pe=t.div`
  display: flex;
  gap: 3.2rem;
  align-items: flex-start;
  flex-wrap: wrap;
  margin-top: 1.6rem;
`,Jt=t.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  flex: 1;
  min-width: 14rem;
`,Et=t.div`
  background: ${({$bg:r})=>r};
  border-radius: 10px;
  padding: 1.2rem 2rem;
`,At=t.div`
  font-size: 2.4rem;
  font-weight: 800;
  color: ${({$color:r})=>r};
  line-height: 1;
`,Ot=t.div`
  font-size: 1.1rem;
  color: ${o.m500};
  margin-top: 0.4rem;
`,ie=t.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-top: 1.2rem;
`,Ye=t.select`
  font-size: 1.3rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  border: 1.5px solid ${o.m200};
  background: ${W};
  color: ${o.m800};

  &:focus {
    outline: none;
    border-color: ${D.m400};
  }
`,Ke=t.input`
  font-size: 1.3rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  border: 1.5px solid ${o.m200};
  background: ${W};
  color: ${o.m800};
  width: 8rem;

  &:focus {
    outline: none;
    border-color: ${D.m400};
  }
`,Xe=t.div`
  min-height: 100vh;
  background: ${o.m100};
  padding: 4rem 2rem;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: flex-start;
`,et=t.div`
  width: 100%;
  max-width: 900px;
`,tt=t.div`
  background: ${W};
  border-radius: 16px;
  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`,rt=t.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 2.8rem 3.2rem;
  gap: 2rem;
  flex-wrap: wrap;
`,nt=t.div``,ot=t.h1`
  font-size: 2.4rem;
  font-weight: 800;
  color: ${o.m900};
  margin: 0;
  line-height: 1.2;
`,st=t.span`
  color: ${D.m500};
`,it=t.p`
  font-size: 1.4rem;
  color: ${o.m400};
  margin: 0.6rem 0 0;
`,at=t.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  flex-shrink: 0;
`,ct=t.a`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 2rem;
  border-radius: 10px;
  background: ${({$disabled:r})=>r?o.m200:D.m500};
  color: ${Ie};
  font-size: 1.4rem;
  font-weight: 600;
  text-decoration: none;
  cursor: ${({$disabled:r})=>r?"not-allowed":"pointer"};
  transition: opacity 0.15s;
  &:hover {
    opacity: ${({$disabled:r})=>r?1:.85};
  }
`,lt=t.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.8rem;
  border-radius: 10px;
  background: transparent;
  border: 1.5px solid ${o.m200};
  color: ${o.m600};
  font-size: 1.4rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.15s,
    color 0.15s;
  &:hover {
    border-color: ${o.m400};
    color: ${o.m800};
  }
`,dt=t.hr`
  border: none;
  border-top: 1.5px solid ${o.m100};
  margin: 0;
`,mt=t.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
`,ut=t.div`
  padding: 3.2rem;
  border-right: 1.5px solid ${o.m100};
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`,gt=t.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
`,P=t.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,F=t.label`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${o.m700};
`,he=t.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
`,fe=t.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`,xe=t.label`
  position: relative;
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 8px;
  border: 1.5px solid ${o.m200};
  background: ${({$color:r})=>r};
  cursor: pointer;
  flex-shrink: 0;
  overflow: hidden;

  input[type='color'] {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
  }
`,be=t.input`
  font-size: 1.3rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  border: 1.5px solid ${o.m200};
  background: ${W};
  color: ${o.m800};
  font-family: monospace;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${D.m400};
  }
`,pt=t.div`
  border: 2px dashed ${({$over:r})=>r?D.m400:o.m200};
  border-radius: 10px;
  background: ${({$over:r})=>r?D.m50:o.m50};
  padding: 2.4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  cursor: pointer;
  transition:
    border-color 0.15s,
    background 0.15s;
  min-height: 9rem;

  &:hover {
    border-color: ${o.m300};
    background: ${o.m100};
  }
`,ht=t.div`
  font-size: 2.4rem;
`,ft=t.p`
  font-size: 1.3rem;
  color: ${o.m400};
  margin: 0;
  text-align: center;
`,xt=t.img`
  width: 4.8rem;
  height: 4.8rem;
  object-fit: contain;
  border-radius: 6px;
`,bt=t.p`
  font-size: 1.2rem;
  color: ${o.m500};
  margin: 0;
  max-width: 24ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,jt=t.button`
  background: none;
  border: none;
  color: ${Y.m600};
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  align-self: flex-start;
`,vt=t.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${o.m400};
  margin: 0;
`,wt=t.div`
  width: 100%;
  aspect-ratio: 1;
  max-width: 28rem;
  background: ${o.m50};
  border-radius: 12px;
  border: 1.5px solid ${o.m100};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,yt=t.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`,$t=t.p`
  font-size: 1.3rem;
  color: ${o.m400};
  margin: 0;
  text-align: center;
`,Rt=t.p`
  font-size: 1.3rem;
  color: ${o.m400};
  margin: 0;
`,Ct=(r,i)=>new Promise(p=>{const m=URL.createObjectURL(i),a=new Image;a.onload=()=>{const{width:h,height:w}=a,C=document.createElement("canvas");C.width=h,C.height=w;const s=C.getContext("2d");s.drawImage(a,0,0);const b=new Image;b.onload=()=>{const c=h*.24,k=(h-c)/2,v=(w-c)/2,S=c*.14,g=k-S,j=v-S,$=c+S*2,x=c+S*2,y=10;s.fillStyle="#ffffff",s.beginPath(),s.moveTo(g+y,j),s.lineTo(g+$-y,j),s.quadraticCurveTo(g+$,j,g+$,j+y),s.lineTo(g+$,j+x-y),s.quadraticCurveTo(g+$,j+x,g+$-y,j+x),s.lineTo(g+y,j+x),s.quadraticCurveTo(g,j+x,g,j+x-y),s.lineTo(g,j+y),s.quadraticCurveTo(g,j,g+y,j),s.closePath(),s.fill(),s.drawImage(b,k,v,c,c),URL.revokeObjectURL(m),p(C.toDataURL("image/png"))},b.onerror=()=>{URL.revokeObjectURL(m),p(r)},b.src=m},a.onerror=()=>p(r),a.src=r}),je={user:{id:"u_8821",name:"Lionel Messi",role:"admin"},session:{token:"eyJhbGciOiJIUzI1NiJ9.abc",expiresAt:"2026-06-01T00:00:00Z"},permissions:["read","write","delete"]},ve="#000000",we="#ffffff",ye=400,$e="H",St=()=>{const[r,i]=f.useState(JSON.stringify(je,null,2)),[p,m]=f.useState(null),[a,h]=f.useState(ye),[w,C]=f.useState($e),[s,b]=f.useState(ve),[c,k]=f.useState(we),[v,S]=f.useState(null),[g,j]=f.useState(null),[$,x]=f.useState(null),[y,A]=f.useState(!1),[q,_]=f.useState(!1),l=f.useRef(null),T=f.useRef(null),L=f.useCallback(async(n,u)=>{if(u.parseError){x(null);return}let U;try{U=JSON.parse(n)}catch(z){x(null);return}A(!0);try{const z=B=>/^#[0-9a-fA-F]{6}$/.test(B)?B+"ff":B,J=await Ge(U,{width:Number(u.width),errorCorrectionLevel:u.ecLevel,darkColor:z(u.darkColor),lightColor:z(u.lightColor)});if(!J.success){x(null);return}let E=J.dataUrl;u.logoFile&&(E=await Ct(E,u.logoFile)),x(E)}catch(z){x(null)}finally{A(!1)}},[]);f.useEffect(()=>(l.current&&clearTimeout(l.current),l.current=setTimeout(()=>L(r,{parseError:p,width:a,ecLevel:w,darkColor:s,lightColor:c,logoFile:v}),300),()=>clearTimeout(l.current)),[r,p,a,w,s,c,v,L]);const O=n=>{i(n);try{JSON.parse(n),m(null)}catch(u){m(u.message)}},V=n=>{!n||!n.type.startsWith("image/")||(g&&URL.revokeObjectURL(g),S(n),j(URL.createObjectURL(n)))},d=()=>{i(JSON.stringify(je,null,2)),m(null),h(ye),C($e),b(ve),k(we),g&&URL.revokeObjectURL(g),S(null),j(null)},Q=n=>{var u;n.preventDefault(),_(!1),V((u=n.dataTransfer.files)==null?void 0:u[0])};return e.jsx(Xe,{children:e.jsx(et,{children:e.jsxs(tt,{children:[e.jsxs(rt,{children:[e.jsxs(nt,{children:[e.jsxs(ot,{children:["QR Code ",e.jsx(st,{children:"Generator"})]}),e.jsx(it,{children:"Generate scannable QR codes from JSON objects."})]}),e.jsxs(at,{children:[e.jsx(ct,{href:$||"#",download:"qr.png",$disabled:!$,onClick:n=>{$||n.preventDefault()},children:"↓ Download PNG"}),e.jsx(lt,{onClick:d,children:"↺ Reset"})]})]}),e.jsx(dt,{}),e.jsxs(mt,{children:[e.jsxs(ut,{children:[e.jsxs(P,{children:[e.jsx(F,{children:"Content"}),e.jsx(Je,{value:r,onChange:n=>O(n.target.value),spellCheck:!1,style:{minHeight:"12rem"}}),p&&e.jsxs(Ze,{children:["⚠ Invalid JSON — ",p]})]}),e.jsxs(he,{children:[e.jsxs(P,{children:[e.jsx(F,{children:"Size (px)"}),e.jsx(Ke,{type:"number",min:64,max:1024,step:32,value:a,onChange:n=>h(n.target.value)})]}),e.jsxs(P,{children:[e.jsx(F,{children:"Error Correction"}),e.jsxs(Ye,{value:w,onChange:n=>C(n.target.value),children:[e.jsx("option",{value:"L",children:"Low (7%)"}),e.jsx("option",{value:"M",children:"Medium (15%)"}),e.jsx("option",{value:"Q",children:"Quartile (25%)"}),e.jsx("option",{value:"H",children:"High (30%)"})]})]})]}),e.jsxs(he,{children:[e.jsxs(P,{children:[e.jsx(F,{children:"QR Color"}),e.jsxs(fe,{children:[e.jsx(xe,{$color:s,children:e.jsx("input",{type:"color",value:s,onChange:n=>b(n.target.value)})}),e.jsx(be,{value:s,maxLength:7,onChange:n=>{/^#[0-9a-fA-F]{0,6}$/.test(n.target.value)&&b(n.target.value)}})]})]}),e.jsxs(P,{children:[e.jsx(F,{children:"Background"}),e.jsxs(fe,{children:[e.jsx(xe,{$color:c,children:e.jsx("input",{type:"color",value:c,onChange:n=>k(n.target.value)})}),e.jsx(be,{value:c,maxLength:7,onChange:n=>{/^#[0-9a-fA-F]{0,6}$/.test(n.target.value)&&k(n.target.value)}})]})]})]}),e.jsxs(P,{children:[e.jsx(F,{children:"Logo (Optional)"}),e.jsxs(pt,{$over:q,onDragOver:n=>{n.preventDefault(),_(!0)},onDragLeave:()=>_(!1),onDrop:Q,onClick:()=>{var n;return(n=T.current)==null?void 0:n.click()},children:[e.jsx("input",{ref:T,type:"file",accept:"image/*",style:{display:"none"},onChange:n=>{var u;return V((u=n.target.files)==null?void 0:u[0])}}),g?e.jsxs(e.Fragment,{children:[e.jsx(xt,{src:g,alt:"Logo preview"}),e.jsx(bt,{children:v==null?void 0:v.name})]}):e.jsxs(e.Fragment,{children:[e.jsx(ht,{children:"🖼"}),e.jsx(ft,{children:"Drag & drop logo or click to upload"})]})]}),g&&e.jsx(jt,{onClick:n=>{n.stopPropagation(),URL.revokeObjectURL(g),S(null),j(null)},children:"Remove logo"})]})]}),e.jsxs(gt,{children:[e.jsx(vt,{children:"Live Preview"}),e.jsx(wt,{children:$?e.jsx(yt,{src:$,alt:"Generated QR code"}):e.jsx($t,{children:p?"Fix JSON to preview":"Generating…"})}),e.jsx(Rt,{children:"Scan with your phone to test"})]})]})]})})})},Lt=t(_e)`
  background: ${R.m50};
`,Dt=t(Pe)`
  border-left-color: ${R.m500};
`,kt=t(Fe)`
  border-bottom-color: ${R.m100};
`,Qt=t(He)`
  color: ${R.m900};
  background: ${R.m100};
`,X=t(qe)`
  color: ${R.m700};
`,Re=t(Ve)`
  background: ${R.fill.m500};
`,Tt=t.label`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.9rem 2rem;
  border-radius: 8px;
  border: 1.5px dashed ${R.m300};
  background: ${R.m50};
  color: ${R.m700};
  font-size: 1.35rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${R.m100};
  }

  input {
    display: none;
  }
`,Ce=t.img`
  max-width: 18rem;
  max-height: 18rem;
  border-radius: 10px;
  border: 1px solid ${o.m100};
  object-fit: contain;
  display: block;
`,ae=t.pre`
  background: ${R.m50};
  color: ${R.m900};
  border: 1.5px solid ${R.m200};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
  flex: 1;
`,Se=t.span`
  display: inline-block;
  padding: 0.3rem 0.9rem;
  border-radius: 99px;
  font-size: 1.1rem;
  font-weight: 700;
  background: ${R.m100};
  color: ${R.m800};
  margin-left: 1rem;
  vertical-align: middle;
`,Ut=t.hr`
  border: none;
  border-top: 2px dashed ${R.m200};
  margin: 0;
`,Le={ok:!0,env:"test"},zt=()=>{const[r,i]=f.useState(""),[p,m]=f.useState(null),[a,h]=f.useState(null),[w,C]=f.useState(!1),[s,b]=f.useState(null),[c,k]=f.useState(null),[v,S]=f.useState(null),[g,j]=f.useState(!1),$=f.useRef(null),x=l=>{l&&(h(l),m(URL.createObjectURL(l)),i(""),b(null))},y=l=>{i(l),h(null),m(l.startsWith("data:")?l:null),b(null)},A=async()=>{const l=a||r.trim()||null;if(!l)return;C(!0),b(null);const T=await ue(l);b(T),C(!1)},q=async()=>{k(null),S(null),j(!0);try{const l=await Ge(Le,{width:400,errorCorrectionLevel:"L"});if(!l.success)throw new Error(`Encode failed: ${l.error}`);k(l.dataUrl);const T=await ue(l.dataUrl);S(T)}catch(l){S({success:!1,error:l.message})}j(!1)},_=!!(a||r.trim());return e.jsx(Lt,{children:e.jsx(Ne,{children:e.jsxs(Dt,{children:[e.jsxs(kt,{children:[e.jsxs("div",{children:[e.jsx(Qt,{children:"getQrAsJsonContent"}),e.jsx(Me,{children:"(source) → Promise<object>"})]}),e.jsxs(ge,{children:["Decodes a QR code image back to the JSON object that was originally encoded. Accepts a"," ",e.jsx(G,{children:"data-URL string"}),", ",e.jsx(G,{children:"HTMLImageElement"}),","," ",e.jsx(G,{children:"HTMLCanvasElement"}),", ",e.jsx(G,{children:"Blob"}),", or ",e.jsx(G,{children:"File"}),". Tries the native ",e.jsx(G,{children:"BarcodeDetector"})," API first (Chrome/Edge/Safari 17.4+), then"," ",e.jsx(G,{children:"@zxing/library"})," (pure-JS ZXing port, no workers), then ",e.jsx(G,{children:"jsQR"})," ","as a final fallback — all loaded on-demand from esm.sh, no install, no bundling."]})]}),e.jsxs(We,{children:[e.jsxs("div",{children:[e.jsx(X,{children:"Demo — decode a QR image"}),e.jsx(ie,{children:e.jsxs(Tt,{children:["📂 Upload QR image",e.jsx("input",{ref:$,type:"file",accept:"image/*",onChange:l=>{var T;return x((T=l.target.files)==null?void 0:T[0])}})]})}),e.jsx(Je,{style:{marginTop:"1.6rem"},placeholder:"…or paste a data-URL here (e.g. from getJsonContentAsQr)",value:r,onChange:l=>y(l.target.value),spellCheck:!1}),e.jsx(ie,{style:{marginTop:"1.2rem"},children:e.jsx(Re,{onClick:A,disabled:!_||w,children:w?"Decoding…":"getQrAsJsonContent(source)"})}),p&&e.jsxs(pe,{children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"1.1rem",color:o.m500,margin:"0 0 0.8rem",textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em"},children:"Input image"}),e.jsx(Ce,{src:p,alt:"QR code to decode"})]}),s&&e.jsxs("div",{style:{flex:1},children:[e.jsxs("p",{style:{fontSize:"1.1rem",color:o.m500,margin:"0 0 0.8rem",textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em"},children:["Decoded JSON",s.success&&e.jsx(Se,{children:s.source})]}),s.success?e.jsx(ae,{children:JSON.stringify(s.json,null,2)}):e.jsxs(se,{children:["Error: ",s.error]})]})]}),!p&&s&&e.jsx(e.Fragment,{children:s.success?e.jsx(ae,{style:{marginTop:"1.6rem"},children:JSON.stringify(s.json,null,2)}):e.jsxs(se,{style:{marginTop:"1.6rem"},children:["Error: ",s.error]})})]}),e.jsx(Ut,{}),e.jsxs("div",{children:[e.jsx(X,{children:"Round-trip demo"}),e.jsxs(ge,{style:{margin:"0 0 1.6rem"},children:["Encodes the sample object with ",e.jsx(G,{children:"getJsonContentAsQr"}),", then immediately decodes it with ",e.jsx(G,{children:"getQrAsJsonContent"}),". Both functions live in this repo."]}),e.jsx(oe,{children:`const json = ${JSON.stringify(Le,null,2)};`}),e.jsx(ie,{style:{marginTop:"1.6rem"},children:e.jsx(Re,{onClick:q,disabled:g,children:g?"Decoding…":"Run round-trip →"})}),(c||v)&&e.jsxs(pe,{children:[c&&e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"1.1rem",color:o.m500,margin:"0 0 0.8rem",textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em"},children:"Generated QR"}),e.jsx(Ce,{src:c,alt:"Round-trip QR code"})]}),v&&e.jsxs("div",{style:{flex:1},children:[e.jsxs("p",{style:{fontSize:"1.1rem",color:o.m500,margin:"0 0 0.8rem",textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em"},children:["Decoded back",v.success&&e.jsx(Se,{children:v.source})]}),v.success?e.jsx(ae,{children:JSON.stringify(v.json,null,2)}):e.jsxs(se,{children:["Error: ",v.error]})]})]})]}),e.jsxs("div",{children:[e.jsx(X,{children:"Usage"}),e.jsx(oe,{children:`import getQrAsJsonContent from 'meticulous-ui/utils/getQrAsJsonContent';

// From a data-URL (e.g. produced by getJsonContentAsQr)
const result = await getQrAsJsonContent(dataUrl);

// From a file-input
const [file] = event.target.files;
const result = await getQrAsJsonContent(file);

// From an image element already in the DOM
const img = document.querySelector('#qr-preview');
const result = await getQrAsJsonContent(img);

if (result.success) {
  console.log(result.json);   // parsed JS object
  console.log(result.text);   // raw string decoded from the QR
  console.log(result.source); // 'BarcodeDetector' | '@zxing/library' | 'jsQR'
}
`})]}),e.jsxs("div",{children:[e.jsx(X,{children:"Return shape"}),e.jsx(oe,{children:`// success
{
  success: true,
  json:    { userId: 42, role: 'admin' },          // parsed object
  text:    '{"userId":42,"role":"admin"}',          // raw decoded string
  source:  'BarcodeDetector',                       // or '@zxing/library' | 'jsQR'
}

// failure
{ success: false, error: 'No QR code detected (tried BarcodeDetector + @zxing/library + jsQR).' }
`})]})]})]})})})},Bt={title:"Utilities/JSON QR Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},H=()=>e.jsx(St,{});H.storyName="getJsonContentAsQr";const M=()=>e.jsx(zt,{});M.storyName="getQrAsJsonContent";H.__docgenInfo={description:"",methods:[],displayName:"GetJsonContentAsQr"};M.__docgenInfo={description:"",methods:[],displayName:"GetQrAsJsonContent"};var De,ke,Qe;H.parameters={...H.parameters,docs:{...(De=H.parameters)==null?void 0:De.docs,source:{originalSource:"() => <GetJsonContentAsQrPage />",...(Qe=(ke=H.parameters)==null?void 0:ke.docs)==null?void 0:Qe.source}}};var Te,Ue,ze;M.parameters={...M.parameters,docs:{...(Te=M.parameters)==null?void 0:Te.docs,source:{originalSource:"() => <GetQrAsJsonContentPage />",...(ze=(Ue=M.parameters)==null?void 0:Ue.docs)==null?void 0:ze.source}}};const _t=["GetJsonContentAsQr","GetQrAsJsonContent"];export{H as GetJsonContentAsQr,M as GetQrAsJsonContent,_t as __namedExportsOrder,Bt as default};
