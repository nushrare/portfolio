(() => {
 const root=document.querySelector('.ribbon-toolkit');if(!root)return;
 const view=root.querySelector('.ribbon-window'),filters=root.querySelector('.ribbon-categories'),buttons=[...filters.querySelectorAll('[data-ribbon-category]')],groups=[...root.querySelectorAll('[data-ribbon-group]')],status=root.querySelector('.ribbon-status'),pause=root.querySelector('.ribbon-motion'),hi=document.documentElement.lang==='hi';
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 const expand=root.querySelector('.toolkit-expand');
 let expanded=false,saved=null,transition=null;
 let active=groups[0],cycle=0,overflow=false,userPaused=false,manualPaused=false,hovered=false,focused=false,raf=0,last=0,position=0,drag=null,suppressClick=false;
 const still=()=>reduced.matches||new URLSearchParams(location.search).get('motion')==='reduce';
 const originals=g=>[...g.querySelectorAll('.tool-item:not([data-ribbon-clone])')];
 const removeCopies=()=>groups.forEach(g=>g.querySelectorAll('[data-ribbon-clone]').forEach(e=>e.remove()));
 const running=()=>!expanded&&overflow&&!still()&&!userPaused&&!manualPaused&&!hovered&&!focused&&!document.hidden;
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
 function sync(){
  root.dataset.state=running()?'moving':'paused';root.dataset.manualPaused=String(manualPaused);
  pause.hidden=expanded||!overflow||still();pause.disabled=expanded||!overflow||still();pause.textContent=userPaused||manualPaused?(hi?'फिर चलाएँ':'Resume'):(hi?'रोकें':'Pause');pause.setAttribute('aria-label',hi?(userPaused||manualPaused?'टूल पंक्ति की स्वचालित गति फिर चलाएँ':'टूल पंक्ति की स्वचालित गति रोकें'):(userPaused||manualPaused?'Resume automatic tool movement':'Pause automatic tool movement'));
  if(running()&&!raf)raf=requestAnimationFrame(tick);else if(!running())stop();
 }
 function tick(now){
  raf=0;if(!running()){sync();return;}if(!last)position=view.scrollLeft;else{position+=Math.min(50,now-last)*.028;if(cycle&&position>=cycle)position-=cycle;view.scrollLeft=position;}last=now;raf=requestAnimationFrame(tick);
 }
 function measure(){
  if(expanded){sync();return;}
  stop();removeCopies();view.scrollLeft=0;const rows=originals(active),list=active.querySelector('ul');
  const natural=list.scrollWidth;overflow=active.dataset.ribbonGroup==='design'?rows.length>1:natural>view.clientWidth+2;cycle=0;root.dataset.overflow=String(overflow);view.tabIndex=overflow?0:-1;
  if(overflow&&!still()){
   // Keep enough repeated tools to fill wide windows throughout an entire loop.
   for(let repeat=0;repeat<Math.max(1,Math.ceil(view.clientWidth/Math.max(1,natural)));repeat++){rows.forEach(row=>{const copy=row.cloneNode(true);copy.dataset.ribbonClone='true';copy.setAttribute('aria-hidden','true');copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1);copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));list.append(copy);});}
   cycle=list.querySelector('[data-ribbon-clone]').offsetLeft-rows[0].offsetLeft;
  }
  sync();
 }
 function select(key){
  if(expanded){unfold(false,key);return;}
  stop();active=groups.find(g=>g.dataset.ribbonGroup===key)||groups[0];groups.forEach(g=>g.hidden=g!==active);buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ribbonCategory===active.dataset.ribbonGroup)));
  const label=buttons.find(b=>b.dataset.ribbonCategory===active.dataset.ribbonGroup).textContent.trim(),count=originals(active).length;
  status.textContent=hi?`${label} · ${count} टूल`:`${label} · ${count} tools`;view.setAttribute('aria-label',hi?`${label} के टूल; क्षैतिज रूप से स्क्रॉल करें`:`${label} tools; scroll horizontally`);measure();
 }
 function unfold(next,key){
  transition?.cancel();stop();const oldHeight=view.getBoundingClientRect().height;
  if(next){
   saved={key:active.dataset.ribbonGroup,scroll:view.scrollLeft};expanded=true;root.dataset.expanded='true';removeCopies();
   groups.forEach(g=>g.hidden=g.dataset.ribbonGroup==='all');
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ribbonCategory==='all')));
   view.tabIndex=-1;view.setAttribute('aria-label',hi?'श्रेणियों के अनुसार पूरा टूलकिट':'Complete toolkit, grouped by category');
   filters.setAttribute('aria-label',hi?'टूल पंक्ति पर लौटने के लिए श्रेणी चुनें':'Choose a category to return to the ribbon');
   status.textContent=hi?'सभी · 30 टूल · पूरा टूलकिट':'All · 30 tools · Complete toolkit';sync();
  }else{
   expanded=false;delete root.dataset.expanded;
   filters.setAttribute('aria-label',hi?'टूल श्रेणी चुनें':'Choose a tool category');
   select(key||saved?.key||'design');
   if(saved&&(!key||key===saved.key))view.scrollLeft=Math.min(saved.scroll,view.scrollWidth-view.clientWidth);
   sync();
  }
  expand.setAttribute('aria-expanded',String(next));expand.textContent=hi?(next?'टूल पंक्ति पर लौटें':'पूरा टूलकिट देखें'):(next?'Return to ribbon':'See the full toolkit');
  const newHeight=view.getBoundingClientRect().height;
  if(!still()&&typeof view.animate==='function'){
   transition=view.animate([{height:oldHeight+'px',overflow:'hidden'},{height:newHeight+'px',overflow:'hidden'}],{duration:240,easing:'cubic-bezier(.22,.65,.25,1)'});
   transition.onfinish=()=>{transition=null;};
  }
 }
 function manual(){manualPaused=true;sync();}
 function fallback(){transition?.cancel();expanded=false;delete root.dataset.expanded;expand.hidden=true;stop();overflow=false;cycle=0;userPaused=true;manualPaused=true;removeCopies();delete root.dataset.enhanced;delete root.dataset.overflow;groups.forEach(g=>{if(g.dataset.ribbonGroup==='all')g.remove();else g.hidden=false;});filters.hidden=true;pause.hidden=true;view.removeAttribute('tabindex');status.textContent=hi?'30 टूल':'30 tools';}
 try{
  if(typeof requestAnimationFrame!=='function')return;
  const combined=document.createElement('div');combined.className='ribbon-group';combined.dataset.ribbonGroup='all';const combinedHeading=document.createElement('h4');combinedHeading.textContent=hi?'सभी':'All';const combinedList=document.createElement('ul');combinedList.className='tool-grid';groups.forEach(g=>originals(g).forEach(row=>combinedList.append(row.cloneNode(true))));combined.append(combinedHeading,combinedList);groups[0].before(combined);groups.unshift(combined);

  expand.hidden=false;expand.addEventListener('click',()=>unfold(!expanded));
  filters.addEventListener('click',e=>{const b=e.target.closest('[data-ribbon-category]');if(b)select(b.dataset.ribbonCategory);});
  pause.addEventListener('click',()=>{if(userPaused||manualPaused){userPaused=false;manualPaused=false;}else userPaused=true;sync();});
  root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fine.matches){hovered=true;sync();}});root.addEventListener('pointerleave',()=>{hovered=false;sync();});
  root.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible');sync();});root.addEventListener('keydown',()=>{focused=true;sync();});root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;sync();}});
  view.addEventListener('wheel',e=>{if(!expanded&&overflow&&(Math.abs(e.deltaX)>1||e.shiftKey))manual();},{passive:true});
  view.addEventListener('pointerdown',e=>{suppressClick=false;if(expanded||!overflow)return;manual();if(e.pointerType==='mouse'&&e.button===0)drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:view.scrollLeft,active:false};});
  view.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active){if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;return;}if(Math.abs(dx)<8)return;drag.active=true;root.dataset.dragging='true';view.setPointerCapture(e.pointerId);}e.preventDefault();view.scrollLeft=drag.start-dx;});
  const end=()=>{if(drag?.active)suppressClick=true;if(drag&&view.hasPointerCapture(drag.id))view.releasePointerCapture(drag.id);drag=null;delete root.dataset.dragging;};view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);view.addEventListener('pointerleave',()=>{if(drag&&!drag.active)drag=null;});view.addEventListener('dragstart',e=>e.preventDefault());view.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},true);
  view.addEventListener('keydown',e=>{if(!expanded&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();manual();if(e.key==='Home')view.scrollLeft=0;else if(e.key==='End'){const rows=originals(active),lastRow=rows[rows.length-1];view.scrollLeft=lastRow.offsetLeft+lastRow.offsetWidth+16-view.clientWidth;}else view.scrollLeft+=e.key==='ArrowRight'?180:-180;}});
  reduced.addEventListener('change',measure);fine.addEventListener('change',()=>{hovered=false;sync();});document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);
  root.dataset.enhanced='true';filters.hidden=false;select('design');let width=view.clientWidth;new ResizeObserver(()=>{if(view.clientWidth!==width){width=view.clientWidth;measure();}}).observe(view);
 }catch{fallback();}
})();

/* A decorative cursor glow on service cards; no new controls or tab stops. */
(() => {const fine=matchMedia('(hover:hover) and (pointer:fine)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');document.querySelectorAll('body[data-page="expertise"] .skills-services li').forEach(card=>{card.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||e.pointerType!=='mouse')return;const r=card.getBoundingClientRect();card.style.setProperty('--card-x',`${e.clientX-r.left}px`);card.style.setProperty('--card-y',`${e.clientY-r.top}px`);},{passive:true});card.addEventListener('pointerleave',()=>{card.style.removeProperty('--card-x');card.style.removeProperty('--card-y');});});})();

