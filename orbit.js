/* Home page hero: objects from medicine, research, code and AI circle the headline.
   Drag to spin, hover for a label; they fall away as you scroll. Hovering a word in the
   headline brings its group forward (FX.show). To add an object, add a line to OBJ. */
{
  const card=(f,b='')=>`<rect x="6" y="14" width="108" height="92" rx="12" fill="${f}" stroke="var(--rim)"/>${b}`;
  const OBJ=[
    ['med','Clinical training','index.html#about',`<path d="M30 16v26a22 22 0 0044 0V16" fill="none" stroke="var(--tube)" stroke-width="7" stroke-linecap="round"/><path d="M52 64v16a21 21 0 0042 0v-8" fill="none" stroke="var(--tube)" stroke-width="7" stroke-linecap="round"/><path d="M30 18v-6M74 18v-6" stroke="#aeb9cc" stroke-width="9" stroke-linecap="round"/><circle cx="94" cy="60" r="15" fill="#c9d2e0"/><circle cx="94" cy="60" r="10" fill="#eef2f8"/><circle cx="94" cy="60" r="4.500" fill="#1b6af5"/>`],
    ['res','Published papers','research.html',`<rect x="22" y="6" width="78" height="108" rx="6" fill="#fff"/><path d="M22 12a6 6 0 016-6h66a6 6 0 016 6v18H22z" fill="#7c3aed"/><g fill="#c3cbd9"><rect x="33" y="42" width="56" height="4" rx="2"/><rect x="33" y="51" width="56" height="4" rx="2"/><rect x="33" y="60" width="38" height="4" rx="2"/></g><g fill="#7c3aed"><rect x="35" y="88" width="9" height="14" opacity=".45"/><rect x="49" y="80" width="9" height="22" opacity=".65"/><rect x="63" y="84" width="9" height="18" opacity=".55"/><rect x="77" y="72" width="9" height="30"/></g>`],
    ['code','Code','https://github.com/DHIBIN-VIKASH',card('#0f1f3d',`<g><circle cx="19" cy="27" r="3.500" fill="#f07a7a"/><circle cx="30" cy="27" r="3.500" fill="#f2c14e"/><circle cx="41" cy="27" r="3.500" fill="#4fce8a"/></g><g stroke-width="5" stroke-linecap="round"><path d="M20 45h16" stroke="#c792ea"/><path d="M44 45h34" stroke="#7fb4ff"/><path d="M30 57h26" stroke="#5fe0c4"/><path d="M64 57h28" stroke="#f2c14e"/><path d="M30 69h40" stroke="#7fb4ff"/><path d="M20 81h12" stroke="#c792ea"/><path d="M40 81h24" stroke="#dfe8f8"/></g><rect x="70" y="77" width="4" height="9" fill="#dfe8f8"/>`)],
    ['ai','Claude','https://claude.ai',card('#fff',`<path transform="translate(30 30) scale(2.500)" fill="#d97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/>`)],
    ['ai','Neural networks','index.html#agents',card('#fff',`<g stroke="#b9c8e6" stroke-width="1.600">${[34,60,86].flatMap(a=>[30,50,70,90].map(b=>`<path d="M28 ${a}L60 ${b}"/>`)).join('')}${[30,50,70,90].flatMap(a=>[46,74].map(b=>`<path d="M60 ${a}L92 ${b}"/>`)).join('')}</g>${[34,60,86].map(y=>`<circle cx="28" cy="${y}" r="6.500" fill="#1b6af5"/>`).join('')}${[30,50,70,90].map(y=>`<circle cx="60" cy="${y}" r="6.500" fill="#7c3aed"/>`).join('')}${[46,74].map(y=>`<circle cx="92" cy="${y}" r="6.500" fill="#12a89d"/>`).join('')}`)],
    ['med','Patient monitoring','index.html#about',card('#0b1a33',`<path d="M12 64h24l7-10 8 32 10-52 9 40 6-10h32" fill="none" stroke="#21476b" stroke-width="3" stroke-linejoin="round"/><path class="beat" pathLength="150" d="M12 64h24l7-10 8 32 10-52 9 40 6-10h32" fill="none" stroke="#3ce0c0" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M98 24c-3-4-9-1-7 4 1 3 7 7 7 7s6-4 7-7c2-5-4-8-7-4z" fill="#f0607a"/>`)],
    ['res','Meta-analysis','research.html',card('#fff',`<path d="M64 24v66" stroke="#8a97b0" stroke-width="2" stroke-dasharray="4 4"/><g stroke="#0b1a33" stroke-width="2.500"><path d="M38 34h34M30 48h28M44 62h38M34 76h30"/></g><g fill="#1b6af5"><rect x="50" y="29" width="10" height="10"/><rect x="40" y="44" width="8" height="8"/><rect x="58" y="55" width="13" height="13"/><rect x="45" y="72" width="8" height="8"/></g><path d="M40 92l12-7 12 7-12 7z" fill="#e5486a"/>`)],
    ['ai','AI agents','index.html#agents',`<path d="M20 18h80a12 12 0 0112 12v42a12 12 0 01-12 12H52L32 102V84H20A12 12 0 018 72V30a12 12 0 0112-12z" fill="#1b6af5"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M26 38h52" opacity=".95"/><path d="M26 51h38" opacity=".7"/><path d="M26 64h22" opacity=".45"/></g><path d="M92 40l3.500 9.500L105 53l-9.500 3.500L92 66l-3.500-9.500L79 53l9.500-3.500z" fill="#fff"/>`],
    ['code','Version control','https://github.com/DHIBIN-VIKASH',`<rect x="12" y="12" width="96" height="96" rx="24" fill="#16294d" stroke="var(--rim)"/><path d="M42 40v42M42 66c0-14 34-8 34-24" fill="none" stroke="#8fb6ff" stroke-width="6" stroke-linecap="round"/><g fill="#16294d" stroke-width="6"><circle cx="42" cy="36" r="8" stroke="#fff"/><circle cx="42" cy="84" r="8" stroke="#fff"/><circle cx="76" cy="38" r="8" stroke="#5fe0c4"/></g>`],
    ['med','Medicine','index.html#about',`<g transform="rotate(-38 60 60)"><rect x="8" y="38" width="104" height="44" rx="22" fill="#f4f7fc"/><path d="M60 38h30a22 22 0 010 44H60z" fill="#e5486a"/><path d="M60 38v44" stroke="#c22f52" stroke-width="2"/><rect x="24" y="45" width="72" height="8" rx="4" fill="#fff" opacity=".55"/></g>`],
    ['res','Genomics and data','research.html',`<g transform="rotate(18 60 60)" fill="none" stroke-linecap="round"><g stroke="#a9b8d2" stroke-width="4"><path d="M44 16h32M39 28h42M48 40h24M48 80h24M39 92h42M44 104h32"/></g><path d="M38 8c0 28 44 30 44 52S38 84 38 112" stroke="#12a89d" stroke-width="8"/><path d="M82 8c0 28-44 30-44 52s44 24 44 52" stroke="#1b6af5" stroke-width="8"/></g>`],
    ['ai','Generative AI','index.html#agents',`<g stroke="#8896b0" stroke-width="5" stroke-linecap="round">${[38,53,67,82].map(p=>`<path d="M${p} 8v104M8 ${p}h104"/>`).join('')}</g><rect x="20" y="20" width="80" height="80" rx="14" fill="#16294d"/><rect x="33" y="33" width="54" height="54" rx="8" fill="#7c3aed"/><path d="M43 73l8.500-26h5L65 73M46 64.500h16M75 47v26" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`],
    ['med','Imaging','index.html#about',card('#0c1c38',`<g fill="#7fa6d8"><path d="M54 32c-14 2-25 24-25 44 0 12 8 14 15 11 8-3 10-8 10-16z" opacity=".75"/><path d="M66 32c14 2 25 24 25 44 0 12-8 14-15 11-8-3-10-8-10-16z" opacity=".75"/></g><g fill="none" stroke="#dbe9ff" stroke-width="2.200" opacity=".7"><path d="M52 44c-8 0-16 6-20 14M52 55c-8 0-18 6-22 14M52 66c-8 0-17 6-22 13M68 44c8 0 16 6 20 14M68 55c8 0 18 6 22 14M68 66c8 0 17 6 22 13"/></g><path d="M60 24v66" stroke="#dbe9ff" stroke-width="5" stroke-dasharray="6 3"/>`)],
    ['res','Lab research','index.html#trials',`<path d="M48 10h24M52 12v32L24 94a12 12 0 0011 18h50a12 12 0 0011-18L68 44V12" fill="#eef4ff" stroke="#8fa3c4" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 74h40l12 23a7 7 0 01-6 10H34a7 7 0 01-6-10z" fill="#12a89d"/><g fill="#fff" opacity=".8"><circle cx="50" cy="90" r="5"/><circle cx="68" cy="97" r="3.500"/><circle cx="64" cy="82" r="3"/></g>`],
    ['code','Data pipelines','https://github.com/DHIBIN-VIKASH',`<g><path d="M20 28v64c0 9 18 16 40 16s40-7 40-16V28z" fill="#0f8f86"/><path d="M20 50c0 9 18 16 40 16s40-7 40-16M20 72c0 9 18 16 40 16s40-7 40-16" fill="none" stroke="#bff3ea" stroke-width="4"/><ellipse cx="60" cy="28" rx="40" ry="16" fill="#38c9bb"/></g>`]
  ];
  const box=document.getElementById('orbit'),hero=document.getElementById('hero'),face=hero.querySelector('.hero-face'),still=FX.still;
  const rnd=i=>{const x=Math.sin(i*127.1+3.3)*43758.5;return x-Math.floor(x)},n=OBJ.length;
  const els=OBJ.map(([g,label,href,svg],i)=>{
    const a=document.createElement('a');
    a.className='ob';a.href=href;a.tabIndex=-1;a.draggable=false;
    if(href.startsWith('http')){a.target='_blank';a.rel='noopener'}
    a.innerHTML=`<svg viewBox="0 0 120 120">${svg}</svg>`;
    box.append(a);
    return a;
  });
  const S=OBJ.map((_,i)=>({x:0,y:0,s:0,o:0,r:0,t:(rnd(i)-.5)*16}));
  let W,H,cx,cy,A,B,size,path=[];
  /* a rounded-rectangle track, walked at even speed, so nothing runs through the text */
  function layout(){
    W=hero.clientWidth;H=hero.clientHeight;
    const small=W<700;
    size=small?Math.min(78,W*.19):Math.min(118,W*.088);
    const top=(small?92:96)+size*.3,bot=H-size*.52;
    cx=W/2;cy=(top+bot)/2;B=(bot-top)/2;
    A=small?W/2+size*.42:Math.min(W/2-size*.62,620);
    const raw=[],P=720;let L=0,px,py;
    for(let k=0;k<=P;k++){
      const t=k/P*Math.PI*2,c=Math.cos(t),s=Math.sin(t),e=small?.5:.72;
      const x=Math.sign(c)*Math.abs(c)**e*A,y=Math.sign(s)*Math.abs(s)**e*B;
      if(k)L+=Math.hypot(x-px,y-py);
      raw.push([L,x,y]);px=x;py=y;
    }
    path=[];let k=0;
    for(let q=0;q<=600;q++){const d=q/600*L;while(k<P&&raw[k+1][0]<d)k++;const a=raw[k],b=raw[Math.min(P,k+1)],f=(d-a[0])/((b[0]-a[0])||1);path.push([a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f])}
    els.forEach(e=>e.style.width=size+'px');
    wake();
  }
  const pos=u=>{u=((u%1)+1)%1*600;const i=Math.floor(u),f=u-i,a=path[i],b=path[Math.min(600,i+1)];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};

  let turn=0,vel=0,mode=null,over=-1,drag=null,moved=0,mx=0,my=0,last=0,run=false,seen=true,t0=performance.now();
  FX.show=k=>{mode=k||null;wake()};
  const inMode=i=>OBJ[i][0]===mode||(mode==='ai'&&OBJ[i][0]==='code');
  function frame(now){
    const dt=Math.min(50,now-last||16);last=now;
    const slow=over>=0||mode?.15:1;
    if(!drag){turn+=dt*(.0000165*slow+vel);vel*=.955**(dt/16)}
    const fall=still?0:Math.max(0,scrollY-20)/(H*.8),born=now-t0;
    /* the photo is off limits: its centre and radius (with room for hover) */
    const hr=hero.getBoundingClientRect(),fr=face.getBoundingClientRect();
    const fx=fr.left-hr.left+fr.width/2,fy=fr.top-hr.top+fr.height/2,fR=face.offsetWidth*.56;
    S.forEach((s,i)=>{
      const[ox,oy]=pos(i/n+turn),depth=(oy/B+1)/2;                 /* 0 at the back (top), 1 at the front */
      let x=cx+ox+mx*(8+depth*16),y=cy+oy+my*(5+depth*10),k=.7+depth*.36,o=.82+depth*.18,r=s.t+Math.sin(now*.0007+i)*(still?0:5);
      if(!still)y+=Math.sin(now*.0011+i*1.7)*5;
      if(mode){if(inMode(i)){k*=1.22}else o=.13}
      if(i===over){k*=1.2;r=0;o=1}
      const f=Math.max(0,Math.min(1,fall*1.6-rnd(i+4)*.6));
      if(f){y+=f*f*620;r+=f*(rnd(i+9)-.5)*260;x+=f*(rnd(i+5)-.5)*130;o*=1-Math.max(0,f-.7)/.3}
      if(!still&&born<250+i*70){k=0;o=0}
      const e=still?1:1-.84**(dt/16),fast=f||drag?.6:1;
      if(!s.on){s.x=x;s.y=y;s.on=1}
      s.x+=(x-s.x)*(still?1:Math.min(1,e*2.4*fast));s.y+=(y-s.y)*(still?1:Math.min(1,e*2.4*fast));
      s.s+=(k-s.s)*e;s.o+=(o-s.o)*e;s.r+=(r-s.r)*e;
      let px=s.x,py=s.y;
      const dx=px-fx,dy=py-fy,d=Math.hypot(dx,dy)||1,min=fR+size*s.s*.68+10;
      if(d<min){px=fx+dx/d*min;py=fy+dy/d*min}
      const st=els[i].style;
      st.transform=`translate(${px-size/2}px,${py-size/2}px) rotate(${s.r}deg) scale(${s.s})`;
      st.opacity=s.o;st.zIndex=i===over?50:Math.round(depth*20);st.pointerEvents=f>.05?'none':'';
    });
    run=seen&&!still;
    if(run)requestAnimationFrame(frame);
  }
  function wake(){if(!run&&path.length){run=true;last=performance.now();requestAnimationFrame(frame)}}

  els.forEach((a,i)=>{
    a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!drag){over=i;FX.tip(OBJ[i][1],e.clientX,e.clientY-16);wake()}});
    a.addEventListener('pointermove',e=>{if(over===i&&!drag)FX.tip(OBJ[i][1],e.clientX,e.clientY-16)});
    a.addEventListener('pointerleave',()=>{over=-1;FX.tip()});
    a.addEventListener('click',e=>{if(moved>6)e.preventDefault()});
  });
  /* drag anywhere on the ring to spin it */
  const ang=e=>{const r=box.getBoundingClientRect();return Math.atan2((e.clientY-r.top-cy)/B,(e.clientX-r.left-cx)/A)};
  box.addEventListener('pointerdown',e=>{if(still)return;drag={a:ang(e),x:e.clientX,y:e.clientY,t:performance.now()};moved=0;vel=0;over=-1;FX.tip()});
  addEventListener('pointermove',e=>{
    if(hero.contains(e.target)&&FX.mouse&&!still){mx=(e.clientX/innerWidth-.5)*-1;my=(e.clientY/innerHeight-.5)*-1}
    if(!drag)return;
    let d=ang(e)-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;
    const now=performance.now(),u=d/(2*Math.PI);
    turn+=u;vel=Math.max(-.0006,Math.min(.0006,u/Math.max(8,now-drag.t)));
    moved+=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);
    drag={a:ang(e),x:e.clientX,y:e.clientY,t:now};
  });
  const end=()=>{drag=null};
  addEventListener('pointerup',end);addEventListener('pointercancel',end);
  /* scrolling gives the ring a push */
  let ly=scrollY;
  addEventListener('scroll',()=>{if(!still)vel=Math.max(-.0003,Math.min(.0003,vel+(scrollY-ly)*.0000006));ly=scrollY},{passive:true});
  layout();
  new ResizeObserver(layout).observe(hero);
  document.fonts?.ready.then(layout);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()},{rootMargin:'400px'}).observe(hero);
}
