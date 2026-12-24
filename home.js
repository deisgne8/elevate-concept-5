const find=s=>document.querySelector(s),list=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
list('.gallery').forEach(section=>{
 const images=[...section.querySelectorAll('.photos img')]
 let i=0
 
 const previews=document.createElement('div')
 previews.className='previews'
 const tabs=images.map((image,n)=>{
  const btn=document.createElement('button')
  btn.setAttribute('aria-label',image.alt)
  btn.setAttribute('aria-pressed',n===0)
  btn.append(image.cloneNode())
  btn.onclick=()=>show(n-i)
  previews.append(btn)
  return btn
 })
 section.append(previews)
 function show(direction){
  i=(i+direction+images.length)%images.length
  images.forEach((el,n)=>el.classList.toggle('active',n===i))
  tabs.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i))
  section.querySelector('output').textContent='0'+(i+1)
  section.style.setProperty('--pos',i*100+'%')
 }
 section.querySelectorAll('.pager button').forEach((btn,j)=>btn.onclick=()=>show(j?1:-1))
 let x=0,y=0
 section.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 section.addEventListener('touchend',e=>{
  const dx=x-e.changedTouches[0].clientX
  if(Math.abs(dx)>Math.max(50,Math.abs(y-e.changedTouches[0].clientY)))show(Math.sign(dx))
 })
})
find('#menu').onclick=()=>find('#directory').showModal()
list('#directory nav a').forEach((link,i)=>{
 const preview=()=>{find('#directory img').src='assets/'+['walk.jpg','building.webp','flow.jpg','founder.jpg','terrace.jpg','light.webp'][i]}
 link.onmouseenter=link.onfocus=preview
})
list('dialog a,.close').forEach(a=>a.onclick=()=>a.closest('dialog').close())
find('#profile').onclick=()=>find('#bio').showModal()


list('.enquire').forEach(btn=>btn.onclick=()=>{
 find('select').selectedIndex=btn.closest('#development')?1:btn.textContent.startsWith('Buyer')?2:btn.textContent.startsWith('Broker')?3:0
 find('#callback').showModal()
})
list('form').forEach(form=>form.onsubmit=e=>{e.preventDefault();form.querySelector('output').textContent='Preview only. No details were sent.'})
document.body.classList.add('ready')


find('#views').onclick=()=>find('#views-dialog').showModal()
const feature=find('#development'),letters=list('svg.signature path'),picture=find('.feature-photo img'),details=list('.feature-copy>*')
const film=find('.development-film')
if(film){
 let visible=false
 function syncFilm(){
  if(!visible || document.hidden || reduced.matches) film.pause()
  else film.play().catch(()=>film.classList.remove('playing'))
 }
 film.addEventListener('playing',()=>film.classList.add('playing'))
 film.addEventListener('error',()=>film.classList.remove('playing'))
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  syncFilm()
 }).observe(film)
 document.addEventListener('visibilitychange',syncFilm)
 reduced.addEventListener('change',syncFilm)
}
function ease15(v){
 const x=Math.max(0,Math.min(1,v));
 return x*x*(3-2*x);
}
function progress15(el){
 const r=el.getBoundingClientRect();
 return reduced.matches?1:-r.top/Math.max(1,r.height-el.firstElementChild.offsetHeight);
}

