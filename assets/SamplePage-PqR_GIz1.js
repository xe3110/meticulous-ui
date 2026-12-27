import{j as e}from"./iframe-8L9OTVvQ.js";import"./mdx-react-shim-CeiMG8kT.js";import{M as s,C as d}from"./blocks-xFL6qVdi.js";import{S as l,D as c}from"./SamplePage.stories-r1-21rpj.js";import{useMDXComponents as r}from"./index-BDuhdCMh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CZNFsoAK.js";import"./index-D5gTdlqP.js";import"./RootComponent-B5Q4gHMd.js";import"./index-Chjan2kp.js";import"./Button-B9Udg181.js";import"./Spinner-DAH142iG.js";import"./getShades-BcEEA5k7.js";import"./getPalette-vIhtmEoo.js";import"./index-D4D1vEFs.js";import"./index-CD09Twvm.js";import"./index-CirOuCd8.js";import"./Carousel-D3H45NE1.js";import"./ChevronRight-CKQ_MS98.js";import"./Modal-CHyS_xkn.js";import"./Switch-GEzsD7eC.js";import"./Dropdown-BIh761ja.js";import"./ChevronDown-DWyiOgmh.js";import"./Search-D_9iLdzu.js";import"./Toast-BHnDr1Ap.js";import"./Close-B3_f1DrX.js";import"./Check-D7Mz3_Zg.js";import"./WarningTriangleFilled-E7kFNWL7.js";import"./Timer-BZzJ_NSL.js";import"./MediaStopFilled-Ep3h88mk.js";import"./Shimmer-i77cJvTf.js";import"./Pagination-BvPCZwMX.js";import"./Input-27LiMGMG.js";import"./SvgIcon-BF3no7jA.js";import"./Link-NeN-6hSo.js";import"./Accordion-BLaM9zm0.js";import"./WalletFilled-Eeg3P1pB.js";import"./StarOutline-CGDZ2q1Z.js";import"./useInterval-Bx7FVMds.js";import"./formatCompactNumber-BVDwlbBx.js";import"./getGreetingByTime-Cu6-GpEY.js";import"./truncate-BRC0tWIr.js";import"./capitalize-Oi0GEZFA.js";function o(i){const n={blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",strong:"strong",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Foundation/SamplePage",of:l}),`
`,e.jsx(n.h1,{id:"samplepage--axion-analytics-landing-page",children:"SamplePage — Axion Analytics Landing Page"}),`
`,e.jsx(n.p,{children:"A production-style interactive landing page built entirely from meticulous-ui primitives. It serves as a live reference for how components, hooks, utilities, icons, and color tokens compose into a real application."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"RootComponent"})," is mounted ",e.jsx(n.strong,{children:"inside"})," the page component itself — no external wrapper is required in the story."]}),`
`,e.jsx(n.h2,{id:"live-demo",children:"Live Demo"}),`
`,e.jsx(d,{of:c}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"whats-inside",children:"What's inside"}),`
`,e.jsx(n.h3,{id:"components-used",children:"Components used"}),`
`,e.jsxs(n.p,{children:[`| Component                  | Purpose in the page                                                          |
| -------------------------- | ---------------------------------------------------------------------------- |
| `,e.jsx(n.code,{children:"RootComponent"}),"            | Rem baseline (",e.jsx(n.code,{children:"1rem = 10px"}),") — self-contained inside ",e.jsx(n.code,{children:"LandingPage"}),`           |
| `,e.jsx(n.code,{children:"Button"}),`                   | CTA buttons (hero, navbar, pricing, changelog)                               |
| `,e.jsx(n.code,{children:"Switch"}),`                   | Dark-mode toggle (navbar) and billing-period toggle (pricing)                |
| `,e.jsx(n.code,{children:"Modal"}),'                    | "Book a live demo" form with scroll-chain guard (',e.jsx(n.code,{children:"onWheel"}),` trap)             |
| `,e.jsx(n.code,{children:"Dropdown"}),`                 | Language selector (navbar) and role selector (demo modal)                    |
| `,e.jsx(n.code,{children:"ToastContainer"})," / ",e.jsx(n.code,{children:"Toast"}),` | Success / info / warning / error feedback throughout                         |
| `,e.jsx(n.code,{children:"Carousel"}),`                 | Auto-sliding testimonial carousel with drag, arrows, and progress            |
| `,e.jsx(n.code,{children:"Shimmer"}),`                  | Skeleton loading state for the feature grid (fades out after 1.4 s)          |
| `,e.jsx(n.code,{children:"Pagination"}),`               | Changelog page navigation                                                    |
| `,e.jsx(n.code,{children:"Accordion"}),"                | FAQ section — ",e.jsx(n.code,{children:"allowMultiple"}),", per-item icons, dark-aware ",e.jsx(n.code,{children:"activeBackground"}),` |
| `,e.jsx(n.code,{children:"Timer"}),`                    | Live digital clock in the footer                                             |
| `,e.jsx(n.code,{children:"Spinner"}),"                  | Inline loading state on submit buttons via ",e.jsx(n.code,{children:"Button isLoading"}),`                |
| `,e.jsx(n.code,{children:"H1–H5"}),", ",e.jsx(n.code,{children:"P"}),`               | Typographic hierarchy throughout all sections                                |
| `,e.jsx(n.code,{children:"Link"}),"                     | Inline navigation anchors                                                    |"]}),`
`,e.jsx(n.h3,{id:"hooks-used",children:"Hooks used"}),`
`,e.jsxs(n.p,{children:[`| Hook                 | Where                                         |
| -------------------- | --------------------------------------------- |
| `,e.jsx(n.code,{children:"useLocalStorage"}),`    | Persists dark-mode preference across sessions |
| `,e.jsx(n.code,{children:"useToggle"}),`          | Modal open/close, annual billing switch       |
| `,e.jsx(n.code,{children:"useInterval"}),`        | Rotating hero words, live navbar clock        |
| `,e.jsx(n.code,{children:"useTimeout"}),`         | Feature-grid shimmer → reveal after 1.4 s     |
| `,e.jsx(n.code,{children:"useCopyToClipboard"}),` | Promo code "click to copy"                    |
| `,e.jsx(n.code,{children:"useOnlineStatus"}),`    | Online/offline indicator in navbar and footer |
| `,e.jsx(n.code,{children:"useWindowSize"}),"      | Responsive breakpoint (",e.jsx(n.code,{children:"isMobile < 768 px"}),")   |"]}),`
`,e.jsx(n.h3,{id:"utilities-used",children:"Utilities used"}),`
`,e.jsxs(n.p,{children:[`| Utility               | Where                                                              |
| --------------------- | ------------------------------------------------------------------ |
| `,e.jsx(n.code,{children:"formatCompactNumber"}),` | Metrics bar (148 K users, 9.4 M queries, $2.8 B revenue)           |
| `,e.jsx(n.code,{children:"formatCurrency"}),`      | Pricing cards (monthly / annual prices)                            |
| `,e.jsx(n.code,{children:"timeAgo"}),`             | Testimonial timestamps, changelog dates                            |
| `,e.jsx(n.code,{children:"truncate"}),`            | Testimonial quote text capped at 160 characters                    |
| `,e.jsx(n.code,{children:"getGreetingByTime"}),`   | Hero badge greeting ("Good morning — built for modern data teams") |
| `,e.jsx(n.code,{children:"capitalize"}),'          | Changelog section label ("Updated every sprint")                   |']}),`
`,e.jsx(n.h3,{id:"icons-used",children:"Icons used"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"ShieldCheckFilled"}),", ",e.jsx(n.code,{children:"BellFilled"}),", ",e.jsx(n.code,{children:"BoxFilled"}),", ",e.jsx(n.code,{children:"FilterList"}),", ",e.jsx(n.code,{children:"Download"}),", ",e.jsx(n.code,{children:"MoneyBriefcaseFilled"}),`,
`,e.jsx(n.code,{children:"ThumbsUpFilled"}),", ",e.jsx(n.code,{children:"StarFilled"}),", ",e.jsx(n.code,{children:"StarOutline"}),", ",e.jsx(n.code,{children:"HeartFilled"}),", ",e.jsx(n.code,{children:"EmailFilled"}),", ",e.jsx(n.code,{children:"WalletFilled"}),`,
`,e.jsx(n.code,{children:"PaymentCardFilled"}),", ",e.jsx(n.code,{children:"InfoCircleFilled"}),", ",e.jsx(n.code,{children:"LockKeyhole"}),", ",e.jsx(n.code,{children:"ChevronRight"}),", ",e.jsx(n.code,{children:"ArrowRight"}),", ",e.jsx(n.code,{children:"Check"}),", ",e.jsx(n.code,{children:"HomeFilled"})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["FAQ section also uses ",e.jsx(n.code,{children:"ShieldCheckFilled"}),", ",e.jsx(n.code,{children:"PaymentCardFilled"}),", ",e.jsx(n.code,{children:"InfoCircleFilled"}),", ",e.jsx(n.code,{children:"BoxFilled"}),", ",e.jsx(n.code,{children:"BellFilled"}),", ",e.jsx(n.code,{children:"HomeFilled"})," as per-item accordion icons."]}),`
`]}),`
`,e.jsx(n.h3,{id:"color-tokens-used",children:"Color tokens used"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"indigo"}),", ",e.jsx(n.code,{children:"cyan"}),", ",e.jsx(n.code,{children:"blueGray"}),", ",e.jsx(n.code,{children:"white"}),", ",e.jsx(n.code,{children:"green"}),", ",e.jsx(n.code,{children:"amber"}),", ",e.jsx(n.code,{children:"red"}),", ",e.jsx(n.code,{children:"purple"}),", ",e.jsx(n.code,{children:"teal"}),", ",e.jsx(n.code,{children:"violet"}),", ",e.jsx(n.code,{children:"grey"}),", ",e.jsx(n.code,{children:"lime"})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"key-patterns",children:"Key patterns"}),`
`,e.jsx(n.h3,{id:"self-contained-rootcomponent",children:"Self-contained RootComponent"}),`
`,e.jsxs(n.p,{children:["The page wraps its own ",e.jsx(n.code,{children:"<RootComponent>"})," so consumers can drop it in without any extra wrapper:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`const LandingPage = () => {
  // ...state...
  return (
    <RootComponent>
      <Page>{/* sections */}</Page>
    </RootComponent>
  );
};
`})}),`
`,e.jsx(n.h3,{id:"dark-mode-with-uselocalstorage",children:"Dark mode with useLocalStorage"}),`
`,e.jsx(n.p,{children:"Dark-mode preference survives page reloads:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`const [isDark, setIsDark] = useLocalStorage('axion-dark', false);
`})}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"dk()"})," helper threads the ",e.jsx(n.code,{children:"$dark"})," prop through styled-components without prop drilling:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`const dk =
  (dark, light) =>
  ({ $dark }) =>
    $dark ? dark : light;

const Card = styled.div\`
  background: \${dk(blueGray.m800, white)};
  border: 1px solid \${dk(blueGray.m700, blueGray.m100)};
\`;
`})}),`
`,e.jsx(n.h3,{id:"toast-self-cleanup",children:"Toast self-cleanup"}),`
`,e.jsxs(n.p,{children:["Each toast carries its own ",e.jsx(n.code,{children:"onExpire"})," so no external ",e.jsx(n.code,{children:"setToasts"})," prop is needed on ",e.jsx(n.code,{children:"ToastContainer"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`const pushToast = (type, title, subtitle) => {
  const id = \`\${type}-\${Math.random().toString(16).slice(2)}\`;
  setToasts((prev) => [
    ...prev,
    {
      id,
      type,
      title,
      subtitle,
      onExpire: () => setToasts((p) => p.filter((t) => t.id !== id)),
    },
  ]);
};
`})}),`
`,e.jsx(n.h3,{id:"modal-scroll-chain-guard",children:"Modal scroll-chain guard"}),`
`,e.jsxs(n.p,{children:["A ",e.jsx(n.code,{children:"<div onWheel>"})," wrapper prevents the Storybook canvas from scrolling when the modal or its ",e.jsx(n.code,{children:"Dropdown"})," captures wheel events:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`<div onWheel={(e) => e.stopPropagation()}>
  <Modal isOpen={open} onClose={close} title="Book a live demo">
    <Dropdown menuHeight="16rem" {/* bounded list — its own scroll container */} />
  </Modal>
</div>
`})}),`
`,e.jsx(n.h3,{id:"pricing-layout-stability",children:"Pricing layout stability"}),`
`,e.jsxs(n.p,{children:['The "Save up to 26%" line uses ',e.jsx(n.code,{children:"visibility"})," instead of conditional rendering so the layout never shifts when toggling between monthly and annual billing:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`<span
  style={{
    visibility: isAnnual ? 'visible' : 'hidden',
    minHeight: '1.8rem',
  }}
>
  ✓ Save up to 26% with annual billing
</span>
`})}),`
`,e.jsx(n.h3,{id:"faq-accordion",children:"FAQ accordion"}),`
`,e.jsxs(n.p,{children:["The FAQ section uses ",e.jsx(n.code,{children:"allowMultiple"})," so users can read several answers side-by-side. ",e.jsx(n.code,{children:"activeBackground"})," is dark-mode aware — it switches between ",e.jsx(n.code,{children:"indigo.m50"})," (light) and ",e.jsx(n.code,{children:"blueGray.m800"})," (dark). Each item carries its own ",e.jsx(n.code,{children:"iconColor"})," to visually distinguish categories:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`<Accordion items={FAQ_ITEMS} allowMultiple activeBackground={isDark ? blueGray.m800 : indigo.m50} />
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`const FAQ_ITEMS = [
  {
    id: 'billing',
    title: 'How does billing work?',
    icon: <PaymentCardFilled />,
    iconColor: teal.m600,
    content: 'You are billed monthly or annually…',
  },
  // …
];
`})}),`
`,e.jsx(n.h3,{id:"shimmer--content-reveal",children:"Shimmer → content reveal"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useTimeout"})," drives a one-shot flag that swaps skeleton cards for real content:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`const [featuresLoaded, setFeaturesLoaded] = useState(false);
useTimeout(() => setFeaturesLoaded(true), 1400);

// In JSX:
{
  featuresLoaded ? (
    <FeatureCard />
  ) : (
    <Card>
      <Shimmer width='100%' height='2rem' />
    </Card>
  );
}
`})})]})}function V(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(o,{...i})}):o(i)}export{V as default};
