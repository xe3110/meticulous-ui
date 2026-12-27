import{r as y,j as e}from"./iframe-8L9OTVvQ.js";import{F as i}from"./index-kJS9UWF_.js";import{i as n}from"./index-VI6MWFOS.js";import{H as o}from"./index-CD09Twvm.js";import{T as G,t as J,a as K}from"./themes-CWwJna3A.js";const Q=[{size:"small",label:"Small"},{size:"medium",label:"Medium"},{size:"large",label:"Large"},{size:"ex-large",label:"Extra Large"}],a={display:"flex",alignItems:"center",gap:"1.5rem",marginBottom:"0.75rem",flexWrap:"wrap"},t={width:"10rem",flexShrink:0},X={title:"Molecules/FileUploader",component:i,parameters:{docs:{description:{component:"FileUploader"},source:{language:"jsx",code:`
          import FileUploader from 'meticulous-ui/components/Input/FileUploader';

          export const Default = (args) => {
            const [val, setVal] = useState('');

            const onChange = (val) => {
              setVal(val);
            };

            return <FileUploader onChange={onChange} />;
          };
        `}}},argTypes:{label:{description:"Button label text",control:"text"},labelColor:{description:"Override the label text color",control:"text"},theme:J,type:{description:"Input type attribute (e.g. `'file'`)",control:"text"},accept:{description:"Accepted file types passed to the hidden input (e.g. `'image/*'`)",control:"text"},disabled:{description:"Disables the file uploader",control:"boolean"},width:{description:"Override the button width",control:"number"},isMultiple:{description:"Allows selecting multiple files",control:"boolean"},isLoading:{description:"Shows a spinner and disables interaction while true",control:"boolean"},size:{description:"Button size variant: `'small'`, `'medium'`, `'large'`, or `'ex-large'`",control:"select",options:["small","medium","large","ex-large"]},prefixIcon:{description:"Icon component rendered before the label",control:"select",options:Object.keys(n).concat(["None"]),mapping:{...n,None:null}},suffixIcon:{description:"Icon component rendered after the label",control:"select",options:Object.keys(n).concat(["None"]),mapping:{...n,None:null}},onChange:{description:"Called when files are selected"}}},s=l=>{const[r,R]=y.useState("");y.useEffect(()=>{R(l==null?void 0:l.value)},[l==null?void 0:l.value]);const $=q=>{console.log(q)};return e.jsx(i,{onChange:$,...l})};s.storyName="Default";s.args={label:"Upload",theme:"blue",size:"medium",type:"file",accept:"",isMultiple:!1,isLoading:!1,disabled:!1,prefixIcon:"Link",suffixIcon:"None"};const d={name:"Themes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const THEMES = ${G};

const Themes = () => (
  <>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{theme}:</H6>
        <FileUploader label='Upload' theme={theme} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        `}}},render:()=>e.jsx(e.Fragment,{children:K.map(l=>e.jsxs("div",{style:a,children:[e.jsxs(o,{style:t,children:[l,":"]}),e.jsx(i,{label:"Upload",theme:l,prefixIcon:n.Link})]},l))})},p={name:"Sizes",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
  { size: 'ex-large', label: 'Extra Large' },
];

const Sizes = () => (
  <>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{label}:</H6>
        <FileUploader label='Upload' size={size} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        `}}},render:()=>e.jsx(e.Fragment,{children:Q.map(({size:l,label:r})=>e.jsxs("div",{style:a,children:[e.jsxs(o,{style:t,children:[r,":"]}),e.jsx(i,{label:"Upload",size:l,prefixIcon:n.Link})]},l))})},c={name:"Disabled",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const Disabled = () => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Enabled</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Disabled</H6>
      <FileUploader label='Upload' prefixIcon={Link} disabled />
    </div>
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"3rem",alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Enabled"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link})]}),e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Disabled"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link,disabled:!0})]})]})},m={name:"Loading State",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const LoadingState = () => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Default</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Loading</H6>
      <FileUploader label='Upload' prefixIcon={Link} isLoading />
    </div>
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"3rem",alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Default"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link})]}),e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Loading"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link,isLoading:!0})]})]})},u={name:"Custom Width",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const Width = () => (
  <>
    {[
      { width: 10, label: 'Upload' },
      { width: 14, label: 'Upload now' },
      { width: 16, label: 'Upload all files' },
      { width: 20, label: 'Upload all files here' },
    ].map(({ width, label }) => (
      <div key={width} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{width}rem:</H6>
        <FileUploader label={label} width={width} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        `}}},render:()=>e.jsx(e.Fragment,{children:[{width:10,label:"Upload"},{width:14,label:"Upload now"},{width:16,label:"Upload all files"},{width:20,label:"Upload all files here"}].map(({width:l,label:r})=>e.jsxs("div",{style:a,children:[e.jsxs(o,{style:t,children:[l,"rem:"]}),e.jsx(i,{label:r,width:l,prefixIcon:n.Link})]},l))})},f={name:"Multiple Files",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const MultipleFiles = () => (
  <div style={{ display: 'flex', gap: '5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Single file</H6>
      <FileUploader label='Upload' prefixIcon={Link} isMultiple={false} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Multiple files</H6>
      <FileUploader label='Upload Files' prefixIcon={Link} isMultiple />
    </div>
  </div>
);
        `}}},render:()=>e.jsxs("div",{style:{display:"flex",gap:"2rem",alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Single file"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link,isMultiple:!1})]}),e.jsxs("div",{children:[e.jsx(o,{style:{marginBottom:"0.5rem"},children:"Multiple files"}),e.jsx(i,{label:"Upload Files",prefixIcon:n.Link,isMultiple:!0})]})]})},g={name:"Accept Types",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const AcceptTypes = () => (
  <>
    {[
      { accept: '*', label: 'Any file (*)' },
      { accept: 'image/*', label: 'Images (image/*)' },
      { accept: '.pdf', label: 'PDF (.pdf)' },
      { accept: '.csv,.xlsx', label: 'Spreadsheets (.csv, .xlsx)' },
      { accept: 'video/*', label: 'Videos (video/*)' },
    ].map(({ accept, label }) => (
      <div key={accept} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{label}:</H6>
        <FileUploader label='Upload' accept={accept} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        `}}},render:()=>e.jsx(e.Fragment,{children:[{accept:"*",label:"Any file (*)"},{accept:"image/*",label:"Images (image/*)"},{accept:".pdf",label:"PDF (.pdf)"},{accept:".csv,.xlsx",label:"Spreadsheets (.csv, .xlsx)"},{accept:"video/*",label:"Videos (video/*)"}].map(({accept:l,label:r})=>e.jsxs("div",{style:a,children:[e.jsxs(o,{style:t,children:[r,":"]}),e.jsx(i,{label:"Upload",accept:l,prefixIcon:n.Link})]},l))})},x={name:"Icons",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link, Upload } from 'meticulous-ui/components/Icons';

const Icons = () => (
  <>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>No icons:</H6>
      <FileUploader label='Upload' prefixIcon={null} width={5.5} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Prefix only:</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Suffix only:</H6>
      <FileUploader label='Upload' prefixIcon={null} suffixIcon={Upload} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Both:</H6>
      <FileUploader label='Upload' prefixIcon={Link} suffixIcon={Upload} width={10} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Custom prefix:</H6>
      <FileUploader label='Upload' prefixIcon={Upload} />
    </div>
  </>
);
        `}}},render:()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:a,children:[e.jsx(o,{style:t,children:"No icons:"}),e.jsx(i,{label:"Upload",prefixIcon:null,width:6.5})]}),e.jsxs("div",{style:a,children:[e.jsx(o,{style:t,children:"Prefix only:"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link})]}),e.jsxs("div",{style:a,children:[e.jsx(o,{style:t,children:"Suffix only:"}),e.jsx(i,{label:"Upload",prefixIcon:null,suffixIcon:n.Upload})]}),e.jsxs("div",{style:a,children:[e.jsx(o,{style:t,children:"Both:"}),e.jsx(i,{label:"Upload",prefixIcon:n.Link,suffixIcon:n.Upload,width:12})]}),e.jsxs("div",{style:a,children:[e.jsx(o,{style:t,children:"Custom prefix:"}),e.jsx(i,{label:"Upload",prefixIcon:n.Upload})]})]})};s.__docgenInfo={description:"",methods:[],displayName:"Default"};var b,h,U;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [val, setVal] = useState('');
  useEffect(() => {
    setVal(args?.value);
  }, [args?.value]);
  const onChange = e => {
    console.log(e);
  };
  return <FileUploader onChange={onChange} {...args} />;
}`,...(U=(h=s.parameters)==null?void 0:h.docs)==null?void 0:U.source}}};var I,v,H;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Themes',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const THEMES = \${THEMES_SOURCE};

const Themes = () => (
  <>
    {THEMES.map((theme) => (
      <div key={theme} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{theme}:</H6>
        <FileUploader label='Upload' theme={theme} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        \`
      }
    }
  },
  render: () => <>
      {THEMES.map(theme => <div key={theme} style={rowStyle}>
          <H6 style={labelStyle}>{theme}:</H6>
          <FileUploader label='Upload' theme={theme} prefixIcon={icons.Link} />
        </div>)}
    </>
}`,...(H=(v=d.parameters)==null?void 0:v.docs)==null?void 0:H.source}}};var F,S,k;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
  { size: 'ex-large', label: 'Extra Large' },
];

