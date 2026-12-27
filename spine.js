/* The ribbon of papers above "Latest papers". Reads the publication cards from research.html and
   hangs one sheet per paper along a curve, newest on the left.
   It drops in when first seen, sways, and parts around the cursor.
   Nothing to update here when a paper is added; it follows research.html. */
FX.papers=(async()=>{
  const r=await fetch('research.html');
  if(!r.ok)throw new Error(r.status);
  const doc=new DOMParser().parseFromString(await r.text(),'text/html');
  const clean=s=>(s||'').replace(/\s+/g,' ').trim();
  return [...doc.querySelectorAll('.pub-card')].map(c=>({
    j:c.dataset.journal,
    themes:(c.dataset.themes||'').split(/\s+/),
    title:clean(c.querySelector('.pub-title')?.textContent),
    journal:clean(c.querySelector('.journal-badge')?.textContent),
    date:clean(c.querySelector('.pub-date')?.textContent),
    href:c.querySelector('a.pub-doi')?.href||'research.html'
  }));
})();
(async()=>{
  const box=document.getElementById('spine'),cap=document.getElementById('cap');
  const papers=await FX.papers.catch(()=>[]),n=papers.length;
  if(!n){box.parentElement.hidden=true;cap.hidden=true;return}
  FX.count=k=>[papers.filter(p=>p.themes.includes(k)).length,n];

  const curve=t=>Math.sin(t*Math.PI*2.55+.35);
  const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
  const els=papers.map((p,i)=>{
    const a=document.createElement('a');
    a.className='sheet '+p.j;a.href=p.href;a.draggable=false;
    if(p.href.includes('doi')){a.target='_blank';a.rel='noopener'}
    a.setAttribute('aria-label',p.title+', '+p.journal);
    a.tabIndex=i?-1:0;
    box.append(a);
    return a;
  });
  const S=papers.map((_,i)=>({x:0,y:-420-(n-i)*26,r:(rnd(i)-.5)*90,s:1,o:0,bx:0,by:0,br:0,w:0,h:0,lag:(n-1-i)*38}));

  /* caption */
  const rest=cap.innerHTML;
  let cur=-1,byTouch=false;
  function show(i){
    if(i===cur)return;
    cur=i;wake();
    if(i<0){cap.innerHTML=rest;return}
    const p=papers[i],b=document.createElement('b'),s=document.createElement('span');
    b.textContent=p.title;s.textContent=p.journal+', '+p.date;
    cap.replaceChildren(b,s);
    if(byTouch){const l=document.createElement('a');l.href=p.href;l.textContent=p.href.includes('doi')?'Open paper':'See on research page';s.append('. ',l)}
  }
  const near=e=>{
    const x=e.clientX-box.getBoundingClientRect().left;
    let b=0;S.forEach((s,i)=>{if(Math.abs(s.bx-x)<Math.abs(S[b].bx-x))b=i});
    return b;
  };
  box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){byTouch=false;show(near(e))}});
  box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(-1)});
  box.addEventListener('pointerdown',e=>{byTouch=e.pointerType!=='mouse'});
  els.forEach((a,i)=>{
    a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))show(i)});
    a.addEventListener('click',e=>{if(byTouch){e.preventDefault();show(i)}});
    a.addEventListener('keydown',e=>{
      const d={ArrowRight:1,ArrowLeft:-1}[e.key];
      if(!d||!els[i+d])return;
      e.preventDefault();a.tabIndex=-1;els[i+d].tabIndex=0;els[i+d].focus();
    });
  });

  let H=0;
  function place(){
    const W=box.clientWidth,pad=W*.055,L=W-pad*2,A=box.clientHeight*.17;
    H=box.clientHeight;
    const size=i=>.72+.56*(i/Math.max(1,n-1)),tot=papers.reduce((s,_,i)=>s+size(i),0);
    let x=0;
    S.forEach((s,i)=>{
      const w=size(i)*L/tot,t=(x+w/2)/L;x+=w;
      s.w=Math.min(w*1.12,96);s.h=s.w/.74;s.bx=pad+t*L;s.by=H*.5+curve(t)*A;
      s.br=Math.atan2((curve(t+.005)-curve(t-.005))*A,L*.01)*180/Math.PI;
      if(!s.x)s.x=s.bx;
      els[i].style.width=s.w+'px';
    });
    wake();
  }
  let run=false,seen=false,t0=0;
  function frame(now){
    const age=now-t0;
    S.forEach((s,i)=>{
      if(age<s.lag&&!FX.still)return;
      let tx=s.bx,ty=s.by,tr=s.br,ts=1,to=1;
      if(!FX.still)ty+=Math.sin(now*.0011-i*.38)*7;                       /* sway */
      if(cur>=0){                                                        /* part around the chosen sheet */
        const d=s.bx-S[cur].bx,k=Math.exp(-(d*d)/9000);
        ty-=k*30;ts+=k*.34;tr*=1-k;
        if(i!==cur)tx+=Math.sign(d)*42*Math.exp(-(d*d)/42000);
        else{ty-=16;ts+=.16}
      }
      const e=FX.still?1:.12;
      s.x+=(tx-s.x)*e;s.y+=(ty-s.y)*e;s.r+=(tr-s.r)*e;s.s+=(ts-s.s)*e;s.o+=(to-s.o)*e;
      const st=els[i].style;
      st.transform=`translate(${s.x-s.w/2}px,${s.y-s.h/2}px) rotate(${s.r}deg) scale(${s.s})`;
      st.opacity=s.o;st.zIndex=i===cur?99:'';
    });
    run=seen&&!FX.still;
    if(run)requestAnimationFrame(frame);
  }
  function wake(){if(!run&&(seen||FX.still)){run=true;requestAnimationFrame(frame)}}
  els.forEach(e=>e.style.opacity=0);
  place();
  new ResizeObserver(place).observe(box);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){t0=t0||performance.now();wake()}},{threshold:.15}).observe(box);
})();
