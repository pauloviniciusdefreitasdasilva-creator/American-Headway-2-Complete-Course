(function(){
  'use strict';
  const key='ah2_theme';
  const buttons=()=>Array.from(document.querySelectorAll('[data-theme-toggle]'));
  function apply(theme){
    const dark=theme==='dark';
    document.body.classList.toggle('dark',dark);
    document.documentElement.dataset.theme=dark?'dark':'light';
    const themeMeta=document.querySelector('meta[name="theme-color"]');
    if(themeMeta) themeMeta.setAttribute('content',dark?'#111824':'#203c68');
    buttons().forEach(button=>{
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark?'Activate light mode':'Activate dark mode');
      button.innerHTML=dark?'☀ <span>Light mode</span>':'☾ <span>Dark mode</span>';
    });
  }
  let saved='light';
  try{saved=localStorage.getItem(key)||'light';}catch(e){}
  apply(saved);
  buttons().forEach(button=>button.addEventListener('click',()=>{
    const next=document.body.classList.contains('dark')?'light':'dark';
    try{localStorage.setItem(key,next);}catch(e){}
    apply(next);
  }));
  window.addEventListener('storage',event=>{
    if(event.key===key) apply(event.newValue==='dark'?'dark':'light');
  });
})();