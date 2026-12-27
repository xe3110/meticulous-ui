import{r as s,j as e,A as l,B as d}from"./iframe-8L9OTVvQ.js";import{D as o}from"./DatePicker-Bu6QGHfx.js";import{H as k}from"./index-CD09Twvm.js";import{P as c}from"./index-CirOuCd8.js";import{T as X,t as Y,a as Z,d as ee}from"./themes-CWwJna3A.js";const ne={title:"Molecules/DatePicker",component:o,parameters:{docs:{description:{component:"A DatePicker component supporting both single-date and date-range selection, with inline month/year navigation and an optional footer."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const Example = () => {
  const [date, setDate] = useState(null);
  return <DatePicker theme="blue" onChange={setDate} />;
  argTypes: { isDark: isDarkArgType },
};
        `}}},argTypes:{theme:Y,mode:{description:"Initial selection mode. Can be switched via the built-in toggle unless `showModeToggle` is false.",control:"select",options:["single","range"]},showModeToggle:{description:"Shows or hides the Single / Range mode toggle pill",control:"boolean"},showFooter:{description:"Shows or hides the Clear / Apply footer. When false, `onChange` fires immediately on each click.",control:"boolean"},value:{description:"Controlled selected date for single mode"},rangeValue:{description:"Controlled selected range for range mode — `[start, end]`"},onChange:{description:"Called with a `Date` in single mode or `[Date, Date]` tuple in range mode"},minDate:{description:"Dates before this value are disabled"},maxDate:{description:"Dates after this value are disabled"}}},i=t=>{const[n,a]=s.useState(null),r=Array.isArray(n);return e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx(o,{...t,onChange:a,value:r?void 0:n,rangeValue:r?n:void 0}),!r&&n&&e.jsxs(c,{style:{marginTop:"1rem",color:l("textSecondary",d.m700)},children:["Selected: ",e.jsx("strong",{children:n.toDateString()})]}),r&&n[0]&&n[1]&&e.jsxs(c,{style:{marginTop:"1rem",color:l("textSecondary",d.m700)},children:["Range: ",e.jsx("strong",{children:n[0].toDateString()})," →"," ",e.jsx("strong",{children:n[1].toDateString()})]})]})};i.args={theme:"blue",mode:"single",showModeToggle:!0,showFooter:!0};const g={name:"Range Selection",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Start in range mode. Click a start date then an end date — the band fills in as you hover."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const RangeSelection = () => {
  const [range, setRange] = useState([null, null]);
  return <DatePicker mode="range" onChange={setRange} rangeValue={range} />;
};
        `}}},render:()=>{const[t,n]=s.useState([null,null]),[a,r]=t;return e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx(o,{mode:"range",showModeToggle:!1,onChange:n,rangeValue:t}),a&&r&&e.jsxs(c,{style:{marginTop:"1rem",color:l("textSecondary",d.m700)},children:["Range: ",e.jsx("strong",{children:a.toDateString()})," → ",e.jsx("strong",{children:r.toDateString()})]})]})}},m={name:"All Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Every available theme key rendered side-by-side."},source:{language:"jsx",code:`
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();
const weekEnd = new Date();
weekEnd.setDate(today.getDate() + 4);

const Themes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', padding: '2rem' }}>
    {${X}.map((t) => (
      <div key={t}>
        <p style={{ marginBottom: '0.5rem', fontWeight: 600, fontSize: '12px', color: grey.m700 }}>{t}</p>
        <DatePicker theme={t} mode="range" rangeValue={[today, weekEnd]} showModeToggle={false} showFooter={false} />
      </div>
    ))}
  </div>
);
        `}}},render:()=>{const t=new Date,n=new Date;return n.setDate(t.getDate()+4),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"2.6rem",padding:"2rem"},children:Z.map(a=>e.jsxs("div",{children:[e.jsx(c,{style:{marginBottom:"1rem",fontWeight:600,fontSize:"1.8rem",color:l("textSecondary",d.m700)},children:a}),e.jsx(o,{theme:a,mode:"range",rangeValue:[t,n],showModeToggle:!1,showFooter:!1})]},a))})}},u={name:"Pre-selected Date",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass a `value` prop to initialise the picker with a date already selected."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();

const PreSelectedDate = () => {
  const [date, setDate] = useState(today);
  return <DatePicker value={date} onChange={setDate} />;
};
        `}}},render:()=>{const[t,n]=s.useState(new Date);return e.jsx("div",{style:{padding:"2rem"},children:e.jsx(o,{value:t,onChange:n})})}},p={name:"Pre-selected Range",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass a `rangeValue` prop to open the picker with an existing range highlighted."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const start = new Date();
const end = new Date();
end.setDate(end.getDate() + 7);

const PreSelectedRange = () => {
  const [range, setRange] = useState([start, end]);
  return <DatePicker mode="range" rangeValue={range} onChange={setRange} />;
};
        `}}},render:()=>{const t=new Date,n=new Date;n.setDate(n.getDate()+7);const[a,r]=s.useState([t,n]);return e.jsx("div",{style:{padding:"2rem"},children:e.jsx(o,{mode:"range",rangeValue:a,onChange:r})})}},D={name:"Min / Max Dates",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Use `minDate` and `maxDate` to restrict selectable dates. Here only the current week is enabled."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();
const weekEnd = new Date();
weekEnd.setDate(today.getDate() + 6);

const MinMaxDates = () => {
  const [date, setDate] = useState(null);
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      minDate={today}
      maxDate={weekEnd}
    />
  );
};
        `}}},render:()=>{const t=new Date,n=new Date;n.setDate(t.getDate()+6);const[a,r]=s.useState(null);return e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx(c,{style:{marginBottom:"1rem",color:l("textSecondary",d.m700),fontSize:"13px"},children:"Only the next 7 days are selectable."}),e.jsx(o,{value:a,onChange:r,minDate:t,maxDate:n})]})}},h={name:"No Footer",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"`showFooter={false}` removes Cancel / Apply and fires `onChange` immediately on each click."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const NoFooter = () => {
  const [date, setDate] = useState(null);
  const label = Array.isArray(date)
    ? \`\${date[0]?.toDateString()} → \${date[1]?.toDateString()}\`
    : date?.toDateString();
  return (
    <>
      <DatePicker showFooter={false} value={date} onChange={setDate} />
      {date && <p>Picked: <strong>{label}</strong></p>}
    </>
  );
};
        `}}},render:()=>{var a,r;const[t,n]=s.useState(null);return e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx(o,{showFooter:!1,value:t,onChange:n}),t&&e.jsxs(c,{style:{marginTop:"1rem",color:l("textSecondary",d.m700)},children:["Picked:"," ",e.jsx("strong",{children:Array.isArray(t)?`${(a=t[0])==null?void 0:a.toDateString()} → ${(r=t[1])==null?void 0:r.toDateString()}`:t.toDateString()})]})]})}},y={name:"No Mode Toggle",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"`showModeToggle={false}` hides the Single / Range pill. Combine with a fixed `mode` prop to lock the picker into one behaviour."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const NoModeToggle = () => {
  const [range, setRange] = useState([null, null]);
  return (
    <DatePicker
      mode="range"
      showModeToggle={false}
      rangeValue={range}
      onChange={setRange}
    />
  );
};
        `}}},render:()=>{const[t,n]=s.useState([null,null]);return e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx(c,{style:{marginBottom:"1rem",color:l("textSecondary",d.m700),fontSize:"13px"},children:"Range-only picker — no mode toggle shown."}),e.jsx(o,{mode:"range",showModeToggle:!1,rangeValue:t,onChange:n})]})}},S={name:"Single vs Range",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Both modes displayed next to each other for comparison."},source:{language:"jsx",code:`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const SideBySide = () => {
  const [date, setDate] = useState(null);
  const [range, setRange] = useState([null, null]);
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <DatePicker value={date} onChange={setDate} showModeToggle={false} />
      <DatePicker mode="range" rangeValue={range} onChange={setRange} showModeToggle={false} />
    </div>
  );
};
        `}}},render:()=>{const[t,n]=s.useState(null),[a,r]=s.useState([null,null]);return e.jsxs("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap",padding:"2rem"},children:[e.jsxs("div",{children:[e.jsx(k,{style:{marginBottom:"0.75rem"},children:"Single"}),e.jsx(o,{value:t,onChange:n,showModeToggle:!1})]}),e.jsxs("div",{children:[e.jsx(k,{style:{marginBottom:"0.75rem"},children:"Range"}),e.jsx(o,{mode:"range",rangeValue:a,onChange:r,showModeToggle:!1})]})]})}},f=ee(i,`
