import{g as x,A as k,B as T,I as V,j as O,D as B,r as y}from"./iframe-8L9OTVvQ.js";import{P as u}from"./index-Chjan2kp.js";import{g as M}from"./getShades-BcEEA5k7.js";const H=x.div`
  ${({$scope:t})=>t}
  display: flex;
  align-items: center;
  gap: 1rem;

  @media screen and (max-width: 768px) {\
    gap: 0.32rem;
  }
`,K=x.input`
  height: 3.2rem;
  width: 3.2rem;
  font-size: 1.92rem;
  text-align: center;
  color: ${k("textPrimary",T.m600)};
  background-color: ${k("surface","field")};
  border: 1px solid ${k("borderStrong",T.m800)};
  border-radius: 0.32rem;

  ${({$accent:t})=>t&&V`
      &:focus {
        border-color: ${t};
        outline: 1px solid ${t};
      }
    `}
`,L=(t,s)=>o=>{t(o.target.value,s)},_=(t,s)=>o=>t(o,s),z=({inputsRef:t,handleChange:s,handleKeyDown:o,handleFocus:a,digit:d,index:c,length:m,isTabStop:g,accent:p})=>{const i=b=>t.current[c]=b;return O.jsx(K,{ref:i,maxLength:1,$accent:p,inputMode:"numeric",autoComplete:"one-time-code","aria-label":`Digit ${c+1} of ${m}`,tabIndex:g?0:-1,value:d,onChange:L(s,c),onKeyDown:_(o,c),onFocus:()=>a(c)},`key-${c}`)},W=({inputsRef:t,handleChange:s,handleKeyDown:o,handleFocus:a,length:d,tabStopIndex:c,accent:m})=>(g,p)=>O.jsx(z,{inputsRef:t,handleChange:s,handleKeyDown:o,handleFocus:a,digit:g,index:p,length:d,accent:m,isTabStop:p===c},`otp-num-${p}`),R=({length:t=6,value:s="",onChange:o,onComplete:a,theme:d,isDark:c,...m})=>{var j;const{isDark:g,scope:p}=B(c),[i,b]=y.useState(Array(t).fill("")),I=y.useRef([]),P=y.useRef(i),D=y.useRef(!1),f=r=>{var e;D.current=!0,(e=I.current[r])==null||e.focus()};y.useEffect(()=>{if(!s)return;const r=String(s).replace(/\D/g,"").slice(0,t),e=r.split("");for(;e.length<t;)e.push("");b(e),r.length===t&&(a==null||a(r))},[s,t,a]);const w=r=>{P.current=r,b(r);const e=r.join("");o==null||o(e),e.length===t&&(a==null||a(e))},v=(r,e)=>{r=r.replace(/\D/g,"").slice(-1);const n=[...i];n[e]=r,w(n),r&&e<t-1&&f(e+1)},E=(r,e)=>{const n=i.findIndex(l=>l===""),h=n===-1?t-1:n;if(r.key==="Backspace"){if(r.preventDefault(),i[e]){const l=[...i];l[e]="",w(l)}e>0&&f(e-1)}else r.key==="ArrowLeft"&&e>0?(r.preventDefault(),f(e-1)):r.key==="ArrowRight"&&(r.preventDefault(),e+1<=h&&f(e+1))},q=r=>{if(D.current){D.current=!1;return}const e=P.current.findIndex(h=>h===""),n=e===-1?t-1:e;r!==n&&f(n)},S=r=>{const e=r.clipboardData.getData("text").replace(/\D/g,"");if(!e)return;const n=Array(t).fill("");e.slice(0,t).split("").forEach((l,N)=>n[N]=l),w(n);const h=Math.min(e.length-1,t-1);f(h)},A=(j=M(d,g))==null?void 0:j.accent,$=i.findIndex(r=>r===""),F=$===-1?t-1:$;return O.jsx(H,{onPaste:S,$scope:p,...m,children:i.map(W({inputsRef:I,handleChange:v,handleKeyDown:E,handleFocus:q,length:t,tabStopIndex:F,accent:A}))})};R.propTypes={isDark:u.bool,length:u.number,value:u.string,onChange:u.func,onComplete:u.func,theme:u.oneOfType([u.string,u.object])};R.__docgenInfo={description:"",methods:[],displayName:"OtpInput",props:{length:{defaultValue:{value:"6",computed:!1},description:"Number of OTP input boxes. Defaults to 6",type:{name:"number"},required:!1},value:{defaultValue:{value:"''",computed:!1},description:"Controlled OTP value (digits only)",type:{name:"string"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},onChange:{description:"Called with the current OTP string on each keystroke",type:{name:"func"},required:!1},onComplete:{description:"Called with the completed OTP string when all boxes are filled",type:{name:"func"},required:!1},theme:{description:"Focus color: a palette name or palette object. Defaults to the browser's focus ring",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1}}};export{R as O};
