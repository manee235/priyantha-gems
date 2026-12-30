import {useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import '../css/app.css'
const S=window.SITE
const img=(k,w)=>S[k].includes('cloudfront.net')?`https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(S[k])}&w=${w}&q=85`:S[k]
const clamp=t=>Math.max(0,Math.min(1,t)), sub=(u,a,b)=>clamp((u-a)/(b-a)), mix=(a,b,t)=>a+(b-a)*t
const cubic=t=>1-(1-t)**3, quad=t=>1-(1-t)**2, expo=t=>t>=1?1:t<=0?0:1-2**(-10*t)
const inout=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2
const DUR=[1.9,.75,.5,3.45]

function App(){
  const root=useRef(), api=useRef({})
  useEffect(()=>{
    const el=n=>root.current.querySelector('[data-r="'+n+'"]')
    const all=s=>[...root.current.querySelectorAll(s)]
    const css=(n,o)=>Object.assign(el(n).style,o)
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches
    let pos=0,busy=false,last=0,queued=0,raf,timer
    const place=(n,x,y,I,sx,sy)=>css(n,{width:I+'px',height:I+'px',left:x-sx/2048*I+'px',top:y-sy/2048*I+'px'})
    function render(){
      const vw=innerWidth,vh=innerHeight,m=vw<820||vw<vh*.9,W=m?390:1440,H=m?844:900
      const s=Math.min(vw/W,vh/H),ox=(vw-W*s)/2,oy=(vh-H*s)/2
      root.current.className=m?'mob':''
      for(const [k,v] of [['--s',s],['--ox',ox+'px'],['--oy',oy+'px']])root.current.style.setProperty(k,v)
      const [uA,uB,uC,uD]=[0,1,2,3].map(i=>clamp(pos-i))
      const a=cubic(sub(uA,0,.63)),b=cubic(uB),c=expo(uC),d=quad(sub(uD,0,.52))
      const Y=[-vh*a,vh*(1-a)-vh*b,vh*(1-b)-vh*d,vh*(1-d)]
      Y.forEach((y,i)=>css('s'+i,{transform:`translate3d(0,${y}px,0)`,visibility:Math.abs(y)>=vh?'hidden':'visible'}))
      // ring 1: hero to box
      const B=m?[121,377,340]:[108,24,888],P=m?[192,420,347]:[718,470,809],r=cubic(sub(uA,.03,.66))
      const w=mix(P[2],721/2048*B[2],r)
      place('ring',mix(P[0],B[0]+1020/2048*B[2],r),mix(P[1],B[1]+1059/2048*B[2]+Y[1]/s,r),w*2048/1772,1013,800)
      css('ring',{display:pos<2?'block':'none'})
      css('glow',{opacity:1-.5*r}); css('refl',{opacity:.32*(1-sub(r,0,.33))})
      css('lip',{left:B[0]+'px',top:B[1]+'px',width:B[2]+'px',transform:`translateY(${Y[1]/s}px)`,opacity:pos<2?sub(r,.8,.97):0})
      all('.line').forEach((l,i)=>{l.style.opacity=sub(uA,.57,.6);l.style.setProperty('--fill',sub(uA,.6+.06*i,.76+.06*i)*100+'%')})
      all('.gem').forEach((g,i)=>{const t=cubic(sub(uA,.66+.02*i,.84+.02*i));g.style.opacity=t;g.style.transform=`translateY(${14*(1-t)}px)`})
      // cards
      const L=m?[16,24,358,392]:[58,40,649,820],R=m?[16,428,358,392]:[734,40,647,820]
      const full=[-ox/s,-oy/s,vw/s,vh/s],C=R.map((v,i)=>mix(v,full[i],c))
      const box=(n,q)=>css(n,{left:q[0]+'px',top:q[1]+'px',width:q[2]+'px',height:q[3]+'px'})
      box('c1',L); box('c2',C)
      css('c1',{transform:`translateX(${-(L[0]+L[2]+40)*c}px)`,opacity:1-c})
      css('c2',{borderRadius:24*(1-c)+'px',borderColor:`rgba(255,255,255,${.2*(1-c)})`})
      place('p1',L[2]/2,L[3]*.6,L[2],516*2,644*2)
      const cx=m?195:720,cy=m?440:470,dd=mix(R[2],m?430:1000,c)
      place('p2',mix(R[2]/2,cx-C[0],c),mix(R[3]*.6,cy-C[1],c),dd,490*2,618*2)
      css('p2',{opacity:1-sub(uD,0,.03)})
      all('.ct').forEach(t=>t.style.opacity=1-clamp(1.6*c))
      // hand and ring 2
      const hh=m?560:1010,k=hh/2048,hx=m?-10:-20,hy=m?360:-40
      const e=inout(sub(uD,.64,.86)),sc=.8+.2*e,dx=(W/2-hx-602*k)*(1-e),rise=(1-cubic(sub(uD,.06,.5)))*(m?260:360)
      css('hand',{left:hx+'px',top:hy+'px',height:hh+'px',width:1360*k+'px',transformOrigin:`${602*k}px ${hh}px`,transform:`translate(${dx}px,${rise}px) scale(${sc})`})
      const t=cubic(sub(uD,0,.52)),land=sub(uD,.5,.56)
      css('ringed',{opacity:land})
      const I0=676/1024*(m?430:1000)*2048/1732,I1=80*k*sc*2048/700
      place('ring2',mix(cx,hx+602*k+dx+254*k*sc,t),mix(cy+Y[2]/s,hy+hh+rise-1266*k*sc+Y[3]/s,t),mix(I0,I1,t),1016,997)
      css('ring2',{opacity:Math.min(sub(uD,0,.025),1-land)})
      all('.copy').forEach((n,i)=>{const q=cubic(sub(uD,.8+.03*i,.92+.03*i));n.style.opacity=q;n.style.transform=`translateY(${24*(1-q)}px)`})
      const nav=pos<=1?1-sub(uA,0,.25):pos<=2?0:pos<=3?c:1-sub(uD,0,.2)
      css('nav',{opacity:nav,pointerEvents:nav>.5?'auto':'none'})
      if(pos>.01)css('tilt',{transform:'none'})
    }
    function step(dir){
      const to=pos+dir
      if(busy){queued=dir;return}
      if(to<0||to>4||!Number.isInteger(to))return
      const wait=1100-(performance.now()-last)
      if(wait>0){queued=dir;clearTimeout(timer);timer=setTimeout(()=>{const q=queued;queued=0;step(q)},wait);return}
      const from=pos,t0=last=performance.now(),T=still?0:DUR[Math.min(from,to)]*1000; busy=true
      const tick=now=>{const p=T?clamp((now-t0)/T):1;pos=mix(from,to,p);render()
        if(p<1)raf=requestAnimationFrame(tick);else{busy=false;const q=queued;queued=0;q&&step(q)}}
      raf=requestAnimationFrame(tick)
    }
    api.current={step,open:()=>pos===2&&step(1)}
    let armed=true,prev=0,quiet,ty=null
    const on={
      wheel:e=>{e.preventDefault();const n=Math.abs(e.deltaY);clearTimeout(quiet);quiet=setTimeout(()=>armed=true,300)
        if(n>4&&(armed||(n>=20&&n>1.8*prev&&performance.now()-last>600))){armed=false;step(Math.sign(e.deltaY))}prev=n},
      touchstart:e=>ty=e.touches[0].clientY, touchmove:e=>e.preventDefault(),
      touchend:e=>{const n=ty-e.changedTouches[0].clientY;if(Math.abs(n)>40)step(Math.sign(n))},
      keydown:e=>{const d=['ArrowDown','PageDown',' '].includes(e.key)?1:['ArrowUp','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();step(d)}},
      pointermove:e=>{if(still||pos||e.pointerType==='touch')return;css('tilt',{transform:`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*28}deg) rotateX(${(.5-e.clientY/innerHeight)*20}deg)`})},
      resize:render}
    Object.entries(on).forEach(([k,f])=>addEventListener(k,f,{passive:false}))
    render()
    if(!still){el('intro').animate([{opacity:0,transform:'translateY(8.5%)',filter:'brightness(.6)'},{opacity:1,transform:'none',filter:'none'}],{duration:800,delay:400,easing:'cubic-bezier(.33,1,.68,1)',fill:'backwards'})
      all('.in').forEach((n,i)=>n.animate([{opacity:0},{}],{duration:500,delay:60+i*60,fill:'backwards'}))}
    return()=>{cancelAnimationFrame(raf);clearTimeout(timer);Object.entries(on).forEach(([k,f])=>removeEventListener(k,f))}
  },[])
  const site='https://www.priyanthagems.com/'
  const card=(n,pn,pos,title,subt,extra={})=><div className="card3d" data-r={n} {...extra}><div className="ct"><h3>{title}</h3><small>{subt}</small></div><div className="photo" data-r={pn} style={{backgroundImage:`url("${img('cards',2048)}")`,backgroundPosition:pos}}/></div>
  return <div ref={root}>
    <section data-r="s0" className="dark"><div className="f"><div className="ghost in">{S.ghost}</div><p className="vert in">{S.tagline}</p>
      <button className="round in" aria-label="Next" onClick={()=>api.current.step(1)}>↓</button><a className="pill add in" href={'mailto:'+S.email}>Enquire now</a></div>
      {Array.from({length:24},(_,i)=><i key={i} className="spark" style={{left:(i*41)%100+'%',top:(i*67)%100+'%',animationDelay:-i*.7+'s'}}/>)}</section>
    <section data-r="s1" className="light"><div className="f"><ul>{S.gems.split('\n').map(g=><li className="gem" key={g}>{g}</li>)}</ul>
      <img className="ringbox" src={img('box',1200)} alt="Sapphire ring in a velvet box"/><h1>{S.headline.split('\n').map((l,i)=><span key={i} className={'line'+(i===1||i===2?' blue':'')}>{l}</span>)}</h1></div></section>
    <section data-r="s2" className="dark"><div className="f">{card('c1','p1','0 0',S.card1,S.card1sub)}{card('c2','p2','100% 0',S.card2,S.card2sub,{role:'button',tabIndex:0,onClick:()=>api.current.open(),onKeyDown:e=>e.key==='Enter'&&api.current.open()})}</div></section>
    <section data-r="s3" className="light"><div className="f"><div data-r="hand" className="hand"><img src={img('handBare',1360)} alt=""/><img data-r="ringed" src={img('hand',1360)} alt="Hand wearing a sapphire ring"/></div>
      <div className="text"><h2 className="copy">{S.title}</h2><p className="copy">{S.body}</p><a className="copy pill gold" href={S.button_url}>{S.button}</a>
      <address className="copy">{S.address}<br/>{S.phone}<br/><a href={'mailto:'+S.email}>{S.email}</a></address></div></div></section>
    <div className="top"><div className="f"><div data-r="ring" className="abs"><div data-r="intro" className="full"><div data-r="tilt" className="full">
      <div data-r="glow" className="glow"/><img data-r="refl" className="refl" src={img('ring',1600)} alt=""/><img className="full" src={img('ring',1600)} alt=""/></div></div></div>
      <img data-r="lip" className="abs lip" src={img('box',1200)} alt=""/><img data-r="ring2" className="abs" src={img('oval',1600)} alt=""/></div></div>
    <nav data-r="nav"><img className="in" src="/logo.png" alt="Priyantha Gems"/><div className="in">{[['Home','index'],['About Us','about-us'],['Products','products'],['Contact Us','contact-us']].map(([t,p])=><a key={p} href={site+p+'.html'}>{t}</a>)}</div></nav>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
