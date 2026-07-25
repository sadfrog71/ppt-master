import React from 'react';
import { pages } from './catalog.mjs';

const PALETTES = {
  ocean: { ink: '#003F7D', primary: '#0092D7', accent: '#1D9B54', glow: '#7CCEF4', paper: '#FFFFFF', mist: '#EAF6FC', line: '#C9E8F6', warm: '#1D9B54', muted: '#496D8C' },
  spruce: { ink: '#064F58', primary: '#168B79', accent: '#007DB3', glow: '#8BD8D3', paper: '#FFFFFF', mist: '#EAF7F3', line: '#BDE3D8', warm: '#2BAA72', muted: '#496F70' },
  violet: { ink: '#052F52', primary: '#005C99', accent: '#24A078', glow: '#94D5EE', paper: '#F8FBFD', mist: '#E8F2F7', line: '#BCD5E1', warm: '#5AC8A8', muted: '#537086' },
};
const FONT = "'PingFang SC','Microsoft YaHei',Arial,sans-serif";
const c = key => PALETTES[key] || PALETTES.ocean;

function Root({ children, palette, dark = false, cover = false, showBrand, brand, brandEn, showPage, page, total }) {
  const x = c(palette);
  return <section style={{ position: 'relative', width: 1920, height: 1080, overflow: 'hidden', fontFamily: FONT, background: dark ? x.ink : x.paper, color: dark ? '#fff' : x.ink }}>
    {cover && <WaterLeaves x={x} />}
    {!cover && showBrand !== false && <DropBadge x={x} dark={dark} />}
    {cover && showBrand !== false && <Brand x={x} name={brand} sub={brandEn} />}
    {children}
    <Footer x={x} dark={dark} show={showPage} page={page} total={total} />
  </section>;
}

function WaterLeaves({ x }) {
  return <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
    <div style={{ position: 'absolute', right: 250, top: -330, width: 780, height: 1740, borderRadius: '50%', background: x.glow }} />
    <div style={{ position: 'absolute', right: 40, top: -285, width: 610, height: 1650, borderRadius: '50%', background: x.primary }} />
    <div style={{ position: 'absolute', right: -330, top: -310, width: 760, height: 1700, borderRadius: '50%', background: x.accent }} />
  </div>;
}

function DropBadge({ x, dark, size = 92, inline = false }) {
  const shell = inline
    ? { position: 'relative', width: size, height: size, flex: `0 0 ${size}px` }
    : { position: 'absolute', right: 74, top: 54, width: size, height: size, zIndex: 3 };
  const ring = dark ? '#FFFFFF' : x.primary;
  return <div style={shell}>
    <div style={{ position: 'absolute', inset: size * .06, border: `${Math.max(3, size * .05)}px solid ${ring}`, borderRadius: '50%', boxSizing: 'border-box' }} />
    <div style={{ position: 'absolute', left: size * .02, top: size * .09, width: size * .88, height: size * .88, border: `${Math.max(3, size * .04)}px solid ${x.glow}`, borderRadius: '50%', boxSizing: 'border-box', opacity: .8 }} />
    <div style={{ position: 'absolute', left: size * .31, top: size * .20, width: size * .40, height: size * .58, background: dark ? '#FFFFFF' : x.primary, clipPath: 'polygon(50% 0,68% 27%,88% 53%,100% 72%,92% 88%,73% 100%,29% 100%,9% 87%,0 70%,13% 50%,32% 25%)' }} />
  </div>;
}

function Brand({ x, name, sub }) {
  return <div style={{ position: 'absolute', left: 92, top: 74, display: 'flex', gap: 22, alignItems: 'center', color: x.ink, zIndex: 2 }}>
    <DropBadge x={x} size={82} inline />
    <div><div style={{ fontSize: 34, fontWeight: 850, letterSpacing: 2 }}>{name}</div><div style={{ fontSize: 17, letterSpacing: 1.2, marginTop: 3 }}>{sub}</div></div>
  </div>;
}

function Footer({ x, dark, show, page, total }) {
  return <>
    <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: dark ? x.primary : `linear-gradient(90deg,${x.primary} 0 78%,${x.ink} 78% 100%)` }}>
      <div style={{ position: 'absolute', left: '78%', top: -14, width: 52, height: 62, borderRadius: '50%', background: x.glow, transform: 'translateX(-24px)' }} />
      <div style={{ position: 'absolute', left: '80%', top: -14, width: 44, height: 62, borderRadius: '50%', background: x.primary, transform: 'translateX(-20px)' }} />
      <div style={{ position: 'absolute', left: '82%', top: -14, width: 52, height: 62, borderRadius: '50%', background: x.accent, transform: 'translateX(-24px)' }} />
    </div>
    {show !== false && <div style={{ position: 'absolute', left: 1660, bottom: 48, width: 180, textAlign: 'right', fontSize: 16, fontWeight: 800, letterSpacing: 1, color: dark ? '#fff' : x.ink }}>{page} / {total}</div>}
  </>;
}

function Header({ x, kicker, title, wide = false }) {
  return <div style={{ position: 'absolute', left: 74, top: 110, width: wide ? 1608 : 1468 }}><div style={{ width: 720, paddingLeft: 8, color: x.primary, fontSize: 17, fontWeight: 850, letterSpacing: 3.4 }}>{kicker}</div><div style={{ marginTop: 18, paddingLeft: 8, fontSize: 52, lineHeight: 1.16, fontWeight: 800, letterSpacing: -1.4 }}>{title}</div><div style={{ width: 94, height: 6, background: x.accent, marginTop: 22, marginLeft: 8 }} /></div>;
}
function Insight({ x, children }) { return <div style={{ position: 'absolute', left: 82, bottom: 68, width: 1460, minHeight: 44, padding: '12px 22px', borderLeft: `7px solid ${x.accent}`, background: x.mist, color: x.ink, fontSize: 18, lineHeight: 1.35, fontWeight: 700 }}>{children}</div>; }
const Cell = ({ x, children, dark = false, style = {} }) => <div style={{ background: dark ? x.ink : '#fff', color: dark ? '#fff' : x.ink, borderTop: `7px solid ${dark ? x.primary : x.accent}`, boxShadow: dark ? 'none' : '0 10px 26px rgba(0,63,125,.06)', ...style }}>{children}</div>;
function MediaSlot({ props, index, x, ratio = 1.4, style = {} }) {
  const hasMedia = Boolean(props.images?.[index]);
  return <div role="button" tabIndex={0} onClick={() => !hasMedia && props.onSlotActivate?.(index)} style={{ position: 'relative', overflow: 'hidden', background: x.mist, cursor: hasMedia ? 'default' : 'pointer', ...style }}>
    {hasMedia && props.renderSlot ? props.renderSlot(index, { ratio }) : null}
    {!hasMedia && <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: .42 }}><WaterLeaves x={x} /></div>
      <div style={{ position: 'relative', padding: '10px 16px', background: 'rgba(255,255,255,.88)', color: x.muted, fontSize: 16, fontWeight: 750, letterSpacing: 1.2 }}>MEDIA</div>
    </div>}
  </div>;
}