// One reversible clock. The interval between arrival and expansion is a still frame.
const slideMs=580, revealMs=410, holdMs=320, expandMs=1080
const still=slideMs+revealMs, expandAt=still+holdMs, expanded=expandAt+expandMs, filmHoldMs=440, copyMs=560
let clock=0,lastFrame=0
let lastClock
function refresh15(){
 if(lastClock===clock&&!reduced.matches)return
 lastClock=reduced.matches?undefined:clock
 const arrival=reduced.matches?1:ease15((clock-slideMs)/revealMs)
 feature.style.setProperty('--arrival',arrival)
 const f=reduced.matches?1:Math.max(0,(clock-expandAt)/expandMs)
 const copyProgress=reduced.matches?1:(clock-expanded-filmHoldMs)/copyMs
 const vars=feature.style;
 vars.setProperty('--drop',ease15((f-.03)/.35));
 vars.setProperty('--fade',ease15((f-.04)/.32));
 const opening=ease15((f-.22)/.53)
 vars.setProperty('--open',opening)
 // Pan the oversized film from its upper edge to its lower edge.
 if(film){
  const pan=reduced.matches?0:ease15((clock-expanded)/(filmHoldMs+copyMs))
  const extra=reduced.matches?0:.45*opening
  film.style.height=(100*(1+extra))+'%'
  film.style.translate='0 '+(-100*extra*pan/(1+extra))+'%'
  film.style.objectPosition='50% '+(50*(1-opening)+100*pan)+'%'
 }
 vars.setProperty('--show',ease15(copyProgress/.65));
 vars.setProperty('--copy-rise',ease15(copyProgress));
 feature.classList.toggle('ready',copyProgress>0);
 const t=f
   letters.forEach((letter,i)=>{
     const n=ease15((t-.045-i*.018)/.185);
     letter.style.opacity=1-n;
     letter.style.transform='translateY('+(-n*110)+'px)';
   });
   picture.style.scale=1+.08*(1-ease15((t-.14)/.7));
   if(film)film.style.scale=picture.style.scale
   details.forEach((el,i)=>{
     const n=ease15((copyProgress-i*.045)/.90);
     el.style.opacity=n;
     el.style.translate='0 '+(12*(1-n))+'px';
   });
}
reduced.addEventListener('change',queueDraw)
const scenes=list('#contact')
// Scroll progress uses untransformed layout coordinates, including the footer's final rows.
const entries=list('.reveal:not(.panels)>*,.pillar-card,#partners>small,#partners>h2,.panels figure,.footer-directory>*,.footer-legal')
const heroCopy=find('.heroCopy')
const positions=new Map()
function measureEntries(){
 for(const el of entries){
  let y=0
  for(let node=el;node;node=node.offsetParent)y+=node.offsetTop
  positions.set(el,y)
 }
}
function revealSections(){
 const bottom=scrollY+innerHeight
 const height=document.documentElement.scrollHeight
 const heroVisible=reduced.matches?1:1-ease15(scrollY/(innerHeight*.68))
 heroCopy.style.setProperty('--hero-visible',heroVisible)
 entries.forEach(el=>{
  const y=positions.get(el)
  const stagger=el.parentElement.matches('.panels,.footer-directory')&&innerWidth>760?
    Array.prototype.indexOf.call(el.parentElement.children,el)*.035:0
  const distance=Math.min(innerHeight*.34,Math.max(1,height-y))
  const delay=Math.min(innerHeight*stagger,Math.max(0,height-y-distance))
  const progress=Math.max(0,Math.min(1,(bottom-y-delay)/distance))
  const value=reduced.matches?1:1-(1-progress)**3
  if(el._entryValue!==value){
   el.style.setProperty('--appear',value)
   el._entryValue=value
  }
 })
}
entries.forEach(el=>el.classList.add('scroll-entry'))
measureEntries()
new ResizeObserver(()=>{measureEntries();queueDraw()}).observe(document.body)
addEventListener('resize',measureEntries)
document.fonts.ready.then(()=>{measureEntries();queueDraw()})
const masthead=find('header')
const banner=find('.hero')
let pivot=0
function updateNavigation(){
 const y=Math.max(0,scrollY)
 if(y===0 || y<pivot-5){
  masthead.classList.remove('away')
  pivot=y
 }else if(y>pivot+3){
  masthead.classList.add('away')
  pivot=y
 }
 masthead.classList.toggle('glass',y>72 && !masthead.classList.contains('away'))
 const fraction=Math.min(1,y/(banner.offsetHeight*.62))
 banner.style.setProperty('--banner-scale',reduced.matches?1:1-.055*fraction*fraction*(3-2*fraction))
}
let pending=false
const founderScene=find('.founder-scene')
function drawFounder(){
 if(!founderScene)return
 const box=founderScene.parentElement.getBoundingClientRect()
 const h=innerHeight
 if(box.bottom<0 || box.top>h)return
 const y=-box.top/h
 const phase=(start,end)=>ease15((y-start)/(end-start))
 const sweepIn=phase(-.55,.22)
 const sweepOut=phase(.28,.88)
 const set=(name,value)=>founderScene.style.setProperty(name,value.toFixed(4))
 set('--light',phase(-.62,.08)*(1-phase(.68,.93)))
 set('--intro',phase(-.62,-.14)*(1-phase(.39,.78)))
 set('--note',phase(-.45,0)*(1-phase(.63,.98)))
 // Move the light from the cheek to the far lapel, then out of frame.
 set('--sweep',-.23*(1-sweepIn)+.34*sweepOut)
}
function draw(){
 pending=false
 drawStory()
 revealSections()
 drawFounder()
 refresh15()
 updateNavigation()
 if(reduced.matches)return
 for(const scene of scenes){
  const box=scene.getBoundingClientRect()
  if(box.bottom<0||box.top>innerHeight)continue
  const progress=(innerHeight-box.top)/(innerHeight+box.height)
  const enter=Math.min(1,Math.max(0,(innerHeight-box.top)/Math.min(innerHeight*.81,box.height)))
  scene.style.setProperty('--drift',((progress-.5)*10).toFixed(2)+'%')
  scene.style.setProperty('--edge',(1-enter)**2)
 }
}
function queueDraw(){
 if(!pending){pending=true;requestAnimationFrame(draw)}
}
addEventListener('scroll',queueDraw,{passive:true})
addEventListener('resize',queueDraw)
addEventListener('load',queueDraw)

