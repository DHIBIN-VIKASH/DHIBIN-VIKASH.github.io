/* Motion shared by both pages. Everything here is decoration: with reduced motion
   switched on, or if this file fails to load, the pages read the same and stay still. */
const FX={still:matchMedia('(prefers-reduced-motion: reduce)').matches,mouse:matchMedia('(hover: hover) and (pointer: fine)').matches};
{
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const {still,mouse}=FX;

  /* menu: spreads out at the top of the page, gathers together once you scroll */
  const nav=$('#nav'),list=$('#nl');
  const tight=()=>nav.classList.toggle('tight',scrollY>60);
  tight();addEventListener('scroll',tight,{passive:true});
  const blob=document.createElement('li');
  blob.className='blob';blob.setAttribute('role','presentation');
  list.prepend(blob);list.classList.add('fx');
  const rest=()=>$('a.active',list);
  const move=a=>{if(a){blob.style.width=a.offsetWidth+'px';blob.style.transform=`translateX(${a.parentElement.offsetLeft}px)`}};
  $$('a',list).forEach(a=>{a.addEventListener('pointerenter',()=>move(a));a.addEventListener('focus',()=>move(a))});
  list.addEventListener('pointerleave',()=>move(rest()));
  move(rest());document.fonts?.ready.then(()=>move(rest()));
  addEventListener('resize',()=>move(rest()));

  /* on the home page the highlight follows the section you are reading */
  const own=$$('a[href^="#"]',list).map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);
  if(own.length){
    const home=$('a[href="index.html"]',list);
    let cur=home;
    addEventListener('scroll',()=>{
      const m=innerHeight*.45;
      let now=scrollY<innerHeight*.6?home:null;
      own.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<m&&r.bottom>m)now=a});
      if(!now||now===cur)return;
      cur.classList.remove('active');now.classList.add('active');cur=now;move(now);
    },{passive:true});
  }

  /* hover card for the underlined phrases */
  const hints=$$('.hint'),pop=document.createElement('div');
  pop.id='pop';pop.setAttribute('role','status');document.body.append(pop);
  const at=(x,y)=>{
    const w=pop.offsetWidth,h=pop.offsetHeight;
    x=Math.max(10,Math.min(innerWidth-w-10,x-w/2));y=y-h-18<80?y+26:y-h-18;
    pop.style.transform=`translate(${x}px,${y}px)`;
  };
  FX.tip=(text,x,y)=>{
    if(!text){pop.classList.remove('on');return}
    const b=document.createElement('b');b.textContent=text;b.style.paddingLeft='6px';
    pop.replaceChildren(b);pop.classList.add('on');at(x,y);
  };
  hints.forEach(h=>{
    const pics=(h.dataset.pics||'').split(' ').filter(Boolean).map(k=>$('.pr.'+k));
    const open=()=>{
      pics.forEach(p=>p?.classList.add('up'));
      pop.replaceChildren();
      const box=document.createElement('div'),b=document.createElement('b'),i=document.createElement('i');
      if(h.dataset.img){
        const im=new Image();im.src=h.dataset.img;im.alt='';pop.append(im);
        b.textContent=h.dataset.t;i.textContent=h.dataset.s;
      }else{
        const c=h.dataset.show==='ai'?[3]:FX.count?.(h.dataset.show);
        if(!c)return;
        const n=document.createElement('span');n.className='n';n.textContent=c[0];pop.append(n);
        if(c[1]){b.textContent=`of my ${c[1]} papers`;i.textContent='are on evidence synthesis'}
        else{b.textContent='open-source AI agents';i.textContent='for systematic reviews'}
      }
      box.append(b,i);pop.append(box);pop.classList.add('on');
      const r=h.getClientRects()[0];at(r.left+r.width/2,r.top);
      FX.show?.({evidence:'res'}[h.dataset.show]||h.dataset.show);
    };
    const shut=()=>{pop.classList.remove('on');pics.forEach(p=>p?.classList.remove('up'));FX.show?.(null)};
    h.addEventListener('pointerenter',open);h.addEventListener('focus',open);
    h.addEventListener('pointerleave',shut);h.addEventListener('blur',shut);
    if(mouse)h.addEventListener('pointermove',e=>at(e.clientX,e.clientY));
  });
  addEventListener('scroll',()=>pop.classList.remove('on'),{passive:true});

  /* headline: the word under the cursor stays dark, and picks out matching objects in the orbit */
  $$('#say .w').forEach(w=>{
    const kin=w.dataset.show?$$(`#say .w[data-show="${w.dataset.show}"]`):[];
    w.addEventListener('pointerenter',()=>{kin.forEach(k=>k.classList.add('also'));FX.show?.(w.dataset.show)});
    w.addEventListener('pointerleave',()=>{kin.forEach(k=>k.classList.remove('also'));FX.show?.(null)});
  });

  /* About photos: the small print slides out from behind the portrait; tap it to enlarge */
  const album=$('#album');
  if(album){
    const prints=$$('.pr',album);
    prints.forEach(p=>p.addEventListener('click',()=>{const on=p.classList.contains('up');prints.forEach(q=>q.classList.remove('up'));if(!on&&!mouse)p.classList.add('up')}));
    if(!still){
      album.classList.add('shut');
      new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();album.classList.remove('shut');setTimeout(()=>album.classList.add('done'),1100)}},{threshold:.35}).observe(album);
    }
  }

  /* light up the dot grid around the cursor */
  $$('.night').forEach(n=>n.addEventListener('pointermove',e=>{
    const r=n.getBoundingClientRect();
    n.style.setProperty('--mx',e.clientX-r.left+'px');n.style.setProperty('--my',e.clientY-r.top+'px');
  }));

  /* stat numbers roll into place */
  if(!still){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      /* roll up on the way in, reset once fully out of sight, so it plays on every visit */
      const cols=$$('.roll>span',e.target);
      if(e.intersectionRatio>=.6)cols.forEach((c,k)=>{c.style.transition='';c.style.transitionDelay=k*90+'ms';c.style.transform=`translateY(-${c.dataset.n}em)`});
      else if(!e.isIntersecting)cols.forEach(c=>{c.style.transition='none';c.style.transform=''});
    }),{threshold:[0,.6]});
    $$('.counter').forEach(el=>{
      const t=el.textContent;
      el.setAttribute('role','img');el.setAttribute('aria-label',t);
      const r=document.createElement('span');r.className='roll';
      [...t].forEach(ch=>{
        const c=document.createElement('span'),d=/\d/.test(ch);
        const seq=d?[...Array(10+ +ch+1).keys()].map(x=>x%10):[ch];
        c.dataset.n=seq.length-1;
        seq.forEach(x=>{const i=document.createElement('i');i.textContent=x;c.append(i)});
        r.append(c);
      });
      el.replaceChildren(r);io.observe(el);
    });
  }

  if(!still){
    /* sections come into focus as they arrive; headings do it word by word */
    $$('.s-title').forEach(h=>{
      if(h.querySelector('*'))return;
      const words=h.textContent.trim().split(/\s+/);
      h.replaceChildren(...words.flatMap((w,i)=>{const s=document.createElement('span');s.className='rv-w';s.style.display='inline-block';s.style.setProperty('--d',i);s.textContent=w;return i?[' ',s]:[s]}));
    });
    const groups=['.tr','.roles li','.r-card','.sp-card','.lt-card','.stat','.facts>div','.t-card','.c-link'];
    const els=$$('.rv-w,.s-sub,.photo,.about p,.cite,.search-row,.filter-row,.tl-row,#contact .btn,.lt-head,.more:not(.steps *),'+groups.join(','));
    groups.forEach(g=>$$(g).forEach(e=>e.style.setProperty('--d',[...e.parentElement.children].indexOf(e)%6)));
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(!e.isIntersecting)return;
      const t=e.target;io.unobserve(t);
      t.classList.add('go');t.classList.remove('pre');
      setTimeout(()=>t.classList.remove('go'),1600);
    }),{rootMargin:'0px 0px -7% 0px'});
    els.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.92){e.classList.add('pre');io.observe(e)}});
    /* anything skipped past (a jump link, End key) is shown straight away */
    addEventListener('scroll',()=>$$('.pre').forEach(e=>{if(e.getBoundingClientRect().bottom<0)e.classList.remove('pre')}),{passive:true});
  }

  if(mouse&&!still){
    /* cards tilt towards the cursor */
    const tilt=(el,k)=>{
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        el.style.transform=`perspective(1000px) rotateX(${-y*k}deg) rotateY(${x*k}deg)`;
        el.style.setProperty('--ly',Math.max(0,y*-8)+'px');
      });
      el.addEventListener('pointerleave',()=>{el.style.transform='';el.style.setProperty('--ly','0px')});
    };
    $$('.sp-card').forEach(e=>tilt(e,7));$$('.photo').forEach(e=>tilt(e,14));
    /* buttons lean towards the cursor */
    $$('.btn:not(.hello)').forEach(b=>{
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
      b.addEventListener('pointerleave',()=>b.style.transform='');
    });
    /* a sheet of the paper follows the cursor along the latest-papers list */
    const rows=$$('.r-card');
    if(rows.length){
      const pk=document.createElement('div'),b=document.createElement('b');
      pk.id='peek';pk.setAttribute('aria-hidden','true');pk.append(b);document.body.append(pk);
      let x=0,y=0,tx=0,ty=0,rot=0,run=false;
      const loop=()=>{
        const vx=tx-x;x+=vx*.14;y+=(ty-y)*.14;rot+=(Math.max(-16,Math.min(16,vx*.12))-rot)*.15;
        pk.style.transform=`translate(${x}px,${y}px) rotate(${rot+3}deg)`;
        if(pk.classList.contains('on')||Math.abs(vx)>.5)requestAnimationFrame(loop);else run=false;
      };
      const L=$('.r-list');
      L.addEventListener('pointermove',e=>{
        tx=Math.min(innerWidth-240,e.clientX+34);ty=Math.max(90,Math.min(innerHeight-310,e.clientY-150));
        if(!pk.classList.contains('on')){x=tx;y=ty+40}
        const c=e.target.closest('.r-card');
        if(c){b.textContent=$('.r-title',c).textContent;pk.className='on '+c.classList[1]}
        if(!run){run=true;loop()}
      });
      L.addEventListener('pointerleave',()=>pk.classList.remove('on'));
      addEventListener('scroll',()=>pk.classList.remove('on'),{passive:true});
    }
  }

  /* toolkit rows slide in opposite directions with the scroll */
  const ticks=$$('.tick');
  if(ticks.length){
    ticks.forEach(t=>[1,2].forEach(()=>[...t.children].slice(0,8).forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');t.append(c)})));
    const slide=()=>{
      const r=ticks[0].parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      const p=still?0:(innerHeight-r.top)/(innerHeight+r.height);
      ticks.forEach((t,i)=>t.style.transform=`translateX(${i?-620+p*560:-60-p*560}px)`);
    };
    slide();addEventListener('scroll',slide,{passive:true});
  }

  /* research page: the timeline fills in as you read down it */
  const pl=$('#pub-list');
  if(pl&&!still){
    const f=document.createElement('div');f.className='tl-fill';f.setAttribute('aria-hidden','true');
    pl.parentElement.style.position='relative';pl.after(f);
    const fill=()=>{
      const a=$('.tl-row.first',pl),z=$('.tl-row.last',pl);
      if(!a||!z||pl.classList.contains('no-tl')){f.style.height=0;return}
      const base=pl.parentElement.getBoundingClientRect(),top=a.getBoundingClientRect().top+42,end=z.getBoundingClientRect().top+42;
      f.style.top=top-base.top+'px';f.style.marginLeft=pl.offsetLeft+'px';
      f.style.height=Math.max(0,Math.min(end,innerHeight*.55)-top)+'px';
    };
    addEventListener('scroll',fill,{passive:true});addEventListener('resize',fill);
    new MutationObserver(fill).observe(pl,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});
    fill();
  }
}