function Cover(props) { const x = c(props.palette); return <Root {...props} cover><div style={{ position: 'absolute', left: 100, top: 330, width: 720, zIndex: 2 }}><div style={{ color: x.primary, fontSize: 20, fontWeight: 850, letterSpacing: 4 }}>{props.kicker}</div><div style={{ marginTop: 24, fontSize: 88, lineHeight: 1.08, fontWeight: 850, letterSpacing: -4 }}>{props.title}</div><div style={{ marginTop: 28, width: 680, fontSize: 28, lineHeight: 1.5, color: x.muted }}>{props.subtitle}</div><div style={{ width: 150, height: 7, background: x.ink, marginTop: 58 }} /><div style={{ marginTop: 24, display: 'flex', gap: 34, fontSize: 20, color: x.ink }}><span>{props.owner}</span><span>{props.date}</span></div></div></Root>; }
function Agenda(props) { const x=c(props.palette), items=(props.items||[]).slice(0, props.itemCount||3); return <Root {...props} dark><WaterLeaves x={x}/><div style={{position:'absolute',left:105,top:105,zIndex:2,color:'#fff'}}><div style={{fontSize:66,fontWeight:850,letterSpacing:1}}>CONTENTS</div><div style={{width:110,height:6,background:x.glow,marginTop:18}}/></div><div style={{position:'absolute',left:105,top:360,width:1120,display:'grid',gridTemplateColumns:'1fr 1fr',gap:'52px 74px',zIndex:2}}>{items.map((v,i)=><div key={v} style={{display:'grid',gridTemplateColumns:'82px 1fr',gap:20,alignItems:'center',color:'#fff'}}><div style={{fontFamily:'Georgia,serif',fontSize:52,fontWeight:800,borderRight:'2px solid rgba(255,255,255,.8)'}}>{String.fromCharCode(65+i)}</div><div><div style={{fontSize:28,fontWeight:800}}>{v}</div><div style={{fontSize:16,opacity:.7,marginTop:7,letterSpacing:1.2}}>WATER ENVIRONMENT</div></div></div>)}</div></Root>; }
function Statement(props) { const x=c(props.palette); return <Root {...props} dark><div style={{position:'absolute',left:130,top:300,width:1500}}><div style={{display:'flex',alignItems:'baseline',gap:44}}><div style={{fontFamily:'Georgia,serif',fontSize:160,fontWeight:850,lineHeight:.8}}>{props.sectionNo||props.page}</div><div style={{fontSize:68,lineHeight:1.18,fontWeight:850,maxWidth:1200}}>{props.title}</div></div><div style={{fontSize:28,lineHeight:1.55,color:'rgba(255,255,255,.78)',marginTop:48,width:1080}}>{props.body}</div><div style={{marginTop:70,padding:'20px 28px',width:780,borderLeft:`8px solid ${x.glow}`,fontSize:26,fontWeight:750,color:x.glow}}>{props.quote}</div></div></Root>; }
function Cards(props) { const x=c(props.palette), items=(props.items||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:78,right:78,top:405,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:26}}>{items.map((v,i)=><Cell key={v.tag} x={x} dark={i===0} style={{minHeight:380,padding:'36px'}}><div style={{fontSize:18,fontWeight:850,color:i===0?x.glow:x.accent}}>{v.tag}</div><div style={{fontSize:36,fontWeight:850,marginTop:42}}>{v.title}</div><div style={{fontSize:22,lineHeight:1.55,marginTop:26,opacity:.75}}>{v.desc}</div></Cell>)}</div></Root>; }
function HeroMetric(props) { const x=c(props.palette), support=(props.supporting||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:92,top:405,width:660}}><div style={{fontSize:118,fontWeight:900,color:x.primary,letterSpacing:-6}}>{props.value}<span style={{fontSize:34,marginLeft:14,letterSpacing:0}}>{props.unit}</span></div><div style={{fontSize:29,fontWeight:800,marginTop:26}}>{props.headline||props.body}</div><div style={{fontSize:20,lineHeight:1.6,color:x.muted,marginTop:20}}>{props.body}</div></div><div style={{position:'absolute',left:940,top:410,width:760,display:'grid',gap:16}}>{support.map((v,i)=><div key={v.label} style={{display:'grid',gridTemplateColumns:'150px 1fr',alignItems:'center',padding:'25px 30px',background:i===0?x.primary:x.mist,color:i===0?'#fff':x.ink}}><div style={{fontSize:34,fontWeight:850}}>{v.value}</div><div style={{fontSize:20,fontWeight:700}}>{v.label}</div></div>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Trend(props) { const x=c(props.palette), series=props.series||[], max=Math.max(...series.map(v=>v.value),1); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:150,top:440,width:1120,height:360,borderLeft:`2px solid ${x.line}`,borderBottom:`2px solid ${x.line}`,display:'flex',alignItems:'end',gap:42,padding:'0 42px'}}>{series.map((v,i)=><div key={v.label} style={{flex:1,textAlign:'center'}}><div style={{fontSize:20,fontWeight:800,color:x.primary,marginBottom:12}}>{v.value}</div><div style={{height:`${Math.max(10,(v.value/max)*82)}%`,background:i===series.length-1?x.warm:x.accent,borderRadius:'10px 10px 0 0'}}/><div style={{marginTop:16,fontSize:18,color:x.muted}}>{v.label}</div></div>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Comparison(props) { const x=c(props.palette); const Panel=({data,dark})=><Cell x={x} dark={dark} style={{padding:'38px 44px',minHeight:460}}><div style={{fontSize:38,fontWeight:850}}>{data.title}</div><div style={{fontSize:23,lineHeight:1.55,marginTop:24,opacity:.75}}>{data.desc}</div><div style={{marginTop:42,display:'grid',gap:16}}>{(data.points||[]).map((p,i)=><div key={p} style={{borderTop:`1px solid ${dark?'rgba(255,255,255,.25)':x.line}`,paddingTop:15,fontSize:22}}>{String(i+1).padStart(2,'0')}　{p}</div>)}</div></Cell>; return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:92,right:92,top:405,display:'grid',gridTemplateColumns:'1fr 1fr',gap:32}}><Panel data={props.left} /><Panel data={props.right} dark /></div><Insight x={x}>{props.insight}</Insight></Root>; }
function CaseReview(props) {
  const x = c(props.palette);
  const sides = [props.left, props.right];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,right:92,top:390,height:430,display:'grid',gridTemplateColumns:'1.15fr .85fr',gap:0}}>
      {sides.map((side,index)=><div key={side.title} style={{position:'relative',padding:index===0?'42px 90px 40px 44px':'42px 44px 40px 90px',background:index===0?x.mist:x.ink,color:index===0?x.ink:'#fff'}}>
        <div style={{fontSize:17,fontWeight:850,color:index===0?x.primary:x.glow,letterSpacing:2}}>{index===0?'CURRENT STATE':'TARGET STATE'}</div>
        <div style={{fontSize:40,fontWeight:850,marginTop:24}}>{side.title}</div>
        <div style={{fontSize:21,lineHeight:1.55,marginTop:18,opacity:.76}}>{side.desc}</div>
        <div style={{display:'flex',gap:12,marginTop:34,flexWrap:'wrap'}}>{(side.points||[]).map(point=><span key={point} style={{padding:'10px 14px',background:index===0?'#fff':'rgba(255,255,255,.1)',border:`1px solid ${index===0?x.line:'rgba(255,255,255,.18)'}`,fontSize:18,fontWeight:750}}>{point}</span>)}</div>
      </div>)}
      <div style={{position:'absolute',left:'50%',top:'50%',width:96,height:96,transform:'translate(-50%,-50%)',display:'grid',placeItems:'center',background:x.accent,color:'#fff',fontSize:40,fontWeight:900,border:`12px solid ${x.paper}`}}>→</div>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function Metrics(props) { const x=c(props.palette), items=(props.metrics||[]).slice(0,props.itemCount||4); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:82,right:82,top:430,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:20}}>{items.map((v,i)=><Cell key={v.label} x={x} dark={i===0} style={{padding:'34px',minHeight:315}}><div style={{fontSize:62,fontWeight:900,color:i===0?'#fff':x.primary}}>{v.value}</div><div style={{marginTop:50,fontSize:25,fontWeight:800}}>{v.label}</div><div style={{marginTop:16,color:i===0?x.glow:x.accent,fontSize:18,fontWeight:800}}>{v.delta}</div></Cell>)}</div></Root>; }