import DatePicker from 'meticulous-ui/components/DatePicker';

const App = () => (
  <DatePicker isDark onChange={setDate} />
);
`);i.__docgenInfo={description:"",methods:[],displayName:"Default"};var x,P,w;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(null);
  const isRange = Array.isArray(value);
  return <div style={{
    padding: '2rem'
  }}>
      <DatePicker {...args} onChange={setValue} value={isRange ? undefined : value} rangeValue={isRange ? value : undefined} />
      {!isRange && value && <P style={{
      marginTop: '1rem',
      color: themeVar('textSecondary', grey.m700)
    }}>
          Selected: <strong>{value.toDateString()}</strong>
        </P>}
      {isRange && value[0] && value[1] && <P style={{
      marginTop: '1rem',
      color: themeVar('textSecondary', grey.m700)
    }}>
          Range: <strong>{value[0].toDateString()}</strong> →{' '}
          <strong>{value[1].toDateString()}</strong>
        </P>}
    </div>;
}`,...(w=(P=i.parameters)==null?void 0:P.docs)==null?void 0:w.source}}};var v,b,R;g.parameters={...g.parameters,docs:{...(v=g.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Range Selection',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Start in range mode. Click a start date then an end date — the band fills in as you hover.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const RangeSelection = () => {
  const [range, setRange] = useState([null, null]);
  return <DatePicker mode="range" onChange={setRange} rangeValue={range} />;
};
        \`
      }
    }
  },
  render: () => {
    const [range, setRange] = useState([null, null]);
    const [from, to] = range;
    return <div style={{
      padding: '2rem'
    }}>
        <DatePicker mode='range' showModeToggle={false} onChange={setRange} rangeValue={range} />
        {from && to && <P style={{
        marginTop: '1rem',
        color: themeVar('textSecondary', grey.m700)
      }}>
            Range: <strong>{from.toDateString()}</strong> → <strong>{to.toDateString()}</strong>
          </P>}
      </div>;
  }
}`,...(R=(b=g.parameters)==null?void 0:b.docs)==null?void 0:R.source}}};var j,C,T;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'All Themes',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Every available theme key rendered side-by-side.'
      },
      source: {
        language: 'jsx',
        code: \`
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();
const weekEnd = new Date();
weekEnd.setDate(today.getDate() + 4);

const Themes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', padding: '2rem' }}>
    {\${THEMES_SOURCE}.map((t) => (
      <div key={t}>
        <p style={{ marginBottom: '0.5rem', fontWeight: 600, fontSize: '12px', color: grey.m700 }}>{t}</p>
        <DatePicker theme={t} mode="range" rangeValue={[today, weekEnd]} showModeToggle={false} showFooter={false} />
      </div>
    ))}
  </div>
);
        \`
      }
    }
  },
  render: () => {
    const today = new Date();
    const weekEnd = new Date();
    weekEnd.setDate(today.getDate() + 4);
    return <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '2.6rem',
      padding: '2rem'
    }}>
        {THEMES.map(t => <div key={t}>
            <P style={{
          marginBottom: '1rem',
          fontWeight: 600,
          fontSize: '1.8rem',
          color: themeVar('textSecondary', grey.m700)
        }}>
              {t}
            </P>
            <DatePicker theme={t} mode='range' rangeValue={[today, weekEnd]} showModeToggle={false} showFooter={false} />
          </div>)}
      </div>;
  }
}`,...(T=(C=m.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var M,E,V;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Pre-selected Date',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Pass a \`value\` prop to initialise the picker with a date already selected.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();

const PreSelectedDate = () => {
  const [date, setDate] = useState(today);
  return <DatePicker value={date} onChange={setDate} />;
};
        \`
      }
    }
  },
  render: () => {
    const [date, setDate] = useState(new Date());
    return <div style={{
      padding: '2rem'
    }}>
        <DatePicker value={date} onChange={setDate} />
      </div>;
  }
}`,...(V=(E=u.parameters)==null?void 0:E.docs)==null?void 0:V.source}}};var A,B,F;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Pre-selected Range',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Pass a \`rangeValue\` prop to open the picker with an existing range highlighted.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const start = new Date();
const end = new Date();
end.setDate(end.getDate() + 7);

