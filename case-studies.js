(() => {
 const hi=document.documentElement.lang==='hi';
 const sections=[...document.querySelectorAll('[data-case-section]')];
 const toc=document.querySelector('.case-index');
 const disclosure=toc?.querySelector('details');
 const small=matchMedia('(max-width:1050px)');
 function responsive(){if(disclosure)disclosure.open=!small.matches;}
 responsive();small.addEventListener('change',responsive);
 const links=[...document.querySelectorAll('.case-index nav a')];
 const progress=toc?.querySelector('progress');if(progress)progress.hidden=false;
 let scheduled=false;
 function sync(){
  scheduled=false;
  const header=document.querySelector('.structure-header');if(!header)return;
  const height=header.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--nav-height',height+'px');
  const hero=document.querySelector('.landing');
  header.toggleAttribute('data-over-hero',!!hero&&hero.getBoundingClientRect().bottom>height+1);
  if(!sections.length)return;
  const offset=height+(small.matches?(toc?.getBoundingClientRect().height||0):0)+26;
  let active=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<=offset)active=s;
  // Several evidence sections can share a row; honour the clicked section in that row.
  if(active.closest('.review-cost-grid')){
   const top=active.getBoundingClientRect().top;
   const peers=sections.filter(s=>s.parentElement===active.parentElement&&Math.abs(s.getBoundingClientRect().top-top)<2);
   active=peers.find(s=>'#'+s.id===location.hash)||peers[0]||active;
  }
  links.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  const activeLabel=document.querySelector('[data-current-section]');if(activeLabel)activeLabel.textContent=active.dataset.label;
  const article=document.querySelector('.case-article');if(progress&&article){const r=article.getBoundingClientRect();progress.value=Math.max(0,Math.min(100,(height-r.top)/Math.max(1,r.height-innerHeight+height)*100));}
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(sync);}}
 ['scroll','resize','pageshow','hashchange','popstate','load'].forEach(event=>window.addEventListener(event,queue,{passive:true}));
 new ResizeObserver(queue).observe(document.querySelector('.structure-header'));
 document.fonts?.ready.then(queue);sync();
 // Restore a directly requested section after font and image layout settles.
 const arrivalTarget=sections.find(s=>'#'+s.id===location.hash);
 if(arrivalTarget){
  const alignArrival=()=>requestAnimationFrame(()=>{arrivalTarget.scrollIntoView({behavior:'instant',block:'start'});sync();});
  if(document.readyState==='complete')alignArrival();else window.addEventListener('load',alignArrival,{once:true});
 }

 links.forEach(a=>a.addEventListener('click',()=>{if(small.matches)disclosure.open=false;}));
 document.querySelectorAll('.project-case-link').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('portfolio-return-filter',new URL(location.href).searchParams.get('filter')||'all');}catch{}}));
 document.querySelectorAll('.back-projects').forEach(a=>{try{const f=sessionStorage.getItem('portfolio-return-filter');if(['all','design','development','3d','favourites'].includes(f)){const u=new URL(a.href);u.searchParams.set('filter',f);a.href=u.href;}}catch{}});
 const dialog=document.querySelector('.case-lightbox');if(!dialog)return;
 let trigger;
 const image=dialog.querySelector('img'),stage=dialog.querySelector('.zoom-stage'),zoom=dialog.querySelector('[data-zoom]');
 document.querySelectorAll('[data-enlarge]').forEach(a=>a.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();trigger=a;image.src=a.href;image.alt=a.dataset.caption||a.querySelector('img')?.alt||'';
  dialog.querySelector('.case-lightbox-caption').textContent=image.alt;
  dialog.querySelector('[data-original]').href=a.href;
  stage.classList.remove('actual-size');zoom.setAttribute('aria-pressed','false');zoom.textContent=hi?'मूल आकार':'Actual size';
  dialog.showModal();dialog.querySelector('[data-close-image]').focus({preventScroll:true});
 }));
 dialog.querySelector('[data-close-image]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
 dialog.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();dialog.close();return;}
  if(event.key!=='Tab')return;
  const stops=[...dialog.querySelectorAll('a[href],button,[tabindex="0"]')].filter(x=>x.getClientRects().length);
  if(event.shiftKey&&document.activeElement===stops[0]){event.preventDefault();stops[stops.length-1].focus();}
  else if(!event.shiftKey&&document.activeElement===stops[stops.length-1]){event.preventDefault();stops[0].focus();}
 });
 zoom.addEventListener('click',()=>{const full=stage.classList.toggle('actual-size');zoom.setAttribute('aria-pressed',String(full));zoom.textContent=full?(hi?'स्क्रीन में फ़िट करें':'Fit to screen'):(hi?'मूल आकार':'Actual size');stage.focus({preventScroll:true});});
})();
