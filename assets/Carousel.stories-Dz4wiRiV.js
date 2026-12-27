import{j as e,A as o,B as l,w as ne,r as le}from"./iframe-8L9OTVvQ.js";import{C as s}from"./Carousel-D3H45NE1.js";import{I as i}from"./index-BkaipuRG.js";import{i as ce,d as ue}from"./themes-CWwJna3A.js";const pe={title:"Molecules/Carousel",component:s,parameters:{docs:{description:{component:"A flexible carousel that maps over a data array using a render prop, giving you full control over how each slide looks. Supports chevron navigation, dot indicators, auto-play, drag, loop, and configurable visible slide count."},source:{language:"jsx",code:`
import Carousel from 'meticulous-ui/components/Carousel';

const images = [
  { id: 1, src: 'https://picsum.photos/seed/a/600/340', alt: 'Slide 1' },
  { id: 2, src: 'https://picsum.photos/seed/b/600/340', alt: 'Slide 2' },
  { id: 3, src: 'https://picsum.photos/seed/c/600/340', alt: 'Slide 3' },
];

const Example = () => (
  <Carousel
    data={images}
    visibleSlides={1}
    renderCarousel={(item) => (
      <div key={item.id} style={{ padding: '0 8px' }}>
        <img src={item.src} alt={item.alt} style={{ width: '100%', borderRadius: 8 }} />
      </div>
    )}
  />
);
        `}}},argTypes:{isDark:ce,data:{description:"Array of items to render in the carousel."},renderCarousel:{description:"Render prop called for each item in `data`. Must return a React element with a `key` prop."},visibleSlides:{control:{type:"number",min:1},description:"Number of slides visible at once."},hasArrow:{control:{type:"boolean"},description:"Show or hide the previous/next navigation arrows. Defaults to `true`."},overlayArrows:{control:{type:"boolean"},description:"Render chevrons inside the slide area. They fade out after 2 s and reappear on interaction."},arrowTop:{control:"text",description:'Vertical position of the overlay chevrons. Accepts any CSS value (`"50%"`, `"80px"`) or a number (treated as px). Defaults to `"50%"`.'},areDotsHidden:{control:{type:"boolean"},description:"Hide the dot indicators."},autoSlide:{control:{type:"boolean"},description:"Auto-advance slides on an interval. Shows a pause/play button. Pauses on hover and keyboard focus."},autoSlideSec:{control:{type:"number",min:1},description:"Interval in seconds between auto-advances. Only used when `autoSlide` is true."},loop:{control:{type:"boolean"},description:"Wrap navigation at both ends — prev on the first slide goes to the last, next on the last goes to the first. Chevrons are never disabled."},dragToSlide:{control:{type:"boolean"},description:"Enable mouse-drag navigation on the slide area. Uses the same threshold as touch swipe."},liveDrag:{control:{type:"boolean"},description:"Make the slide track follow the mouse pointer in real-time during drag. Pair with `dragToSlide`. Adds rubber-band resistance at the ends when `loop` is off."},liveDragMobile:{control:{type:"boolean"},description:"Make the slide track follow the touch pointer in real-time on mobile and tablet (≤ 1024px). Independent of `dragToSlide`. Defaults to `true`."},showProgress:{control:{type:"boolean"},description:"Show a thin progress bar that fills over `autoSlideSec` seconds. Only visible when `autoSlide` is true."},defaultIndex:{control:{type:"number",min:0},description:"Index of the slide to show on first render."},onSlideChange:{description:"Callback fired whenever the active slide changes. Receives the new zero-based index."}}},r=[{id:1,src:"https://picsum.photos/seed/alpha/800/500",alt:"Mountain landscape"},{id:2,src:"https://picsum.photos/seed/beta/800/500",alt:"Forest path"},{id:3,src:"https://picsum.photos/seed/gamma/800/500",alt:"Ocean sunset"},{id:4,src:"https://picsum.photos/seed/delta/800/500",alt:"City skyline"}],a={width:"100%",height:"300px",borderRadius:"12px"},d=t=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{data:r,visibleSlides:1,renderCarousel:S=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:S.src,alt:S.alt,...a})},S.id),...t})});d.storyName="Image Carousel";d.parameters={docs:{source:{language:"jsx",code:`
import Carousel from 'meticulous-ui/components/Carousel';

const images = [
  { id: 1, src: 'https://picsum.photos/seed/alpha/800/500', alt: 'Mountain landscape' },
  { id: 2, src: 'https://picsum.photos/seed/beta/800/500', alt: 'Forest path' },
  { id: 3, src: 'https://picsum.photos/seed/gamma/800/500', alt: 'Ocean sunset' },
  { id: 4, src: 'https://picsum.photos/seed/delta/800/500', alt: 'City skyline' },
];

const ImageCarousel = () => (
  <Carousel
    data={images}
    visibleSlides={1}
    renderCarousel={(item) => (
      <div key={item.id} style={{ padding: '0 8px' }}>
        <img
          src={item.src}
          alt={item.alt}
          style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }}
        />
      </div>
    )}
  />
);
      `}}};d.args={data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id),hasArrow:!0,overlayArrows:!1,arrowTop:"50%",areDotsHidden:!1,autoSlide:!1,autoSlideSec:3,loop:!1,dragToSlide:!1,liveDrag:!1,liveDragMobile:!0,showProgress:!1,defaultIndex:0,onSlideChange:t=>{console.log("Current slide index:",t)}};const me=[{id:1,title:"Design Systems",description:"Build consistent UI at scale."},{id:2,title:"Component Libraries",description:"Reusable building blocks for every screen."},{id:3,title:"Storybook Docs",description:"Document your components as you build them."},{id:4,title:"Accessibility",description:"Keyboard and screen-reader support built in."}],n=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{data:me,visibleSlides:2,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsxs("div",{style:{padding:"20px 24px",borderRadius:12,background:o("surface",ne),boxShadow:"0 2px 12px rgba(0,0,0,0.10)",height:120},children:[e.jsx("p",{style:{margin:0,fontWeight:600,fontSize:15},children:t.title}),e.jsx("p",{style:{margin:"8px 0 0",fontSize:13,color:o("textSecondary",l.m700)},children:t.description})]})},t.id)})});n.storyName="Card Carousel (2 visible)";n.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Set `visibleSlides={2}` to show two slides at once. Use padding inside each item for gutters."},source:{language:"jsx",code:`
