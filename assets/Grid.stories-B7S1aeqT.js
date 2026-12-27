import{g as le,I as n,j as a,J as y,A as B,B as E,Y as b,R as F,W as O,_ as R,X as D}from"./iframe-8L9OTVvQ.js";import{P as r}from"./index-Chjan2kp.js";import"./index-DhQtspSP.js";const ue=le.div`
  display: grid;

  ${({$columns:e})=>e!==void 0&&n`
      grid-template-columns: ${typeof e=="number"?`repeat(${e}, 1fr)`:e};
    `}

  ${({$rows:e})=>e!==void 0&&n`
      grid-template-rows: ${typeof e=="number"?`repeat(${e}, 1fr)`:e};
    `}

  ${({$areas:e})=>e&&n`
      grid-template-areas: ${e.map(l=>`"${l}"`).join(" ")};
    `}

  ${({$gap:e})=>e!==void 0&&n`
      gap: ${e};
    `}
  ${({$columnGap:e})=>e!==void 0&&n`
      column-gap: ${e};
    `}
  ${({$rowGap:e})=>e!==void 0&&n`
      row-gap: ${e};
    `}

  ${({$autoFlow:e})=>e&&n`
      grid-auto-flow: ${e};
    `}
  ${({$autoColumns:e})=>e&&n`
      grid-auto-columns: ${e};
    `}
  ${({$autoRows:e})=>e&&n`
      grid-auto-rows: ${e};
    `}

  ${({$minChildWidth:e})=>e&&n`
      grid-template-columns: repeat(auto-fit, minmax(${e}, 1fr));
    `}

  ${({$alignItems:e})=>e&&n`
      align-items: ${e};
    `}
  ${({$justifyItems:e})=>e&&n`
      justify-items: ${e};
    `}
  ${({$alignContent:e})=>e&&n`
      align-content: ${e};
    `}
  ${({$justifyContent:e})=>e&&n`
      justify-content: ${e};
    `}

  ${({$inline:e})=>e&&n`
      display: inline-grid;
    `}
`,pe=le.div`
  ${({$column:e})=>e&&n`
      grid-column: ${e};
    `}
  ${({$columnStart:e})=>e!==void 0&&n`
      grid-column-start: ${e};
    `}
  ${({$columnEnd:e})=>e!==void 0&&n`
      grid-column-end: ${e};
    `}
  ${({$columnSpan:e})=>e!==void 0&&n`
      grid-column: span ${e} / span ${e};
    `}

  ${({$row:e})=>e&&n`
      grid-row: ${e};
    `}
  ${({$rowStart:e})=>e!==void 0&&n`
      grid-row-start: ${e};
    `}
  ${({$rowEnd:e})=>e!==void 0&&n`
      grid-row-end: ${e};
    `}
  ${({$rowSpan:e})=>e!==void 0&&n`
      grid-row: span ${e} / span ${e};
    `}

  ${({$area:e})=>e&&n`
      grid-area: ${e};
    `}

  ${({$alignSelf:e})=>e&&n`
      align-self: ${e};
    `}
  ${({$justifySelf:e})=>e&&n`
      justify-self: ${e};
    `}
  ${({$placeSelf:e})=>e&&n`
      place-self: ${e};
    `}
`,s=({as:e,column:l,columnStart:o,columnEnd:v,columnSpan:h,row:G,rowStart:C,rowEnd:I,rowSpan:j,area:x,alignSelf:S,justifySelf:w,placeSelf:$,children:k,className:q,style:A,...T})=>a.jsx(pe,{as:e,$column:l,$columnStart:o,$columnEnd:v,$columnSpan:h,$row:G,$rowStart:C,$rowEnd:I,$rowSpan:j,$area:x,$alignSelf:S,$justifySelf:w,$placeSelf:$,className:q,style:A,...T,children:k});s.propTypes={as:r.elementType,column:r.string,columnStart:r.oneOfType([r.number,r.string]),columnEnd:r.oneOfType([r.number,r.string]),columnSpan:r.number,row:r.string,rowStart:r.oneOfType([r.number,r.string]),rowEnd:r.oneOfType([r.number,r.string]),rowSpan:r.number,area:r.string,alignSelf:r.oneOf(["auto","start","end","center","stretch","baseline"]),justifySelf:r.oneOf(["auto","start","end","center","stretch"]),placeSelf:r.string,children:r.node,className:r.string,style:r.object};const i=({as:e,columns:l,rows:o,areas:v,gap:h,columnGap:G,rowGap:C,autoFlow:I,autoColumns:j,autoRows:x,minChildWidth:S,alignItems:w,justifyItems:$,alignContent:k,justifyContent:q,inline:A,children:T,className:se,style:ie,role:oe,"aria-label":de,"aria-labelledby":me,...ce})=>a.jsx(ue,{as:e,$columns:l,$rows:o,$areas:v,$gap:h,$columnGap:G,$rowGap:C,$autoFlow:I,$autoColumns:j,$autoRows:x,$minChildWidth:S,$alignItems:w,$justifyItems:$,$alignContent:k,$justifyContent:q,$inline:A,className:se,style:ie,role:oe,"aria-label":de,"aria-labelledby":me,...ce,children:T});i.propTypes={as:r.elementType,columns:r.oneOfType([r.number,r.string]),rows:r.oneOfType([r.number,r.string]),areas:r.arrayOf(r.string),gap:r.string,columnGap:r.string,rowGap:r.string,autoFlow:r.oneOf(["row","column","dense","row dense","column dense"]),autoColumns:r.string,autoRows:r.string,minChildWidth:r.string,alignItems:r.oneOf(["start","end","center","stretch","baseline"]),justifyItems:r.oneOf(["start","end","center","stretch"]),alignContent:r.oneOf(["start","end","center","stretch","space-between","space-around","space-evenly"]),justifyContent:r.oneOf(["start","end","center","stretch","space-between","space-around","space-evenly"]),inline:r.bool,children:r.node,className:r.string,style:r.object,role:r.string,"aria-label":r.string,"aria-labelledby":r.string};s.__docgenInfo={description:"",methods:[],displayName:"GridItem",props:{as:{description:"",type:{name:"elementType"},required:!1},column:{description:"",type:{name:"string"},required:!1},columnStart:{description:"",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},columnEnd:{description:"",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},columnSpan:{description:"",type:{name:"number"},required:!1},row:{description:"",type:{name:"string"},required:!1},rowStart:{description:"",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},rowEnd:{description:"",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},rowSpan:{description:"",type:{name:"number"},required:!1},area:{description:"",type:{name:"string"},required:!1},alignSelf:{description:"",type:{name:"enum",value:[{value:"'auto'",computed:!1},{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1},{value:"'baseline'",computed:!1}]},required:!1},justifySelf:{description:"",type:{name:"enum",value:[{value:"'auto'",computed:!1},{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1}]},required:!1},placeSelf:{description:"",type:{name:"string"},required:!1},children:{description:"",type:{name:"node"},required:!1},className:{description:"",type:{name:"string"},required:!1},style:{description:"",type:{name:"object"},required:!1}}};i.__docgenInfo={description:"",methods:[],displayName:"Grid",props:{as:{description:"Semantic HTML element to render as",type:{name:"elementType"},required:!1},columns:{description:"Number of equal columns or a CSS grid-template-columns value",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},rows:{description:"Number of equal rows or a CSS grid-template-rows value",type:{name:"union",value:[{name:"number"},{name:"string"}]},required:!1},areas:{description:"Grid template areas — each string is one row, e.g. ['header header', 'sidebar main']",type:{name:"arrayOf",value:{name:"string"}},required:!1},gap:{description:"Gap between all cells (CSS value, e.g. '1rem')",type:{name:"string"},required:!1},columnGap:{description:"Column gap (overrides gap for columns)",type:{name:"string"},required:!1},rowGap:{description:"Row gap (overrides gap for rows)",type:{name:"string"},required:!1},autoFlow:{description:"grid-auto-flow value",type:{name:"enum",value:[{value:"'row'",computed:!1},{value:"'column'",computed:!1},{value:"'dense'",computed:!1},{value:"'row dense'",computed:!1},{value:"'column dense'",computed:!1}]},required:!1},autoColumns:{description:"grid-auto-columns value",type:{name:"string"},required:!1},autoRows:{description:"grid-auto-rows value",type:{name:"string"},required:!1},minChildWidth:{description:"Responsive auto-fit columns — sets minimum child width and fills available space",type:{name:"string"},required:!1},alignItems:{description:"",type:{name:"enum",value:[{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1},{value:"'baseline'",computed:!1}]},required:!1},justifyItems:{description:"",type:{name:"enum",value:[{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1}]},required:!1},alignContent:{description:"",type:{name:"enum",value:[{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1},{value:"'space-between'",computed:!1},{value:"'space-around'",computed:!1},{value:"'space-evenly'",computed:!1}]},required:!1},justifyContent:{description:"",type:{name:"enum",value:[{value:"'start'",computed:!1},{value:"'end'",computed:!1},{value:"'center'",computed:!1},{value:"'stretch'",computed:!1},{value:"'space-between'",computed:!1},{value:"'space-around'",computed:!1},{value:"'space-evenly'",computed:!1}]},required:!1},inline:{description:"Renders as inline-grid instead of grid",type:{name:"bool"},required:!1},children:{description:"",type:{name:"node"},required:!1},className:{description:"",type:{name:"string"},required:!1},style:{description:"",type:{name:"object"},required:!1},role:{description:"",type:{name:"string"},required:!1},"aria-label":{description:"",type:{name:"string"},required:!1},"aria-labelledby":{description:"",type:{name:"string"},required:!1}}};const t=({children:e,style:l})=>a.jsx("div",{style:{backgroundColor:y.m100,borderRadius:"0.5rem",padding:"1rem 1.2rem",fontSize:"1.3rem",color:y.m800,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",minHeight:"4rem",...l},children:e}),ge={title:"Layout/Grid",component:i,parameters:{docs:{description:{component:"A CSS Grid layout primitive. Compose with `GridItem` to control placement. Supports named areas, responsive auto-fit columns, and any semantic HTML element via `as`."},source:{language:"jsx",code:`
import Grid, { GridItem } from 'meticulous-ui/components/Grid';

const Example = () => (
  <Grid columns={3} gap="1rem">
    {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
      <div key={label}>{label}</div>
    ))}
  </Grid>
);
        `}}},argTypes:{columns:{description:"Number of equal columns or a CSS `grid-template-columns` value",control:"number"},gap:{description:"Gap between all cells (CSS value)",control:"text"},rows:{table:{disable:!0}},areas:{table:{disable:!0}},columnGap:{table:{disable:!0}},rowGap:{table:{disable:!0}},inline:{description:"Render as `inline-grid` instead of `grid`",control:"boolean"},as:{table:{disable:!0}},autoFlow:{table:{disable:!0}},autoColumns:{table:{disable:!0}},autoRows:{table:{disable:!0}},minChildWidth:{table:{disable:!0}},alignItems:{table:{disable:!0}},justifyItems:{table:{disable:!0}},alignContent:{table:{disable:!0}},justifyContent:{table:{disable:!0}},children:{table:{disable:!0}},className:{table:{disable:!0}},style:{table:{disable:!0}},role:{table:{disable:!0}},"aria-label":{table:{disable:!0}},"aria-labelledby":{table:{disable:!0}}}},d=e=>a.jsx(i,{...e,children:["One","Two","Three","Four","Five","Six"].map(l=>a.jsx(t,{children:l},l))});d.args={columns:3,gap:"1rem",inline:!1};const m={name:"Fixed Columns",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
{[2, 3, 4].map((cols) => (
  <Grid key={cols} columns={cols} gap="0.75rem">
    {Array.from({ length: cols * 2 }, (_, i) => (
      <div key={i}>{i + 1}</div>
    ))}
  </Grid>
))}
        `}}},render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.4rem",padding:"1rem"},children:[2,3,4].map(e=>a.jsxs("div",{children:[a.jsxs("p",{style:{fontSize:"1.2rem",color:B("textSecondary",E.m600),marginBottom:"0.6rem"},children:["columns=",e]}),a.jsx(i,{columns:e,gap:"0.75rem",children:Array.from({length:e*2},(l,o)=>a.jsx(t,{children:o+1},o))})]},e))})},c={name:"Responsive (minChildWidth)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Uses `auto-fit` + `minmax` — columns fill available space and wrap automatically. Resize the canvas to see it reflow."},source:{language:"jsx",code:`
