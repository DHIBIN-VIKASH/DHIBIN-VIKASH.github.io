/* All the papers land here, behind the contact section.
   They can be picked up and thrown. Physics: matter.js, loaded only when the section is near. */
{
  const pile=document.getElementById('pile');
  const load=()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='public/vendor/matter.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  async function start(){
    const [papers]=await Promise.all([FX.papers,load()]);
    const {Engine,Bodies,Body,Composite,Constraint,Sleeping}=Matter;
    const eng=Engine.create({enableSleeping:true});
    let W=pile.clientWidth,H=pile.clientHeight,walls=[];
    const w=innerWidth<600?52:74,h=w/.74;
    const build=()=>{
      Composite.remove(eng.world,walls);
      W=pile.clientWidth;H=pile.clientHeight;
      const o={isStatic:true};
      walls=[Bodies.rectangle(W/2,H+50,W*3,100,o),Bodies.rectangle(-50,H/2-1000,100,H+4000,o),Bodies.rectangle(W+50,H/2-1000,100,H+4000,o)];
      Composite.add(eng.world,walls);
    };
    build();
    const items=papers.map((p,i)=>{
      const el=document.createElement('div');
      el.className='sheet '+p.j;el.style.width=w+'px';el.style.transform='translate(0,-400px)';el.title=p.title;pile.append(el);
      const b=Bodies.rectangle(W*(.08+.84*((i*.618)%1)),-80-i*95,w,h,{angle:(i%7-3)*.35,restitution:.25,friction:.5,frictionAir:.012,chamfer:{radius:4}});
      Composite.add(eng.world,b);
      return{el,b};
    });
    let seen=false,run=false,last=0,grab=null;
    const wakeAll=()=>items.forEach(x=>Sleeping.set(x.b,false));
    items.forEach(({el,b})=>el.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'){Sleeping.set(b,false);wakeAll();Body.setVelocity(b,{x:(Math.random()-.5)*10,y:-13});Body.setAngularVelocity(b,.12);go();return}
      e.preventDefault();wakeAll();
      const r=pile.getBoundingClientRect();
      grab=Constraint.create({pointA:{x:e.clientX-r.left,y:e.clientY-r.top},bodyB:b,pointB:{x:0,y:0},length:0,stiffness:.12,damping:.1});
      Composite.add(eng.world,grab);go();
    }));
    addEventListener('pointermove',e=>{if(!grab)return;const r=pile.getBoundingClientRect();grab.pointA={x:e.clientX-r.left,y:e.clientY-r.top}});
    const drop=()=>{if(grab){Composite.remove(eng.world,grab);grab=null}};
    addEventListener('pointerup',drop);addEventListener('blur',drop);
    function tick(t){
      Engine.update(eng,Math.min(16.7,t-last||16.7));last=t;
      items.forEach(({el,b})=>{
        if(b.position.y>H+300)Body.setPosition(b,{x:W/2,y:-100});
        el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-h/2}px) rotate(${b.angle}rad)`;
      });
      if(seen&&(grab||items.some(x=>!x.b.isSleeping)))requestAnimationFrame(tick);else run=false;
    }
    function go(){if(!run&&seen){run=true;last=performance.now();requestAnimationFrame(tick)}}
    new IntersectionObserver(([e])=>{seen=e.isIntersecting;go()},{threshold:.25}).observe(pile);
    let rw=W;
    new ResizeObserver(()=>{if(pile.clientWidth!==rw||pile.clientHeight!==H){rw=pile.clientWidth;build();wakeAll();go()}}).observe(pile);
  }
  if(!FX.still){
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();start().catch(()=>{})}},{rootMargin:'900px'});
    io.observe(pile);
  }
}
