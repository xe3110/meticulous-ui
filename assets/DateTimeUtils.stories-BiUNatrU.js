import{g as n,s as m,b as i,j as e,t as u,h,v as x,a as g,o as p,i as f,x as j,y as c,r as R,z as a}from"./iframe-8L9OTVvQ.js";import{g as ye}from"./getGreetingByTime-Cu6-GpEY.js";import"./preload-helper-Dp1pzeXC.js";const E=t=>{const l=t instanceof Date?t:new Date(t),M=Math.max(0,l.getTime()-Date.now());return{days:Math.floor(M/(1e3*60*60*24)),hours:Math.floor(M%(1e3*60*60*24)/(1e3*60*60)),minutes:Math.floor(M%(1e3*60*60)/(1e3*60)),seconds:Math.floor(M%(1e3*60)/1e3)}},D=n.div`
  min-height: 100vh;
  padding: 6.4rem 4rem;
  background: ${({$bg:t})=>t};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`,y=n.div`
  width: 100%;
  max-width: 760px;
`,w=n.div`
  background: ${m};
  border-radius: 14px;
  border-left: 6px solid ${({$accent:t})=>t};
  box-shadow: 0 6px 32px rgba(0, 0, 0, 0.09);
  overflow: hidden;
`,b=n.div`
  background: ${({$bg:t})=>t};
  border-bottom: 2px solid ${({$border:t})=>t};
  padding: 2.8rem 3.2rem;
`,$=n.code`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  background: ${({$bg:t})=>t};
  padding: 0.35rem 1rem;
  border-radius: 6px;
`,v=n.code`
  font-size: 1.3rem;
  color: ${i.m400};
  margin-left: 1.2rem;
`,T=n.p`
  margin: 1.4rem 0 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: ${i.m600};
`,I=n.div`
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 3.6rem;
`,s=n.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({$color:t})=>t};
  margin: 0 0 1.2rem;
`,we=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.3rem;
`,L=n.th`
  text-align: left;
  padding: 1rem 1.4rem;
  background: ${i.m50};
  color: ${i.m500};
  font-weight: 600;
  font-size: 1.2rem;
  border: 1px solid ${i.m100};
`,H=n.td`
  padding: 1rem 1.4rem;
  border: 1px solid ${i.m100};
  vertical-align: top;
`,r=n.code`
  background: ${i.m50};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 1.25rem;
  color: ${i.m800};
`,be=n.code`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
`,P=({rows:t,outputColor:l})=>e.jsxs(we,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(L,{children:"Input"}),e.jsx(L,{children:"Output"}),e.jsx(L,{children:"Notes"})]})}),e.jsx("tbody",{children:t.map(({input:M,output:S,note:A},d)=>e.jsxs("tr",{children:[e.jsx(H,{children:e.jsx(r,{children:M})}),e.jsx(H,{children:e.jsx(be,{$color:l,children:S})}),e.jsx(H,{style:{color:i.m400,fontSize:"1.2rem"},children:A!=null?A:""})]},d))})]}),o=n.pre`
  background: ${i.fill.m900};
  color: ${i.fill.m100};
  border-radius: 10px;
  padding: 2rem 2.4rem;
  font-size: 1.25rem;
  line-height: 1.8;
  overflow-x: auto;
  margin: 0;
`,je=n.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
`,$e=n.span`
  font-size: 1.55rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  background: ${({$bg:t})=>t};
  border-radius: 7px;
  padding: 0.45rem 1.4rem;
  font-family: monospace;
`,ve=n.div`
  display: flex;
  gap: 1.6rem;
  flex-wrap: wrap;