function Overview(props) { const x=c(props.palette), items=(props.items||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:100,right:100,top:420,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:28}}>{items.map((v,i)=><Cell key={v.no} x={x} dark={i===1} style={{padding:'30px 34px',minHeight:350}}><div style={{color:i===1?x.glow:x.accent,fontSize:20,fontWeight:850}}>{v.no}</div><div style={{marginTop:28,fontSize:34,fontWeight:850}}>{v.title}</div><div style={{marginTop:25,fontSize:23,lineHeight:1.5,opacity:.76}}>{v.desc}</div><div style={{marginTop:52,fontSize:40,fontWeight:900,color:i===1?x.warm:x.primary}}>{v.value}</div></Cell>)}</div></Root>; }
function Steps(props) { const x=c(props.palette), steps=(props.steps||props.phases||[]).slice(0,props.itemCount||4); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:110,right:110,top:450,display:'flex',alignItems:'stretch'}}>{steps.map((v,i)=><React.Fragment key={v.no}><Cell x={x} dark={i===0} style={{flex:1,padding:'28px',minHeight:280}}><div style={{fontSize:22,fontWeight:850,color:i===0?x.glow:x.accent}}>{v.no}</div><div style={{fontSize:30,fontWeight:850,marginTop:36}}>{v.title}</div><div style={{fontSize:19,lineHeight:1.5,marginTop:18,opacity:.75}}>{v.desc}</div></Cell>{i<steps.length-1&&<div style={{width:38,display:'grid',placeItems:'center',fontSize:30,color:x.accent}}>→</div>}</React.Fragment>)}</div></Root>; }
function Timeline(props) {
  const x = c(props.palette);
  const phases = (props.phases || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:150,right:150,top:480,height:300}}>
      <div style={{position:'absolute',left:30,right:30,top:65,height:6,background:x.line}}/>
      <div style={{position:'absolute',left:30,top:65,width:'48%',height:6,background:x.primary}}/>
      <div style={{display:'grid',gridTemplateColumns:`repeat(${phases.length},1fr)`,gap:70}}>
        {phases.map((phase,index)=><div key={phase.no} style={{position:'relative',paddingTop:120}}>
          <div style={{position:'absolute',left:0,top:30,width:76,height:76,display:'grid',placeItems:'center',background:index===0?x.ink:index===1?x.primary:x.paper,color:index<2?'#fff':x.primary,border:`7px solid ${index<2?x.glow:x.line}`,fontSize:24,fontWeight:900}}>{phase.no}</div>
          <div style={{fontSize:30,fontWeight:850}}>{phase.title}</div>
          <div style={{fontSize:20,lineHeight:1.55,color:x.muted,marginTop:16,maxWidth:390}}>{phase.desc}</div>
        </div>)}
      </div>
    </div>
  </Root>;
}
function Projects(props) { const x=c(props.palette), items=(props.projects||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:92,right:92,top:410,display:'grid',gap:20}}>{items.map((v,i)=><div key={v.title} style={{display:'grid',gridTemplateColumns:'140px 1fr 170px 150px',gap:28,alignItems:'center',padding:'26px 30px',background:i===0?x.primary:x.mist,color:i===0?'#fff':x.ink}}><div style={{fontWeight:850,color:i===0?x.glow:x.accent}}>{v.status}</div><div><div style={{fontSize:29,fontWeight:850}}>{v.title}</div><div style={{height:10,background:i===0?'rgba(255,255,255,.2)':x.line,marginTop:16}}><div style={{height:'100%',width:`${v.progress}%`,background:i===0?x.warm:x.accent}}/></div></div><div style={{fontSize:19}}>{v.owner}</div><div style={{fontWeight:800}}>{v.date}</div></div>)}</div></Root>; }
function Narrative(props) { const x=c(props.palette); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:150,top:430,width:1120,fontSize:28,lineHeight:1.65,color:x.muted}}>{props.body}</div><div style={{position:'absolute',left:150,top:650,width:940,padding:'30px 38px',background:x.primary,color:'#fff',fontSize:26,fontWeight:750,borderLeft:`10px solid ${x.warm}`}}>{props.callout}</div></Root>; }
function Risks(props) { const x=c(props.palette), items=(props.items||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:92,right:92,top:420,display:'grid',gap:18}}>{items.map((v,i)=><div key={v.title} style={{display:'grid',gridTemplateColumns:'110px 340px 220px 1fr',gap:26,alignItems:'center',padding:'26px 34px',background:i===0?x.primary:x.mist,color:i===0?'#fff':x.ink}}><div style={{fontWeight:900,color:i===0?x.warm:x.accent}}>{v.level}</div><div style={{fontSize:29,fontWeight:850}}>{v.title}</div><div>{v.owner}</div><div style={{fontSize:20,fontWeight:700}}>{v.action}</div></div>)}</div></Root>; }
function Closing(props) { const x=c(props.palette); return <Root {...props} dark><div style={{position:'absolute',left:130,top:315,width:1320}}><div style={{fontSize:20,color:x.glow,fontWeight:850,letterSpacing:4}}>{props.kicker}</div><div style={{fontSize:78,lineHeight:1.16,fontWeight:850,marginTop:24}}>{props.title}</div><div style={{fontSize:30,color:'rgba(255,255,255,.76)',marginTop:32}}>{props.subtitle}</div><div style={{marginTop:78,fontSize:20,color:x.glow}}>{props.contact}</div></div></Root>; }
function ExecutiveSummary(props) {
  const x = c(props.palette);
  const items = (props.items || []).slice(0, props.itemCount || 4);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,right:92,top:390,display:'grid',gridTemplateColumns:'300px 1fr',gap:38}}>
      <div style={{background:x.ink,color:'#fff',padding:'38px 34px',minHeight:430}}>
        <div style={{fontSize:18,color:x.glow,fontWeight:850,letterSpacing:2}}>MANAGEMENT TAKEAWAY</div>
        <div style={{fontSize:40,lineHeight:1.28,fontWeight:850,marginTop:38}}>把分散信息收束成可执行判断</div>
        <div style={{width:72,height:7,background:x.accent,marginTop:42}}/>
        <div style={{fontSize:19,lineHeight:1.55,color:'rgba(255,255,255,.72)',marginTop:24}}>{props.insight}</div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:18}}>
        {items.map((item,index)=><div key={item.title} style={{display:'grid',gridTemplateColumns:'76px 1fr',gap:22,alignItems:'start',padding:'28px 30px',background:index===0?x.mist:'#fff',border:`1px solid ${x.line}`,borderTop:`7px solid ${[x.primary,x.accent,x.glow,x.ink][index]}`}}>
          <div style={{fontSize:18,fontWeight:900,color:x.primary}}>{String(index+1).padStart(2,'0')}</div>
          <div><div style={{fontSize:16,fontWeight:850,color:x.accent,letterSpacing:1.5}}>{item.tag}</div><div style={{fontSize:29,fontWeight:850,marginTop:12}}>{item.title}</div><div style={{fontSize:20,lineHeight:1.5,color:x.muted,marginTop:14}}>{item.desc}</div></div>
        </div>)}
      </div>
    </div>
  </Root>;
}
function DataSpotlight(props) {
  const x = c(props.palette);
  const support = (props.supporting || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,top:380,width:850,height:450,borderRight:`2px solid ${x.line}`}}>
      <div style={{display:'flex',alignItems:'flex-end',color:x.ink}}><span style={{fontSize:176,lineHeight:.84,fontWeight:900,letterSpacing:-8}}>{props.value}</span><span style={{fontSize:34,fontWeight:850,margin:'0 0 12px 18px',color:x.primary}}>{props.unit}</span></div>
      <div style={{fontSize:31,fontWeight:850,marginTop:30}}>{props.headline}</div>
      <div style={{fontSize:20,lineHeight:1.6,color:x.muted,marginTop:18,width:690}}>{props.body}</div>
    </div>
    <div style={{position:'absolute',right:110,top:420,width:710,display:'grid',gap:18}}>
      {support.map((item,index)=><div key={item.label} style={{display:'grid',gridTemplateColumns:'180px 1fr',alignItems:'center',minHeight:100,padding:'18px 28px',background:index===0?x.ink:x.mist,color:index===0?'#fff':x.ink,borderLeft:`8px solid ${index===0?x.accent:x.primary}`}}>
        <div style={{fontSize:42,fontWeight:900}}>{item.value}</div><div style={{fontSize:20,fontWeight:750,opacity:.82}}>{item.label}</div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function Matrix(props) { const x=c(props.palette), rows=(props.rows||[]).slice(0,props.itemCount||4); return <Root {...props}><Header x={x} {...props} wide/><div style={{position:'absolute',left:76,right:76,top:365}}><div style={{display:'grid',gridTemplateColumns:'260px 1fr 1fr 1fr',padding:'22px 28px',background:x.primary,color:'#fff',fontSize:20,fontWeight:850}}><div>决策维度</div><div>{props.leftTitle}</div><div>{props.rightTitle}</div><div style={{color:x.glow}}>{props.recommended}</div></div>{rows.map((v,i)=><div key={v.dimension} style={{display:'grid',gridTemplateColumns:'260px 1fr 1fr 1fr',padding:'26px 28px',background:i%2?x.mist:'#fff',borderBottom:`1px solid ${x.line}`,fontSize:20}}><div style={{fontWeight:850,color:x.primary}}>{v.dimension}</div><div>{v.left}</div><div>{v.right}</div><div style={{fontWeight:850,color:x.accent}}>{v.verdict}</div></div>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Diagnosis(props) { const x=c(props.palette), layers=props.layers||[]; return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:110,right:110,top:365,display:'grid',gap:20}}>{layers.map((v,i)=><div key={v.level} style={{display:'grid',gridTemplateColumns:'150px 370px 1fr 270px',gap:24,alignItems:'center',padding:'28px 34px',background:i===2?x.primary:(i===1?x.mist:'#fff'),color:i===2?'#fff':x.ink,border:`1px solid ${i===2?x.primary:x.line}`}}><div style={{fontWeight:850,color:i===2?x.glow:x.accent}}>{v.level}</div><div style={{fontSize:30,fontWeight:850}}>{v.title}</div><div style={{fontSize:20,opacity:.78}}>{v.desc}</div><div style={{fontWeight:850,color:i===2?x.warm:x.accent}}>{v.signal}</div></div>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Architecture(props) { const x=c(props.palette), layers=(props.layers||[]).slice(0,props.itemCount||4); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:170,right:170,top:390,display:'grid',gap:16}}>{layers.map((v,i)=><div key={v.no} style={{display:'grid',gridTemplateColumns:'100px 330px 1fr 180px',gap:26,alignItems:'center',padding:'21px 30px',background:i===1?x.primary:(i%2?x.mist:'#fff'),color:i===1?'#fff':x.ink,borderLeft:`12px solid ${[x.accent,x.warm,x.glow,x.primary][i]}`}}><div style={{fontSize:28,fontWeight:900,color:i===1?x.glow:x.accent}}>{v.no}</div><div style={{fontSize:29,fontWeight:850}}>{v.title}</div><div style={{fontSize:20,opacity:.78}}>{v.desc}</div><div style={{fontWeight:850,color:i===1?x.warm:x.accent}}>{v.tag}</div></div>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Governance(props) { const x=c(props.palette), actors=(props.actors||[]).slice(0,props.itemCount||4), pos=[{left:82,top:400},{left:82,top:660},{right:82,top:400},{right:82,top:660}]; return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:690,top:470,width:540,height:220,background:x.primary,color:'#fff',borderRadius:36,display:'grid',placeItems:'center',textAlign:'center',padding:30}}><div><div style={{fontSize:40,fontWeight:850}}>{props.center?.title}</div><div style={{marginTop:14,color:x.glow,fontSize:19}}>{props.center?.subtitle}</div></div></div>{actors.map((v,i)=><div key={v.title} style={{position:'absolute',...pos[i],width:420,padding:'24px 28px',background:i===0?x.mist:'#fff',borderTop:`8px solid ${[x.accent,x.warm,x.glow,x.primary][i]}`}}><div style={{fontSize:27,fontWeight:850}}>{v.title}</div><div style={{marginTop:12,fontSize:19,color:x.muted}}>{v.scope}</div><div style={{marginTop:14,fontSize:18,color:x.primary,fontWeight:750}}>{v.rule}</div></div>)}<Insight x={x}>{props.insight}</Insight></Root>; }
function Roadmap(props) { const x=c(props.palette), phases=(props.phases||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:100,right:100,top:385,display:'grid',gridTemplateColumns:`repeat(${phases.length},1fr)`,gap:24}}>{phases.map((v,i)=><Cell key={v.no} x={x} dark={i===0} style={{minHeight:445,padding:'30px'}}><div style={{display:'flex',justifyContent:'space-between'}}><div style={{fontSize:34,fontWeight:900,color:i===0?x.glow:x.accent}}>{v.no}</div><div style={{fontSize:17,opacity:.7}}>{v.period}</div></div><div style={{marginTop:26,fontSize:31,fontWeight:850}}>{v.title}</div><div style={{marginTop:22,fontSize:20,lineHeight:1.5}}>{v.objective}</div><div style={{height:1,background:i===0?'rgba(255,255,255,.25)':x.line,margin:'26px 0'}}/><div style={{fontSize:18,opacity:.68}}>关键动作</div><div style={{fontSize:18,lineHeight:1.5,marginTop:10}}>{v.actions}</div><div style={{display:'inline-block',padding:'8px 12px',background:i===0?x.warm:'#fff',color:i===0?x.ink:x.primary,fontWeight:850,marginTop:24}}>{v.result}</div></Cell>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }
function Actions(props) { const x=c(props.palette), items=(props.items||[]).slice(0,props.itemCount||3); return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:92,right:92,top:400,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:24}}>{items.map((v,i)=><Cell key={v.title} x={x} dark={i===0} style={{padding:'32px',minHeight:400}}><div style={{display:'grid',placeItems:'center',width:70,height:70,background:i===0?x.warm:x.glow,color:x.ink,fontSize:24,fontWeight:900}}>{v.priority}</div><div style={{fontSize:33,fontWeight:850,marginTop:32}}>{v.title}</div><div style={{fontSize:20,lineHeight:1.55,marginTop:20,opacity:.78}}>{v.desc}</div><div style={{height:1,background:i===0?'rgba(255,255,255,.25)':x.line,margin:'28px 0 18px'}}/><div style={{display:'flex',justifyContent:'space-between',fontSize:18}}><span>{v.owner}</span><span style={{fontWeight:850,color:i===0?x.warm:x.accent}}>{v.timing}</span></div></Cell>)}</div><Insight x={x}>{props.insight}</Insight></Root>; }

function LineChart(props) {
  const x = c(props.palette);
  const points = (props.points || []).slice(0, props.itemCount || 6);
  const max = Math.max(...points.map(item => item.value), 1);
  const coords = points.map((item, index) => ({
    ...item,
    px: 95 + index * (1320 / Math.max(points.length - 1, 1)),
    py: 430 - (item.value / max) * 330,
  }));
  const segments = coords.slice(0, -1).map((point, index) => {
    const next = coords[index + 1];
    const dx = next.px - point.px;
    const dy = next.py - point.py;
    return { left: point.px, top: point.py, width: Math.sqrt(dx * dx + dy * dy), angle: Math.atan2(dy, dx) * 180 / Math.PI };
  });
  return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:150,top:350,width:1500,height:500}}>
    {props.showGrid !== false && [0,1,2,3,4].map(i => <div key={i} style={{position:'absolute',left:80,top:100+i*82,width:1360,height:2,background:x.line}} />)}
    <div style={{position:'absolute',left:80,top:430,width:1360,height:3,background:x.ink}} />
    {segments.map((segment,index)=><React.Fragment key={index}><div style={{position:'absolute',left:segment.left,top:segment.top+16,width:segment.width,height:3,background:x.glow,transform:`rotate(${segment.angle}deg)`,transformOrigin:'0 50%',opacity:.8}}/><div style={{position:'absolute',left:segment.left,top:segment.top,width:segment.width,height:10,background:x.primary,borderRadius:5,transform:`rotate(${segment.angle}deg)`,transformOrigin:'0 50%'}}/></React.Fragment>)}
    {coords.map((point,index)=><React.Fragment key={point.label}><div style={{position:'absolute',left:point.px-16,top:point.py-16,width:32,height:32,borderRadius:'50%',background:index===coords.length-1?x.accent:'#fff',border:`6px solid ${index===coords.length-1?x.accent:x.primary}`}}/><div style={{position:'absolute',left:point.px-70,top:point.py-58,width:140,textAlign:'center',color:x.ink,fontSize:24,fontWeight:800}}>{point.value}</div><div style={{position:'absolute',left:point.px-85,top:460,width:170,textAlign:'center',color:x.muted,fontSize:20}}>{point.label}</div></React.Fragment>)}
    <div style={{position:'absolute',right:60,top:48,width:220,textAlign:'right',color:x.muted,fontSize:18}}>{props.unit}</div>
  </div><Insight x={x}>{props.insight}</Insight></Root>;
}

function DonutChart(props) {
  const x = c(props.palette);
  const segments = (props.segments || []).slice(0, props.itemCount || 4);
  const total = Math.max(segments.reduce((sum,item)=>sum+Number(item.value||0),0),1);
  const colors = [x.ink, x.primary, x.glow, x.accent, x.muted];
  let offset = 0;
  const arcs = segments.map((item,index)=>{ const value=(Number(item.value||0)/total)*100; const arc={...item,valuePct:value,offset,color:colors[index%colors.length]}; offset+=value; return arc; });
  return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:150,top:340,width:660,height:560}}><svg viewBox="0 0 520 520" style={{width:520,height:520,transform:'rotate(-90deg)'}}><circle cx="260" cy="260" r="176" fill="none" stroke={x.mist} strokeWidth="86"/>{arcs.map(arc=><circle key={arc.label} cx="260" cy="260" r="176" fill="none" stroke={arc.color} strokeWidth="86" pathLength="100" strokeDasharray={`${arc.valuePct} ${100-arc.valuePct}`} strokeDashoffset={-arc.offset}/>)}</svg><div style={{position:'absolute',left:128,top:190,width:264,textAlign:'center'}}><div style={{fontSize:62,fontWeight:900,color:x.ink}}>{props.centerValue}</div><div style={{fontSize:20,color:x.muted,marginTop:8}}>{props.centerLabel}</div></div></div>{props.showLegend!==false&&<div style={{position:'absolute',left:920,top:400,width:760,display:'grid',gap:24}}>{arcs.map((item,index)=><div key={item.label} style={{display:'grid',gridTemplateColumns:'24px 1fr 110px',alignItems:'center',gap:18,paddingBottom:18,borderBottom:`1px solid ${x.line}`}}><div style={{width:18,height:18,borderRadius:'50%',background:item.color}}/><div style={{fontSize:24,fontWeight:750}}>{item.label}</div><div style={{fontSize:30,fontWeight:900,color:index===0?x.ink:x.primary,textAlign:'right'}}>{item.value}</div></div>)}</div>}<Insight x={x}>{props.insight}</Insight></Root>;
}

