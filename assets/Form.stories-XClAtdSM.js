import{E as he,g as P,A as z,Z as be,r as n,j as t}from"./iframe-8L9OTVvQ.js";import{B as pe}from"./Button-B9Udg181.js";import{I as i}from"./Input-27LiMGMG.js";import{T as de}from"./index-D2O4Efxe.js";import{C as ve}from"./Checkbox-NYNqyWaD.js";import{R as ge}from"./RadioGroup-BcNHTbwQ.js";import{S as Se}from"./Switch-GEzsD7eC.js";import{D as ye}from"./Dropdown-BIh761ja.js";import{S as Pe}from"./Selectbox-YU_ZB-5l.js";import{D as Ie}from"./DatePicker-Bu6QGHfx.js";import{O as Ve}from"./OtpInput-Bv2M3do9.js";const xe=he`
  0%   { transform: translateX(0); }
  20%  { transform: translateX(-6px); }
  40%  { transform: translateX(6px); }
  60%  { transform: translateX(-4px); }
  80%  { transform: translateX(4px); }
  100% { transform: translateX(0); }
`,Fe=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  animation: ${({$shake:e})=>e?xe:"none"} 0.35s ease;
`,Me=P.div`
  margin-bottom: ${({$labelMarginBottom:e})=>e};
`,Re=P.label`
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 0.2rem;
`,we=P.span`
  color: ${z("danger",be.m600)};
  vertical-align: super;
`,Le=P.span`
  font-size: 1.4rem;
  color: ${z("danger","red")};
`,B=n.forwardRef(({label:e,component:l,isMandatory:o,compProps:c,validate:g,onValueChange:k,onValidityChange:O,labelMarginBottom:W="0.4rem",sharedAllProps:E,allProps:I},V)=>{const U=n.useMemo(()=>({...E,...I}),[E,I]),{defaultValue:h,onChange:x,..._}=c||{},[F,q]=n.useState(h!=null?h:""),[b,C]=n.useState(null),[D,a]=n.useState(0),r=n.useRef(null),m=n.useRef(h!=null?h:""),S=n.useRef(null),p=n.useRef(g);p.current=g;const d=n.useRef(k);d.current=k;const s=n.useRef(O);s.current=O;const v=n.useRef(x);v.current=x,n.useImperativeHandle(V,()=>({triggerValidation:()=>{var y,M;const u=(M=(y=p.current)==null?void 0:y.call(p,m.current))!=null?M:null;return r.current=u,C(u),u===null},triggerShake:()=>a(u=>u+1),scrollIntoView:()=>{var u;return(u=S.current)==null?void 0:u.scrollIntoView({behavior:"smooth",block:"center"})}}));const A=n.useCallback(u=>{var M,J,$;const y=(u==null?void 0:u.target)!==void 0?u.target.value:u;m.current=y,q(y),(M=v.current)==null||M.call(v,y),(J=d.current)==null||J.call(d,y),r.current!==null&&(r.current=null,C(null),($=s.current)==null||$.call(s,!0))},[]);return t.jsxs(Fe,{ref:S,$shake:D>0,children:[t.jsx(Me,{$labelMarginBottom:W,children:t.jsxs(Re,{children:[e,o&&t.jsx(we,{"aria-hidden":"true",children:" *"})]})}),t.jsx(l,{...U,..._,value:F,onChange:A}),b&&t.jsx(Le,{role:"alert",children:b})]},D)});B.displayName="FormField";const je=n.memo(B);B.__docgenInfo={description:"",methods:[{name:"triggerValidation",docblock:null,modifiers:[],params:[],returns:null},{name:"triggerShake",docblock:null,modifiers:[],params:[],returns:null},{name:"scrollIntoView",docblock:null,modifiers:[],params:[],returns:null}],displayName:"FormField",props:{labelMarginBottom:{defaultValue:{value:"'0.4rem'",computed:!1},required:!1}}};const Ne=P.form`
  color: ${z("textPrimary","inherit")};
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>e};
`,Te=P.div`
  align-self: flex-start;
