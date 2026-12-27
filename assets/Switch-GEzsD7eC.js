import{g as $,R as _,B as a,I as B,w as g,D as V,r as u,j as b}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";const h=1.9,p=.28,f=h+p*2,Y=.7,x=p+h,X=$.button`
  position: relative;
  isolation: isolate;
  height: ${f}rem;
  width: ${({$hasLabel:e})=>e?"max-content":"4.8rem"};
  min-width: 4.8rem;
  max-width: 20rem;
  border-radius: ${f/2}rem;
  border: 0.094rem solid
    ${({$isDark:e})=>e?"rgba(255, 255, 255, 0.12)":"rgba(0, 0, 0, 0.08)"};
  display: flex;
  align-items: center;
  box-sizing: border-box;
  flex-shrink: 0;
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  outline: none;

  padding-left: ${({$checked:e,$hasLabel:t})=>t?e?`${p}rem`:`${x}rem`:"0"};
  padding-right: ${({$checked:e,$hasLabel:t})=>t?e?`${x}rem`:`${p}rem`:"0"};

  transition:
    background-color 0.3s ease,
    box-shadow 0.3s ease,
    padding-left 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    padding-right 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);

  background-color: ${({$checked:e,$onColor:t,$offColor:s,$disabled:l,$isDark:d})=>l?d?a.m800:a.m300:e?t||_.m500:s||(d?a.m600:a.m400)};

  &:focus-visible {
    outline: 0.188rem solid ${({$onColor:e})=>e?`${e}88`:`${_.m500}88`};
    outline-offset: 0.125rem;
  }
`,Z=$.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border-radius: 45%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 10;

  ${({$isGlass:e,$checked:t,$isDark:s,$disabled:l})=>e?B`
          width: ${f*1.55}rem;
          height: ${f*1.9}rem;
          left: -0.75rem;
          transform: translateY(-50%) translateX(${t?"var(--glass-travel, 0rem)":"0"});
          transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform;

          /* transparent center, rim-only glass */
          background: radial-gradient(
            circle at 50% 50%,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 0) 55%,
            rgba(255, 255, 255, 0.04) 80%,
            rgba(255, 255, 255, 0.1) 100%
          );

          border: 0.094rem solid rgba(255, 255, 255, 0.28);

          box-shadow:
            0 0.25rem 1rem rgba(0, 0, 0, 0.35),
            0 0 0 0.125rem rgba(255, 255, 255, 0.06),
            inset 0 0.0625rem 0.125rem rgba(255, 255, 255, 0.2),
            inset 0 -0.0625rem 0.125rem rgba(0, 0, 0, 0.3);

          /* subtle top specular rim */
          &::before {
            content: '';
            position: absolute;
            top: 6%;
            left: 15%;
            width: 40%;
            height: 18%;
            background: radial-gradient(
              circle,
              rgba(255, 255, 255, 0.35) 0%,
              rgba(255, 255, 255, 0) 80%
            );
            border-radius: 50%;
            transform: rotate(-10deg);
            filter: blur(0.0625rem);
          }

          &::after {
            display: none;
          }
        `:B`
          width: ${h}rem;
          height: ${h}rem;
          left: ${t?`calc(100% - ${x}rem)`:`${p}rem`};
          background: ${s&&l?a.m500:g};
          box-shadow: 0 0.125rem 0.375rem rgba(0, 0, 0, 0.25);
        `}
`,J=$.span`
  position: relative;
  z-index: 2;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
  pointer-events: none;
  padding: ${({$isGlass:e,$checked:t})=>e?t?"0 1.6rem 0 0.6rem":"0 0.6rem 0 1.6rem":`0 ${Y}rem`};
  color: rgba(255, 255, 255, 0.95);
`,Q=$.span`
  display: flex;
  align-items: center;
  justify-content: center;

  svg path {
    stroke-width: 2.5;
  }

  filter: drop-shadow(0 0 0.25rem ${({$color:e})=>e||g})
    drop-shadow(0 0 0.625rem ${({$color:e})=>e||g})
    drop-shadow(0 0 1.25rem ${({$color:e})=>e||g})
    drop-shadow(0 0 2.5rem ${({$color:e})=>e?`${e}99`:`${a.m100}99`})
    drop-shadow(0 0 3.75rem ${({$color:e})=>e?`${e}4D`:`${a.m200}4D`});
`,P=({checked:e,defaultChecked:t=!1,onChange:s,onIcon:l,offIcon:d,onColor:D,offColor:q,onLabel:T,offLabel:z,label:H,id:A,disabled:c=!1,isGlass:m,isDark:C,...w})=>{const{isDark:I}=V(C),[F,R]=u.useState(t),y=e!==void 0,n=y?e:F,k=u.useRef(null),W=u.useRef(0),[j,M]=u.useState(null);u.useEffect(()=>{if(!m||!k.current)return;const o=k.current,i=()=>{const N=parseFloat(getComputedStyle(document.documentElement).fontSize),O=o.getBoundingClientRect().width/N-(f*1.2+.1-.75);M(`${O.toFixed(4)}rem`)};i();const S=new ResizeObserver(i);return S.observe(o),()=>S.disconnect()},[m]);const K=o=>{if(o.preventDefault(),c)return;const i=!n;y||R(i),s==null||s(i)},U=o=>{if(o.key==="Enter"||o.key===" "){if(o.repeat){o.preventDefault();return}if(o.preventDefault(),!c){const i=!n;y||R(i),s==null||s(i)}}},G=l!=null||d!=null,L=T!=null||z!=null,E=n?l:d,v=n?T:z;return b.jsxs(X,{...w,ref:k,id:A,type:"button",role:"switch","aria-checked":n,"aria-label":H||v||void 0,"aria-disabled":c||void 0,onClick:K,onKeyDown:U,$checked:n,$disabled:c,$onColor:D,$offColor:q,$hasLabel:L,$isDark:I,style:j!=null?{...w.style,"--glass-travel":j}:w.style,children:[b.jsx(Z,{"aria-hidden":"true",$checked:n,$isGlass:m,$isDark:I,$disabled:c,children:m?b.jsx(Q,{$color:n?D:q,children:E}):G&&E}),L&&v&&b.jsx(J,{$isGlass:m,$checked:n,"aria-live":"polite","aria-atomic":"true",children:v})]})};P.propTypes={isDark:r.bool,checked:r.bool,defaultChecked:r.bool,onChange:r.func,onIcon:r.node,offIcon:r.node,onColor:r.string,offColor:r.string,onLabel:r.string,offLabel:r.string,label:r.string,id:r.string,disabled:r.bool,isGlass:r.bool};P.__docgenInfo={description:"",methods:[],displayName:"Switch",props:{defaultChecked:{defaultValue:{value:"false",computed:!1},description:"",type:{name:"bool"},required:!1},disabled:{defaultValue:{value:"false",computed:!1},description:"",type:{name:"bool"},required:!1},isDark:{description:"Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set",type:{name:"bool"},required:!1},checked:{description:"",type:{name:"bool"},required:!1},onChange:{description:"",type:{name:"func"},required:!1},onIcon:{description:"",type:{name:"node"},required:!1},offIcon:{description:"",type:{name:"node"},required:!1},onColor:{description:"",type:{name:"string"},required:!1},offColor:{description:"",type:{name:"string"},required:!1},onLabel:{description:"",type:{name:"string"},required:!1},offLabel:{description:"",type:{name:"string"},required:!1},label:{description:"",type:{name:"string"},required:!1},id:{description:"",type:{name:"string"},required:!1},isGlass:{description:"",type:{name:"bool"},required:!1}}};export{P as S};