const Sizes = () => (
  <>
    {SIZES.map(({ size, label }) => (
      <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{label}:</H6>
        <FileUploader label='Upload' size={size} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        \`
      }
    }
  },
  render: () => <>
      {SIZES.map(({
      size,
      label
    }) => <div key={size} style={rowStyle}>
          <H6 style={labelStyle}>{label}:</H6>
          <FileUploader label='Upload' size={size} prefixIcon={icons.Link} />
        </div>)}
    </>
}`,...(k=(S=p.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var L,w,j;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Disabled',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const Disabled = () => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Enabled</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Disabled</H6>
      <FileUploader label='Upload' prefixIcon={Link} disabled />
    </div>
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '3rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Enabled</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} />
      </div>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Disabled</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} disabled />
      </div>
    </div>
}`,...(j=(w=c.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var B,T,E;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Loading State',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const LoadingState = () => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Default</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Loading</H6>
      <FileUploader label='Upload' prefixIcon={Link} isLoading />
    </div>
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '3rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Default</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} />
      </div>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Loading</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} isLoading />
      </div>
    </div>
}`,...(E=(T=m.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var M,z,D;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Custom Width',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const Width = () => (
  <>
    {[
      { width: 10, label: 'Upload' },
      { width: 14, label: 'Upload now' },
      { width: 16, label: 'Upload all files' },
      { width: 20, label: 'Upload all files here' },
    ].map(({ width, label }) => (
      <div key={width} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{width}rem:</H6>
        <FileUploader label={label} width={width} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        \`
      }
    }
  },
  render: () => <>
      {[{
      width: 10,
      label: 'Upload'
    }, {
      width: 14,
      label: 'Upload now'
    }, {
      width: 16,
      label: 'Upload all files'
    }, {
      width: 20,
      label: 'Upload all files here'
    }].map(({
      width,
      label
    }) => <div key={width} style={rowStyle}>
          <H6 style={labelStyle}>{width}rem:</H6>
          <FileUploader label={label} width={width} prefixIcon={icons.Link} />
        </div>)}
    </>
}`,...(D=(z=u.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var C,A,W;f.parameters={...f.parameters,docs:{...(C=f.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Multiple Files',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const MultipleFiles = () => (
  <div style={{ display: 'flex', gap: '5rem', alignItems: 'center' }}>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Single file</H6>
      <FileUploader label='Upload' prefixIcon={Link} isMultiple={false} />
    </div>
    <div>
      <H6 style={{ marginBottom: '0.5rem' }}>Multiple files</H6>
      <FileUploader label='Upload Files' prefixIcon={Link} isMultiple />
    </div>
  </div>
);
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Single file</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} isMultiple={false} />
      </div>
      <div>
        <H6 style={{
        marginBottom: '0.5rem'
      }}>Multiple files</H6>
        <FileUploader label='Upload Files' prefixIcon={icons.Link} isMultiple />
      </div>
    </div>
}`,...(W=(A=f.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var N,_,O;g.parameters={...g.parameters,docs:{...(N=g.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Accept Types',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link } from 'meticulous-ui/components/Icons';

const AcceptTypes = () => (
  <>
    {[
      { accept: '*', label: 'Any file (*)' },
      { accept: 'image/*', label: 'Images (image/*)' },
      { accept: '.pdf', label: 'PDF (.pdf)' },
      { accept: '.csv,.xlsx', label: 'Spreadsheets (.csv, .xlsx)' },
      { accept: 'video/*', label: 'Videos (video/*)' },
    ].map(({ accept, label }) => (
      <div key={accept} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <H6 style={{ width: '10rem', flexShrink: 0 }}>{label}:</H6>
        <FileUploader label='Upload' accept={accept} prefixIcon={Link} />
      </div>
    ))}
  </>
);
        \`
      }
    }
  },
  render: () => <>
      {[{
      accept: '*',
      label: 'Any file (*)'
    }, {
      accept: 'image/*',
      label: 'Images (image/*)'
    }, {
      accept: '.pdf',
      label: 'PDF (.pdf)'
    }, {
      accept: '.csv,.xlsx',
      label: 'Spreadsheets (.csv, .xlsx)'
    }, {
      accept: 'video/*',
      label: 'Videos (video/*)'
    }].map(({
      accept,
      label
    }) => <div key={accept} style={rowStyle}>
          <H6 style={labelStyle}>{label}:</H6>
          <FileUploader label='Upload' accept={accept} prefixIcon={icons.Link} />
        </div>)}
    </>
}`,...(O=(_=g.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var P,V,Z;x.parameters={...x.parameters,docs:{...(P=x.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Icons',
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
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import { H6 } from 'meticulous-ui/components/Typography/Headings';
import { Link, Upload } from 'meticulous-ui/components/Icons';

const Icons = () => (
  <>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>No icons:</H6>
      <FileUploader label='Upload' prefixIcon={null} width={5.5} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Prefix only:</H6>
      <FileUploader label='Upload' prefixIcon={Link} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Suffix only:</H6>
      <FileUploader label='Upload' prefixIcon={null} suffixIcon={Upload} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Both:</H6>
      <FileUploader label='Upload' prefixIcon={Link} suffixIcon={Upload} width={10} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
      <H6 style={{ width: '10rem', flexShrink: 0 }}>Custom prefix:</H6>
      <FileUploader label='Upload' prefixIcon={Upload} />
    </div>
  </>
);
        \`
      }
    }
  },
  render: () => <>
      <div style={rowStyle}>
        <H6 style={labelStyle}>No icons:</H6>
        <FileUploader label='Upload' prefixIcon={null} width={6.5} />
      </div>
      <div style={rowStyle}>
        <H6 style={labelStyle}>Prefix only:</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} />
      </div>
      <div style={rowStyle}>
        <H6 style={labelStyle}>Suffix only:</H6>
        <FileUploader label='Upload' prefixIcon={null} suffixIcon={icons.Upload} />
      </div>
      <div style={rowStyle}>
        <H6 style={labelStyle}>Both:</H6>
        <FileUploader label='Upload' prefixIcon={icons.Link} suffixIcon={icons.Upload} width={12} />
      </div>
      <div style={rowStyle}>
        <H6 style={labelStyle}>Custom prefix:</H6>
        <FileUploader label='Upload' prefixIcon={icons.Upload} />
      </div>
    </>
}`,...(Z=(V=x.parameters)==null?void 0:V.docs)==null?void 0:Z.source}}};const Y=["Default","Themes","Sizes","Disabled","LoadingState","Width","MultipleFiles","AcceptTypes","Icons"],ae=Object.freeze(Object.defineProperty({__proto__:null,AcceptTypes:g,Default:s,Disabled:c,Icons:x,LoadingState:m,MultipleFiles:f,Sizes:p,Themes:d,Width:u,__namedExportsOrder:Y,default:X},Symbol.toStringTag,{value:"Module"}));export{g as A,s as D,ae as F,x as I,f as M,p as S,d as T,u as W,c as a};