`,ke=e=>Object.fromEntries(e.map(({id:l,validate:o,compProps:c})=>{var g;return o?[l,o((g=c==null?void 0:c.defaultValue)!=null?g:"")===null]:[l,!0]})),f=n.forwardRef(({fields:e=[],allProps:l={},onSubmit:o,submitLabel:c="Submit",disableUntilValid:g=!1,gap:k="2rem",labelMarginBottom:O="0.4rem",...W},E)=>{const I=n.useRef(Object.fromEntries(e.map(({id:a,compProps:r})=>{var m;return[a,(m=r==null?void 0:r.defaultValue)!=null?m:""]}))),V=n.useRef({}),U=n.useCallback(a=>(V.current[a]||(V.current[a]=r=>{I.current[a]=r}),V.current[a]),[]),[h,x]=n.useState(()=>ke(e)),_=Object.values(h).every(Boolean),F=n.useRef({}),q=n.useCallback(a=>(F.current[a]||(F.current[a]=r=>{x(m=>({...m,[a]:r}))}),F.current[a]),[]),b=n.useRef({}),C=n.useCallback(a=>(b.current[a]||(b.current[a]={current:null}),b.current[a]),[]);n.useImperativeHandle(E,()=>({getValues:()=>({...I.current})}),[]);const D=n.useCallback(a=>{var S,p,d;a.preventDefault();let r=null;const m={};for(const{id:s}of e){const v=b.current[s],A=(p=(S=v==null?void 0:v.current)==null?void 0:S.triggerValidation())!=null?p:!0;m[s]=A,!A&&!r&&(r=s)}if(x(m),r){const s=(d=b.current[r])==null?void 0:d.current;s==null||s.scrollIntoView(),setTimeout(()=>s==null?void 0:s.triggerShake(),500);return}o==null||o({...I.current})},[e,o]);return t.jsxs(Ne,{onSubmit:D,$gap:k,noValidate:!0,...W,children:[e.map(({id:a,label:r,component:m,isMandatory:S,allProps:p,compProps:d,validate:s})=>t.jsx(je,{ref:C(a),label:r,component:m,isMandatory:S,sharedAllProps:l,allProps:p,compProps:d,validate:s,onValueChange:U(a),onValidityChange:q(a),labelMarginBottom:O},a)),o&&t.jsx(Te,{children:t.jsx(pe,{type:"submit",disabled:g&&!_,children:c})})]})});f.displayName="Form";f.__docgenInfo={description:"",methods:[{name:"getValues",docblock:null,modifiers:[],params:[],returns:null}],displayName:"Form",props:{fields:{defaultValue:{value:"[]",computed:!1},required:!1},allProps:{defaultValue:{value:"{}",computed:!1},required:!1},submitLabel:{defaultValue:{value:"'Submit'",computed:!1},required:!1},disableUntilValid:{defaultValue:{value:"false",computed:!1},required:!1},gap:{defaultValue:{value:"'2rem'",computed:!1},required:!1},labelMarginBottom:{defaultValue:{value:"'0.4rem'",computed:!1},required:!1}}};const Oe={title:"Molecules/Form",component:f,parameters:{docs:{description:{component:"A field-driven form that renders any component per field. Each field owns its own state — changing one field never re-renders siblings."},source:{language:"jsx",code:`
import { useRef } from 'react';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'username',
    label: 'Username',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Enter username' },
    validate: (v) => (v.trim().length < 3 ? 'Min 3 characters' : null),
  },
  {
    id: 'email',
    label: 'Email',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Enter email' },
    validate: (v) => (v.includes('@') ? null : 'Enter a valid email'),
  },
];