<Grid minChildWidth="12rem" gap="1rem">
  {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'].map((label) => (
    <div key={label}>{label}</div>
  ))}
</Grid>
        `}}},render:()=>a.jsx(i,{minChildWidth:"12rem",gap:"1rem",style:{padding:"1rem"},children:["Alpha","Beta","Gamma","Delta","Epsilon","Zeta","Eta","Theta"].map(e=>a.jsx(t,{children:e},e))})},u={name:"Template Areas",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
<Grid
  columns="200px 1fr"
  rows="auto 1fr auto"
  areas={['header header', 'sidebar main', 'footer footer']}
  gap="1rem"
  style={{ minHeight: '18rem', padding: '1rem' }}
>
  <GridItem area="header">Header</GridItem>
  <GridItem area="sidebar">Sidebar</GridItem>
  <GridItem area="main">Main</GridItem>
  <GridItem area="footer">Footer</GridItem>
</Grid>
        `}}},render:()=>a.jsxs(i,{columns:"200px 1fr",rows:"auto 1fr auto",areas:["header header","sidebar main","footer footer"],gap:"1rem",style:{minHeight:"18rem",padding:"1rem"},children:[a.jsx(s,{area:"header",children:a.jsx(t,{style:{backgroundColor:b.m100,color:b.m800},children:"Header"})}),a.jsx(s,{area:"sidebar",children:a.jsx(t,{style:{backgroundColor:F.m100,color:F.m800,height:"100%"},children:"Sidebar"})}),a.jsx(s,{area:"main",children:a.jsx(t,{style:{backgroundColor:y.m100,color:y.m800,height:"100%"},children:"Main"})}),a.jsx(s,{area:"footer",children:a.jsx(t,{style:{backgroundColor:O.m100,color:O.m800},children:"Footer"})})]})},p={name:"Item Placement (spans)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
<Grid columns={4} gap="0.75rem">
  <GridItem columnSpan={2}>col-span 2</GridItem>
  <div>C</div>
  <div>D</div>
  <div>E</div>
  <GridItem columnSpan={3}>col-span 3</GridItem>
  <GridItem rowSpan={2}>row-span 2</GridItem>
  <div>G</div>
  <div>H</div>
  <div>I</div>
  <div>J</div>
</Grid>
        `}}},render:()=>a.jsxs(i,{columns:4,gap:"0.75rem",style:{padding:"1rem"},children:[a.jsx(s,{columnSpan:2,children:a.jsx(t,{style:{backgroundColor:b.m100,color:b.m800},children:"col-span 2"})}),a.jsx(t,{children:"C"}),a.jsx(t,{children:"D"}),a.jsx(t,{children:"E"}),a.jsx(s,{columnSpan:3,children:a.jsx(t,{style:{backgroundColor:R.m100,color:R.m800},children:"col-span 3"})}),a.jsx(s,{rowSpan:2,children:a.jsx(t,{style:{backgroundColor:D.m100,color:D.m800,height:"100%"},children:"row-span 2"})}),a.jsx(t,{children:"G"}),a.jsx(t,{children:"H"}),a.jsx(t,{children:"I"}),a.jsx(t,{children:"J"})]})},g={name:"Semantic List (ul + li)",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{description:{story:"Render the grid as a `<ul>` and each item as an `<li>` for a semantically correct list layout."},source:{language:"jsx",code:`
<Grid as="ul" columns={3} gap="1rem" aria-label="Product list" style={{ listStyle: 'none', padding: '1rem', margin: 0 }}>
  {['Apples', 'Bananas', 'Cherries', 'Dates', 'Elderberries', 'Figs'].map((fruit) => (
    <GridItem as="li" key={fruit}>{fruit}</GridItem>
  ))}
</Grid>
        `}}},render:()=>a.jsx(i,{as:"ul",columns:3,gap:"1rem","aria-label":"Product list",style:{listStyle:"none",padding:"1rem",margin:0},children:["Apples","Bananas","Cherries","Dates","Elderberries","Figs"].map(e=>a.jsx(s,{as:"li",children:a.jsx(t,{children:e})},e))})},f={name:"Alignment",parameters:{controls:{disable:!0},actions:{disable:!0},docs:{source:{language:"jsx",code:`
{/* alignItems variants */}
<Grid columns={3} gap="0.75rem" alignItems="start">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" alignItems="center">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" alignItems="end">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>

{/* justifyItems variants */}
<Grid columns={3} gap="0.75rem" justifyItems="start">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" justifyItems="center">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
        `}}},render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2.4rem",padding:"1rem"},children:[{label:"alignItems: start",props:{alignItems:"start"}},{label:"alignItems: center",props:{alignItems:"center"}},{label:"alignItems: end",props:{alignItems:"end"}},{label:"justifyItems: start",props:{justifyItems:"start"}},{label:"justifyItems: center",props:{justifyItems:"center"}}].map(({label:e,props:l})=>a.jsxs("div",{children:[a.jsx("p",{style:{fontSize:"1.2rem",color:B("textSecondary",E.m600),marginBottom:"0.6rem"},children:e}),a.jsx(i,{columns:3,gap:"0.75rem",...l,style:{backgroundColor:B("surfaceMuted",E.m100),borderRadius:"0.5rem",padding:"0.75rem",minHeight:"6rem"},children:["A","B","C"].map(o=>a.jsx(t,{style:{width:"5rem"},children:o},o))})]},e))})};d.__docgenInfo={description:"",methods:[],displayName:"Default"};var _,H,N;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`args => <Grid {...args}>
    {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map(label => <Cell key={label}>{label}</Cell>)}
  </Grid>`,...(N=(H=d.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var P,W,M;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Fixed Columns',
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
{[2, 3, 4].map((cols) => (
  <Grid key={cols} columns={cols} gap="0.75rem">
    {Array.from({ length: cols * 2 }, (_, i) => (
      <div key={i}>{i + 1}</div>
    ))}
  </Grid>
))}
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '2.4rem',
    padding: '1rem'
  }}>
      {[2, 3, 4].map(cols => <div key={cols}>
          <p style={{
        fontSize: '1.2rem',
        color: themeVar('textSecondary', grey.m600),
        marginBottom: '0.6rem'
      }}>
            columns={cols}
          </p>
          <Grid columns={cols} gap='0.75rem'>
            {Array.from({
          length: cols * 2
        }, (_, i) => <Cell key={i}>{i + 1}</Cell>)}
          </Grid>
        </div>)}
    </div>
}`,...(M=(W=m.parameters)==null?void 0:W.docs)==null?void 0:M.source}}};var z,L,J;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Responsive (minChildWidth)',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Uses \`auto-fit\` + \`minmax\` — columns fill available space and wrap automatically. Resize the canvas to see it reflow.'
      },
      source: {
        language: 'jsx',
        code: \`
<Grid minChildWidth="12rem" gap="1rem">
  {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'].map((label) => (
    <div key={label}>{label}</div>
  ))}
</Grid>
        \`
      }
    }
  },
  render: () => <Grid minChildWidth='12rem' gap='1rem' style={{
    padding: '1rem'
  }}>
      {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'].map(label => <Cell key={label}>{label}</Cell>)}
    </Grid>
}`,...(J=(L=c.parameters)==null?void 0:L.docs)==null?void 0:J.source}}};var V,Z,U;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Template Areas',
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
<Grid
  columns="200px 1fr"
  rows="auto 1fr auto"
  areas={['header header', 'sidebar main', 'footer footer']}
  gap="1rem"
  style={{ minHeight: '18rem', padding: '1rem' }}