function StackedBar(props) {
  const x = c(props.palette);
  const bars = (props.bars || []).slice(0, props.itemCount || 4);
  const legend = props.legend || {};
  const colors = [x.ink, x.primary, x.accent];
  const keys = ['base','flow','guard'];
  return <Root {...props}><Header x={x} {...props}/>{props.showLegend!==false&&<div style={{position:'absolute',right:180,top:265,display:'flex',gap:30}}>{keys.map((key,i)=><div key={key} style={{display:'flex',alignItems:'center',gap:10,fontSize:18}}><span style={{width:16,height:16,background:colors[i]}}/>{legend[key]}</div>)}</div>}<div style={{position:'absolute',left:180,right:180,top:390,display:'grid',gap:42}}>{bars.map(bar=>{const total=Math.max(keys.reduce((sum,key)=>sum+Number(bar[key]||0),0),1);return <div key={bar.label} style={{display:'grid',gridTemplateColumns:'150px 1fr',alignItems:'center',gap:28}}><div style={{fontSize:24,fontWeight:850,color:x.ink}}>{bar.label}</div><div style={{height:68,display:'flex',overflow:'hidden',background:x.mist}}>{keys.map((key,i)=><div key={key} style={{width:`${(Number(bar[key])/total)*100}%`,background:colors[i],display:'grid',placeItems:'center',color:'#fff',fontSize:20,fontWeight:850}}>{bar[key]}</div>)}</div></div>})}</div><Insight x={x}>{props.insight}</Insight></Root>;
}

function WaterfallChart(props) {
  const x = c(props.palette);
  const steps = (props.steps || []).slice(0, props.itemCount || 5);
  let running = 0;
  const values = steps.map((step,index)=>{const type=step.type||(index===0||index===steps.length-1?'total':Number(step.value)<0?'loss':'gain');const start=type==='total'?0:running;const end=type==='total'?Number(step.value):running+Number(step.value);running=end;return {...step,type,start,end};});
  const max = Math.max(...values.flatMap(v=>[v.start,v.end]),1);
  const y = value => 430 - (value/max)*330;
  const colors = {total:x.ink,gain:x.primary,loss:x.accent};
  return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:150,top:350,width:1500,height:500}}>{props.showGrid!==false&&[0,1,2,3,4].map(i=><div key={i} style={{position:'absolute',left:65,top:100+i*82,width:1385,height:2,background:x.line}}/>)}<div style={{position:'absolute',left:65,top:430,width:1385,height:3,background:x.ink}}/>{values.map((step,index)=>{const px=100+index*(1320/Math.max(values.length,1));const width=150;const top=Math.min(y(step.start),y(step.end));const height=Math.max(8,Math.abs(y(step.end)-y(step.start)));const barTop=step.type==='total'?y(step.end):top;const barHeight=step.type==='total'?430-y(step.end):height;return <React.Fragment key={step.label}>{index>0&&<div style={{position:'absolute',left:px-114,top:y(values[index-1].end),width:114,height:2,borderTop:`2px dashed ${x.muted}`}}/>}<div style={{position:'absolute',left:px,top:barTop,width,height:barHeight,background:colors[step.type]||x.primary}}/><div style={{position:'absolute',left:px-25,top:top-44,width:200,textAlign:'center',color:x.ink,fontSize:23,fontWeight:850}}>{step.value>0&&step.type!=='total'?'+':''}{step.value}</div><div style={{position:'absolute',left:px-25,top:458,width:200,textAlign:'center',color:x.muted,fontSize:19}}>{step.label}</div></React.Fragment>})}<div style={{position:'absolute',right:50,top:43,width:220,textAlign:'right',color:x.muted,fontSize:18}}>{props.unit}</div></div><Insight x={x}>{props.insight}</Insight></Root>;
}