`,Te=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({$bg:t})=>t};
  border-radius: 10px;
  padding: 1.6rem 2.4rem;
  min-width: 8rem;
`,Ie=n.span`
  font-size: 3.2rem;
  font-weight: 700;
  color: ${({$color:t})=>t};
  font-family: monospace;
  line-height: 1;
`,Pe=n.span`
  font-size: 1.1rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${i.m400};
  margin-top: 0.6rem;
`,Me=n.input`
  font-size: 1.3rem;
  padding: 0.5rem 0.9rem;
  border: 2px solid ${({$border:t})=>t};
  border-radius: 6px;
  outline: none;
  &:focus {
    border-color: ${({$focus:t})=>t};
  }
`,Se=()=>e.jsx(D,{$bg:u.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:u.m500,children:[e.jsxs(b,{$bg:m,$border:u.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:u.m900,$bg:u.m100,children:"formatDate"}),e.jsx(v,{children:"(date: Date | string, locale?: string) → string"})]}),e.jsxs(T,{children:["Formats a date as a human-readable string using ",e.jsx(r,{children:"Intl.DateTimeFormat"}),". Accepts a ",e.jsx(r,{children:"Date"})," object or any string parseable by ",e.jsx(r,{children:"new Date()"}),". Defaults to ",e.jsx(r,{children:"en-US"})," long format."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:u.m700,children:"Examples"}),e.jsx(P,{outputColor:u.m700,rows:[{input:"formatDate(new Date('2026-04-28'))",output:"'April 28, 2026'"},{input:"formatDate('2024-01-01')",output:"'January 1, 2024'",note:"String input accepted"},{input:"formatDate(new Date('2026-04-28'), 'en-IN')",output:"'28 April 2026'",note:"en-IN — day first"},{input:"formatDate('invalid')",output:"''",note:"Invalid date → empty string"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:u.m700,children:"Usage"}),e.jsx(o,{children:`import formatDate from 'meticulous-ui/utils/formatDate';

formatDate(post.createdAt);              // → 'April 28, 2026'
formatDate(post.createdAt, 'en-IN');     // → '28 April 2026'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:u.m700,children:"Source"}),e.jsx(o,{children:`const formatDate = (date, locale = 'en-US') => {
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d)) return '';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(d);
};`})]})]})]})})}),Ae=()=>e.jsx(D,{$bg:h.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:h.m500,children:[e.jsxs(b,{$bg:m,$border:h.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:h.m900,$bg:h.m100,children:"formatTime"}),e.jsx(v,{children:"(date: Date | string, locale?: string) → string"})]}),e.jsxs(T,{children:["Formats the time portion of a date as a 12-hour clock string with AM/PM. Uses"," ",e.jsx(r,{children:"Intl.DateTimeFormat"})," with ",e.jsx(r,{children:"hour12: true"}),"."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:h.m700,children:"Examples"}),e.jsx(P,{outputColor:h.m700,rows:[{input:"formatTime(new Date('2026-04-28T09:05:00'))",output:"'9:05 AM'"},{input:"formatTime(new Date('2026-04-28T15:30:00'))",output:"'3:30 PM'",note:"Afternoon"},{input:"formatTime(new Date('2026-04-28T00:00:00'))",output:"'12:00 AM'",note:"Midnight"},{input:"formatTime(new Date('2026-04-28T12:00:00'))",output:"'12:00 PM'",note:"Noon"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:h.m700,children:"Usage"}),e.jsx(o,{children:`import formatTime from 'meticulous-ui/utils/formatTime';

formatTime(message.sentAt);   // → '3:30 PM'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:h.m700,children:"Source"}),e.jsx(o,{children:`const formatTime = (date, locale = 'en-US') => {
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d)) return '';
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(d);
};`})]})]})]})})}),Ne=()=>e.jsx(D,{$bg:x.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:x.m500,children:[e.jsxs(b,{$bg:m,$border:x.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:x.m900,$bg:x.m100,children:"timeAgo"}),e.jsx(v,{children:"(date: Date | string) → string"})]}),e.jsxs(T,{children:["Returns a human-readable relative time string like ",e.jsx(r,{children:'"2 hours ago"'})," or"," ",e.jsx(r,{children:'"in 3 days"'}),". Uses ",e.jsx(r,{children:"Intl.RelativeTimeFormat"})," for natural phrasing — works for both past and future dates."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:x.m700,children:"Examples"}),e.jsx(P,{outputColor:x.m700,rows:[{input:"timeAgo(new Date(Date.now() - 30_000))",output:"'30 seconds ago'"},{input:"timeAgo(new Date(Date.now() - 3_600_000))",output:"'1 hour ago'"},{input:"timeAgo(new Date(Date.now() - 86_400_000 * 3))",output:"'3 days ago'"},{input:"timeAgo(new Date(Date.now() + 86_400_000 * 2))",output:"'in 2 days'",note:"Future date"},{input:"timeAgo(new Date(Date.now() - 86_400_000 * 400))",output:"'last year'"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:x.m700,children:"Usage"}),e.jsx(o,{children:`import timeAgo from 'meticulous-ui/utils/timeAgo';