>
  <GridItem area="header">Header</GridItem>
  <GridItem area="sidebar">Sidebar</GridItem>
  <GridItem area="main">Main</GridItem>
  <GridItem area="footer">Footer</GridItem>
</Grid>
        \`
      }
    }
  },
  render: () => <Grid columns='200px 1fr' rows='auto 1fr auto' areas={['header header', 'sidebar main', 'footer footer']} gap='1rem' style={{
    minHeight: '18rem',
    padding: '1rem'
  }}>
      <GridItem area='header'>
        <Cell style={{
        backgroundColor: purple.m100,
        color: purple.m800
      }}>Header</Cell>
      </GridItem>
      <GridItem area='sidebar'>
        <Cell style={{
        backgroundColor: green.m100,
        color: green.m800,
        height: '100%'
      }}>
          Sidebar
        </Cell>
      </GridItem>
      <GridItem area='main'>
        <Cell style={{
        backgroundColor: blue.m100,
        color: blue.m800,
        height: '100%'
      }}>Main</Cell>
      </GridItem>
      <GridItem area='footer'>
        <Cell style={{
        backgroundColor: orange.m100,
        color: orange.m800
      }}>Footer</Cell>
      </GridItem>
    </Grid>
}`,...(U=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:U.source}}};var X,Y,K;p.parameters={...p.parameters,docs:{...(X=p.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Item Placement (spans)',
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
<Grid columns={4} gap="0.75rem">
  <GridItem columnSpan={2}>col-span 2</GridItem>
  <div>C</div>
  <div>D</div>
  <div>E</div>
  <GridItem columnSpan={3}>col-span 3</GridItem>
  <GridItem rowSpan={2}>row-span 2</GridItem>
  <div>G</div>
  <div>H</div>
  <div>I</div>
  <div>J</div>
</Grid>
        \`
      }
    }
  },
  render: () => <Grid columns={4} gap='0.75rem' style={{
    padding: '1rem'
  }}>
      <GridItem columnSpan={2}>
        <Cell style={{
        backgroundColor: purple.m100,
        color: purple.m800
      }}>col-span 2</Cell>
      </GridItem>
      <Cell>C</Cell>
      <Cell>D</Cell>
      <Cell>E</Cell>
      <GridItem columnSpan={3}>
        <Cell style={{
        backgroundColor: teal.m100,
        color: teal.m800
      }}>col-span 3</Cell>
      </GridItem>
      <GridItem rowSpan={2}>
        <Cell style={{
        backgroundColor: pink.m100,
        color: pink.m800,
        height: '100%'
      }}>
          row-span 2
        </Cell>
      </GridItem>
      <Cell>G</Cell>
      <Cell>H</Cell>
      <Cell>I</Cell>
      <Cell>J</Cell>
    </Grid>
}`,...(K=(Y=p.parameters)==null?void 0:Y.docs)==null?void 0:K.source}}};var Q,ee,re;g.parameters={...g.parameters,docs:{...(Q=g.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Semantic List (ul + li)',
  parameters: {
    controls: {
      disable: true
    },
    actions: {
      disable: true
    },
    docs: {
      description: {
        story: 'Render the grid as a \`<ul>\` and each item as an \`<li>\` for a semantically correct list layout.'
      },
      source: {
        language: 'jsx',
        code: \`
<Grid as="ul" columns={3} gap="1rem" aria-label="Product list" style={{ listStyle: 'none', padding: '1rem', margin: 0 }}>
  {['Apples', 'Bananas', 'Cherries', 'Dates', 'Elderberries', 'Figs'].map((fruit) => (
    <GridItem as="li" key={fruit}>{fruit}</GridItem>
  ))}
</Grid>
        \`
      }
    }
  },
  render: () => <Grid as='ul' columns={3} gap='1rem' aria-label='Product list' style={{
    listStyle: 'none',
    padding: '1rem',
    margin: 0
  }}>
      {['Apples', 'Bananas', 'Cherries', 'Dates', 'Elderberries', 'Figs'].map(fruit => <GridItem as='li' key={fruit}>
          <Cell>{fruit}</Cell>
        </GridItem>)}
    </Grid>
}`,...(re=(ee=g.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,ne,te;f.parameters={...f.parameters,docs:{...(ae=f.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Alignment',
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
{/* alignItems variants */}
<Grid columns={3} gap="0.75rem" alignItems="start">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" alignItems="center">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" alignItems="end">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>

{/* justifyItems variants */}
<Grid columns={3} gap="0.75rem" justifyItems="start">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
<Grid columns={3} gap="0.75rem" justifyItems="center">
  {['A', 'B', 'C'].map((l) => <div key={l}>{l}</div>)}
</Grid>
        \`
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '2.4rem',
    padding: '1rem'
  }}>
      {[{
      label: 'alignItems: start',
      props: {
        alignItems: 'start'
      }
    }, {
      label: 'alignItems: center',
      props: {
        alignItems: 'center'
      }
    }, {
      label: 'alignItems: end',
      props: {
        alignItems: 'end'
      }
    }, {
      label: 'justifyItems: start',
      props: {
        justifyItems: 'start'
      }
    }, {
      label: 'justifyItems: center',
      props: {
        justifyItems: 'center'
      }
    }].map(({
      label,
      props
    }) => <div key={label}>
          <p style={{
        fontSize: '1.2rem',
        color: themeVar('textSecondary', grey.m600),
        marginBottom: '0.6rem'
      }}>
            {label}
          </p>
          <Grid columns={3} gap='0.75rem' {...props} style={{
        backgroundColor: themeVar('surfaceMuted', grey.m100),
        borderRadius: '0.5rem',
        padding: '0.75rem',
        minHeight: '6rem'
      }}>
            {['A', 'B', 'C'].map(l => <Cell key={l} style={{
          width: '5rem'
        }}>
                {l}
              </Cell>)}
          </Grid>
        </div>)}
    </div>
}`,...(te=(ne=f.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};const fe=["Default","FixedColumns","Responsive","TemplateAreas","ItemPlacement","SemanticList","Alignment"],he=Object.freeze(Object.defineProperty({__proto__:null,Alignment:f,Default:d,FixedColumns:m,ItemPlacement:p,Responsive:c,SemanticList:g,TemplateAreas:u,__namedExportsOrder:fe,default:ge},Symbol.toStringTag,{value:"Module"}));export{f as A,d as D,m as F,he as G,p as I,c as R,g as S,u as T};