function QuadrantChart(props) {
  const x = c(props.palette);
  const items = (props.items || []).slice(0, props.itemCount || 5);
  const colors = [x.primary,x.accent,x.ink,x.glow,x.muted];
  return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:230,top:340,width:1320,height:540,borderLeft:`4px solid ${x.ink}`,borderBottom:`4px solid ${x.ink}`,background:`linear-gradient(90deg,transparent 49.8%,${x.line} 50%,transparent 50.2%),linear-gradient(0deg,transparent 49.8%,${x.line} 50%,transparent 50.2%)`}}><div style={{position:'absolute',left:22,top:18,fontSize:20,color:x.muted}}>重点攻坚</div><div style={{position:'absolute',right:22,top:18,fontSize:20,color:x.primary,fontWeight:850}}>优先推进</div><div style={{position:'absolute',left:22,bottom:18,fontSize:20,color:x.muted}}>谨慎投入</div><div style={{position:'absolute',right:22,bottom:18,fontSize:20,color:x.muted}}>持续优化</div>{items.map((item,index)=><div key={item.label} style={{position:'absolute',left:`${item.scoreX}%`,bottom:`${item.scoreY}%`,width:item.size*2.4,height:item.size*2.4,borderRadius:'50%',background:colors[index%colors.length],color:index===3?'#003F7D':'#fff',transform:'translate(-50%,50%)',display:'grid',placeItems:'center',fontSize:17,fontWeight:850,textAlign:'center',padding:8,boxShadow:'0 8px 20px rgba(0,63,125,.16)'}}>{item.label}</div>)}<div style={{position:'absolute',right:0,bottom:-48,fontSize:20,fontWeight:750}}>{props.axes?.x} →</div><div style={{position:'absolute',left:-95,top:0,fontSize:20,fontWeight:750,writingMode:'vertical-rl',transform:'rotate(180deg)'}}>{props.axes?.y} →</div></div><Insight x={x}>{props.insight}</Insight></Root>;
}

function FunnelChart(props) {
  const x = c(props.palette);
  const stages = (props.stages || []).slice(0, props.itemCount || 5);
  const max = Math.max(...stages.map(stage=>Number(stage.value)),1);
  const colors = [x.ink,x.primary,'#42B4E6',x.glow,x.accent];
  return <Root {...props}><Header x={x} {...props}/><div style={{position:'absolute',left:220,right:220,top:350,height:520,display:'flex',flexDirection:'column',alignItems:'center',gap:10}}>{stages.map((stage,index)=>{const width=560+(Number(stage.value)/max)*700;return <div key={stage.label} style={{width,height:82,clipPath:'polygon(4% 0,96% 0,91% 100%,9% 100%)',background:colors[index%colors.length],color:index===3?x.ink:'#fff',display:'grid',gridTemplateColumns:'1fr 120px 1fr',alignItems:'center',padding:'0 80px',fontWeight:800}}><div style={{fontSize:22}}>{stage.label}</div><div style={{fontSize:32,textAlign:'center'}}>{stage.value}</div><div style={{fontSize:18,textAlign:'right',opacity:.85}}>{stage.note}</div></div>})}</div><Insight x={x}>{props.insight}</Insight></Root>;
}