timeAgo(comment.createdAt);   // → '5 minutes ago'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:x.m700,children:"Source"}),e.jsx(o,{children:`const timeAgo = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  const abs = Math.abs(seconds);
  if (abs < 60) return rtf.format(-Math.round(seconds), 'second');
  const minutes = Math.round(seconds / 60);
  if (Math.abs(minutes) < 60) return rtf.format(-minutes, 'minute');
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return rtf.format(-hours, 'hour');
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) return rtf.format(-days, 'day');
  const months = Math.round(days / 30);
  if (Math.abs(months) < 12) return rtf.format(-months, 'month');
  return rtf.format(-Math.round(months / 12), 'year');
};`})]})]})]})})}),_e=()=>e.jsx(D,{$bg:g.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:g.m500,children:[e.jsxs(b,{$bg:m,$border:g.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:g.m900,$bg:g.m100,children:"isToday"}),e.jsx(v,{children:"(date: Date | string) → boolean"})]}),e.jsxs(T,{children:["Returns ",e.jsx(r,{children:"true"})," if the given date falls on today's calendar date (year, month, and day all match). Time of day is ignored."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Examples"}),e.jsx(P,{outputColor:g.m700,rows:[{input:"isToday(new Date())",output:"true",note:"Right now"},{input:"isToday(new Date('2020-01-01'))",output:"false",note:"Past date"},{input:"isToday(new Date(Date.now() + 86_400_000))",output:"false",note:"Tomorrow"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Usage"}),e.jsx(o,{children:`import isToday from 'meticulous-ui/utils/isToday';

if (isToday(task.dueDate)) showTodayBadge();`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:g.m700,children:"Source"}),e.jsx(o,{children:`const isToday = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
};`})]})]})]})})}),Ge=()=>e.jsx(D,{$bg:p.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:p.m600,children:[e.jsxs(b,{$bg:m,$border:p.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:p.m900,$bg:p.m100,children:"isPast"}),e.jsx(v,{children:"(date: Date | string) → boolean"})]}),e.jsxs(T,{children:["Returns ",e.jsx(r,{children:"true"})," if the given date is strictly in the past (before"," ",e.jsx(r,{children:"Date.now()"}),"). Millisecond precision — a date one second ago is past, a date one second in the future is not."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:p.m700,children:"Examples"}),e.jsx(P,{outputColor:p.m700,rows:[{input:"isPast(new Date('2020-01-01'))",output:"true"},{input:"isPast(new Date('2099-12-31'))",output:"false",note:"Future date"},{input:"isPast(new Date(Date.now() - 1000))",output:"true",note:"1 second ago"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:p.m700,children:"Usage"}),e.jsx(o,{children:`import isPast from 'meticulous-ui/utils/isPast';

