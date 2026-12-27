/* The agents picture. p runs 0 to 1 as the section scrolls by:
   records drop in, duplicates merge, ineligible ones fall away, the rest become rows of data. */
{
  const sec=document.getElementById('agents'),cv=document.getElementById('stage'),steps=[...document.querySelectorAll('#steps li')],ol=document.getElementById('steps');
  const g=cv.getContext('2d'),still=FX.still;
  const rnd=i=>{const x=Math.sin(i*91.7+4.2)*24634.6;return x-Math.floor(x)};
  const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.max(0,Math.min(1,x)),ease=t=>t*t*(3-2*t),seg=(p,a,b)=>ease(cl((p-a)/(b-a)));
  const KEYS=['gsj','esj','jbjs','ijo','css','joa','jocr','wjr'];
  const COLS=8,ROWS=5,N=COLS*ROWS;
  const keep=new Set([2,9,13,20,27,30,36]);                 /* the ones that make it through */
  const recs=[...Array(N).keys()].map(i=>({i,c:i%COLS,r:Math.floor(i/COLS),k:KEYS[Math.floor(rnd(i)*8)],keep:keep.has(i)}));
  const dup=[1,6,11,16,22,25,31,34,39].map((i,d)=>({of:i,a:rnd(d+50)*6.28}));
  let W,H,ink,line,col={},p=still?1:0,tp=p,run=false,seen=false,act=-1;
  const theme=()=>{const s=getComputedStyle(document.documentElement);ink=s.getPropertyValue('--ink').trim();line=s.getPropertyValue('--line').trim();KEYS.forEach(k=>col[k]=s.getPropertyValue('--'+k).trim())};
  function size(){
    const d=Math.min(2,devicePixelRatio||1);
    W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw();
  }
  function sheet(x,y,w,rot,c,a){
    if(a<=0)return;
    const h=w/.74;
    g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);
    g.shadowColor='rgba(11,26,51,.22)';g.shadowBlur=8;g.shadowOffsetY=3;
    g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-h/2,w,h,3);g.fill();
    g.shadowColor='transparent';
    g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h/2,w,h*.24,[3,3,0,0]);g.fill();
    g.fillStyle='#c3cbd9';for(let k=0;k<4;k++)g.fillRect(-w*.34,-h*.12+k*h*.13,w*(k===3?.4:.68),1.6);
    g.restore();
  }
  function draw(){
    g.clearRect(0,0,W,H);
    const cw=W/COLS,ch=H/ROWS,sw=Math.min(cw*.56,ch*.56),K=recs.filter(r=>r.keep);
    const merge=seg(p,.12,.32),scan=cl((p-.38)/.24),row=seg(p,.7,.86),bars=cl((p-.82)/.16);
    const home=r=>[(r.c+.5)*cw+(rnd(r.i+20)-.5)*cw*.24,(r.r+.5)*ch+(rnd(r.i+40)-.5)*ch*.2,(rnd(r.i+60)-.5)*.5];
    dup.forEach(d=>{
      const r=recs[d.of],[x,y,a]=home(r),inn=seg(p,0,.07+rnd(d.of)*.05);
      const o=(1-merge)*sw*.62;
      sheet(x+Math.cos(d.a)*o,lerp(-H*.5,y,inn)+Math.sin(d.a)*o,sw,a+.35*(1-merge),col[r.k],merge<1?1-seg(merge,.8,1):0);
      if(merge>.55&&merge<1){g.save();g.globalAlpha=(1-merge)*1.6;g.strokeStyle=col[r.k];g.lineWidth=2;g.beginPath();g.arc(x,y,sw*(.6+merge*.7),0,7);g.stroke();g.restore()}
    });
    const sy=scan*(H+20)-10;
    recs.forEach(r=>{
      let[x,y,a]=home(r),w=sw,al=1;
      y=lerp(-H*.4-rnd(r.i)*H*.4,y,seg(p,0,.05+rnd(r.i)*.07));
      a*=1-merge*.6;
      if(!r.keep){
        const hit=y/H*.24+.38,f=cl((p-hit)/.13);
        if(f>=1)return;
        y+=f*f*H*1.1;a+=f*(rnd(r.i+7)-.5)*4;al=1-f*.5;
        sheet(x,y,w,a,f>0?'#9aa5b8':col[r.k],al);
      }else{
        const q=K.indexOf(r),rh=H/(K.length+.6),tx=rh*.6,ty=rh*(q+.8);
        w=lerp(sw,rh*.52,row);
        x=lerp(x,tx,row);y=lerp(y,ty,row);a=lerp(a,0,row);
        if(bars>0){
          const x0=rh*1.35,ww=W-x0-6;
          g.fillStyle=line;g.fillRect(x0,ty+rh/2-1,ww*seg(bars,0,.4),1);
          [.3,.16,.24,.14].reduce((ox,b,m)=>{
            const len=ww*b*(.55+rnd(q*5+m)*.4)*seg(bars,.1+q*.05+m*.1,.45+q*.05+m*.1);
            g.globalAlpha=m?.28:.9;g.fillStyle=m?ink:col[r.k];
            g.beginPath();g.roundRect(ox,ty-rh*.11,Math.max(0,len),rh*.22,3);g.fill();g.globalAlpha=1;
            return ox+ww*b+ww*.05;
          },x0);
        }
        sheet(x,y,w,a,col[r.k],1);
        const ok=seg(p,y/H*.24+.4,y/H*.24+.46)*(1-row);
        if(ok>0){g.save();g.globalAlpha=ok;g.strokeStyle=col[r.k];g.lineWidth=2.5;g.beginPath();g.roundRect(x-w*.72,y-w*.95,w*1.44,w*1.9,8);g.stroke();g.restore()}
      }
    });
    if(scan>0&&scan<1){
      const gr=g.createLinearGradient(0,sy-70,0,sy);
      gr.addColorStop(0,'transparent');gr.addColorStop(1,col.gsj);
      g.globalAlpha=.22;g.fillStyle=gr;g.fillRect(0,sy-70,W,70);g.globalAlpha=1;g.fillStyle=col.gsj;g.fillRect(0,sy,W,2);
    }
  }
  const range=[[0,.35],[.35,.68],[.68,1]];
  function mark(){
    const k=range.findIndex(([a,b])=>tp<b||b===1);
    if(k!==act){act=k;steps.forEach((s,i)=>{s.classList.toggle('on',i===k);s.firstElementChild.setAttribute('aria-expanded',String(i===k||still))})}
    ol.style.setProperty('--p',tp);
  }
  function loop(){
    p+=(tp-p)*.13;
    if(Math.abs(tp-p)<.0005)p=tp;
    draw();
    if(p!==tp&&seen)requestAnimationFrame(loop);else run=false;
  }
  function onScroll(){
    if(still)return;
    const r=sec.getBoundingClientRect();
    tp=cl(-r.top/(r.height-innerHeight)*1.06);
    /* start filling a little before the scene locks */
    if(r.top>0)tp=0;
    mark();
    if(!run&&seen){run=true;requestAnimationFrame(loop)}
  }
  const stops=[.3,.64,1];
  steps.forEach((s,i)=>s.firstElementChild.addEventListener('click',()=>{
    if(still)return;
    const r=sec.getBoundingClientRect();
    scrollTo({top:scrollY+r.top+(r.height-innerHeight)*stops[i]/1.06,behavior:'smooth'});
  }));
  theme();mark();
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)onScroll()}).observe(sec);
  new MutationObserver(()=>{theme();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  addEventListener('scroll',onScroll,{passive:true});
}