const BasicForm = () => {
  const formRef = useRef(null);

  return (
    <Form
      ref={formRef}
      fields={fields}
      onSubmit={(values) => console.log(values)}
      submitLabel="Submit"
    />
  );
};
        `}}},argTypes:{submitLabel:{description:"Label for the submit button",control:"text"},fields:{description:"Array of field configs. Each entry: `{ id, label, component, isMandatory?, allProps?, compProps?, validate? }`"},allProps:{description:"Props spread onto every field component (e.g. shared className or theme)"},onSubmit:{description:"Called with `{ [fieldId]: value }` map when the form is submitted"}}},fe=e=>e.trim()?null:"This field is required",Ee=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?null:"Enter a valid email",Y=e=>l=>l.trim().length>=e?null:`Min ${e} characters`,R={name:"Default",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import { useRef } from 'react';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'firstName',
    label: 'First Name',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'First name' },
    validate: (v) => (v.trim() ? null : 'This field is required'),
  },
  {
    id: 'lastName',
    label: 'Last Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Last name' },
  },
  {
    id: 'email',
    label: 'Email',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'email@example.com' },
    validate: (v) => (/^[^s@]+@[^s@]+.[^s@]+$/.test(v) ? null : 'Enter a valid email'),
  },
];

const DefaultForm = () => (
  <Form
    fields={fields}
    onSubmit={(values) => console.log(values)}
    submitLabel="Submit"
  />
);
        `}}},render:()=>{const[e,l]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{fields:[{id:"firstName",label:"First Name",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"First name"},validate:fe},{id:"lastName",label:"Last Name",component:i,compProps:{defaultValue:"",placeholder:"Last name"}},{id:"email",label:"Email",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"email@example.com"},validate:Ee}],onSubmit:o=>l(o),submitLabel:"Submit"}),e&&t.jsx("pre",{style:{marginTop:"1.5rem",fontSize:"1.2rem"},children:JSON.stringify(e,null,2)})]})}},w={name:"With Validation",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Each field runs its `validate` function on every keystroke. Errors appear inline immediately."},source:{language:"jsx",code:`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'username',
    label: 'Username',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'At least 4 characters' },
    validate: (v) => (v.trim().length >= 4 ? null : 'Min 4 characters'),
  },
  {
    id: 'password',
    label: 'Password',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'At least 8 characters', type: 'password' },
    validate: (v) => (v.length >= 8 ? null : 'Min 8 characters'),
  },
  {
    id: 'website',
    label: 'Website',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'https://example.com' },
    validate: (v) => {
      if (!v) return null;
      try { new URL(v); return null; } catch { return 'Enter a valid URL'; }
    },
  },
];

const WithValidation = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Create account" />
);
        `}}},render:()=>{const[e,l]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{fields:[{id:"username",label:"Username",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"At least 4 characters"},validate:Y(4)},{id:"password",label:"Password",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"At least 8 characters",type:"password"},validate:Y(8)},{id:"website",label:"Website",component:i,compProps:{defaultValue:"",placeholder:"https://example.com"},validate:o=>{if(!o)return null;try{return new URL(o),null}catch(c){return"Enter a valid URL"}}}],onSubmit:o=>l(o),submitLabel:"Create account"}),e&&t.jsx("pre",{style:{marginTop:"1.5rem",fontSize:"1.2rem"},children:JSON.stringify(e,null,2)})]})}},L={name:"With Textarea",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Any component can be used per field — here `Textarea` is mixed with `Input`. The `component` prop is just a React component reference."},source:{language:"jsx",code:`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const fields = [
  {
    id: 'subject',
    label: 'Subject',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Message subject' },
    validate: (v) => (v.trim() ? null : 'Subject is required'),
  },
  {
    id: 'body',
    label: 'Message',
    component: Textarea,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Write your message here…', rows: 5 },
    validate: (v) => (v.trim().length >= 10 ? null : 'Message must be at least 10 characters'),
  },
];

const WithTextarea = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Send" />
);
        `}}},render:()=>{const[e,l]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{fields:[{id:"subject",label:"Subject",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"Message subject"},validate:fe},{id:"body",label:"Message",component:de,isMandatory:!0,compProps:{defaultValue:"",placeholder:"Write your message here…",rows:5},validate:o=>o.trim().length>=10?null:"Message must be at least 10 characters"}],onSubmit:o=>l(o),submitLabel:"Send"}),e&&t.jsx("pre",{style:{marginTop:"1.5rem",fontSize:"1.2rem"},children:JSON.stringify(e,null,2)})]})}},j={name:"Imperative getValues()",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass a `ref` to get imperative access to `getValues()`. Useful when submission is triggered outside the form (e.g. a modal footer button)."},source:{language:"jsx",code:`