if (isPast(subscription.expiresAt)) showRenewalBanner();`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:p.m700,children:"Source"}),e.jsx(o,{children:`const isPast = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return d.getTime() < Date.now();
};`})]})]})]})})}),Fe=()=>e.jsx(D,{$bg:f.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:f.m500,children:[e.jsxs(b,{$bg:m,$border:f.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:f.m900,$bg:f.m100,children:"addDays"}),e.jsx(v,{children:"(date: Date | string, n: number) → Date"})]}),e.jsxs(T,{children:["Returns a new ",e.jsx(r,{children:"Date"})," that is ",e.jsx(r,{children:"n"})," days after the given date. Passing a negative ",e.jsx(r,{children:"n"})," subtracts days. The original date is never mutated."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Examples"}),e.jsx(P,{outputColor:f.m700,rows:[{input:"addDays(new Date('2026-04-28'), 7)",output:"May 5, 2026",note:"+7 days"},{input:"addDays(new Date('2026-04-28'), -3)",output:"April 25, 2026",note:"Subtract days"},{input:"addDays(new Date('2026-01-30'), 3)",output:"February 2, 2026",note:"Rolls over month boundary"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Usage"}),e.jsx(o,{children:`import addDays from 'meticulous-ui/utils/addDays';

const expiry = addDays(new Date(), 30);   // 30 days from today
const prev   = addDays(selectedDate, -1); // previous day`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:f.m700,children:"Source"}),e.jsx(o,{children:`const addDays = (date, n) => {
  const d = date instanceof Date ? new Date(date) : new Date(date);
  d.setDate(d.getDate() + n);
  return d;
};`})]})]})]})})}),Ce=()=>e.jsx(D,{$bg:j.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:j.m500,children:[e.jsxs(b,{$bg:m,$border:j.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:j.m900,$bg:j.m100,children:"differenceInDays"}),e.jsx(v,{children:"(a: Date | string, b: Date | string) → number"})]}),e.jsxs(T,{children:["Returns the number of days from ",e.jsx(r,{children:"a"})," to ",e.jsx(r,{children:"b"})," (i.e."," ",e.jsx(r,{children:"b − a"}),"). Positive when ",e.jsx(r,{children:"b"})," is after ",e.jsx(r,{children:"a"}),", negative when before."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:j.m700,children:"Examples"}),e.jsx(P,{outputColor:j.m700,rows:[{input:"differenceInDays('2026-04-01', '2026-04-28')",output:"27"},{input:"differenceInDays('2026-04-28', '2026-04-01')",output:"-27",note:"Negative when b is before a"},{input:"differenceInDays('2026-01-01', '2027-01-01')",output:"365",note:"Full year"},{input:"differenceInDays('2026-04-28', '2026-04-28')",output:"0",note:"Same date"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:j.m700,children:"Usage"}),e.jsx(o,{children:`import differenceInDays from 'meticulous-ui/utils/differenceInDays';