function CoverDeep(props) {
  const x = c(props.palette);
  return <Root {...props} dark><WaterLeaves x={x}/>
    <div style={{position:'absolute',left:110,top:315,width:1120,zIndex:2}}>
      <div style={{fontSize:19,color:x.glow,fontWeight:850,letterSpacing:4}}>{props.kicker}</div>
      <div style={{fontSize:82,lineHeight:1.12,fontWeight:850,marginTop:28}}>{props.title}</div>
      <div style={{fontSize:29,lineHeight:1.5,color:'rgba(255,255,255,.76)',marginTop:32,width:920}}>{props.subtitle}</div>
      <div style={{display:'flex',gap:34,marginTop:70,fontSize:19,color:x.glow}}><span>{props.owner}</span><span>{props.date}</span></div>
    </div>
  </Root>;
}
function CoverMedia(props) {
  const x = c(props.palette);
  return <Root {...props} dark>
    <div style={{position:'absolute',left:0,top:0,bottom:34,width:870,background:x.ink}}/>
    <MediaSlot props={props} index={0} x={x} ratio={1.28} style={{position:'absolute',right:0,top:0,width:1050,height:1046}}/>
    <div style={{position:'absolute',left:105,top:290,width:850,zIndex:3}}>
      <div style={{fontSize:19,color:x.glow,fontWeight:850,letterSpacing:4}}>{props.kicker}</div>
      <div style={{fontSize:76,lineHeight:1.14,fontWeight:850,marginTop:28}}>{props.title}</div>
      <div style={{fontSize:28,lineHeight:1.5,color:'rgba(255,255,255,.76)',marginTop:30,width:710}}>{props.subtitle}</div>
      <div style={{display:'flex',gap:34,marginTop:62,fontSize:18,color:x.glow}}><span>{props.owner}</span><span>{props.date}</span></div>
    </div>
    <div style={{position:'absolute',left:820,top:0,bottom:34,width:120,background:`linear-gradient(90deg,${x.ink},transparent)`,zIndex:2}}/>
  </Root>;
}
function CoverData(props) {
  const x = c(props.palette);
  const metrics = (props.metrics || []).slice(0, props.itemCount || 3);
  return <Root {...props} cover>
    <div style={{position:'absolute',left:105,top:275,width:1120,zIndex:2}}>
      <div style={{fontSize:19,color:x.primary,fontWeight:850,letterSpacing:4}}>{props.kicker}</div>
      <div style={{fontSize:78,lineHeight:1.12,fontWeight:850,marginTop:26}}>{props.title}</div>
      <div style={{fontSize:27,color:x.muted,marginTop:24}}>{props.subtitle}</div>
      <div style={{display:'grid',gridTemplateColumns:`repeat(${metrics.length},250px)`,gap:28,marginTop:85}}>
        {metrics.map((metric,index)=><div key={metric.label} style={{paddingTop:20,borderTop:`7px solid ${[x.ink,x.primary,x.accent][index]}`}}><div style={{fontSize:46,fontWeight:900}}>{metric.value}</div><div style={{fontSize:18,color:x.muted,marginTop:12}}>{metric.label}</div></div>)}
      </div>
    </div>
  </Root>;
}
function CoverMinimal(props) {
  const x = c(props.palette);
  return <Root {...props} dark>
    <div style={{position:'absolute',left:120,top:270,width:1400}}>
      <div style={{display:'grid',gridTemplateColumns:'18px 1fr',gap:40}}>
        <div style={{background:x.accent,minHeight:420}}/>
        <div><div style={{fontSize:20,color:x.glow,fontWeight:850,letterSpacing:4}}>{props.kicker}</div><div style={{fontSize:94,lineHeight:1.12,fontWeight:850,marginTop:34}}>{props.title}</div><div style={{fontSize:30,color:'rgba(255,255,255,.72)',marginTop:34}}>{props.subtitle}</div><div style={{display:'flex',gap:34,marginTop:70,fontSize:18,color:x.glow}}><span>{props.owner}</span><span>{props.date}</span></div></div>
      </div>
    </div>
  </Root>;
}
function MediaNarrative(props) {
  const x = c(props.palette);
  return <Root {...props}><div style={{position:'absolute',left:92,top:165,width:700}}><div style={{fontSize:17,color:x.primary,fontWeight:850,letterSpacing:3}}>{props.kicker}</div><div style={{fontSize:58,lineHeight:1.18,fontWeight:850,marginTop:20}}>{props.title}</div><div style={{fontSize:23,lineHeight:1.65,color:x.muted,marginTop:32}}>{props.body}</div><div style={{marginTop:48,padding:'22px 26px',background:x.ink,color:'#fff',borderLeft:`9px solid ${x.accent}`,fontSize:20,fontWeight:750}}>{props.callout}</div></div>
    <MediaSlot props={props} index={0} x={x} ratio={1.28} style={{position:'absolute',right:92,top:150,width:900,height:700}}/>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaEvidence(props) {
  const x = c(props.palette);
  const support = (props.supporting || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <MediaSlot props={props} index={0} x={x} ratio={1.4} style={{position:'absolute',left:92,top:390,width:760,height:430}}/>
    <div style={{position:'absolute',left:930,top:390,width:760}}>
      <div style={{fontSize:96,lineHeight:.9,fontWeight:900,color:x.primary}}>{props.value}<span style={{fontSize:28,marginLeft:14}}>{props.unit}</span></div>
      <div style={{fontSize:22,lineHeight:1.55,color:x.muted,marginTop:28}}>{props.body}</div>
      <div style={{display:'grid',gridTemplateColumns:`repeat(${support.length},1fr)`,gap:12,marginTop:35}}>{support.map((item,index)=><div key={item.label} style={{padding:'20px 16px',background:index===0?x.ink:x.mist,color:index===0?'#fff':x.ink}}><div style={{fontSize:30,fontWeight:900}}>{item.value}</div><div style={{fontSize:16,marginTop:8,opacity:.72}}>{item.label}</div></div>)}</div>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaProject(props) {
  const x = c(props.palette);
  const milestones = (props.milestones || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,top:380,width:710,display:'grid',gridTemplateColumns:'1.25fr .75fr',gap:14}}>
      <MediaSlot props={props} index={0} x={x} ratio={1.12} style={{height:430}}/>
      <MediaSlot props={props} index={1} x={x} ratio={.82} style={{height:430}}/>
    </div>
    <div style={{position:'absolute',right:92,top:390,width:890,display:'grid',gap:16}}>{milestones.map((item,index)=><div key={item.no} style={{display:'grid',gridTemplateColumns:'72px 1fr 150px',alignItems:'center',minHeight:112,padding:'18px 24px',background:index===0?x.ink:x.mist,color:index===0?'#fff':x.ink,borderLeft:`8px solid ${index===0?x.accent:x.primary}`}}><div style={{fontSize:23,fontWeight:900}}>{item.no}</div><div style={{fontSize:24,fontWeight:850}}>{item.title}</div><div style={{fontSize:17,fontWeight:800,color:index===0?x.glow:x.accent,textAlign:'right'}}>{item.status}</div></div>)}</div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaGallery(props) {
  const x = c(props.palette);
  const items = (props.items || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,right:92,top:380,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:20}}>{items.map((item,index)=><div key={item.title} style={{background:x.mist,borderTop:`8px solid ${[x.ink,x.primary,x.accent][index]}`}}><MediaSlot props={props} index={index} x={x} ratio={1.45} style={{height:300}}/><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'24px 26px'}}><span style={{fontSize:25,fontWeight:850}}>{item.title}</span><span style={{fontSize:17,fontWeight:850,color:x.accent}}>{item.status}</span></div></div>)}</div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaBeforeAfter(props) {
  const x = c(props.palette);
  const sides = [props.left, props.right];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,right:92,top:365,display:'grid',gridTemplateColumns:'1fr 1fr',gap:26}}>{sides.map((side,index)=><div key={side.title} style={{background:index===0?x.mist:x.ink,color:index===0?x.ink:'#fff'}}>
      <MediaSlot props={props} index={index} x={x} ratio={1.7} style={{height:270}}/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 190px',gap:20,padding:'24px 30px 28px'}}><div><div style={{fontSize:30,fontWeight:850}}>{side.title}</div><div style={{fontSize:18,lineHeight:1.5,opacity:.72,marginTop:12}}>{side.desc}</div></div><div style={{fontSize:40,fontWeight:900,color:index===0?x.primary:x.glow,textAlign:'right'}}>{side.metric}</div></div>
    </div>)}</div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaPortfolio(props) {
  const x = c(props.palette);
  const items = (props.items || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:92,right:92,top:370,display:'grid',gridTemplateColumns:`repeat(${items.length},1fr)`,gap:18}}>{items.map((item,index)=><div key={item.title} style={{border:`1px solid ${x.line}`,background:'#fff'}}><MediaSlot props={props} index={index} x={x} ratio={1.5} style={{height:255}}/><div style={{padding:'24px 26px 28px'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}><span style={{fontSize:27,fontWeight:850}}>{item.title}</span><span style={{fontSize:34,fontWeight:900,color:[x.ink,x.primary,x.accent][index]}}>{item.metric}</span></div><div style={{fontSize:18,lineHeight:1.5,color:x.muted,marginTop:16}}>{item.desc}</div></div></div>)}</div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaQuote(props) {
  const x = c(props.palette);
  return <Root {...props}>
    <MediaSlot props={props} index={0} x={x} ratio={1.15} style={{position:'absolute',left:0,top:0,bottom:34,width:790}}/>
    <div style={{position:'absolute',left:890,top:220,width:850}}><div style={{fontSize:18,color:x.primary,fontWeight:850,letterSpacing:3}}>{props.kicker}</div><div style={{fontFamily:'Georgia,serif',fontSize:120,lineHeight:.8,color:x.glow,marginTop:54}}>“</div><div style={{fontSize:48,lineHeight:1.45,fontWeight:800,marginTop:8}}>{props.quote}</div><div style={{width:80,height:6,background:x.accent,marginTop:48}}/><div style={{fontSize:19,color:x.muted,marginTop:20}}>{props.source}</div></div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}
function MediaMap(props) {
  const x = c(props.palette);
  const items = (props.items || []).slice(0, props.itemCount || 3);
  return <Root {...props}><Header x={x} {...props}/>
    <MediaSlot props={props} index={0} x={x} ratio={1.55} style={{position:'absolute',left:92,top:370,width:1030,height:470,border:`1px solid ${x.line}`}}/>
    <div style={{position:'absolute',right:92,top:380,width:640}}><div style={{fontSize:21,lineHeight:1.55,color:x.muted}}>{props.body}</div><div style={{display:'grid',gap:14,marginTop:30}}>{items.map((item,index)=><div key={item.label} style={{display:'grid',gridTemplateColumns:'1fr 170px',alignItems:'center',padding:'20px 24px',background:index===0?x.ink:x.mist,color:index===0?'#fff':x.ink,borderLeft:`8px solid ${index===0?x.accent:x.primary}`}}><span style={{fontSize:19,fontWeight:750}}>{item.label}</span><span style={{fontSize:30,fontWeight:900,textAlign:'right'}}>{item.value}</span></div>)}</div></div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function EvolutionWalls(props) {
  const x = c(props.palette);
  const generations = (props.generations || []).slice(0, 2);
  const walls = (props.walls || []).slice(0, 2);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:100,top:370,width:1030,height:420,display:'grid',gridTemplateColumns:'1fr 120px 1fr',alignItems:'center'}}>
      {generations.map((item,index)=><React.Fragment key={item.no}>
        <div style={{position:'relative',height:330,padding:'34px 38px',background:index===0?x.mist:x.ink,color:index===0?x.ink:'#fff',borderTop:`10px solid ${index===0?x.primary:x.accent}`}}>
          <div style={{fontFamily:'Georgia,serif',fontSize:72,fontWeight:900,color:index===0?x.primary:x.glow}}>{item.no}</div>
          <div style={{fontSize:39,fontWeight:850,marginTop:18}}>{item.title}</div>
          <div style={{fontSize:22,color:index===0?x.muted:'rgba(255,255,255,.7)',marginTop:12}}>{item.subtitle}</div>
          <div style={{position:'absolute',left:38,bottom:34,padding:'10px 16px',background:index===0?'#fff':x.primary,fontSize:18,fontWeight:800}}>{item.reach}</div>
        </div>
        {index===0&&<div style={{height:6,background:x.primary,position:'relative'}}><div style={{position:'absolute',right:-2,top:-12,width:0,height:0,borderTop:'15px solid transparent',borderBottom:'15px solid transparent',borderLeft:`24px solid ${x.primary}`}}/></div>}
      </React.Fragment>)}
    </div>
    <div style={{position:'absolute',right:100,top:355,width:600,height:465,display:'grid',gridTemplateColumns:'1fr 1fr',gap:18}}>
      {walls.map((wall,index)=><div key={wall.title} style={{position:'relative',overflow:'hidden',background:index===0?x.primary:x.accent,color:'#fff',padding:'38px 30px'}}>
        <div style={{position:'absolute',right:-38,top:-30,fontFamily:'Georgia,serif',fontSize:180,fontWeight:900,opacity:.14}}>{index+1}</div>
        <div style={{width:54,height:12,background:index===0?x.glow:'#fff'}}/>
        <div style={{fontSize:36,lineHeight:1.22,fontWeight:850,marginTop:34}}>{wall.title}</div>
        <div style={{fontSize:20,lineHeight:1.5,marginTop:24,opacity:.8}}>{wall.desc}</div>
      </div>)}
      <div style={{gridColumn:'1 / -1',display:'grid',placeItems:'center',height:96,background:x.ink,color:'#fff',fontSize:27,fontWeight:850,letterSpacing:1}}>
        {props.outcome}
      </div>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function KnowledgeFoundation(props) {
  const x = c(props.palette);
  const layers = (props.layers || []).slice(0, 3);
  const metrics = (props.metrics || []).slice(0, props.itemCount || 3);
  const widths = [720, 900, 1080];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:100,top:360,width:230,height:470,background:x.ink,color:'#fff',display:'grid',placeItems:'center',textAlign:'center'}}>
      <div><div style={{fontFamily:'Georgia,serif',fontSize:120,lineHeight:.85,fontWeight:900,color:x.glow}}>{props.period}</div><div style={{fontSize:28,fontWeight:800,marginTop:22}}>{props.periodUnit}</div><div style={{width:80,height:7,background:x.accent,margin:'30px auto 0'}}/><div style={{fontSize:18,lineHeight:1.5,opacity:.72,marginTop:24}}>持续积累<br/>已完成结题</div></div>
    </div>
    <div style={{position:'absolute',left:360,top:382,width:1080,height:430,display:'flex',flexDirection:'column',justifyContent:'flex-end',alignItems:'center',gap:13}}>
      {layers.map((layer,index)=><div key={layer.title} style={{width:widths[index],height:118,display:'grid',gridTemplateColumns:'260px 1fr',alignItems:'center',padding:'0 34px',background:[x.accent,x.primary,x.ink][index],color:'#fff',clipPath:'polygon(3% 0,97% 0,100% 100%,0 100%)'}}>
        <div style={{fontSize:27,fontWeight:850}}>{layer.title}</div>
        <div style={{fontSize:19,opacity:.78}}>{layer.desc}</div>
      </div>)}
    </div>
    <div style={{position:'absolute',right:86,top:372,width:360,display:'grid',gap:16}}>
      {metrics.map((metric,index)=><div key={metric.label} style={{padding:'23px 26px',background:index===0?x.mist:'#fff',borderLeft:`9px solid ${[x.primary,x.accent,x.ink][index]}`}}>
        <div style={{fontSize:42,fontWeight:900,color:[x.primary,x.accent,x.ink][index]}}>{metric.value}</div>
        <div style={{fontSize:18,color:x.muted,marginTop:8}}>{metric.label}</div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function LayeredPlatform(props) {
  const x = c(props.palette);
  const domains = (props.domains || []).slice(0, 6);
  const scenarios = (props.scenarios || []).slice(0, 3);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:130,right:130,top:352,height:490}}>
      <div style={{position:'absolute',left:220,right:220,top:0,height:92,background:x.ink,color:'#fff',display:'grid',gridTemplateColumns:'1fr auto',alignItems:'center',padding:'0 38px'}}>
        <div style={{fontSize:30,fontWeight:850}}>{props.platform}</div>
        <div style={{display:'flex',gap:10}}>{(props.tags||[]).map(tag=><span key={tag} style={{padding:'9px 13px',background:'rgba(255,255,255,.12)',color:x.glow,fontSize:16,fontWeight:750}}>{tag}</span>)}</div>
      </div>
      <div style={{position:'absolute',left:0,right:0,top:130,height:110,display:'grid',gridTemplateColumns:`repeat(${domains.length},1fr)`,gap:12}}>
        {domains.map((domain,index)=><div key={domain} style={{display:'grid',placeItems:'center',background:index%2?x.mist:'#fff',borderTop:`7px solid ${[x.primary,x.accent,x.ink][index%3]}`,fontSize:25,fontWeight:850}}>{domain}</div>)}
      </div>
      <div style={{position:'absolute',left:170,right:170,top:275,height:86,display:'grid',gridTemplateColumns:`repeat(${scenarios.length},1fr)`,gap:18}}>
        {scenarios.map((scenario,index)=><div key={scenario} style={{display:'grid',placeItems:'center',background:[x.primary,x.accent,x.glow][index],color:index===2?x.ink:'#fff',fontSize:21,fontWeight:850}}>{scenario}</div>)}
      </div>
      <div style={{position:'absolute',left:380,right:380,bottom:0,height:92,display:'grid',placeItems:'center',background:x.ink,color:'#fff',fontSize:33,fontWeight:900,boxShadow:'0 16px 30px rgba(0,63,125,.18)'}}>{props.dispatch}</div>
      {[108,252,375].map((top,index)=><div key={top} style={{position:'absolute',left:'50%',top,width:4,height:index===2?27:24,background:x.primary}}/>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function ExpertConstellation(props) {
  const x = c(props.palette);
  const domains = (props.domains || []).slice(0, props.itemCount || 6);
  const positions = [{left:145,top:80},{left:145,top:300},{left:535,top:20},{right:535,top:20},{right:145,top:80},{right:145,top:300}];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:0,right:0,top:315,height:510}}>
      <div style={{position:'absolute',left:760,top:158,width:400,height:200,borderRadius:'50%',background:x.ink,color:'#fff',display:'grid',placeItems:'center',textAlign:'center',zIndex:3,boxShadow:'0 18px 34px rgba(0,63,125,.18)'}}>
        <div><div style={{fontSize:42,fontWeight:900}}>{props.center?.title}</div><div style={{fontSize:18,color:x.glow,marginTop:12}}>{props.center?.subtitle}</div></div>
      </div>
      <div style={{position:'absolute',left:360,right:360,top:252,height:4,background:x.line}}/>
      <div style={{position:'absolute',left:958,top:40,width:4,height:395,background:x.line}}/>
      {domains.map((item,index)=><div key={item.title} style={{position:'absolute',...positions[index],width:315,height:135,padding:'24px 26px',background:index===0?x.primary:'#fff',color:index===0?'#fff':x.ink,borderTop:`8px solid ${[x.accent,x.primary,x.ink][index%3]}`,zIndex:2}}>
        <div style={{fontSize:30,fontWeight:900}}>{item.title}</div>
        <div style={{fontSize:18,color:index===0?x.glow:x.muted,marginTop:12}}>{item.capability}</div>
      </div>)}
    </div>
    <div style={{position:'absolute',left:300,right:300,top:835,height:62,display:'flex',justifyContent:'center',alignItems:'center',gap:13,background:x.mist}}>
      <span style={{fontSize:17,fontWeight:850,color:x.primary,marginRight:8}}>通用能力</span>
      {(props.universal||[]).map(item=><span key={item} style={{padding:'8px 13px',background:'#fff',fontSize:16,fontWeight:750}}>{item}</span>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function GuardrailTriangle(props) {
  const x = c(props.palette);
  const rules = (props.rules || []).slice(0, 3);
  const pos = [{left:180,top:335},{left:750,top:0},{right:180,top:335}];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:0,right:0,top:300,height:560}}>
      <div style={{position:'absolute',left:530,top:230,width:650,height:5,background:x.line,transform:'rotate(-24deg)'}}/>
      <div style={{position:'absolute',left:740,top:230,width:650,height:5,background:x.line,transform:'rotate(24deg)'}}/>
      <div style={{position:'absolute',left:580,top:420,width:760,height:5,background:x.line}}/>
      <div style={{position:'absolute',left:790,top:170,width:340,height:340,borderRadius:'50%',border:`26px solid ${x.glow}`,background:x.ink,color:'#fff',display:'grid',placeItems:'center',fontSize:40,fontWeight:900,zIndex:2}}>{props.center}</div>
      {rules.map((rule,index)=><div key={rule.no} style={{position:'absolute',...pos[index],width:420,height:170,padding:'24px 32px',background:index===1?x.primary:'#fff',color:index===1?'#fff':x.ink,borderTop:`10px solid ${[x.accent,x.glow,x.ink][index]}`,zIndex:3,boxShadow:'0 14px 30px rgba(0,63,125,.08)'}}>
        <div style={{fontFamily:'Georgia,serif',fontSize:32,fontWeight:900,color:index===1?x.glow:x.primary}}>{rule.no}</div>
        <div style={{fontSize:29,fontWeight:850,marginTop:8}}>{rule.title}</div>
        <div style={{fontSize:17,color:index===1?'rgba(255,255,255,.72)':x.muted,marginTop:9}}>{rule.desc}</div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function DualAnalysisFlow(props) {
  const x = c(props.palette);
  const lanes = (props.lanes || []).slice(0, 2);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:95,right:95,top:365,display:'grid',gap:34}}>
      {lanes.map((lane,laneIndex)=><div key={lane.label} style={{display:'grid',gridTemplateColumns:'210px 1fr 220px',alignItems:'center',minHeight:205,background:laneIndex===0?x.mist:'#fff',borderLeft:`12px solid ${laneIndex===0?x.primary:x.accent}`}}>
        <div style={{padding:'0 28px'}}><div style={{fontSize:28,fontWeight:900}}>{lane.label}</div><div style={{fontSize:16,color:x.muted,marginTop:10}}>完整分析链</div></div>
        <div style={{display:'flex',alignItems:'center',gap:0}}>
          {(lane.steps||[]).map((step,index)=><React.Fragment key={step}><div style={{width:128,height:92,display:'grid',placeItems:'center',background:index===3?x.ink:(laneIndex===0?x.primary:x.accent),color:'#fff',fontSize:20,fontWeight:850}}>{step}</div>{index<lane.steps.length-1&&<div style={{width:33,height:4,background:x.line,position:'relative'}}><div style={{position:'absolute',right:-1,top:-7,width:0,height:0,borderTop:'9px solid transparent',borderBottom:'9px solid transparent',borderLeft:`14px solid ${x.line}`}}/></div>}</React.Fragment>)}
        </div>
        <div style={{height:'100%',background:x.ink,color:'#fff',display:'grid',placeItems:'center',textAlign:'center',padding:20}}><div><div style={{fontSize:15,color:x.glow}}>RESULT</div><div style={{fontSize:29,fontWeight:900,marginTop:10}}>{lane.metric}</div></div></div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function ServiceSpectrum(props) {
  const x = c(props.palette);
  const sides = [props.left, props.right];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:100,right:100,top:365,height:455,display:'grid',gridTemplateColumns:'1fr 210px 1fr',alignItems:'stretch'}}>
      {sides.map((side,index)=><React.Fragment key={side.title}>
        <div style={{position:'relative',padding:'38px 42px',background:index===0?x.mist:x.ink,color:index===0?x.ink:'#fff',borderTop:`10px solid ${index===0?x.primary:x.accent}`}}>
          <div style={{fontSize:42,fontWeight:900}}>{side.title}</div>
          <div style={{fontSize:22,color:index===0?x.muted:x.glow,marginTop:14}}>{side.subtitle}</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:70}}>
            {(side.tags||[]).map(tag=><div key={tag} style={{height:94,display:'grid',placeItems:'center',background:index===0?'#fff':'rgba(255,255,255,.1)',fontSize:19,fontWeight:800,textAlign:'center'}}>{tag}</div>)}
          </div>
        </div>
        {index===0&&<div style={{display:'grid',placeItems:'center',background:`linear-gradient(90deg,${x.mist},${x.glow})`,position:'relative'}}>
          <div style={{position:'absolute',left:25,right:25,height:8,background:x.primary}}/>
          <div style={{position:'absolute',right:18,width:0,height:0,borderTop:'18px solid transparent',borderBottom:'18px solid transparent',borderLeft:`28px solid ${x.primary}`}}/>
          <div style={{position:'absolute',top:55,fontSize:17,fontWeight:850,color:x.muted}}>{props.axisLeft}</div>
          <div style={{position:'absolute',bottom:55,fontSize:17,fontWeight:850,color:x.ink}}>{props.axisRight}</div>
        </div>}
      </React.Fragment>)}
      <div style={{gridColumn:'1 / -1',marginTop:18,padding:'17px 24px',background:x.accent,color:'#fff',fontSize:22,fontWeight:850,textAlign:'center'}}>{props.verdict}</div>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function DeliveryFlywheel(props) {
  const x = c(props.palette);
  const nodes = (props.nodes || []).slice(0, 3);
  const pos = [{left:175,top:365},{left:745,top:40},{right:175,top:365}];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:0,right:0,top:300,height:570}}>
      <div style={{position:'absolute',left:530,top:130,width:860,height:400,border:`16px solid ${x.line}`,borderRadius:'50%'}}/>
      <div style={{position:'absolute',left:810,top:245,width:300,height:180,borderRadius:'50%',background:x.ink,color:'#fff',display:'grid',placeItems:'center',fontSize:38,fontWeight:900,zIndex:3}}>{props.center}</div>
      {nodes.map((node,index)=><div key={node.title} style={{position:'absolute',...pos[index],width:430,height:170,padding:'25px 34px',background:[x.primary,x.accent,x.glow][index],color:index===2?x.ink:'#fff',zIndex:4}}>
        <div style={{fontSize:36,fontWeight:900}}>{node.title}</div>
        <div style={{fontSize:18,lineHeight:1.5,marginTop:14,opacity:.8}}>{node.desc}</div>
      </div>)}
      {[{left:600,top:315,rotate:-20},{left:1210,top:315,rotate:20},{left:935,top:530,rotate:180}].map((arrow,index)=><div key={index} style={{position:'absolute',...arrow,width:120,height:6,background:x.primary,transform:`rotate(${arrow.rotate}deg)`}}><div style={{position:'absolute',right:-4,top:-8,width:0,height:0,borderTop:'11px solid transparent',borderBottom:'11px solid transparent',borderLeft:`18px solid ${x.primary}`}}/></div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function ReplicationRings(props) {
  const x = c(props.palette);
  const rings = (props.rings || []).slice(0, 3);
  const colors = [x.ink,x.primary,x.accent];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:95,right:95,top:355,height:485,display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:20,alignItems:'center'}}>
      {rings.map((ring,index)=><div key={ring.no} style={{position:'relative',height:390,display:'grid',placeItems:'center'}}>
        <div style={{position:'absolute',width:270+index*70,height:270+index*70,borderRadius:'50%',border:`18px solid ${colors[index]}`,opacity:index===0?1:.88}}/>
        <div style={{position:'relative',width:240,textAlign:'center'}}>
          <div style={{fontFamily:'Georgia,serif',fontSize:44,fontWeight:900,color:colors[index]}}>{ring.no}</div>
          <div style={{fontSize:31,fontWeight:900,marginTop:12}}>{ring.title}</div>
          <div style={{fontSize:18,color:x.muted,marginTop:12}}>{ring.scope}</div>
          <div style={{display:'inline-block',marginTop:20,padding:'8px 14px',background:colors[index],color:'#fff',fontSize:17,fontWeight:850}}>{ring.proof}</div>
          <div style={{fontSize:16,color:x.muted,marginTop:12}}>{ring.period}</div>
        </div>
        {index<rings.length-1&&<div style={{position:'absolute',right:-26,top:190,width:52,height:5,background:x.line,zIndex:5}}><div style={{position:'absolute',right:-3,top:-8,width:0,height:0,borderTop:'10px solid transparent',borderBottom:'10px solid transparent',borderLeft:`16px solid ${x.line}`}}/></div>}
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function GroupPlatform(props) {
  const x = c(props.palette);
  const strategies = (props.strategies || []).slice(0, 3);
  const pos = [{left:120,top:515},{left:750,top:330},{right:120,top:515}];
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:120,top:310,display:'flex',gap:12}}>
      {(props.pains||[]).map((pain,index)=><div key={pain} style={{padding:'12px 20px',background:index===0?x.ink:x.mist,color:index===0?'#fff':x.muted,fontSize:17,fontWeight:800}}>{pain}</div>)}
      <div style={{width:90,height:4,background:x.accent,alignSelf:'center'}}/>
      <div style={{fontSize:18,fontWeight:850,color:x.accent,alignSelf:'center'}}>集团级解决</div>
    </div>
    <div style={{position:'absolute',left:0,right:0,top:290,height:570}}>
      <div style={{position:'absolute',left:720,top:200,width:480,height:260,borderRadius:42,background:x.ink,color:'#fff',display:'grid',placeItems:'center',textAlign:'center',zIndex:3}}>
        <div><div style={{fontSize:38,fontWeight:900}}>{props.center?.title}</div><div style={{fontSize:18,color:x.glow,marginTop:15}}>{props.center?.subtitle}</div></div>
      </div>
      <div style={{position:'absolute',left:350,right:350,top:330,height:5,background:x.line}}/>
      {strategies.map((item,index)=><div key={item.title} style={{position:'absolute',...pos[index],width:430,height:170,padding:'28px 32px',background:[x.primary,x.accent,x.glow][index],color:index===2?x.ink:'#fff',zIndex:4}}>
        <div style={{fontSize:32,fontWeight:900}}>{item.title}</div>
        <div style={{fontSize:18,lineHeight:1.45,marginTop:16,opacity:.8}}>{item.desc}</div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function MediaCollaboration(props) {
  const x = c(props.palette);
  const lanes = (props.lanes || []).slice(0, 2);
  return <Root {...props}><Header x={x} {...props}/>
    <MediaSlot props={props} index={0} x={x} ratio={1.26} style={{position:'absolute',left:82,top:365,width:650,height:510}}/>
    <div style={{position:'absolute',left:780,right:82,top:365,display:'grid',gap:22}}>
      {lanes.map((lane,laneIndex)=><div key={lane.label} style={{background:laneIndex===0?x.mist:'#fff',borderTop:`8px solid ${laneIndex===0?x.primary:x.accent}`,padding:'24px 28px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div style={{fontSize:28,fontWeight:900}}>{lane.label}</div><div style={{padding:'8px 12px',background:x.ink,color:'#fff',fontSize:16,fontWeight:850}}>{lane.output}</div></div>
        <div style={{display:'flex',alignItems:'center',marginTop:28}}>{(lane.steps||[]).map((step,index)=><React.Fragment key={step}><div style={{flex:1,height:74,display:'grid',placeItems:'center',background:index===lane.steps.length-1?x.ink:(laneIndex===0?x.primary:x.accent),color:'#fff',fontSize:17,fontWeight:800}}>{step}</div>{index<lane.steps.length-1&&<div style={{width:24,height:4,background:x.line}}/>}</React.Fragment>)}</div>
      </div>)}
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function MediaGroupPlatform(props) {
  const x = c(props.palette);
  const strategies = (props.strategies || []).slice(0, 3);
  return <Root {...props}><Header x={x} {...props}/>
    <MediaSlot props={props} index={0} x={x} ratio={1.32} style={{position:'absolute',left:82,top:365,width:760,height:500}}/>
    <div style={{position:'absolute',left:930,top:380,width:760,height:450}}>
      <div style={{position:'absolute',left:205,top:130,width:350,height:170,borderRadius:34,background:x.ink,color:'#fff',display:'grid',placeItems:'center',fontSize:32,fontWeight:900,zIndex:3}}>{props.center}</div>
      {strategies.map((item,index)=><div key={item.title} style={{position:'absolute',left:[0,250,500][index],top:[0,300,0][index],width:260,height:125,padding:'22px 24px',background:[x.primary,x.accent,x.glow][index],color:index===2?x.ink:'#fff',zIndex:4}}>
        <div style={{fontSize:27,fontWeight:900}}>{item.title}</div><div style={{fontSize:17,marginTop:10,opacity:.82}}>{item.desc}</div>
      </div>)}
      <div style={{position:'absolute',left:100,right:100,top:210,height:4,background:x.line}}/>
      <div style={{position:'absolute',left:378,top:90,width:4,height:300,background:x.line}}/>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

function BenchmarkBars(props) {
  const x = c(props.palette);
  const bars = (props.bars || []).slice(0, props.itemCount || 5);
  const max = Math.max(...bars.map(item=>Number(item.value)||0), 100);
  return <Root {...props}><Header x={x} {...props}/>
    <div style={{position:'absolute',left:130,right:170,top:350,height:500}}>
      {props.showGrid!==false&&[0,25,50,75,100].map(value=><div key={value} style={{position:'absolute',left:280+(value/100)*1260,top:20,bottom:25,width:2,background:x.line}}><span style={{position:'absolute',top:-28,left:-20,width:40,textAlign:'center',fontSize:15,color:x.muted}}>{value}</span></div>)}
      <div style={{position:'absolute',left:0,right:0,top:35,display:'grid',gap:20}}>
        {bars.map((item,index)=><div key={item.label} style={{display:'grid',gridTemplateColumns:'250px 1fr 120px',gap:30,alignItems:'center',height:68}}>
          <div style={{fontSize:23,fontWeight:850,textAlign:'right'}}>{item.label}</div>
          <div style={{height:48,background:x.mist,position:'relative'}}><div style={{height:'100%',width:`${(Number(item.value)/max)*100}%`,background:[x.ink,x.primary,x.accent,x.glow,x.primary][index%5]}}/></div>
          <div style={{fontSize:31,fontWeight:900,color:index===2?x.accent:x.primary}}>{item.value}{props.unit}<span style={{fontSize:15,color:x.muted,marginLeft:8}}>{item.note}</span></div>
        </div>)}
      </div>
      <div style={{position:'absolute',right:0,bottom:-8,fontSize:15,color:x.muted}}>来源：{props.source}</div>
    </div>
    <Insight x={x}>{props.insight}</Insight>
  </Root>;
}

const components = [Cover, Agenda, Statement, Cards, HeroMetric, Trend, Comparison, Metrics, Overview, Steps, CaseReview, Timeline, Projects, Narrative, Risks, Closing, ExecutiveSummary, DataSpotlight, Matrix, Diagnosis, Architecture, Governance, Roadmap, Actions, LineChart, DonutChart, StackedBar, WaterfallChart, QuadrantChart, FunnelChart, CoverDeep, CoverMedia, CoverData, CoverMinimal, MediaNarrative, MediaEvidence, MediaProject, MediaGallery, MediaBeforeAfter, MediaPortfolio, MediaQuote, MediaMap, EvolutionWalls, KnowledgeFoundation, LayeredPlatform, ExpertConstellation, GuardrailTriangle, DualAnalysisFlow, ServiceSpectrum, DeliveryFlywheel, ReplicationRings, GroupPlatform, MediaCollaboration, MediaGroupPlatform, BenchmarkBars];
export const runtimePages = pages.map((entry, index) => ({ ...entry, Component: components[index], controls: entry.controls, defaultProps: entry.defaultProps, meta: { key: entry.slot, label: entry.label } }));