import { useRef } from 'react';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'name',
    label: 'Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Your name' },
  },
  {
    id: 'role',
    label: 'Role',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Your role' },
  },
];

const ImperativeForm = () => {
  const formRef = useRef(null);

  return (
    <div>
      <Form ref={formRef} fields={fields} />
      <button
        style={{ marginTop: '1rem' }}
        onClick={() => console.log(formRef.current.getValues())}
      >
        Read values
      </button>
    </div>
  );
};
        `}}},render:()=>{const e=n.useRef(null),[l,o]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{ref:e,fields:[{id:"name",label:"Name",component:i,compProps:{defaultValue:"",placeholder:"Your name"}},{id:"role",label:"Role",component:i,compProps:{defaultValue:"",placeholder:"Your role"}}]}),t.jsx(pe,{style:{marginTop:"1rem"},onClick:()=>{var c;return o((c=e.current)==null?void 0:c.getValues())},children:"Read values"}),l&&t.jsx("pre",{style:{marginTop:"2rem",fontSize:"1.4rem"},children:JSON.stringify(l,null,2)})]})}},N={name:"Shared allProps",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"`allProps` at the Form level is spread onto every field component. Individual field `allProps` merge on top, letting you override per-field."},source:{language:"jsx",code:`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'first',
    label: 'First Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'First name' },
  },
  {
    id: 'last',
    label: 'Last Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Last name' },
  },
  {
    id: 'handle',
    label: 'Handle',
    component: Input,
    allProps: { shade: 'violet' },  // overrides the form-level shade for this field
    compProps: { defaultValue: '', placeholder: '@handle' },
  },
];

const SharedAllProps = () => (
  <Form
    fields={fields}
    allProps={{ shade: 'blue' }}
    onSubmit={(values) => console.log(values)}
    submitLabel="Save"
  />
);
        `}}},render:()=>{const[e,l]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{fields:[{id:"first",label:"First Name",component:i,compProps:{defaultValue:"",placeholder:"First name"}},{id:"last",label:"Last Name",component:i,compProps:{defaultValue:"",placeholder:"Last name"}},{id:"handle",label:"Handle",component:i,allProps:{shade:"violet"},compProps:{defaultValue:"",placeholder:"@handle"}}],allProps:{shade:"blue"},onSubmit:o=>l(o),submitLabel:"Save"}),e&&t.jsx("pre",{style:{marginTop:"1.5rem",fontSize:"1.2rem"},children:JSON.stringify(e,null,2)})]})}},Ce=[{label:"India",value:"india"},{label:"United States",value:"us"},{label:"Germany",value:"germany"},{label:"Japan",value:"japan"},{label:"Brazil",value:"brazil"}],De=[{label:"Engineer",value:"engineer"},{label:"Designer",value:"designer"},{label:"Product",value:"product"},{label:"Marketing",value:"marketing"}],Ae=[{label:"React",value:"react"},{label:"Node.js",value:"node"},{label:"Python",value:"python"},{label:"Go",value:"go"}],We=[{id:"fullName",label:"Full Name",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"John Doe"},validate:e=>e.trim()?null:"Name is required"},{id:"email",label:"Email",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"john@example.com",type:"email"},validate:e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?null:"Enter a valid email"},{id:"password",label:"Password",component:i,isMandatory:!0,compProps:{defaultValue:"",placeholder:"At least 8 characters",type:"password"},validate:e=>e.length>=8?null:"Min 8 characters"},{id:"website",label:"Website",component:i,compProps:{defaultValue:"",placeholder:"https://example.com"},validate:e=>{if(!e)return null;try{return new URL(e),null}catch(l){return"Enter a valid URL"}}},{id:"bio",label:"Bio",component:de,compProps:{defaultValue:"",placeholder:"Tell us about yourself…",rows:4},validate:e=>e.length<=300?null:"Max 300 characters"},{id:"otp",label:"OTP",component:Ve,isMandatory:!0,compProps:{defaultValue:"",length:6},validate:e=>e.length===6?null:"Enter all 6 digits"},{id:"country",label:"Country",component:ye,isMandatory:!0,compProps:{defaultValue:null,options:Ce,placeholder:"Select country"},validate:e=>e?null:"Select a country"},{id:"skills",label:"Skills",component:Pe,compProps:{defaultValue:[],options:Ae,placeholder:"Select skills"}},{id:"role",label:"Role",component:ge,isMandatory:!0,compProps:{defaultValue:"",options:De,inline:!0},validate:e=>e?null:"Select a role"},{id:"dob",label:"Date of Birth",component:Ie,compProps:{defaultValue:null,showFooter:!1,showModeToggle:!1,showSelectedDisplay:!1}},{id:"notifications",label:"Enable Notifications",component:Se,compProps:{defaultValue:!1}},{id:"terms",label:"I agree to the terms",component:ve,isMandatory:!0,compProps:{defaultValue:!1},validate:e=>e?null:"You must accept the terms"}],T={name:"All Components",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"A single form covering every supported input type: text, email, password, URL, textarea, OTP, dropdown (single-select), selectbox (multi-select), radio group, date picker, switch, and checkbox."},source:{language:"jsx",code:`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import Checkbox from 'meticulous-ui/components/Input/Checkbox';
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';
import Switch from 'meticulous-ui/components/Switch';
import Dropdown from 'meticulous-ui/components/Dropdown';
import Selectbox from 'meticulous-ui/components/Selectbox';
import DatePicker from 'meticulous-ui/components/DatePicker';
import OtpInput from 'meticulous-ui/components/OtpInput';