import Carousel from 'meticulous-ui/components/Carousel';

const cards = [
  { id: 1, title: 'Design Systems', description: 'Build consistent UI at scale.' },
  { id: 2, title: 'Component Libraries', description: 'Reusable building blocks for every screen.' },
  { id: 3, title: 'Storybook Docs', description: 'Document your components as you build them.' },
  { id: 4, title: 'Accessibility', description: 'Keyboard and screen-reader support built in.' },
];

const CardCarousel = () => (
  <Carousel
    data={cards}
    visibleSlides={2}
    renderCarousel={(card) => (
      <div key={card.id} style={{ padding: '0 8px' }}>
        <div style={{ padding: '20px 24px', borderRadius: 12, background: white, boxShadow: '0 2px 12px rgba(0,0,0,0.10)' }}>
          <p style={{ fontWeight: 600 }}>{card.title}</p>
          <p style={{ color: grey.m700 }}>{card.description}</p>
        </div>
      </div>
    )}
  />
);
      `}}};const ge=[{id:1,quote:"Shipped our design system in half the time.",author:"Priya S., Lead Engineer"},{id:2,quote:"The components just work out of the box.",author:"Arjun M., Frontend Dev"},{id:3,quote:"Storybook integration made handoff painless.",author:"Chen W., Product Designer"}],c=()=>e.jsx("div",{style:{maxWidth:480,width:"100%",margin:"0 auto"},children:e.jsx(s,{data:ge,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsxs("div",{style:{padding:"24px 28px",borderRadius:16,background:o("surfaceMuted",l.m100)},children:[e.jsxs("p",{style:{margin:0,fontStyle:"italic",fontSize:15,color:o("textPrimary",l.m800)},children:['"',t.quote,'"']}),e.jsxs("p",{style:{margin:"12px 0 0",fontSize:12,fontWeight:600,color:o("textSecondary",l.m500)},children:["— ",t.author]})]})},t.id)})});c.storyName="Testimonial Carousel";c.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Quotes or testimonials as a single-slide carousel with dots for navigation."},source:{language:"jsx",code:`
import Carousel from 'meticulous-ui/components/Carousel';

const testimonials = [
  { id: 1, quote: 'Shipped our design system in half the time.', author: 'Priya S., Lead Engineer' },
  { id: 2, quote: 'The components just work out of the box.', author: 'Arjun M., Frontend Dev' },
  { id: 3, quote: 'Storybook integration made handoff painless.', author: 'Chen W., Product Designer' },
];

