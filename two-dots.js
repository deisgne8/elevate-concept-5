(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const loop=root.hasAttribute('data-loop');
  if (!loop) {
    try {
      if (sessionStorage.getItem('elevate:intro')) return;
      sessionStorage.setItem('elevate:intro','seen');
    } catch {
      if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return;
    }
    if (reduced.matches || location.hash) return;
  }

  root.classList.add('loading-v');
  document.addEventListener('DOMContentLoaded',()=>{
    const stage=document.querySelector('.v-intro');
    const svg=stage.querySelector('svg');
    const events=loop?[]:['pointerdown','keydown','wheel','touchstart'];
    let frame,started;
    function finish(){
      cancelAnimationFrame(frame);
      window.removeEventListener('resize',measure);
      root.classList.remove('loading-v','landing');
      events.forEach(type=>window.removeEventListener(type,finish));
      reduced.removeEventListener('change',finish);
    }
    events.forEach(type=>window.addEventListener(type,finish,{passive:true}));
    reduced.addEventListener('change',finish);
    const seal=document.querySelector('.hero-seal');
    const group=document.createElementNS(svg.namespaceURI,'g');
    group.style.opacity=1;
    svg.append(group);
    group.innerHTML=`<g transform="scale(1 -1)"><path transform="translate(-10.950 -118.891)" d="M 9.26 11.2 L 8.67 0.0 L 6.57 0.11 L 7.06 9.46 L 0.0 9.83 L 0.1 11.69 L 9.26 11.2 Z"/><path transform="translate(-27.450 -116.110)" d="M 4.55 10.94 L 2.05 0.0 L 0.0 0.47 L 2.49 11.41 L 4.55 10.94 Z"/><path transform="translate(-53.060 -111.780)" d="M 11.64 12.43 L 12.15 0.0 L 9.97 0.94 L 9.75 8.39 C 9.74 8.66 9.73 8.96 9.73 9.28 C 9.73 9.61 9.72 9.93 9.72 10.25 C 9.71 10.56 9.71 10.83 9.71 11.06 L 9.59 11.11 C 9.43 10.97 9.24 10.79 9.02 10.57 C 8.8 10.36 8.57 10.14 8.32 9.92 C 8.08 9.7 7.85 9.5 7.64 9.32 L 2.05 4.35 L 0.0 5.23 L 9.37 13.41 L 11.64 12.43 Z"/><path transform="translate(-74.640 -99.250)" d="M 15.65 9.07 L 9.04 0.0 L 0.0 6.58 L 1.05 8.02 L 8.39 2.68 L 10.05 4.96 L 3.48 9.75 L 4.52 11.19 L 11.1 6.4 L 12.9 8.87 L 5.45 14.29 L 6.5 15.73 L 15.65 9.07 Z"/><path transform="translate(-102.920 -69.109)" d="M 15.5 6.1 L 6.08 -0.0 L 0.0 9.4 L 1.49 10.36 L 6.43 2.74 L 8.8 4.27 L 4.38 11.1 L 5.88 12.07 L 10.29 5.24 L 12.86 6.9 L 7.85 14.63 L 9.35 15.6 L 15.5 6.1 Z"/><path transform="translate(-110.440 -45.920)" d="M 11.24 3.98 L 0.75 -0.0 L 0.0 1.97 L 8.75 5.29 L 6.24 11.9 L 7.98 12.56 L 11.24 3.98 Z"/><path transform="translate(-118.360 -23.229)" d="M 12.77 1.69 L 1.68 -0.0 L 0.0 11.06 L 1.76 11.33 L 3.13 2.35 L 5.92 2.78 L 4.7 10.82 L 6.46 11.09 L 7.68 3.05 L 10.7 3.51 L 9.31 12.61 L 11.07 12.88 L 12.77 1.69 Z"/><path transform="translate(-119.020 1.939)" d="M 11.58 4.57 L 0.0 0.0 L 0.17 2.36 L 7.14 5.02 C 7.39 5.12 7.67 5.22 7.97 5.33 C 8.28 5.44 8.58 5.55 8.88 5.66 C 9.18 5.77 9.43 5.86 9.65 5.93 L 9.66 6.06 C 9.47 6.16 9.23 6.28 8.96 6.42 C 8.69 6.56 8.41 6.71 8.12 6.87 C 7.83 7.03 7.56 7.17 7.32 7.31 L 0.79 10.96 L 0.95 13.19 L 11.75 7.02 L 11.58 4.57 Z"/><path transform="translate(-113.990 24.940)" d="M 9.07 -0.0 L 0.0 8.7 L 0.7 11.0 L 13.09 13.13 L 12.41 10.91 L 9.75 10.46 L 7.75 3.94 L 9.7 2.07 L 9.07 -0.0 Z M 6.34 5.26 L 7.84 10.16 L 4.49 9.63 C 4.36 9.62 4.17 9.59 3.93 9.56 C 3.68 9.52 3.43 9.49 3.17 9.46 C 2.91 9.43 2.68 9.41 2.48 9.38 C 2.28 9.35 2.15 9.32 2.1 9.3 L 2.06 9.18 C 2.24 9.02 2.45 8.84 2.69 8.63 C 2.92 8.42 3.15 8.22 3.36 8.03 C 3.58 7.84 3.75 7.68 3.87 7.57 L 6.34 5.26 Z"/><path transform="translate(-106.240 52.431)" d="M 12.24 -0.0 L 4.11 4.64 L 1.62 0.27 L 0.0 1.19 L 6.03 11.76 L 7.65 10.84 L 5.15 6.47 L 13.28 1.83 L 12.24 -0.0 Z"/><path transform="translate(-91.570 68.410)" d="M 8.3 0.0 L 0.0 7.54 L 7.53 15.82 L 8.84 14.62 L 2.73 7.9 L 4.82 6.0 L 10.3 12.02 L 11.61 10.82 L 6.14 4.81 L 8.4 2.75 L 14.6 9.57 L 15.91 8.37 L 8.3 0.0 Z"/><path transform="translate(-72.330 85.150)" d="M 6.37 0.099 L 0.0 9.339 L 4.8 12.639 C 5.93 13.419 7.02 13.909 8.06 14.109 C 9.11 14.309 10.09 14.209 11.0 13.829 C 11.9 13.439 12.7 12.749 13.39 11.739 C 14.09 10.739 14.45 9.749 14.48 8.759 C 14.52 7.779 14.26 6.839 13.7 5.929 C 13.14 5.029 12.3 4.179 11.17 3.399 L 6.37 0.099 Z M 7.09 2.759 L 10.08 4.809 C 10.6 5.179 11.05 5.569 11.42 5.999 C 11.79 6.419 12.05 6.879 12.22 7.349 C 12.38 7.829 12.42 8.319 12.35 8.829 C 12.27 9.339 12.06 9.849 11.71 10.359 L 11.49 10.669 C 11.14 11.179 10.74 11.559 10.29 11.809 C 9.85 12.049 9.37 12.189 8.87 12.199 C 8.37 12.219 7.85 12.139 7.32 11.949 C 6.79 11.759 6.26 11.489 5.73 11.119 L 2.74 9.069 L 7.09 2.759 Z"/><path transform="translate(1.680 107.199)" d="M 0.0 0.49 L 0.59 11.69 L 2.7 11.58 L 2.2 2.23 L 9.26 1.86 L 9.16 0.0 L 0.0 0.49 Z"/><path transform="translate(22.890 104.689)" d="M 0.0 0.47 L 2.49 11.41 L 4.55 10.94 L 2.05 0.0 L 0.0 0.47 Z"/><path transform="translate(40.910 98.359)" d="M 0.51 0.97 L 0.0 13.41 L 2.17 12.47 L 2.4 5.02 C 2.41 4.75 2.42 4.45 2.42 4.13 C 2.42 3.8 2.43 3.48 2.43 3.16 C 2.44 2.84 2.44 2.57 2.44 2.35 L 2.56 2.3 C 2.72 2.44 2.91 2.62 3.13 2.84 C 3.35 3.05 3.58 3.27 3.83 3.49 C 4.07 3.71 4.3 3.91 4.51 4.09 L 10.09 9.06 L 12.15 8.18 L 2.78 0.0 L 0.51 0.97 Z"/><path transform="translate(58.990 83.520)" d="M 0.0 6.66 L 6.6 15.73 L 15.65 9.14 L 14.6 7.71 L 7.26 13.05 L 5.6 10.77 L 12.17 5.98 L 11.12 4.54 L 4.55 9.33 L 2.75 6.86 L 10.2 1.44 L 9.15 0.0 L 0.0 6.66 Z"/><path transform="translate(87.420 53.500)" d="M 0.0 9.51 L 9.42 15.6 L 15.5 6.21 L 14.0 5.24 L 9.07 12.86 L 6.7 11.33 L 11.12 4.5 L 9.62 3.53 L 5.2 10.36 L 2.64 8.7 L 7.64 0.97 L 6.15 -0.0 L 0.0 9.51 Z"/><path transform="translate(99.190 33.360)" d="M 0.0 8.58 L 10.49 12.56 L 11.24 10.59 L 2.49 7.27 L 5.0 0.66 L 3.26 -0.0 L 0.0 8.58 Z"/><path transform="translate(105.580 10.340)" d="M 0.0 11.19 L 11.09 12.88 L 12.77 1.82 L 11.01 1.55 L 9.65 10.53 L 6.86 10.1 L 8.08 2.06 L 6.32 1.8 L 5.1 9.84 L 2.08 9.38 L 3.46 0.27 L 1.7 -0.0 L 0.0 11.19 Z"/><path transform="translate(107.250 -15.131)" d="M 0.18 8.62 L 11.75 13.19 L 11.58 10.83 L 4.61 8.17 C 4.37 8.07 4.09 7.96 3.78 7.85 C 3.47 7.75 3.17 7.64 2.87 7.53 C 2.58 7.42 2.32 7.33 2.11 7.25 L 2.1 7.12 C 2.29 7.02 2.52 6.9 2.79 6.76 C 3.07 6.62 3.35 6.47 3.64 6.32 C 3.93 6.16 4.19 6.01 4.43 5.87 L 10.96 2.23 L 10.8 0.0 L 0.0 6.16 L 0.18 8.62 Z"/><path transform="translate(100.900 -38.070)" d="M 4.02 13.13 L 13.09 4.43 L 12.39 2.13 L 0.0 -0.0 L 0.68 2.21 L 3.34 2.66 L 5.34 9.19 L 3.38 11.05 L 4.02 13.13 Z M 6.75 7.87 L 5.25 2.97 L 8.6 3.5 C 8.73 3.51 8.92 3.54 9.16 3.57 C 9.41 3.6 9.66 3.64 9.92 3.66 C 10.18 3.69 10.41 3.72 10.61 3.75 C 10.81 3.78 10.94 3.8 10.99 3.82 L 11.03 3.95 C 10.85 4.11 10.64 4.29 10.4 4.5 C 10.17 4.71 9.94 4.91 9.73 5.1 C 9.51 5.29 9.34 5.44 9.22 5.56 L 6.75 7.87 Z"/><path transform="translate(92.950 -64.189)" d="M 1.04 11.76 L 9.17 7.12 L 11.66 11.49 L 13.28 10.57 L 7.25 -0.0 L 5.63 0.92 L 8.13 5.29 L 0.0 9.93 L 1.04 11.76 Z"/><path transform="translate(75.650 -84.221)" d="M 7.61 15.82 L 15.91 8.27 L 8.39 0.0 L 7.07 1.19 L 13.18 7.91 L 11.09 9.81 L 5.62 3.79 L 4.3 4.99 L 9.77 11.01 L 7.51 13.06 L 1.32 6.25 L 0.0 7.45 L 7.61 15.82 Z"/><path transform="translate(57.840 -99.460)" d="M 8.122 14.21 L 14.492 4.97 L 9.692 1.66 C 8.562 0.89 7.472 0.4 6.422 0.2 C 5.382 -0.0 4.402 0.09 3.492 0.48 C 2.582 0.87 1.782 1.56 1.092 2.57 C 0.402 3.57 0.042 4.56 0.002 5.54 C -0.028 6.52 0.232 7.47 0.792 8.37 C 1.352 9.28 2.192 10.12 3.322 10.9 L 8.122 14.21 Z M 7.402 11.55 L 4.412 9.49 C 3.882 9.13 3.432 8.73 3.072 8.31 C 2.702 7.88 2.432 7.43 2.272 6.96 C 2.112 6.48 2.072 5.99 2.142 5.48 C 2.212 4.97 2.432 4.46 2.782 3.95 L 2.992 3.64 C 3.342 3.13 3.742 2.75 4.192 2.5 C 4.642 2.25 5.112 2.12 5.622 2.1 C 6.122 2.08 6.632 2.17 7.172 2.36 C 7.702 2.54 8.232 2.82 8.762 3.19 L 11.742 5.24 L 7.402 11.55 Z"/></g><circle/><circle/>`;
    const letters=group.querySelectorAll('path');
    const dots=group.querySelectorAll('circle');
    const logo=document.createElementNS(svg.namespaceURI,'path');
    logo.setAttribute('d','M-34.84 -40.981H-18.72L5.86 16.929 30.08 -40.981H34.84L.43 40.989Z');
    const clip=document.createElementNS(svg.namespaceURI,'clipPath');
    clip.id='v-rise';
    const windowRect=document.createElementNS(svg.namespaceURI,'rect');
    windowRect.setAttribute('x',-36);
    windowRect.setAttribute('width',72);
    clip.append(windowRect);
    logo.setAttribute('clip-path','url(#v-rise)');
    svg.append(clip,logo);
    // Measure only on layout changes, before animation writes.
    let dx,dy,scale;
    function measure(){
      const box=seal?.getBoundingClientRect();
      const size=box?.width??Math.min(innerWidth*.17,120);
      dx=box?box.left+size/2-innerWidth/2:innerWidth*.45-size/2;
      dy=box?box.top+size/2-innerHeight/2:innerHeight*.41-size/2;
      scale=size/parseFloat(getComputedStyle(svg).width);
    }
    measure();
    window.addEventListener('resize',measure);
    let previous=Infinity;
    // Cubic Bézier timing with evenly spaced control points on the x axis.
    const accelerate=t=>3*(1-t)**2*t*.48+3*(1-t)*t*t*.81+t**3;
    const ending=Array.from({length:5},(_,i)=>4180+440*accelerate(i/4));
    function tick(now){
      started??=now;
      const ms=reduced.matches?5100:loop?(now-started)%9250:now-started;
      const ease=(start,duration)=>{
        const t=Math.min(1,Math.max(0,(ms-start)/duration));
        return t*t*t*(10+t*(6*t-15));
      };
      // Front-load the spin while the pair is close to the centre.
      // Slow continuously into the orbit as the radius increases.
      const spread=ease(250,2490);
      const travel=ease(6580,1730);
      // Slow while centred. From 5.8s onward the ring turns at 10°/s,
      // including the 780ms before the seal starts its descent.
      const seconds=(ms-2740)/1000;
      const duration=3.06;
      const t=Math.max(0,Math.min(1,seconds/duration));
      const brake=t**4*(2.5-3*t+t*t);
      const angle=-60+88*Math.min(seconds,duration)
        -78*duration*brake+10*Math.max(0,seconds-duration);
      group.setAttribute('transform','rotate('+angle+')');
      if(ms<=2740||previous<=2740){
        const remaining=1-Math.min(1,Math.max(0,(ms-250)/2490));
        const turn=-4*Math.PI*remaining**4;
        const x=29.8*Math.cos(turn)-109.25*Math.sin(turn);
        const y=29.8*Math.sin(turn)+109.25*Math.cos(turn);
        const radius=ease(0,365)*(5.6-3.36*spread);
        dots.forEach((dot,i)=>{
          dot.setAttribute('cx',(i?1:-1)*spread*x);
          dot.setAttribute('cy',(i?1:-1)*spread*y);
          dot.setAttribute('r',radius);
        });
      }
      if(ms<=5100||previous<=5100){
        // Each half of the ring contains LIVE followed by ELEVATED.
        letters.forEach((letter,i)=>{
          const index=i%12;
          if(index>=7){
            const t=Math.max(0,Math.min(1,(ms-ending[index-7])/110));
            letter.style.opacity=1-(1-t)**3;
            return;
          }
          const onset=2740+index*180+(index>=4?180:0);
          letter.style.opacity=ease(onset,150);
        });
      }
      const reveal=ease(2920,1430);
      // Anchor the lower tip while revealing the strokes upwards.
      const growth=.38+.62*reveal;
      const height=84*ease(2920,1220);
      windowRect.setAttribute('y',41.5-height);
      windowRect.setAttribute('height',height);
      logo.setAttribute('transform','translate(.43 40.989) scale('+growth+') translate(-.43 -40.989)');
      previous=ms;
      svg.style.transform='translate3d('+dx*travel+'px,'+dy*travel+'px,0) scale('+Math.pow(scale,travel)+')';
      // Cut on the first legible lettering, independent of the orbit clock.
      const showFilm=ms>=3160 && (!loop || ms<9180);
      stage.style.setProperty('--veil',showFilm?'0':'1');
      if(loop)svg.style.opacity=1-ease(8640,480);
      else{
        if(ms>=6840)root.classList.add('landing');

        if(ms>=8310){
          seal.style.setProperty('--phase',(-angle/10)+'s');
          return finish();
        }
      }
      if(!reduced.matches)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  },{once:true});
})();