const fields = [
  { id: 'fullName',      label: 'Full Name',            component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'John Doe' },                               validate: (v) => (v.trim() ? null : 'Name is required') },
  { id: 'email',         label: 'Email',                component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'john@example.com', type: 'email' },       validate: (v) => (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v) ? null : 'Enter a valid email') },
  { id: 'password',      label: 'Password',             component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'At least 8 characters', type: 'password' }, validate: (v) => (v.length >= 8 ? null : 'Min 8 characters') },
  { id: 'website',       label: 'Website',              component: Input,                         compProps: { defaultValue: '', placeholder: 'https://example.com' } },
  { id: 'bio',           label: 'Bio',                  component: Textarea,                      compProps: { defaultValue: '', placeholder: 'Tell us about yourself…', rows: 4 } },
  { id: 'otp',           label: 'OTP',                  component: OtpInput,   isMandatory: true, compProps: { defaultValue: '', length: 6 },                                             validate: (v) => (v.length === 6 ? null : 'Enter all 6 digits') },
  { id: 'country',       label: 'Country',              component: Dropdown,   isMandatory: true, compProps: { defaultValue: null, options: COUNTRY_OPTIONS, placeholder: 'Select country' }, validate: (v) => (v ? null : 'Select a country') },
  { id: 'skills',        label: 'Skills',               component: Selectbox,                     compProps: { defaultValue: [], options: SKILL_OPTIONS, placeholder: 'Select skills' } },
  { id: 'role',          label: 'Role',                 component: RadioGroup, isMandatory: true, compProps: { defaultValue: '', options: ROLE_OPTIONS, inline: true },                   validate: (v) => (v ? null : 'Select a role') },
  { id: 'dob',           label: 'Date of Birth',        component: DatePicker,                    compProps: { defaultValue: null, showFooter: false } },
  { id: 'notifications', label: 'Enable Notifications', component: Switch,                        compProps: { defaultValue: false } },
  { id: 'terms',         label: 'I agree to the terms', component: Checkbox,   isMandatory: true, compProps: { defaultValue: false },                                                     validate: (v) => (v ? null : 'You must accept the terms') },
];