const fan=find('.reading-frame, .story-fan')
const single=fan.matches('.reading-frame')
const photos=list('.story-fan img')
const copy=list('#story small,#story h2,.story-copy p,.story-copy .flow-cta')

const centre=single?fan.firstElementChild:photos[2],destination=find('.interlude .read')
const story=find('#story'),stage=find('.feature-stage')

let previousOffset=0,previousStoryOffset=0
function drawStory(){
 const box=fan.getBoundingClientRect()
 const top=story.getBoundingClientRect().top-previousStoryOffset
 const positions=copy.map(el=>el.offsetTop)
 const end=stage.getBoundingClientRect()
 const stageTop=end.top-previousOffset
 const fanTop=box.top-previousStoryOffset
 const dest=destination.getBoundingClientRect()
 const now=performance.now()
 const open=reduced.matches||fanTop+box.height*.26<=innerHeight

 fan.classList.toggle('open',open)
 const elapsed=Math.min(40,now-lastFrame)
 lastFrame=now
 const progress=progress15(feature)
 const span=single?innerHeight*.72:Math.max(1,innerHeight-72)
 const distance=Math.max(0,Math.min(1,1-stageTop/span))
 const target=progress<=0?distance*slideMs:
   progress<.095?slideMs+progress/.095*revealMs:
   progress<.17?still+(progress-.095)/.075*holdMs:
   progress<.49?expandAt+(progress-.17)/.32*expandMs:
   progress<.68?expanded+(progress-.49)/.19*filmHoldMs:
   expanded+filmHoldMs+Math.min(1,(progress-.68)/.22)*copyMs
 if(reduced.matches||stageTop+end.height<=0||!open)clock=target
 else{
   const delta=target-clock
   clock=Math.abs(delta)<.5?target:clock+delta*(1-Math.exp(-elapsed/84))
 }
 if(clock!==target)queueDraw()
 const t=reduced.matches?0:ease15(clock/slideMs)
 // During a fast return keep the stage in view until its reveal has reversed.
 const shift=Math.max(span,stageTop)*(1-Math.min(clock/slideMs,1))-stageTop
 const offset=reduced.matches||!open||progress>1||clock===0&&target===0?0:shift
 const storyOffset=offset>0 ? offset+Math.max(0,-feature.getBoundingClientRect().top) : offset
 story.style.translate=storyOffset?'0 '+storyOffset+'px':''
 story.style.zIndex=storyOffset?'2':''
 previousStoryOffset=storyOffset
 stage.style.transform=offset?'translateY('+offset+'px)':''
 const landingTop=dest.top-previousOffset+offset
 previousOffset=offset
 copy.forEach((el,i)=>{
  const n=reduced.matches?1:ease15((innerHeight*.96-top-storyOffset-positions[i])/(innerHeight*.26))
  el.style.opacity=n
  el.style.translate='0 '+(1-n)*24+'px'
  el.style.visibility=n?'visible':'hidden'
 })
 const flying=t>0&&t<1
 fan.classList.toggle('flying',flying)
 destination.style.visibility=!reduced.matches&&t<1?'hidden':''
 centre.style.visibility=t===1?'hidden':''
 if(!flying){
  centre.style.cssText=t===1?'visibility:hidden':''
  return t===1
 }
 const mix=(a,b)=>a+(b-a)*t
 centre.style.left=mix(single?0:box.width*.37,dest.left-box.left)+'px'
 centre.style.top=mix(single?0:box.height*.05,landingTop-fanTop-storyOffset)+'px'
 centre.style.width=mix(single?box.width:box.width*.26,dest.width)+'px'
 centre.style.height=mix(single?box.height:box.height*.86,dest.height)+'px'
 if(!single)centre.style.transform='rotate('+3*(1-t)+'deg)'
 return false
}
draw()





