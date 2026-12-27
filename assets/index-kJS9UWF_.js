import{g as a,I as u,A as F,B as j,j as o,r as v,J as C,w as W}from"./iframe-8L9OTVvQ.js";import{P as t}from"./index-Chjan2kp.js";import{S as V}from"./Spinner-DAH142iG.js";import{L as O}from"./Link-64NtmEPv.js";import{g as U}from"./getPalette-vIhtmEoo.js";import{R as K}from"./index-D4D1vEFs.js";import{P as _}from"./index-CirOuCd8.js";const G="small",k="medium",H="large",J="ex-large",N={[G]:{height:4.48,width:8.4,font:1.6},[k]:{height:5.12,width:9.6,font:1.92},[H]:{height:5.76,width:10.8,font:2.24},[J]:{height:6.4,width:12,font:2.56}},X=a.div`
  height: ${({$height:e})=>e}rem;
  display: inline-block;
  position: relative;
  border-radius: 0.96rem;

  ${({disabled:e,$isLoading:n})=>!(e||n)&&u`
      box-shadow: 0 0.4rem 1.5rem rgba(0, 0, 0, 0.2);
      transition:
        transform 0.2s,
        box-shadow 0.2s;

      &:hover,
      &:focus-within {
        box-shadow: 0 0.6rem 2rem rgba(0, 0, 0, 0.3);
        transform: translateY(-2px);
      }
    `};
`,Y=a.label`
  height: ${({$height:e})=>`${e}rem`};
  width: ${({$width:e})=>`${e}rem`};
  border-radius: 0.96rem;
  border: none;
  padding: 0 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  outline: none;
  position: relative;
  overflow: hidden;
  background-color: ${({$selectedColor:e,disabled:n})=>n?F("border",j.m500):e};
  cursor: ${({disabled:e,$isLoading:n})=>e?"not-allowed":n?"auto":"pointer"};

  ${({$isLoading:e})=>e&&u`
      pointer-events: none;
    `};

  ${({disabled:e,$isLoading:n})=>!(e||n)&&u`
      &:hover {
        background-color: ${({$hoverColor:r})=>r};
      }

      &:active {
        background-color: ${({$activeColor:r})=>r};
      }
    `};
`,Z=a(_)`
  color: ${({color:e})=>e};
  font-size: ${({size:e})=>e};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: calc(
    100%
      ${({$prefixIcon:e,$iconSize:n})=>e?` - ${n}px - 0.8rem`:""}${({$suffixIcon:e,$iconSize:n})=>e?` - ${n}px - 0.8rem`:""}
  );
`,Q=a.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({$isLoading:e})=>e?1:0};
  transition: opacity 0.3s ease;
  pointer-events: none;
`,ee=a.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex: 1;
  min-width: 0;
  opacity: ${({$isLoading:e})=>e?0:1};
  transition: opacity 0.3s ease;
`,te=a.input`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
`,ne=({theme:e,children:n})=>o.jsx(K,{rippleColor:e.m100,borderRadius:"0.96rem",children:n}),L=({label:e,labelColor:n,theme:r=C,size:D=k,width:I,isLoading:s,disabled:i,prefixIcon:c=O,suffixIcon:m,type:q="file",accept:z,isMultiple:E,onChange:R,...A})=>{var b;const f=v.useRef(null),{m400:B,m500:T,m600:M}=(b=U(r))!=null?b:C,{height:h,width:P,font:l}=N[D]||{},g=n||["white","yellow"].includes(r)?j.m600:W,p=i?F("textSecondary",g):g,w=v.useRef(0),S=d=>{var x;if(d.key==="Enter"||d.key===" "){d.preventDefault();const $=Date.now();if($-w.current<500){d.stopPropagation();return}w.current=$,!i&&!s&&((x=f.current)==null||x.click())}},y=o.jsxs(Y,{$selectedColor:B,$hoverColor:T,$height:h,$width:I||P,$activeColor:M,disabled:i,$isLoading:s,tabIndex:0,"aria-disabled":i,onKeyDown:S,children:[o.jsx(te,{ref:f,type:q,accept:z,multiple:E,disabled:i,onChange:R,tabIndex:-1}),o.jsx(Q,{$isLoading:s,children:o.jsx(V,{size:"small",color:p})}),o.jsxs(ee,{$isLoading:s,children:[c&&o.jsx(c,{color:p,size:l+19}),o.jsx(Z,{color:p,size:`${l}rem`,$prefixIcon:!!c,$suffixIcon:!!m,$iconSize:l+19,title:e,children:e}),m&&o.jsx(m,{color:p,size:l+19})]})]});return o.jsx(X,{$height:h,disabled:i,$isLoading:s,...A,children:s||i?y:o.jsx(ne,{theme:r,children:y})})};L.propTypes={label:t.string,labelColor:t.string,theme:t.oneOfType([t.string,t.object]),size:t.string,width:t.oneOfType([t.string,t.number]),isLoading:t.bool,disabled:t.bool,prefixIcon:t.elementType,suffixIcon:t.elementType,type:t.string,accept:t.string,isMultiple:t.bool,onChange:t.func};L.__docgenInfo={description:"",methods:[],displayName:"FileUploader",props:{theme:{defaultValue:{value:`{
  m50: '#E3F2FD',
  m100: '#BBDEFB',
  m200: '#90CAF9',
  m300: '#64B5F6',
  m400: '#42A5F5',
  m500: '#2196F3',
  m600: '#1E88E5',
  m700: '#1976D2',
  m800: '#1565C0',
  m900: '#0D47A1',
  a100: '#82B1FF',
  a200: '#448AFF',
  a400: '#2979FF',
  a700: '#2962FF',
}`,computed:!1},description:"Palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'`",type:{name:"union",value:[{name:"string"},{name:"object"}]},required:!1},size:{defaultValue:{value:"'medium'",computed:!1},description:"Button size variant: 'small', 'medium', 'large', or 'ex-large'. Defaults to 'medium'",type:{name:"string"},required:!1},prefixIcon:{defaultValue:{value:`({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L12.5 6.06212'
      stroke={color}
      strokeWidth='1.5'
      strokeLinecap='round'
    />
    <path
      d='M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373'
      stroke={color}
      strokeWidth='1.5'
      strokeLinecap='round'
    />
  </svg>
)`,computed:!1},description:"Icon component rendered before the label. Defaults to the Link icon",type:{name:"elementType"},required:!1},type:{defaultValue:{value:"'file'",computed:!1},description:"Input type attribute. Defaults to 'file'",type:{name:"string"},required:!1},label:{description:"Button label text",type:{name:"string"},required:!1},labelColor:{description:"Override the label text color",type:{name:"string"},required:!1},width:{description:"Override the button width",type:{name:"union",value:[{name:"string"},{name:"number"}]},required:!1},isLoading:{description:"Shows a spinner and disables interaction while true",type:{name:"bool"},required:!1},disabled:{description:"Disables the file uploader",type:{name:"bool"},required:!1},suffixIcon:{description:"Icon component rendered after the label",type:{name:"elementType"},required:!1},accept:{description:"Accepted file types (passed to the hidden input)",type:{name:"string"},required:!1},isMultiple:{description:"Allows selecting multiple files",type:{name:"bool"},required:!1},onChange:{description:"Called when files are selected",type:{name:"func"},required:!1}}};export{L as F};
