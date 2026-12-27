/* Shared by index.html and research.html: menu, theme switch, stat numbers */
{
  const menu=document.getElementById('hbg'),links=document.getElementById('nl'),root=document.documentElement;
  const open=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',String(o))};
  menu.addEventListener('click',()=>open(!links.classList.contains('open')));
  links.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});

  const btn=document.getElementById('theme-btn');
  const sync=()=>btn.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');
  sync();
  btn.addEventListener('click',()=>{
    const d=root.dataset.theme!=='dark';
    if(d)root.dataset.theme='dark';else root.removeAttribute('data-theme');
    try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}
    sync();
  });

  /* data-to is the source of truth for every stat number */
  document.querySelectorAll('.counter').forEach(el=>{el.textContent=el.dataset.to+(el.dataset.sfx||'')});
}

/* footer copyright year follows the calendar, so it turns to 2027 on 1 January by itself */
document.querySelectorAll('footer span').forEach(e=>{e.textContent=e.textContent.replace(/©\s*\d{4}/,'© '+Math.max(2026,new Date().getFullYear()))});
