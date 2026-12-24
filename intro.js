(() => {
  const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const resetTop = () => { if (isReload) window.scrollTo({top:0,left:0,behavior:'instant'}); };
  if (isReload && location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  addEventListener('pageshow', resetTop, {once:true});
  document.addEventListener('DOMContentLoaded', resetTop, {once:true});
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const loop=root.hasAttribute('data-loop');
  if (reduced.matches && !loop) return;

  if(location.hash && !isReload) return;

  root.classList.add('loading-v');
  document.addEventListener('DOMContentLoaded',()=>{
    const stage=document.querySelector('.v-intro');
    const svg=stage.querySelector('svg');
    const events=loop?[]:['pointerdown','keydown','wheel','touchstart'];
    let frame,started;
    function finish(){
      cancelAnimationFrame(frame);
      root.classList.remove('loading-v','landing');
      events.forEach(type=>window.removeEventListener(type,finish));
      reduced.removeEventListener('change',finish);
    }
    events.forEach(type=>window.addEventListener(type,finish,{passive:true}));
    reduced.addEventListener('change',finish);
    const seal=document.querySelector('.hero-seal');
    // Two arcs unfold from the sides and uncover the actual seal artwork.
    const mask=document.createElementNS(svg.namespaceURI,'mask');
    mask.id='word-arcs';
    mask.setAttribute('maskUnits','userSpaceOnUse');
    for(const axis of ['x','y'])mask.setAttribute(axis,-122);
    for(const dimension of ['width','height'])mask.setAttribute(dimension,244);
    const arcs=[-1,1].map(side=>{
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d',`M ${side*113} 0 a113 113 0 0 1 ${-226*side} 0`);
      path.setAttribute('fill','none');
      path.setAttribute('stroke','white');
      path.setAttribute('stroke-width','20');
      path.setAttribute('pathLength','1');
      path.setAttribute('stroke-dasharray','1 1');
      mask.append(path);
      return path;
    });
    const ring=document.createElementNS(svg.namespaceURI,'image');
    ring.setAttribute('href','assets/elevated-ring.svg');
    ring.setAttribute('mask','url(#word-arcs)');
    for(const axis of ['x','y'])ring.setAttribute(axis,-122);
    for(const dimension of ['width','height'])ring.setAttribute(dimension,244);
    svg.append(mask,ring);
    const dots=[];
    const mix=(a,b,t)=>a+(b-a)*t;
    // Each rotating dot shapes one section of the V.
    const point=(side,t,outer)=>{
      const edge=outer?(side<0?-34.84:34.84):(side<0?-18.72:30.08);
      return [mix(outer ? .43:5.86,edge,t),mix(outer?40.989:16.929,-40.981,t)];
    };
    for(const i of [-6,0,6]){
      const dot=document.createElementNS(svg.namespaceURI,'path');
      svg.append(dot);
      const lo=.32,hi=i===0?lo:1;
      const corners=i===0?
        [point(-1,hi,true),point(-1,hi,false),point(0,0,false),point(1,hi,false),point(1,hi,true),point(0,0,true)]:
        [point(i,lo,true),point(i,hi,true),point(i,hi,false),point(i,lo,false)];
      const outline=[];
      const centre=axis=>corners.reduce((sum,pt)=>sum+pt[axis],0)/corners.length;
      const start=Math.atan2(corners[0][1]-centre(1),corners[0][0]-centre(0));
      for(let n=0;n<48;n++){
        const index=n*corners.length/48,k=Math.floor(index);
        const a=corners[k],b=corners[(k+1)%corners.length];
        const angle=start+(i>0?-1:1)*n*Math.PI/24;
        outline.push([4.7*Math.cos(angle),4.7*Math.sin(angle),mix(a[0],b[0],index-k),mix(a[1],b[1],index-k)]);
      }
      dots.push({dot,outline,x:i*8,y:52-Math.abs(i)*17});
    }
    const solid=document.createElementNS(svg.namespaceURI,'path');
    solid.setAttribute('d','M-34.84 -40.981H-18.72L5.86 16.929 30.08 -40.981H34.84L.43 40.989Z');
    svg.append(solid);
    // Solve a timing curve in screen time, independent of refresh rate.
    function timing(t,x1,y1,x2,y2){
      if(t<=0)return 0;
      if(t>=1)return 1;
      const curve=(u,a,b)=>3*u*(1-u)*((1-u)*a+u*b)+u*u*u;
      let lo=0,hi=1;
      for(let i=0;i<16;i++){
        const mid=(lo+hi)/2;
        if(curve(mid,x1,x2)<t)lo=mid;
        else hi=mid;
      }
      return curve((lo+hi)/2,y1,y2);
    }

    function tick(now){
      started??=now;
      const elapsed=now-started;
      const ms=reduced.matches?3020:(loop?elapsed%4880:elapsed);
      const ease=(start,length)=>{
        const t=Math.min(1,Math.max(0,(ms-start)/length));
        return t*t*(3-2*t);
      };
      svg.style.opacity=ease(0,120)*(1-ease(4330,300));
      // Rapid spin in a tight triangle, then a separate spring release.
      const spin=timing((ms-170)/1580,.20,0,.06,1);
      const angle=(spin-1)*4*Math.PI;
      const c=Math.cos(angle),s=Math.sin(angle);
      const split=timing((ms-230)/880,.38,0,.14,1);
      const stretch=timing((ms-1570)/940,.83,0,.12,1);

      const wrap=ease(1710,1120);
      for(const arc of arcs)arc.setAttribute('stroke-dashoffset',1-wrap);
      const ringScale=.46+.54*wrap;
      ring.setAttribute('transform','scale('+ringScale+')');
      ring.style.opacity=ease(1710,390);
      const recoil=ease(2490,180)-ease(2670,160);
      const radius=.26*split+.74*stretch-.045*recoil;
      const align=ease(1570,940);
      const morph=ease(1570,1100);
      const travel=ease(3280,940);
      solid.style.display=morph===1?'':'none';
      for(const {dot,x,y,outline} of dots){
        dot.style.display=morph===1?'none':'';
        if(morph===1)continue;
        const dx=mix(Math.sign(x)*45.033,x,align);
        const dy=mix(x===0?52:-26,y,align);
        const cx=radius*(dx*c-dy*s);
        const cy=radius*(dx*s+dy*c);
        dot.setAttribute('d','M'+outline.map(([dx,dy,u,v])=>
          mix(cx+dx,u,morph)+' '+mix(cy+dy,v,morph)).join('L')+'Z');
      }
      const box=seal?.getBoundingClientRect();
      const size=box?.width??Math.min(innerWidth*.13,120);
      const dx=box?box.left+size/2-innerWidth/2:innerWidth*.45-size/2;
      const dy=box?box.top+size/2-innerHeight/2:innerHeight*.41-size/2;
      svg.style.transform='translate3d('+dx*travel+'px,'+dy*travel+'px,0) scale('+mix(1,size/svg.clientWidth,travel)+')';
      if(!loop){
        if(ms>=3420)root.classList.add('landing');
        stage.style.setProperty('--veil',1-ease(3280,770));
        seal.style.setProperty('--ring',0);
        if(ms>=4220)return finish();
      }
      if(!reduced.matches)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  },{once:true});
})();
