import{r as s,j as e,R as x,Z as ee,A as ne,B as te}from"./iframe-8L9OTVvQ.js";import{M as l}from"./Modal-CHyS_xkn.js";import{B as t}from"./Button-B9Udg181.js";import{t as oe,d as se}from"./themes-CWwJna3A.js";const re={title:"Atoms/Modal",component:l,parameters:{docs:{description:{component:"A Modal component that renders in a portal over the page. Supports title, body, footer, keyboard dismissal (Esc), and overlay click to close."},source:{language:"jsx",code:`
import { useState } from 'react';
import Modal from 'meticulous-ui/components/Modal';
import Button from 'meticulous-ui/components/Button';

const Example = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal Title"
        footer={
          <>
            <Button theme="grey" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>Modal body content goes here.</p>
      </Modal>
    </>
  );
  argTypes: { isDark: isDarkArgType },
};
        `}},controls:{disable:!0},actions:{disable:!0}},argTypes:{theme:oe,title:{description:"Modal header title — string or React element",control:"text"},width:{description:"CSS width of the modal dialog",control:"text"},closeOnOverlayClick:{description:"Closes the modal when the backdrop is clicked",control:"boolean"},showCloseButton:{description:"Shows the × close button in the header",control:"boolean"},footerAlign:{description:"Horizontal alignment of footer content: `'left'`, `'center'`, or `'right'`",control:"select",options:["left","center","right"]},isOpen:{description:"Controls whether the modal is visible"},onClose:{description:"Called when the modal requests to close (Escape key, overlay click, or close button)"},children:{description:"Modal body content"},footer:{description:"Content rendered in the modal footer (e.g. action buttons)"},isFullOnMobile:{description:"Expands the modal to full-screen on small viewports"}}},a=({theme:o})=>{const[n,r]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>r(!0),children:"Open Modal"}),e.jsxs(l,{isOpen:n,onClose:()=>r(!1),title:"Example Modal",theme:o,footer:e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"grey",onClick:()=>r(!1),children:"Cancel"}),e.jsx(t,{onClick:()=>r(!1),children:"Confirm"})]}),children:[e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"This is the modal body. You can put any content here — forms, messages, confirmations, etc."}),e.jsxs("p",{style:{marginBottom:0,fontSize:"1.6rem"},children:["Press ",e.jsx("strong",{children:"Esc"})," or click the backdrop to close."]})]})]})};a.storyName="Default";a.args={theme:"blue"};const c=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),children:"Open (No Title)"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),footer:e.jsx(t,{onClick:()=>n(!1),children:"Close"}),children:e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"A modal without a title — just body content and a footer."})})]})};c.storyName="No Title";const d=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open (No Footer)"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Info",children:e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"This modal has no footer. Close it via the ✕ button or Esc."})})]})};d.storyName="No Footer";const m=()=>{const[o,n]=s.useState(!1),r=e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem"},children:[e.jsx("span",{style:{fontSize:"2.4rem",fontWeight:600},children:"Team Settings"}),e.jsx("span",{style:{fontSize:"1.2rem",fontWeight:600,padding:"0.2rem 0.6rem",borderRadius:"999px",background:x.m50,color:x.m800},children:"Pro"})]});return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open (Custom Title)"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:r,footer:e.jsx(t,{onClick:()=>n(!1),children:"Close"}),children:e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"The title prop accepts a React element, so you can render badges, icons, or any custom markup alongside the heading."})})]})};m.storyName="Custom Title Component";const p=()=>{const[o,n]=s.useState("right"),[r,i]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:"0.75rem",marginBottom:"1rem"},children:["left","center","right"].map(C=>e.jsxs("button",{onClick:()=>{n(C),i(!0)},style:{padding:"0.5rem 1rem",cursor:"pointer",textTransform:"capitalize"},children:[C," footer"]},C))}),e.jsx(l,{isOpen:r,onClose:()=>i(!1),title:`Footer aligned: ${o}`,footerAlign:o,footer:e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"grey",onClick:()=>i(!1),children:"Cancel"}),e.jsx(t,{onClick:()=>i(!1),children:"OK"})]}),children:e.jsxs("p",{style:{margin:0,fontSize:"1.6rem"},children:["The footer buttons are aligned to the ",e.jsx("strong",{children:o}),"."]})})]})};p.storyName="Footer Alignment";const u=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open Wide Modal"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Wide Modal",width:"56rem",footer:e.jsx(t,{onClick:()=>n(!1),children:"Close"}),children:e.jsxs("p",{style:{margin:0,fontSize:"1.6rem"},children:["This modal uses a custom ",e.jsx("code",{children:'width="56rem"'}),". You can pass any valid CSS width."]})})]})};u.storyName="Custom Width";const h=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open (Overlay Click Disabled)"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Persistent Modal",closeOnOverlayClick:!1,footer:e.jsx(t,{onClick:()=>n(!1),children:"Close"}),children:e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"Clicking the backdrop won't close this modal — only the ✕ button, Esc, or the footer button will."})})]})};h.storyName="Overlay Click Disabled";const f=()=>{const[o,n]=s.useState(!1),[r,i]=s.useState(!1),C=()=>{i(!0),n(!1)};return e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"red",onClick:()=>n(!0),children:"Delete Item"}),r&&e.jsx("p",{style:{marginTop:"1rem",fontSize:"1.6rem",color:ee.m800},children:"Item deleted."}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Confirm Deletion",closeOnOverlayClick:!1,footer:e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"grey",onClick:()=>n(!1),children:"Cancel"}),e.jsx(t,{theme:"red",onClick:C,children:"Delete"})]}),children:e.jsxs("p",{style:{margin:0,fontSize:"1.6rem"},children:["Are you sure you want to delete this item? This action ",e.jsx("strong",{children:"cannot be undone"}),"."]})})]})};f.storyName="Confirm Delete";const g=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open Full-Screen on Mobile"}),e.jsx("p",{style:{marginTop:"0.75rem",fontSize:"1.4rem",color:ne("textSecondary",te.m600)},children:"Resize the viewport below 640 px to see the bottom-sheet behaviour."}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Mobile Sheet",isFullOnMobile:!0,footer:e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"grey",onClick:()=>n(!1),children:"Cancel"}),e.jsx(t,{onClick:()=>n(!1),children:"Confirm"})]}),children:e.jsx("p",{style:{margin:0,fontSize:"1.6rem"},children:"On mobile this sheet slides up from the bottom and covers the full width of the screen. On desktop it behaves like a regular centered modal."})})]})};g.storyName="Full On Mobile";const O=()=>{const[o,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),width:"5rem",children:"Open Tall Modal"}),e.jsx(l,{isOpen:o,onClose:()=>n(!1),title:"Scrollable Content",isFullOnMobile:!0,width:"80rem",footer:e.jsxs(e.Fragment,{children:[e.jsx(t,{theme:"grey",onClick:()=>n(!1),children:"Cancel"}),e.jsx(t,{onClick:()=>n(!1),children:"Confirm"})]}),children:Array.from({length:20},(r,i)=>e.jsxs("p",{style:{margin:"0 0 1rem",fontSize:"1.6rem"},children:["Paragraph ",i+1," — When content exceeds the modal's max height (90 vh), the body scrolls independently while the header and footer stay fixed."]},i))})]})};O.storyName="Scrollable Content";const y=se(a,`
import Modal from 'meticulous-ui/components/Modal';

const App = () => (
  <Modal isDark isOpen={isOpen} onClose={close} title='Edit'>
    {/* components in here are dark too */}
  </Modal>
);
`);a.__docgenInfo={description:"",methods:[],displayName:"Default"};c.__docgenInfo={description:"",methods:[],displayName:"NoTitle"};d.__docgenInfo={description:"",methods:[],displayName:"NoFooter"};m.__docgenInfo={description:"",methods:[],displayName:"CustomTitleComponent"};p.__docgenInfo={description:"",methods:[],displayName:"FooterAlignment"};u.__docgenInfo={description:"",methods:[],displayName:"CustomWidth"};h.__docgenInfo={description:"",methods:[],displayName:"OverlayClickDisabled"};f.__docgenInfo={description:"",methods:[],displayName:"ConfirmDelete"};g.__docgenInfo={description:"",methods:[],displayName:"FullOnMobile"};O.__docgenInfo={description:"",methods:[],displayName:"ScrollableContent"};var k,S,b;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`({
  theme
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Example Modal' theme={theme} footer={<>
            <Button theme='grey' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Confirm</Button>
          </>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          This is the modal body. You can put any content here — forms, messages, confirmations,
          etc.
        </p>
        <p style={{
        marginBottom: 0,
        fontSize: '1.6rem'
      }}>
          Press <strong>Esc</strong> or click the backdrop to close.
        </p>
      </Modal>
    </>;
}`,...(b=(S=a.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var j,I,M;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)}>Open (No Title)</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          A modal without a title — just body content and a footer.
        </p>
      </Modal>
    </>;
}`,...(M=(I=c.parameters)==null?void 0:I.docs)==null?void 0:M.source}}};var B,w,T;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open (No Footer)
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Info'>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          This modal has no footer. Close it via the ✕ button or Esc.
        </p>
      </Modal>
    </>;
}`,...(T=(w=d.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var F,v,z;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  const TitleWithBadge = <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  }}>
      <span style={{
      fontSize: '2.4rem',
      fontWeight: 600
    }}>Team Settings</span>
      <span style={{
      fontSize: '1.2rem',
      fontWeight: 600,
      padding: '0.2rem 0.6rem',
      borderRadius: '999px',
      background: green.m50,
      color: green.m800
    }}>
        Pro
      </span>
    </div>;
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open (Custom Title)
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={TitleWithBadge} footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          The title prop accepts a React element, so you can render badges, icons, or any custom
          markup alongside the heading.
        </p>
      </Modal>
    </>;
}`,...(z=(v=m.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var N,D,_;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`() => {
  const [align, setAlign] = useState('right');
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <div style={{
      display: 'flex',
      gap: '0.75rem',
      marginBottom: '1rem'
    }}>
        {['left', 'center', 'right'].map(a => <button key={a} onClick={() => {
        setAlign(a);
        setIsOpen(true);
      }} style={{
        padding: '0.5rem 1rem',
        cursor: 'pointer',
        textTransform: 'capitalize'
      }}>
            {a} footer
          </button>)}
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={\`Footer aligned: \${align}\`} footerAlign={align} footer={<>
            <Button theme='grey' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>OK</Button>
          </>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          The footer buttons are aligned to the <strong>{align}</strong>.
        </p>
      </Modal>
    </>;
}`,...(_=(D=p.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};var A,E,W;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open Wide Modal
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Wide Modal' width='56rem' footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          This modal uses a custom <code>width="56rem"</code>. You can pass any valid CSS width.
        </p>
      </Modal>
    </>;
}`,...(W=(E=u.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var P,R,Y;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open (Overlay Click Disabled)
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Persistent Modal' closeOnOverlayClick={false} footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          Clicking the backdrop won't close this modal — only the ✕ button, Esc, or the footer
          button will.
        </p>
      </Modal>
    </>;
}`,...(Y=(R=h.parameters)==null?void 0:R.docs)==null?void 0:Y.source}}};var K,V,$;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const handleConfirm = () => {
    setDeleted(true);
    setIsOpen(false);
  };
  return <>
      <Button theme='red' onClick={() => setIsOpen(true)}>
        Delete Item
      </Button>
      {deleted && <p style={{
      marginTop: '1rem',
      fontSize: '1.6rem',
      color: red.m800
    }}>Item deleted.</p>}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Confirm Deletion' closeOnOverlayClick={false} footer={<>
            <Button theme='grey' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button theme='red' onClick={handleConfirm}>
              Delete
            </Button>
          </>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          Are you sure you want to delete this item? This action <strong>cannot be undone</strong>.
        </p>
      </Modal>
    </>;
}`,...($=(V=f.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var q,H,Z;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open Full-Screen on Mobile
      </Button>
      <p style={{
      marginTop: '0.75rem',
      fontSize: '1.4rem',
      color: themeVar('textSecondary', grey.m600)
    }}>
        Resize the viewport below 640 px to see the bottom-sheet behaviour.
      </p>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Mobile Sheet' isFullOnMobile footer={<>
            <Button theme='grey' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Confirm</Button>
          </>}>
        <p style={{
        margin: 0,
        fontSize: '1.6rem'
      }}>
          On mobile this sheet slides up from the bottom and covers the full width of the screen. On
          desktop it behaves like a regular centered modal.
        </p>
      </Modal>
    </>;
}`,...(Z=(H=g.parameters)==null?void 0:H.docs)==null?void 0:Z.source}}};var G,J,L;O.parameters={...O.parameters,docs:{...(G=O.parameters)==null?void 0:G.docs,source:{originalSource:`() => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)} width='5rem'>
        Open Tall Modal
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Scrollable Content' isFullOnMobile width='80rem' footer={<>
            <Button theme='grey' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Confirm</Button>
          </>}>
        {Array.from({
        length: 20
      }, (_, i) => <p key={i} style={{
        margin: '0 0 1rem',
        fontSize: '1.6rem'
      }}>
            Paragraph {i + 1} — When content exceeds the modal's max height (90 vh), the body
            scrolls independently while the header and footer stay fixed.
          </p>)}
      </Modal>
    </>;
}`,...(L=(J=O.parameters)==null?void 0:J.docs)==null?void 0:L.source}}};var Q,U,X;y.parameters={...y.parameters,docs:{...(Q=y.parameters)==null?void 0:Q.docs,source:{originalSource:`darkStory(Default, \`
import Modal from 'meticulous-ui/components/Modal';

const App = () => (
  <Modal isDark isOpen={isOpen} onClose={close} title='Edit'>
    {/* components in here are dark too */}
  </Modal>
);
\`)`,...(X=(U=y.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};const le=["Default","NoTitle","NoFooter","CustomTitleComponent","FooterAlignment","CustomWidth","OverlayClickDisabled","ConfirmDelete","FullOnMobile","ScrollableContent","Dark"],me=Object.freeze(Object.defineProperty({__proto__:null,ConfirmDelete:f,CustomTitleComponent:m,CustomWidth:u,Dark:y,Default:a,FooterAlignment:p,FullOnMobile:g,NoFooter:d,NoTitle:c,OverlayClickDisabled:h,ScrollableContent:O,__namedExportsOrder:le,default:re},Symbol.toStringTag,{value:"Module"}));export{m as C,a as D,p as F,me as M,c as N,h as O,O as S,d as a,u as b,f as c,g as d,y as e};