const TestimonialCarousel = () => (
  <Carousel
    data={testimonials}
    visibleSlides={1}
    renderCarousel={(item) => (
      <div key={item.id} style={{ padding: '0 8px' }}>
        <div style={{ padding: '24px 28px', borderRadius: 16, background: grey.m100 }}>
          <p style={{ fontStyle: 'italic' }}>"{item.quote}"</p>
          <p style={{ fontWeight: 600, color: grey.m500 }}>— {item.author}</p>
        </div>
      </div>
    )}
  />
);
      `}}};const u=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{overlayArrows:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});u.storyName="Overlay Arrows";u.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `overlayArrows` to render the navigation arrows inside the slide area. They fade out after 2 seconds and reappear on hover, tap, or click — ideal for image galleries."},source:{language:"jsx",code:`
<Carousel
  overlayArrows
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const p=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{overlayArrows:!0,arrowTop:"20%",data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});p.storyName="Arrow Position";p.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:'Use `arrowTop` to pin the overlay chevrons to a specific vertical position. Accepts any CSS string (`"20%"`, `"80px"`) or a number (treated as px). Defaults to `"50%"`.'},source:{language:"jsx",code:`
<Carousel
  overlayArrows
  arrowTop="20%"
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const m=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{autoSlide:!0,autoSlideSec:2,showProgress:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});m.storyName="Auto Slide";m.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `autoSlide` to advance slides automatically. A pause/play button appears in the bottom-right corner of the slide area (WCAG 2.2.2). `showProgress` adds a thin progress bar that fills over `autoSlideSec` seconds and resets on each advance. Auto-play also pauses on hover and keyboard focus."},source:{language:"jsx",code:`
<Carousel
  autoSlide
  autoSlideSec={2}
  showProgress
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const g=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{areDotsHidden:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});g.storyName="Hidden Dots";g.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `areDotsHidden` to remove the dot indicators — useful when slide position is conveyed another way, or when a minimal look is preferred."},source:{language:"jsx",code:`
<Carousel
  areDotsHidden
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const h=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{hasArrow:!1,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});h.storyName="No Arrow";h.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `hasArrow={false}` to hide the previous/next navigation arrows entirely. Useful when navigation should be dots-only or swipe-only."},source:{language:"jsx",code:`
<Carousel
  hasArrow={false}
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const y=()=>e.jsx("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:e.jsx(s,{loop:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a})},t.id)})});y.storyName="Loop";y.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `loop` to enable infinite navigation. Pressing next on the last slide wraps to the first, and prev on the first wraps to the last. Both chevrons stay enabled at all times."},source:{language:"jsx",code:`
<Carousel
  loop
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
    </div>
  )}
/>
      `}}};const v=()=>e.jsxs("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:[e.jsx("p",{style:{textAlign:"center",fontSize:13,color:o("textSecondary",l.m500),marginBottom:12},children:"Click and drag the image left or right to navigate"}),e.jsx(s,{dragToSlide:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a,style:{userSelect:"none",pointerEvents:"none"}})},t.id)})]});v.storyName="Drag to Slide";v.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `dragToSlide` to enable mouse-drag navigation on desktop. The slide area shows a grab cursor and responds to the same swipe threshold as touch. Set `pointerEvents: none` on images to prevent the browser's native image drag from interfering."},source:{language:"jsx",code:`
<Carousel
  dragToSlide
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img
        src={item.src}
        alt={item.alt}
        style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12, pointerEvents: 'none' }}
      />
    </div>
  )}
/>
      `}}};const x=()=>e.jsxs("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:[e.jsx("p",{style:{textAlign:"center",fontSize:13,color:o("textSecondary",l.m500),marginBottom:12},children:"Drag or swipe — the slide follows your pointer in real-time"}),e.jsx(s,{dragToSlide:!0,liveDrag:!0,data:r,visibleSlides:1,renderCarousel:t=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:t.src,alt:t.alt,...a,style:{userSelect:"none",pointerEvents:"none"}})},t.id)})]});x.storyName="Live Drag";x.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Pass `liveDrag` to make the slide track follow the pointer in real-time during drag. The transition is disabled while dragging so the track sticks to the pointer exactly. On release, if the drag exceeded the threshold the carousel snaps to the next/previous slide; otherwise it bounces back to the current one — both using the standard `0.35s ease` transition. At the first and last slide (when `loop` is off), the track applies 30% resistance so it feels like iOS rubber-banding rather than a hard stop. Works on both touch and mouse — pair with `dragToSlide` to enable mouse drag."},source:{language:"jsx",code:`
<Carousel
  dragToSlide
  liveDrag
  data={images}
  visibleSlides={1}
  renderCarousel={(item) => (
    <div key={item.id} style={{ padding: '0 8px' }}>
      <img
        src={item.src}
        alt={item.alt}
        style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12, pointerEvents: 'none' }}
      />
    </div>
  )}
/>
      `}}};const b=()=>{const[t,S]=le.useState(1);return e.jsxs("div",{style:{maxWidth:560,width:"100%",margin:"0 auto"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,padding:"8px 12px",borderRadius:8,background:o("surfaceMuted",l.m100),fontSize:13,color:o("textSecondary",l.m700)},children:[e.jsxs("span",{children:["Slide ",e.jsx("strong",{children:t+1})," of ",r.length]}),e.jsx("span",{style:{color:o("textSecondary",l.m400)},children:"onSlideChange is firing"})]}),e.jsx(s,{defaultIndex:1,data:r,visibleSlides:1,onSlideChange:S,renderCarousel:C=>e.jsx("div",{style:{padding:"0 8px"},children:e.jsx(i,{src:C.src,alt:C.alt,...a})},C.id)})]})};b.storyName="External Control";b.parameters={controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Use `defaultIndex` to set the initial slide without controlling it, and `onSlideChange` to receive the current index whenever navigation occurs. Useful for syncing an external caption, driving analytics, or reflecting state in a URL."},source:{language:"jsx",code:`
import { useState } from 'react';
import Carousel from 'meticulous-ui/components/Carousel';

const ExternalControl = () => {
  const [currentSlide, setCurrentSlide] = useState(1);

  return (
    <div>
      <p>Slide {currentSlide + 1} of {images.length}</p>
      <Carousel
        defaultIndex={1}
        data={images}
        visibleSlides={1}
        onSlideChange={setCurrentSlide}
        renderCarousel={(item) => (
          <div key={item.id} style={{ padding: '0 8px' }}>
            <img src={item.src} alt={item.alt} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 12 }} />
          </div>
        )}
      />
    </div>
  );
};
      `}}};const f=ue(n,`
