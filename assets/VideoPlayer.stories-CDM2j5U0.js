import{r as d,g as c,j as i,C as k}from"./iframe-8L9OTVvQ.js";import"./index-BF5Ucw2C.js";import{S as T}from"./Shimmer-i77cJvTf.js";const D=(e,a,o)=>{d.useEffect(()=>{const n=r=>{var m;if(!["Space","KeyF","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyM"].includes(r.code))return;const u=r.target;if(u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"||u.isContentEditable))return;const t=e.current;if(t){if(r.code==="Space")if(r.preventDefault(),t.paused){const p=t.play();p&&p.catch&&p.catch(()=>{})}else t.pause();else if(r.code==="KeyF")r.preventDefault(),document.fullscreenElement?document.exitFullscreen():(m=a.current)==null||m.requestFullscreen();else if(r.code==="ArrowUp")r.preventDefault(),t.volume=Math.min(1,t.volume+.05),o==null||o(t.volume);else if(r.code==="ArrowDown")r.preventDefault(),t.volume=Math.max(0,t.volume-.05),o==null||o(t.volume);else if(r.code==="KeyM")t.muted=!t.muted,o==null||o(t.muted?0:t.volume);else if(r.code==="ArrowLeft"){if(isNaN(t.duration))return;t.currentTime=Math.max(0,t.currentTime-5)}else if(r.code==="ArrowRight"){if(isNaN(t.duration))return;t.currentTime=Math.min(t.duration,t.currentTime+5)}}};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[e,a,o])},A=c.div`
  position: absolute;
  right: 1.28rem;
  top: 2.56rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.96rem;
  pointer-events: none;
  user-select: none;
`,R=c.div`
  width: 0.64rem;
  height: 12.8rem;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 0.32rem;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
`,V=c.div`
  width: 100%;
  height: ${({$pct:e})=>e}%;
  background: #fff;
  border-radius: 0.32rem;
  transition: height 0.1s ease;
`,$=c.span`
  font-size: 1.76rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  width: 5.6rem;
  text-align: center;
`,w=({volume:e})=>{if(e===null)return null;const a=Math.round(e);return i.jsxs(A,{"aria-hidden":"true",children:[i.jsx(R,{children:i.jsx(V,{$pct:a})}),i.jsx($,{children:a})]})};w.__docgenInfo={description:"",methods:[],displayName:"VolumeBar"};const E=()=>{const[e,a]=d.useState(null),o=d.useRef(null),n=d.useCallback(r=>{a(Math.round(r*100)),clearTimeout(o.current),o.current=setTimeout(()=>a(null),1500)},[]);return{volume:e,showVolume:n}},N=c.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: ${({$borderRadius:e})=>e}px;
  opacity: ${({$loaded:e})=>e?0:1};
  transition: opacity 0.35s ease-out;
  pointer-events: none;
`,M=c.div`
  position: relative;
  display: inline-block;
  width: ${({$width:e})=>e}px;
  height: ${({$height:e})=>e}px;

  &:fullscreen video {
    width: 100vw;
    height: 100vh;
    object-fit: contain;
    background: ${k.m900};
  }
`,F=c.video`
  border-radius: ${({$borderRadius:e})=>e}px;
  width: 100%;
  height: 100%;
  max-width: ${({width:e})=>e}px;
  aspect-ratio: 16 / 9;
  background-color: #000;
  object-fit: contain;

  &:fullscreen {
    width: 100vw;
    height: 100vh;
    object-fit: contain;
  }
`,h=({link:e,thumbnail:a,width:o="600",borderRadius:n=8,height:r="auto",hasShimmer:u=!0,...t})=>{const m=d.useRef(null),p=d.useRef(null),{volume:_,showVolume:S}=E(),[P,j]=d.useState(!1);return D(m,p,S),i.jsxs(M,{ref:p,$width:o,$height:r,...t,children:[u&&i.jsx(N,{$loaded:P,$borderRadius:n,children:i.jsx(T,{borderRadius:`${n}px`})}),i.jsx(F,{$borderRadius:n,ref:m,src:e,poster:a,controls:!0,onLoadedData:()=>j(!0),children:"Your browser does not support the video tag."}),i.jsx(w,{volume:_})]})};h.__docgenInfo={description:"",methods:[],displayName:"VideoPlayer",props:{width:{defaultValue:{value:"'600'",computed:!1},required:!1},borderRadius:{defaultValue:{value:"8",computed:!1},required:!1},height:{defaultValue:{value:"'auto'",computed:!1},required:!1},hasShimmer:{defaultValue:{value:"true",computed:!1},required:!1}}};const L={title:"Organisms/VideoPlayer",component:h,parameters:{docs:{description:{component:"VideoPlayer input."},source:{language:"jsx",code:`
          import VideoPlayer from 'meticulous-ui/components/VideoPlayer';

          const VideoPlayerWrapper = () => {
            return (
              <VideoPlayer link='https://filesamples.com/samples/video/mp4/sample_960x400_ocean_with_audio.mp4' width=800 />
            );
          };

          // HAS SHORTCUTS:-
          // Spacebar (Play / Pause)
          // F (Fullscreen)
          // Esc (Exit Fullscreen)
          // M (Mute / Unmute)
          // ArrowUp (Volume high)
          // ArrowDown (volume low)
          // ArrowLeft (seek back)
          // ArrowRight (seek ahead)
        `}}},argTypes:{link:{control:{type:"text"},description:"Defines the link of the video in video player"},thumbnail:{control:{type:"text"},description:"Defines the thumbnail of the video in video player"},width:{control:{type:"text"},description:"Defines the width of video player in non-full screen mode"},height:{control:{type:"text"},description:"Defines the height of video player in non-full screen mode"},borderRadius:{control:{type:"number"},description:"Defines the border radius of video player in non-full screen mode"},hasShimmer:{control:{type:"boolean"},description:"Show a shimmer placeholder while the video loads"}}},l=e=>i.jsx(h,{...e});l.storyName="VideoPlayer";l.args={link:"https://filesamples.com/samples/video/mp4/sample_960x400_ocean_with_audio.mp4",width:"800",height:"auto",thumbnail:"",borderRadius:8,hasShimmer:!0};const s=e=>i.jsx(h,{...e});s.storyName="With Thumbnail";s.args={link:"https://filesamples.com/samples/video/mp4/sample_960x400_ocean_with_audio.mp4",thumbnail:"https://picsum.photos/seed/videoplayer/960/400",width:"100%",height:"auto",borderRadius:8,hasShimmer:!0};s.parameters={docs:{description:{story:"Shimmer shows while the video loads, then fades out once the poster thumbnail and first frame are ready."},source:{language:"jsx",code:`
        import VideoPlayer from 'meticulous-ui/components/VideoPlayer';

        const Example = () => (
          <VideoPlayer
            link='https://filesamples.com/samples/video/mp4/sample_960x400_ocean_with_audio.mp4'
            thumbnail='https://picsum.photos/seed/videoplayer/960/400'
            width='600'
          />
        );
      `}}};l.__docgenInfo={description:"",methods:[],displayName:"Default"};s.__docgenInfo={description:"",methods:[],displayName:"WithThumbnail"};var f,g,y;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  return <VideoPlayer {...args} />;
}`,...(y=(g=l.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var v,b,x;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:"args => <VideoPlayer {...args} />",...(x=(b=s.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};const O=["Default","WithThumbnail"],C=Object.freeze(Object.defineProperty({__proto__:null,Default:l,WithThumbnail:s,__namedExportsOrder:O,default:L},Symbol.toStringTag,{value:"Module"}));export{l as D,C as V,s as W};
