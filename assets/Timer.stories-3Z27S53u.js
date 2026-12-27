import{j as e,w as l}from"./iframe-8L9OTVvQ.js";import{T as s}from"./Timer-BZzJ_NSL.js";import{T as j,t as I,i as b,a as A,d as k}from"./themes-CWwJna3A.js";const C={title:"Organisms/Timer",component:s,parameters:{docs:{description:{component:"Analog Timer"},source:{language:"jsx",code:`
          import Timer from 'meticulous-ui/components/Timer';

          <Timer
            theme='green'
            showTime
            showTimeWithSec
            timeZone='Asia/Kolkata'
            isDigital
            timerSeconds={61}
            size={30}
          />
        `}}},argTypes:{isDark:b,theme:I,size:{description:"Diameter of the clock in pixels",control:"number"},timerSeconds:{description:"Countdown duration in seconds. Shows timer controls when > 0",control:"number"},isDigital:{description:"Shows a digital readout when true; analog hands when false",control:"boolean"},showTime:{description:"Whether to display the time readout",control:"boolean"},showTimeWithSec:{description:"Includes seconds in the digital readout when true",control:"boolean"},timeZone:{description:"IANA timezone string (e.g. `'Asia/Kolkata'`)",control:"text"},onTimerAdd:{description:"Called when the timer is started"},onTimerComplete:{description:"Called when the countdown reaches zero"},onTimerRemove:{description:"Called when the timer is stopped"},onTimerPause:{description:"Called when the timer is paused"},onTimerPlay:{description:"Called when a paused timer is resumed"}}},i=n=>e.jsx(s,{...n});i.storyName="Timer";i.args={theme:"green",size:30,timerSeconds:61,isDigital:!0,showTime:!0,showTimeWithSec:!0,timeZone:"Asia/Kolkata"};const r={name:"Colors",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
const colors = ${j};

<div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
  {colors.map((color) => (
    <div key={color} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <Timer theme={color} timerSeconds={45} />
      <span style={{ fontSize: '12px' }}>{color}</span>
    </div>
  ))}
</div>
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"2rem"},children:A.map(n=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"},children:[e.jsx(s,{theme:n,timerSeconds:45}),e.jsx("span",{style:{color:l,fontSize:"12px"},children:n})]},n))})},a={name:"Digital vs Analog",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
<div style={{ display: 'flex', gap: '2rem' }}>
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
    <Timer isDigital timerSeconds={45} />
    <span style={{ fontSize: '12px' }}>Digital</span>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
    <Timer isDigital={false} timerSeconds={45} />
    <span style={{ fontSize: '12px' }}>Analog</span>
  </div>
</div>
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"},children:[e.jsx(s,{isDigital:!0,timerSeconds:45}),e.jsx("span",{style:{color:l,fontSize:"12px"},children:"Digital"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"},children:[e.jsx(s,{isDigital:!1,timerSeconds:45}),e.jsx("span",{style:{color:l,fontSize:"12px"},children:"Analog"})]})]})},E=[16,24,30,38,45],t={name:"Sizes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
const sizes = [16, 24, 30, 38, 45];

<div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '2rem' }}>
  {sizes.map((size, i) => (
    <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <Timer size={size} timerSeconds={45} isDigital={i % 2 === 0} />
      <span style={{ fontSize: '12px' }}>size={size}</span>
    </div>
  ))}
</div>
        `}}},render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-end",gap:"2rem"},children:E.map((n,w)=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"},children:[e.jsx(s,{size:n,timerSeconds:45,isDigital:w%2===0}),e.jsxs("span",{style:{color:l,fontSize:"12px"},children:["size=",n]})]},n))})},o=k(i,`
import Timer from 'meticulous-ui/components/Timer';

const App = () => (
  <Timer isDark />
);
`);i.__docgenInfo={description:"",methods:[],displayName:"Default"};var c,m,d;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:"args => <Timer {...args} />",...(d=(m=i.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var p,g,x;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Colors',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
const colors = \${THEMES_SOURCE};

<div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
  {colors.map((color) => (
    <div key={color} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <Timer theme={color} timerSeconds={45} />
      <span style={{ fontSize: '12px' }}>{color}</span>
    </div>
  ))}
</div>
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '2rem'
  }}>
      {THEMES.map(color => <div key={color} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
          <Timer theme={color} timerSeconds={45} />
          <span style={{
        color: white,
        fontSize: '12px'
      }}>{color}</span>
        </div>)}
    </div>
}`,...(x=(g=r.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var u,f,y;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Digital vs Analog',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
<div style={{ display: 'flex', gap: '2rem' }}>
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
    <Timer isDigital timerSeconds={45} />
    <span style={{ fontSize: '12px' }}>Digital</span>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
    <Timer isDigital={false} timerSeconds={45} />
    <span style={{ fontSize: '12px' }}>Analog</span>
  </div>
</div>
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '2rem'
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Timer isDigital timerSeconds={45} />
        <span style={{
        color: white,
        fontSize: '12px'
      }}>Digital</span>
      </div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Timer isDigital={false} timerSeconds={45} />
        <span style={{
        color: white,
        fontSize: '12px'
      }}>Analog</span>
      </div>
    </div>
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var S,h,v;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Sizes',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      source: {
        language: 'jsx',
        code: \`
const sizes = [16, 24, 30, 38, 45];

<div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '2rem' }}>
  {sizes.map((size, i) => (
    <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <Timer size={size} timerSeconds={45} isDigital={i % 2 === 0} />
      <span style={{ fontSize: '12px' }}>size={size}</span>
    </div>
  ))}
</div>
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: '2rem'
  }}>
      {sizes.map((size, i) => <div key={size} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
          <Timer size={size} timerSeconds={45} isDigital={i % 2 === 0} />
          <span style={{
        color: white,
        fontSize: '12px'
      }}>size={size}</span>
        </div>)}
    </div>
}`,...(v=(h=t.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var D,T,z;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`darkStory(Default, \`
import Timer from 'meticulous-ui/components/Timer';

const App = () => (
  <Timer isDark />
);
\`)`,...(z=(T=o.parameters)==null?void 0:T.docs)==null?void 0:z.source}}};const W=["Default","Colors","DigitalVsAnalog","Sizes","Dark"],H=Object.freeze(Object.defineProperty({__proto__:null,Colors:r,Dark:o,Default:i,DigitalVsAnalog:a,Sizes:t,__namedExportsOrder:W,default:C},Symbol.toStringTag,{value:"Module"}));export{r as C,i as D,t as S,H as T,a,o as b};