// Bend the photograph itself with scroll velocity. Keep the caption stationary.
const prints=list('.pillar-print,.portrait-print')
const inView=new Set()
let velocity=0,bend=0,previousY=scrollY,previousTime=0,paintId=0
function resetPrint(el){
 if(!el.classList.contains('bending'))return
 el.classList.remove('bending')
 if(el.matches('.pillar-print'))el.nextElementSibling.style.translate=''
 el.querySelector('canvas').width=0
}
const printObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)inView.add(entry.target)
  else{inView.delete(entry.target);resetPrint(entry.target)}
 }
},{rootMargin:'10% 0px'})
prints.forEach(el=>printObserver.observe(el))
function paintBend(now){
 paintId=0
 const dt=Math.max(8,Math.min(50,now-previousTime))
 const speed=(scrollY-previousY)/dt
 previousTime=now
 previousY=scrollY
 velocity+=(Math.max(-6,Math.min(6,speed))-velocity)*(1-Math.exp(-dt/72))
 const target=.033*Math.tanh(velocity/2.6)
 bend+=(target-bend)*(1-Math.exp(-dt/(speed?88:145)))
 if(reduced.matches||!inView.size||(!speed&&Math.abs(velocity)<.015&&Math.abs(bend)<.0003)){
  velocity=bend=0
  inView.forEach(resetPrint)
  return
 }
 for(const el of inView){
  const img=el.firstElementChild,canvas=el.lastElementChild
  if(!img.naturalWidth)continue
  const w=Math.min(1200,Math.round(el.clientWidth*Math.max(1,devicePixelRatio)))
  if(!w)continue
  const h=w*el.clientHeight/el.clientWidth
  const curve=el.matches(".portrait-print")?bend*.65:bend
  if(canvas.width!==w||canvas.height!==Math.round(h*1.14)){
   canvas.width=w
   canvas.height=Math.round(h*1.14)
  }
  const ctx=canvas.getContext('2d')
  if(!ctx)continue
  const ratio=Math.max(w/img.naturalWidth,h/img.naturalHeight)
  const sx=(img.naturalWidth-w/ratio)/2,sy=(img.naturalHeight-h/ratio)/2
  ctx.clearRect(0,0,w,canvas.height)
  const step=Math.max(1,Math.ceil(w/200))
  for(let x=0;x<w;x+=step){
   const u=(x+step/2)/w
   const y=h*(.07+4*curve*u*(1-u))
   ctx.drawImage(img,sx+x/ratio,sy,step/ratio,h/ratio,x,y,step,h)
  }
  if(el.matches('.pillar-print'))el.nextElementSibling.style.translate='0 '+Math.max(0,bend)*el.clientHeight+'px'
  el.classList.add('bending')
 }
 paintId=requestAnimationFrame(paintBend)
}
addEventListener('scroll',()=>{
 if(!paintId&&!reduced.matches)paintId=requestAnimationFrame(paintBend)
},{passive:true})

// Ease wheel movement in document coordinates so sticky scenes and anchors
// continue to use the browser's scroll position. Touch retains native inertia.
function installWheelMotion(){
 let target=0,position=0,frame=0,previous=0
 const stop=()=>{cancelAnimationFrame(frame);frame=0}
 function advance(now){
  const dt=Math.min(64,Math.max(1,now-previous))
  previous=now
  position+=(target-position)*(1-Math.exp(-dt/128))
  const finished=Math.abs(target-position)<.55
  window.scrollTo({top:finished?target:position,behavior:'instant'})
  frame=finished?0:requestAnimationFrame(advance)
 }
 addEventListener('wheel',event=>{
  if(reduced.matches||!event.cancelable||event.defaultPrevented||event.ctrlKey||
     event.metaKey||event.shiftKey||Math.abs(event.deltaX)>=Math.abs(event.deltaY)||
     document.querySelector('dialog[open]')||event.target.closest('select,textarea,[contenteditable]')){
   stop()
   return
  }
  const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1)
  const max=document.documentElement.scrollHeight-innerHeight
  if(!frame||Math.sign(delta)!==Math.sign(target-position))target=position=scrollY
  target=Math.max(0,Math.min(max,target+delta))
  event.preventDefault()
  if(!frame){
   previous=performance.now()-8
   frame=requestAnimationFrame(advance)
  }
 },{passive:false})
 for(const type of ['pointerdown','touchstart','keydown','hashchange','resize','blur']){
  addEventListener(type,stop,{passive:true,capture:true})
 }
 reduced.addEventListener('change',stop)
}
installWheelMotion()