const daysLeft = differenceInDays(new Date(), deadline);
// → 14  (two weeks remaining)`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:j.m700,children:"Source"}),e.jsx(o,{children:`const differenceInDays = (a, b) => {
  const da = a instanceof Date ? a : new Date(a);
  const db = b instanceof Date ? b : new Date(b);
  return Math.round((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
};`})]})]})]})})}),Ue=()=>{const t=ye(),l=new Date().getHours();return e.jsx(D,{$bg:c.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:c.m800,children:[e.jsxs(b,{$bg:m,$border:c.m200,children:[e.jsxs("div",{children:[e.jsx($,{$color:c.m900,$bg:c.m200,children:"getGreetingByTime"}),e.jsx(v,{children:"() → string"})]}),e.jsxs(T,{children:["Returns a time-appropriate greeting based on the current local hour."," ",e.jsx(r,{children:"Good morning"})," before noon, ",e.jsx(r,{children:"Good afternoon"})," until 5 PM,"," ",e.jsx(r,{children:"Good evening"})," after that."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:c.m800,children:"Examples"}),e.jsx(P,{outputColor:c.m800,rows:[{input:"getGreetingByTime()  // called at 8:00",output:"'Good morning'",note:"hour < 12"},{input:"getGreetingByTime()  // called at 14:00",output:"'Good afternoon'",note:"12 ≤ hour < 17"},{input:"getGreetingByTime()  // called at 20:00",output:"'Good evening'",note:"hour ≥ 17"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:c.m800,children:"Live value"}),e.jsxs(je,{children:[e.jsx($e,{$color:c.m900,$bg:c.m100,children:t}),e.jsxs("span",{style:{fontSize:"1.3rem",color:i.m400},children:["(current hour: ",l,")"]})]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:c.m800,children:"Usage"}),e.jsx(o,{children:`import getGreetingByTime from 'meticulous-ui/utils/getGreetingByTime';

<h1>{getGreetingByTime()}, {user.firstName}!</h1>
// → 'Good morning, Alex!'`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:c.m800,children:"Source"}),e.jsx(o,{children:`const getGreetingByTime = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};`})]})]})]})})})},O=t=>String(t).padStart(2,"0"),Be=()=>{const t=()=>{const d=new Date;return d.setDate(d.getDate()+3),d.toISOString().slice(0,10)},[l,M]=R.useState(t),[S,A]=R.useState(()=>E(l));return R.useEffect(()=>{A(E(l));const d=setInterval(()=>A(E(l)),1e3);return()=>clearInterval(d)},[l]),e.jsx(D,{$bg:a.m50,children:e.jsx(y,{children:e.jsxs(w,{$accent:a.m500,children:[e.jsxs(b,{$bg:m,$border:a.m100,children:[e.jsxs("div",{children:[e.jsx($,{$color:a.m900,$bg:a.m100,children:"countdown"}),e.jsxs(v,{children:["(targetDate: Date | string) → ","{ days, hours, minutes, seconds }"]})]}),e.jsxs(T,{children:["Returns the time remaining until ",e.jsx(r,{children:"targetDate"})," as a plain object with"," ",e.jsx(r,{children:"days"}),", ",e.jsx(r,{children:"hours"}),", ",e.jsx(r,{children:"minutes"}),", and ",e.jsx(r,{children:"seconds"}),". All values are ",e.jsx(r,{children:"0"})," once the target is reached."]})]}),e.jsxs(I,{children:[e.jsxs("div",{children:[e.jsx(s,{$color:a.m700,children:"Examples"}),e.jsx(P,{outputColor:a.m700,rows:[{input:"countdown('2026-12-31')",output:"{ days: 247, hours: 8, minutes: 32, seconds: 11 }",note:"Approx — depends on call time"},{input:"countdown(new Date(Date.now() + 90_000))",output:"{ days: 0, hours: 0, minutes: 1, seconds: 30 }",note:"90 seconds from now"},{input:"countdown(new Date(Date.now() - 5000))",output:"{ days: 0, hours: 0, minutes: 0, seconds: 0 }",note:"Past target → all zeros"}]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:a.m700,children:"Live Demo"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2rem"},children:[e.jsx(je,{children:e.jsxs("label",{style:{fontSize:"1.35rem",display:"flex",alignItems:"center",gap:"0.8rem"},children:["Target date",e.jsx(Me,{type:"date",value:l,onChange:d=>M(d.target.value),$border:a.m200,$focus:a.m500})]})}),e.jsx(ve,{children:[{label:"Days",value:S.days},{label:"Hours",value:O(S.hours)},{label:"Minutes",value:O(S.minutes)},{label:"Seconds",value:O(S.seconds)}].map(({label:d,value:De})=>e.jsxs(Te,{$bg:a.m50,children:[e.jsx(Ie,{$color:a.m700,children:De}),e.jsx(Pe,{children:d})]},d))})]})]}),e.jsxs("div",{children:[e.jsx(s,{$color:a.m700,children:"Usage"}),e.jsx(o,{children:`import countdown from 'meticulous-ui/utils/countdown';

const { days, hours, minutes, seconds } = countdown(event.startsAt);
// Re-call every second with setInterval to drive a live timer`})]}),e.jsxs("div",{children:[e.jsx(s,{$color:a.m700,children:"Source"}),e.jsx(o,{children:`const countdown = (targetDate) => {
  const target = targetDate instanceof Date ? targetDate : new Date(targetDate);
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
};`})]})]})]})})})},Ee={title:"Utilities/Date-Time Utilities",parameters:{controls:{disable:!0},actions:{disable:!0},layout:"fullscreen"}},N=()=>e.jsx(Se,{});N.storyName="formatDate";const _=()=>e.jsx(Ae,{});_.storyName="formatTime";const G=()=>e.jsx(Ne,{});G.storyName="timeAgo";const F=()=>e.jsx(_e,{});F.storyName="isToday";const C=()=>e.jsx(Ge,{});C.storyName="isPast";const U=()=>e.jsx(Fe,{});U.storyName="addDays";const B=()=>e.jsx(Ce,{});B.storyName="differenceInDays";const z=()=>e.jsx(Ue,{});z.storyName="getGreetingByTime";const k=()=>e.jsx(Be,{});k.storyName="countdown";N.__docgenInfo={description:"",methods:[],displayName:"FormatDate"};_.__docgenInfo={description:"",methods:[],displayName:"FormatTime"};G.__docgenInfo={description:"",methods:[],displayName:"TimeAgo"};F.__docgenInfo={description:"",methods:[],displayName:"IsToday"};C.__docgenInfo={description:"",methods:[],displayName:"IsPast"};U.__docgenInfo={description:"",methods:[],displayName:"AddDays"};B.__docgenInfo={description:"",methods:[],displayName:"DifferenceInDays"};z.__docgenInfo={description:"",methods:[],displayName:"GetGreetingByTime"};k.__docgenInfo={description:"",methods:[],displayName:"Countdown"};var Y,J,V;N.parameters={...N.parameters,docs:{...(Y=N.parameters)==null?void 0:Y.docs,source:{originalSource:"() => <FormatDatePage />",...(V=(J=N.parameters)==null?void 0:J.docs)==null?void 0:V.source}}};var W,q,K;_.parameters={..._.parameters,docs:{...(W=_.parameters)==null?void 0:W.docs,source:{originalSource:"() => <FormatTimePage />",...(K=(q=_.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var Q,X,Z;G.parameters={...G.parameters,docs:{...(Q=G.parameters)==null?void 0:Q.docs,source:{originalSource:"() => <TimeAgoPage />",...(Z=(X=G.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,te,re;F.parameters={...F.parameters,docs:{...(ee=F.parameters)==null?void 0:ee.docs,source:{originalSource:"() => <IsTodayPage />",...(re=(te=F.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var se,ne,oe;C.parameters={...C.parameters,docs:{...(se=C.parameters)==null?void 0:se.docs,source:{originalSource:"() => <IsPastPage />",...(oe=(ne=C.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var ae,ie,de;U.parameters={...U.parameters,docs:{...(ae=U.parameters)==null?void 0:ae.docs,source:{originalSource:"() => <AddDaysPage />",...(de=(ie=U.parameters)==null?void 0:ie.docs)==null?void 0:de.source}}};var ce,le,me;B.parameters={...B.parameters,docs:{...(ce=B.parameters)==null?void 0:ce.docs,source:{originalSource:"() => <DifferenceInDaysPage />",...(me=(le=B.parameters)==null?void 0:le.docs)==null?void 0:me.source}}};var ue,he,xe;z.parameters={...z.parameters,docs:{...(ue=z.parameters)==null?void 0:ue.docs,source:{originalSource:"() => <GetGreetingByTimePage />",...(xe=(he=z.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var ge,pe,fe;k.parameters={...k.parameters,docs:{...(ge=k.parameters)==null?void 0:ge.docs,source:{originalSource:"() => <CountdownPage />",...(fe=(pe=k.parameters)==null?void 0:pe.docs)==null?void 0:fe.source}}};const Le=["FormatDate","FormatTime","TimeAgo","IsToday","IsPast","AddDays","DifferenceInDays","GetGreetingByTime","Countdown"];export{U as AddDays,k as Countdown,B as DifferenceInDays,N as FormatDate,_ as FormatTime,z as GetGreetingByTime,C as IsPast,F as IsToday,G as TimeAgo,Le as __namedExportsOrder,Ee as default};