const PreSelectedRange = () => {
  const [range, setRange] = useState([start, end]);
  return <DatePicker mode="range" rangeValue={range} onChange={setRange} />;
};
        \`
      }
    }
  },
  render: () => {
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + 7);
    const [range, setRange] = useState([start, end]);
    return <div style={{
      padding: '2rem'
    }}>
        <DatePicker mode='range' rangeValue={range} onChange={setRange} />
      </div>;
  }
}`,...(F=(B=p.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var N,W,H;D.parameters={...D.parameters,docs:{...(N=D.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Min / Max Dates',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Use \`minDate\` and \`maxDate\` to restrict selectable dates. Here only the current week is enabled.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const today = new Date();
const weekEnd = new Date();
weekEnd.setDate(today.getDate() + 6);

const MinMaxDates = () => {
  const [date, setDate] = useState(null);
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      minDate={today}
      maxDate={weekEnd}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const today = new Date();
    const weekEnd = new Date();
    weekEnd.setDate(today.getDate() + 6);
    const [date, setDate] = useState(null);
    return <div style={{
      padding: '2rem'
    }}>
        <P style={{
        marginBottom: '1rem',
        color: themeVar('textSecondary', grey.m700),
        fontSize: '13px'
      }}>
          Only the next 7 days are selectable.
        </P>
        <DatePicker value={date} onChange={setDate} minDate={today} maxDate={weekEnd} />
      </div>;
  }
}`,...(H=(W=D.parameters)==null?void 0:W.docs)==null?void 0:H.source}}};var _,$,z;h.parameters={...h.parameters,docs:{...(_=h.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'No Footer',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: '\`showFooter={false}\` removes Cancel / Apply and fires \`onChange\` immediately on each click.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const NoFooter = () => {
  const [date, setDate] = useState(null);
  const label = Array.isArray(date)
    ? \\\`\\\${date[0]?.toDateString()} → \\\${date[1]?.toDateString()}\\\`
    : date?.toDateString();
  return (
    <>
      <DatePicker showFooter={false} value={date} onChange={setDate} />
      {date && <p>Picked: <strong>{label}</strong></p>}
    </>
  );
};
        \`
      }
    }
  },
  render: () => {
    const [date, setDate] = useState(null);
    return <div style={{
      padding: '2rem'
    }}>
        <DatePicker showFooter={false} value={date} onChange={setDate} />
        {date && <P style={{
        marginTop: '1rem',
        color: themeVar('textSecondary', grey.m700)
      }}>
            Picked:{' '}
            <strong>
              {Array.isArray(date) ? \`\${date[0]?.toDateString()} → \${date[1]?.toDateString()}\` : date.toDateString()}
            </strong>
          </P>}
      </div>;
  }
}`,...(z=($=h.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var O,U,I;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'No Mode Toggle',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: '\`showModeToggle={false}\` hides the Single / Range pill. Combine with a fixed \`mode\` prop to lock the picker into one behaviour.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const NoModeToggle = () => {
  const [range, setRange] = useState([null, null]);
  return (
    <DatePicker
      mode="range"
      showModeToggle={false}
      rangeValue={range}
      onChange={setRange}
    />
  );
};
        \`
      }
    }
  },
  render: () => {
    const [range, setRange] = useState([null, null]);
    return <div style={{
      padding: '2rem'
    }}>
        <P style={{
        marginBottom: '1rem',
        color: themeVar('textSecondary', grey.m700),
        fontSize: '13px'
      }}>
          Range-only picker — no mode toggle shown.
        </P>
        <DatePicker mode='range' showModeToggle={false} rangeValue={range} onChange={setRange} />
      </div>;
  }
}`,...(I=(U=y.parameters)==null?void 0:U.docs)==null?void 0:I.source}}};var q,G,J;S.parameters={...S.parameters,docs:{...(q=S.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Single vs Range',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Both modes displayed next to each other for comparison.'
      },
      source: {
        language: 'jsx',
        code: \`
import { useState } from 'react';
import DatePicker from 'meticulous-ui/components/DatePicker';

const SideBySide = () => {
  const [date, setDate] = useState(null);
  const [range, setRange] = useState([null, null]);
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <DatePicker value={date} onChange={setDate} showModeToggle={false} />
      <DatePicker mode="range" rangeValue={range} onChange={setRange} showModeToggle={false} />
    </div>
  );
};
        \`
      }
    }
  },
  render: () => {
    const [date, setDate] = useState(null);
    const [range, setRange] = useState([null, null]);
    return <div style={{
      display: 'flex',
      gap: '2rem',
      flexWrap: 'wrap',
      padding: '2rem'
    }}>
        <div>
          <H6 style={{
          marginBottom: '0.75rem'
        }}>Single</H6>
          <DatePicker value={date} onChange={setDate} showModeToggle={false} />
        </div>
        <div>
          <H6 style={{
          marginBottom: '0.75rem'
        }}>Range</H6>
          <DatePicker mode='range' rangeValue={range} onChange={setRange} showModeToggle={false} />
        </div>
      </div>;
  }
}`,...(J=(G=S.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,L,Q;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`darkStory(Default, \`
import DatePicker from 'meticulous-ui/components/DatePicker';

const App = () => (
  <DatePicker isDark onChange={setDate} />
);
\`)`,...(Q=(L=f.parameters)==null?void 0:L.docs)==null?void 0:Q.source}}};const te=["Default","RangeSelection","Themes","PreSelectedDate","PreSelectedRange","MinMaxDates","NoFooter","NoModeToggle","SideBySide","Dark"],le=Object.freeze(Object.defineProperty({__proto__:null,Dark:f,Default:i,MinMaxDates:D,NoFooter:h,NoModeToggle:y,PreSelectedDate:u,PreSelectedRange:p,RangeSelection:g,SideBySide:S,Themes:m,__namedExportsOrder:te,default:ne},Symbol.toStringTag,{value:"Module"}));export{le as D,D as M,h as N,u as P,g as R,S,m as T,i as a,p as b,y as c,f as d};