const AllComponents = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Submit" />
);
        `}}},render:()=>{const[e,l]=n.useState(null);return t.jsxs("div",{children:[t.jsx(f,{fields:We,onSubmit:o=>l(o),submitLabel:"Submit"}),e&&t.jsx("pre",{style:{marginTop:"2rem",fontSize:"1.4rem"},children:JSON.stringify(e,null,2)})]})}};var G,H,X;R.parameters={...R.parameters,docs:{...(G=R.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Default',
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
import { useRef } from 'react';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'firstName',
    label: 'First Name',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'First name' },
    validate: (v) => (v.trim() ? null : 'This field is required'),
  },
  {
    id: 'lastName',
    label: 'Last Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Last name' },
  },
  {
    id: 'email',
    label: 'Email',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'email@example.com' },
    validate: (v) => (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v) ? null : 'Enter a valid email'),
  },
];

const DefaultForm = () => (
  <Form
    fields={fields}
    onSubmit={(values) => console.log(values)}
    submitLabel="Submit"
  />
);
        \`
      }
    }
  },
  render: () => {
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form fields={[{
        id: 'firstName',
        label: 'First Name',
        component: Input,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'First name'
        },
        validate: required
      }, {
        id: 'lastName',
        label: 'Last Name',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'Last name'
        }
      }, {
        id: 'email',
        label: 'Email',
        component: Input,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'email@example.com'
        },
        validate: emailValidator
      }]} onSubmit={values => setSnapshot(values)} submitLabel='Submit' />
        {snapshot && <pre style={{
        marginTop: '1.5rem',
        fontSize: '1.2rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(X=(H=R.parameters)==null?void 0:H.docs)==null?void 0:X.source}}};var K,Z,Q;w.parameters={...w.parameters,docs:{...(K=w.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'With Validation',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Each field runs its \`validate\` function on every keystroke. Errors appear inline immediately.'
      },
      source: {
        language: 'jsx',
        code: \`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'username',
    label: 'Username',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'At least 4 characters' },
    validate: (v) => (v.trim().length >= 4 ? null : 'Min 4 characters'),
  },
  {
    id: 'password',
    label: 'Password',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'At least 8 characters', type: 'password' },
    validate: (v) => (v.length >= 8 ? null : 'Min 8 characters'),
  },
  {
    id: 'website',
    label: 'Website',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'https://example.com' },
    validate: (v) => {
      if (!v) return null;
      try { new URL(v); return null; } catch { return 'Enter a valid URL'; }
    },
  },
];

const WithValidation = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Create account" />
);
        \`
      }
    }
  },
  render: () => {
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form fields={[{
        id: 'username',
        label: 'Username',
        component: Input,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'At least 4 characters'
        },
        validate: minLength(4)
      }, {
        id: 'password',
        label: 'Password',
        component: Input,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'At least 8 characters',
          type: 'password'
        },
        validate: minLength(8)
      }, {
        id: 'website',
        label: 'Website',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'https://example.com'
        },
        validate: v => {
          if (!v) return null;
          try {
            new URL(v);
            return null;
          } catch {
            return 'Enter a valid URL';
          }
        }
      }]} onSubmit={values => setSnapshot(values)} submitLabel='Create account' />
        {snapshot && <pre style={{
        marginTop: '1.5rem',
        fontSize: '1.2rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(Q=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:Q.source}}};var ee,ne,te;L.parameters={...L.parameters,docs:{...(ee=L.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'With Textarea',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Any component can be used per field — here \`Textarea\` is mixed with \`Input\`. The \`component\` prop is just a React component reference.'
      },
      source: {
        language: 'jsx',
        code: \`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const fields = [
  {
    id: 'subject',
    label: 'Subject',
    component: Input,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Message subject' },
    validate: (v) => (v.trim() ? null : 'Subject is required'),
  },
  {
    id: 'body',
    label: 'Message',
    component: Textarea,
    isMandatory: true,
    compProps: { defaultValue: '', placeholder: 'Write your message here…', rows: 5 },
    validate: (v) => (v.trim().length >= 10 ? null : 'Message must be at least 10 characters'),
  },
];

const WithTextarea = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Send" />
);
        \`
      }
    }
  },
  render: () => {
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form fields={[{
        id: 'subject',
        label: 'Subject',
        component: Input,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'Message subject'
        },
        validate: required
      }, {
        id: 'body',
        label: 'Message',
        component: Textarea,
        isMandatory: true,
        compProps: {
          defaultValue: '',
          placeholder: 'Write your message here…',
          rows: 5
        },
        validate: v => v.trim().length >= 10 ? null : 'Message must be at least 10 characters'
      }]} onSubmit={values => setSnapshot(values)} submitLabel='Send' />
        {snapshot && <pre style={{
        marginTop: '1.5rem',
        fontSize: '1.2rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(te=(ne=L.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var oe,ae,le;j.parameters={...j.parameters,docs:{...(oe=j.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Imperative getValues()',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Pass a \`ref\` to get imperative access to \`getValues()\`. Useful when submission is triggered outside the form (e.g. a modal footer button).'
      },
      source: {
        language: 'jsx',
        code: \`
import { useRef } from 'react';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'name',
    label: 'Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Your name' },
  },
  {
    id: 'role',
    label: 'Role',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Your role' },
  },
];

const ImperativeForm = () => {
  const formRef = useRef(null);

  return (
    <div>
      <Form ref={formRef} fields={fields} />
      <button
        style={{ marginTop: '1rem' }}
        onClick={() => console.log(formRef.current.getValues())}
      >
        Read values
      </button>
    </div>
  );
};
        \`
      }
    }
  },
  render: () => {
    const formRef = useRef(null);
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form ref={formRef} fields={[{
        id: 'name',
        label: 'Name',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'Your name'
        }
      }, {
        id: 'role',
        label: 'Role',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'Your role'
        }
      }]} />
        <Button style={{
        marginTop: '1rem'
      }} onClick={() => setSnapshot(formRef.current?.getValues())}>
          Read values
        </Button>
        {snapshot && <pre style={{
        marginTop: '2rem',
        fontSize: '1.4rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(le=(ae=j.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var re,se,ie;N.parameters={...N.parameters,docs:{...(re=N.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Shared allProps',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: '\`allProps\` at the Form level is spread onto every field component. Individual field \`allProps\` merge on top, letting you override per-field.'
      },
      source: {
        language: 'jsx',
        code: \`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';

const fields = [
  {
    id: 'first',
    label: 'First Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'First name' },
  },
  {
    id: 'last',
    label: 'Last Name',
    component: Input,
    compProps: { defaultValue: '', placeholder: 'Last name' },
  },
  {
    id: 'handle',
    label: 'Handle',
    component: Input,
    allProps: { shade: 'violet' },  // overrides the form-level shade for this field
    compProps: { defaultValue: '', placeholder: '@handle' },
  },
];

const SharedAllProps = () => (
  <Form
    fields={fields}
    allProps={{ shade: 'blue' }}
    onSubmit={(values) => console.log(values)}
    submitLabel="Save"
  />
);
        \`
      }
    }
  },
  render: () => {
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form fields={[{
        id: 'first',
        label: 'First Name',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'First name'
        }
      }, {
        id: 'last',
        label: 'Last Name',
        component: Input,
        compProps: {
          defaultValue: '',
          placeholder: 'Last name'
        }
      }, {
        id: 'handle',
        label: 'Handle',
        component: Input,
        allProps: {
          shade: 'violet'
        },
        compProps: {
          defaultValue: '',
          placeholder: '@handle'
        }
      }]} allProps={{
        shade: 'blue'
      }} onSubmit={values => setSnapshot(values)} submitLabel='Save' />
        {snapshot && <pre style={{
        marginTop: '1.5rem',
        fontSize: '1.2rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(ie=(se=N.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};var ue,me,ce;T.parameters={...T.parameters,docs:{...(ue=T.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'All Components',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'A single form covering every supported input type: text, email, password, URL, textarea, OTP, dropdown (single-select), selectbox (multi-select), radio group, date picker, switch, and checkbox.'
      },
      source: {
        language: 'jsx',
        code: \`
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import Checkbox from 'meticulous-ui/components/Input/Checkbox';
import RadioGroup from 'meticulous-ui/components/Input/RadioGroup';
import Switch from 'meticulous-ui/components/Switch';
import Dropdown from 'meticulous-ui/components/Dropdown';
import Selectbox from 'meticulous-ui/components/Selectbox';
import DatePicker from 'meticulous-ui/components/DatePicker';
import OtpInput from 'meticulous-ui/components/OtpInput';

const fields = [
  { id: 'fullName',      label: 'Full Name',            component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'John Doe' },                               validate: (v) => (v.trim() ? null : 'Name is required') },
  { id: 'email',         label: 'Email',                component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'john@example.com', type: 'email' },       validate: (v) => (/^[^\\\\s@]+@[^\\\\s@]+\\\\.[^\\\\s@]+$/.test(v) ? null : 'Enter a valid email') },
  { id: 'password',      label: 'Password',             component: Input,      isMandatory: true, compProps: { defaultValue: '', placeholder: 'At least 8 characters', type: 'password' }, validate: (v) => (v.length >= 8 ? null : 'Min 8 characters') },
  { id: 'website',       label: 'Website',              component: Input,                         compProps: { defaultValue: '', placeholder: 'https://example.com' } },
  { id: 'bio',           label: 'Bio',                  component: Textarea,                      compProps: { defaultValue: '', placeholder: 'Tell us about yourself…', rows: 4 } },
  { id: 'otp',           label: 'OTP',                  component: OtpInput,   isMandatory: true, compProps: { defaultValue: '', length: 6 },                                             validate: (v) => (v.length === 6 ? null : 'Enter all 6 digits') },
  { id: 'country',       label: 'Country',              component: Dropdown,   isMandatory: true, compProps: { defaultValue: null, options: COUNTRY_OPTIONS, placeholder: 'Select country' }, validate: (v) => (v ? null : 'Select a country') },
  { id: 'skills',        label: 'Skills',               component: Selectbox,                     compProps: { defaultValue: [], options: SKILL_OPTIONS, placeholder: 'Select skills' } },
  { id: 'role',          label: 'Role',                 component: RadioGroup, isMandatory: true, compProps: { defaultValue: '', options: ROLE_OPTIONS, inline: true },                   validate: (v) => (v ? null : 'Select a role') },
  { id: 'dob',           label: 'Date of Birth',        component: DatePicker,                    compProps: { defaultValue: null, showFooter: false } },
  { id: 'notifications', label: 'Enable Notifications', component: Switch,                        compProps: { defaultValue: false } },
  { id: 'terms',         label: 'I agree to the terms', component: Checkbox,   isMandatory: true, compProps: { defaultValue: false },                                                     validate: (v) => (v ? null : 'You must accept the terms') },
];

const AllComponents = () => (
  <Form fields={fields} onSubmit={(values) => console.log(values)} submitLabel="Submit" />
);
        \`
      }
    }
  },
  render: () => {
    const [snapshot, setSnapshot] = useState(null);
    return <div>
        <Form fields={ALL_FIELDS} onSubmit={values => setSnapshot(values)} submitLabel='Submit' />
        {snapshot && <pre style={{
        marginTop: '2rem',
        fontSize: '1.4rem'
      }}>
            {JSON.stringify(snapshot, null, 2)}
          </pre>}
      </div>;
  }
}`,...(ce=(me=T.parameters)==null?void 0:me.docs)==null?void 0:ce.source}}};const Ue=["Default","WithValidation","WithTextarea","ImperativeGetValues","SharedAllProps","AllComponents"],Ze=Object.freeze(Object.defineProperty({__proto__:null,AllComponents:T,Default:R,ImperativeGetValues:j,SharedAllProps:N,WithTextarea:L,WithValidation:w,__namedExportsOrder:Ue,default:Oe},Symbol.toStringTag,{value:"Module"}));export{T as A,R as D,Ze as F,j as I,N as S,w as W,L as a};