import Carousel from 'meticulous-ui/components/Carousel';

const App = () => (
  <Carousel isDark data={slides} renderCarousel={renderSlide} />
);
`);d.__docgenInfo={description:"",methods:[],displayName:"ImageCarousel"};n.__docgenInfo={description:"",methods:[],displayName:"CardCarousel"};c.__docgenInfo={description:"",methods:[],displayName:"TestimonialCarousel"};u.__docgenInfo={description:"",methods:[],displayName:"OverlayArrows"};p.__docgenInfo={description:"",methods:[],displayName:"ArrowPosition"};m.__docgenInfo={description:"",methods:[],displayName:"AutoSlide"};g.__docgenInfo={description:"",methods:[],displayName:"HiddenDots"};h.__docgenInfo={description:"",methods:[],displayName:"NoArrow"};y.__docgenInfo={description:"",methods:[],displayName:"Loop"};v.__docgenInfo={description:"",methods:[],displayName:"DragToSlide"};x.__docgenInfo={description:"",methods:[],displayName:"LiveDrag"};b.__docgenInfo={description:"",methods:[],displayName:"ExternalControl"};var w,j,k;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`args => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} {...args} />
  </div>`,...(k=(j=d.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};var A,I,D;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel data={cards} visibleSlides={2} renderCarousel={card => <div key={card.id} style={{
    padding: '0 8px'
  }}>
          <div style={{
      padding: '20px 24px',
      borderRadius: 12,
      background: themeVar('surface', white),
      boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
      height: 120
    }}>
            <p style={{
        margin: 0,
        fontWeight: 600,
        fontSize: 15
      }}>{card.title}</p>
            <p style={{
        margin: '8px 0 0',
        fontSize: 13,
        color: themeVar('textSecondary', grey.m700)
      }}>
              {card.description}
            </p>
          </div>
        </div>} />
  </div>`,...(D=(I=n.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var P,T,W;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`() => <div style={{
  maxWidth: 480,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel data={testimonials} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <div style={{
      padding: '24px 28px',
      borderRadius: 16,
      background: themeVar('surfaceMuted', grey.m100)
    }}>
            <p style={{
        margin: 0,
        fontStyle: 'italic',
        fontSize: 15,
        color: themeVar('textPrimary', grey.m800)
      }}>
              "{item.quote}"
            </p>
            <p style={{
        margin: '12px 0 0',
        fontSize: 12,
        fontWeight: 600,
        color: themeVar('textSecondary', grey.m500)
      }}>
              — {item.author}
            </p>
          </div>
        </div>} />
  </div>`,...(W=(T=c.parameters)==null?void 0:T.docs)==null?void 0:W.source}}};var _,N,R;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel overlayArrows data={images} visibleSlides={1} renderCarousel={item => <div key={item.id}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(R=(N=u.parameters)==null?void 0:N.docs)==null?void 0:R.source}}};var E,z,M;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel overlayArrows arrowTop='20%' data={images} visibleSlides={1} renderCarousel={item => <div key={item.id}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(M=(z=p.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var F,L,O;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel autoSlide autoSlideSec={2} showProgress data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(O=(L=m.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var H,V,B;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel areDotsHidden data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(B=(V=g.parameters)==null?void 0:V.docs)==null?void 0:B.source}}};var q,U,K;h.parameters={...h.parameters,docs:{...(q=h.parameters)==null?void 0:q.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel hasArrow={false} data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(K=(U=h.parameters)==null?void 0:U.docs)==null?void 0:K.source}}};var G,Q,J;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <Carousel loop data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} />
        </div>} />
  </div>`,...(J=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:J.source}}};var X,Y,Z;v.parameters={...v.parameters,docs:{...(X=v.parameters)==null?void 0:X.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <p style={{
    textAlign: 'center',
    fontSize: 13,
    color: themeVar('textSecondary', grey.m500),
    marginBottom: 12
  }}>
      Click and drag the image left or right to navigate
    </p>
    <Carousel dragToSlide data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} style={{
      userSelect: 'none',
      pointerEvents: 'none'
    }} />
        </div>} />
  </div>`,...(Z=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,ee,te;x.parameters={...x.parameters,docs:{...($=x.parameters)==null?void 0:$.docs,source:{originalSource:`() => <div style={{
  maxWidth: 560,
  width: '100%',
  margin: '0 auto'
}}>
    <p style={{
    textAlign: 'center',
    fontSize: 13,
    color: themeVar('textSecondary', grey.m500),
    marginBottom: 12
  }}>
      Drag or swipe — the slide follows your pointer in real-time
    </p>
    <Carousel dragToSlide liveDrag data={images} visibleSlides={1} renderCarousel={item => <div key={item.id} style={{
    padding: '0 8px'
  }}>
          <Image src={item.src} alt={item.alt} {...slideImageProps} style={{
      userSelect: 'none',
      pointerEvents: 'none'
    }} />
        </div>} />
  </div>`,...(te=(ee=x.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var se,re,ie;b.parameters={...b.parameters,docs:{...(se=b.parameters)==null?void 0:se.docs,source:{originalSource:`() => {
  const [currentSlide, setCurrentSlide] = useState(1);
  return <div style={{
    maxWidth: 560,
    width: '100%',
    margin: '0 auto'
  }}>
      <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
      padding: '8px 12px',
      borderRadius: 8,
      background: themeVar('surfaceMuted', grey.m100),
      fontSize: 13,
      color: themeVar('textSecondary', grey.m700)
    }}>
        <span>
          Slide <strong>{currentSlide + 1}</strong> of {images.length}
        </span>
        <span style={{
        color: themeVar('textSecondary', grey.m400)
      }}>onSlideChange is firing</span>
      </div>
      <Carousel defaultIndex={1} data={images} visibleSlides={1} onSlideChange={setCurrentSlide} renderCarousel={item => <div key={item.id} style={{
      padding: '0 8px'
    }}>
            <Image src={item.src} alt={item.alt} {...slideImageProps} />
          </div>} />
    </div>;
}`,...(ie=(re=b.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var ae,oe,de;f.parameters={...f.parameters,docs:{...(ae=f.parameters)==null?void 0:ae.docs,source:{originalSource:`darkStory(CardCarousel, \`
import Carousel from 'meticulous-ui/components/Carousel';

const App = () => (
  <Carousel isDark data={slides} renderCarousel={renderSlide} />
);
\`)`,...(de=(oe=f.parameters)==null?void 0:oe.docs)==null?void 0:de.source}}};const he=["ImageCarousel","CardCarousel","TestimonialCarousel","OverlayArrows","ArrowPosition","AutoSlide","HiddenDots","NoArrow","Loop","DragToSlide","LiveDrag","ExternalControl","Dark"],Se=Object.freeze(Object.defineProperty({__proto__:null,ArrowPosition:p,AutoSlide:m,CardCarousel:n,Dark:f,DragToSlide:v,ExternalControl:b,HiddenDots:g,ImageCarousel:d,LiveDrag:x,Loop:y,NoArrow:h,OverlayArrows:u,TestimonialCarousel:c,__namedExportsOrder:he,default:pe},Symbol.toStringTag,{value:"Module"}));export{p as A,Se as C,v as D,b as E,g as H,d as I,y as L,u as O,c as T,n as a,m as b,x as c,f as d};