// The entire facade is a target, including the corner control.
const facades=list('.facade')
function revealPartner(active){
 facades.forEach(card=>card.setAttribute('aria-expanded',String(card===active)))
}
facades.forEach(card=>{
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')revealPartner(card)})
 card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')revealPartner(null)})
 card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))revealPartner(card)})
 card.addEventListener('blur',()=>{if(card.getAttribute('aria-expanded')==='true')revealPartner(null)})
 card.addEventListener('click',()=>revealPartner(card.getAttribute('aria-expanded')==='true'?null:card))
 card.addEventListener('keydown',e=>{if(e.key==='Escape')revealPartner(null)})
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.facade'))revealPartner(null)})

const principles=list('.living-list article')
if(principles.length){
 const images=list('.living-image img')
 const showcase=find('.living')
 const mobile=matchMedia('(max-width:760px)')
 const layers=images.map(image=>{
  const layer=document.createElement('div')
  image.replaceWith(layer)
  layer.append(image)
  return layer
 })
 const ease='cubic-bezier(.65,0,.35,1)'
 let current=0,level=1,visible=false,progress
 function syncTimer(){
  if(!progress)return
  if(visible&&!document.hidden)progress.play()
  else progress.pause()
 }
 function selectPillar(index,reset=false){
  if(index===current&&!reset)return
  const old=current
  const direction=index>old||(old===principles.length-1&&index===0)?1:-1
  current=index
  progress?.cancel()
  progress=null
  const stacked=mobile.matches
  const motion=!stacked&&!reduced.matches
  principles.forEach((item,i)=>{
   const active=i===index
   const heading=item.querySelector('h3 button')
   heading.disabled=stacked
   heading.setAttribute('aria-expanded',stacked||active)
   item.querySelector('.living-detail').inert=!stacked&&!active
   images[i].classList.toggle('shown',active)
   if(reset)layers[i].style.zIndex=active?1:0
  })
  layers[index].style.zIndex=++level
  if(!motion)return
  if(!reset){
   const wipe=direction>0?'inset(100% 0 0 0)':'inset(0 0 100% 0)'
   layers[index].getAnimations().forEach(a=>a.cancel())
   layers[index].animate([{clipPath:wipe},{clipPath:'inset(0)'}],{duration:1000,easing:ease})
   for(const [i,start,end,duration] of [[index,5,0,1100],[old,0,-10,1000]]){
    const img=images[i]
    img.getAnimations().forEach(a=>a.cancel())
    img.animate([start,end].map(v=>({transform:'translateY('+v*direction+'%) scale(1.22)'})),{duration,easing:'ease-in-out'})
   }
  }
  progress=principles[index].querySelector('.living-progress').animate(
   [{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:10000,fill:'both'})
  progress.onfinish=()=>selectPillar((index+1)%principles.length)
  syncTimer()
 }
 principles.forEach((item,i)=>{
  const heading=item.querySelector('h3 button')
  item.insertAdjacentHTML('afterbegin','<span class="living-progress" aria-hidden="true"></span>')
  const photo=images[i].cloneNode()
  photo.className='living-mobile-photo'
  item.append(photo)
  heading.onclick=()=>selectPillar(i)
 })
 document.addEventListener('visibilitychange',syncTimer)
 for(const query of [mobile,reduced])query.addEventListener('change',()=>selectPillar(current,true))
 selectPillar(0,true)
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting && entry.intersectionRatio>=.85
  if(visible&&!showcase.classList.contains('entered')){
   showcase.classList.add('entered')
   if(!mobile.matches&&!reduced.matches)principles.forEach((el,i)=>{
    el.querySelector('h3 button').animate([{translate:'0 105%'},{translate:'0 0'}],{duration:500,delay:200+60*i,easing:ease,fill:'backwards'})
   })
  }
  syncTimer()
 },{threshold:[0,.85]}).observe(showcase)
}
