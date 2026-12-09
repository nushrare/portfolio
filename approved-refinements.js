(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
 if(new URLSearchParams(location.search).get('motion')==='reduce')document.documentElement.dataset.motion='reduce';
 const still=()=>reduced.matches||document.documentElement.dataset.motion==='reduce';
 const rail=document.querySelector('#options-work-rail');
 if(rail){
  const buttons=[...document.querySelectorAll('[data-rail-step]')];let tween=0,drag=null,suppressClick=false;
  const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
  const sync=()=>{buttons.forEach(b=>b.disabled=Number(b.dataset.railStep)<0?rail.scrollLeft<8:rail.scrollLeft>=max()-8);const view=rail.getBoundingClientRect(),card=[...rail.children].find(c=>c.getBoundingClientRect().right>view.left+20),art=card?.querySelector('.card-art');if(art){const r=art.getBoundingClientRect(),stage=rail.parentElement.getBoundingClientRect();rail.parentElement.style.setProperty('--arrow-y',`${r.top-stage.top+r.height/2}px`);}};
  const cancel=()=>{cancelAnimationFrame(tween);tween=0;delete rail.dataset.settling;};
  const travel=target=>{
   cancel();target=Math.max(0,Math.min(max(),target));
   if(still()){rail.scrollLeft=target;sync();return;}
   const from=rail.scrollLeft,delta=target-from,start=performance.now();rail.dataset.settling='true';
   const tick=now=>{const t=Math.min(1,(now-start)/620);rail.scrollLeft=from+delta*(1-Math.pow(1-t,4));if(t<1)tween=requestAnimationFrame(tick);else{tween=0;delete rail.dataset.settling;sync();}};tween=requestAnimationFrame(tick);
  };
  const step=dir=>{const pitch=rail.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).gap);travel((Math.round(rail.scrollLeft/pitch)+dir)*pitch);};
  buttons.forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.railStep))));
  rail.addEventListener('keydown',e=>{if(e.target!==rail)return;if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')travel(e.key==='Home'?0:max());else step(e.key==='ArrowRight'?1:-1);}});
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return;cancel();suppressClick=false;rail.dataset.pointerDown='true';drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:rail.scrollLeft,active:false};});
  rail.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active){if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>9){drag=null;delete rail.dataset.pointerDown;return;}if(Math.abs(dx)<9)return;drag.active=true;document.dispatchEvent(new Event('project-preview-stop'));rail.dataset.dragging='true';rail.setPointerCapture(e.pointerId);window.getSelection()?.removeAllRanges();}e.preventDefault();rail.scrollLeft=drag.start-dx;});
  const end=()=>{if(drag?.active){suppressClick=true;if(rail.hasPointerCapture(drag.id))rail.releasePointerCapture(drag.id);}drag=null;delete rail.dataset.pointerDown;delete rail.dataset.dragging;sync();};
  rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',end);rail.addEventListener('pointerleave',()=>{if(drag&&!drag.active){drag=null;delete rail.dataset.pointerDown;}});
  rail.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},true);
  rail.addEventListener('dragstart',e=>e.preventDefault());rail.addEventListener('wheel',cancel,{passive:true});
  rail.addEventListener('focusin',e=>{const a=e.target.closest('a');if(!a)return;const box=a.getBoundingClientRect(),view=rail.getBoundingClientRect();if(box.left<view.left-1)travel(rail.scrollLeft+box.left-view.left);else if(box.right>view.right+1)travel(rail.scrollLeft+box.right-view.right);});
  rail.addEventListener('scroll',sync,{passive:true});new ResizeObserver(()=>{const art=rail.querySelector('.card-art');rail.parentElement.style.setProperty('--arrow-y',`${art.getBoundingClientRect().height/2+4}px`);sync();}).observe(rail);reduced.addEventListener('change',cancel);sync();
 }
 document.querySelectorAll('.option-code-art[data-effect=ripple]').forEach(art=>{
  const target=art.querySelector('.option-screen-target');if(!target)return;
  const touch=matchMedia('(hover:none),(pointer:coarse)'),compact=matchMedia('(max-width:700px)');
  let visible=false,inside=false;
  const automatic=()=>touch.matches||compact.matches;
  const sync=()=>{
   const active=visible&&!document.hidden&&!still();
   art.dataset.illustrationActive=String(active);
   if(active&&(automatic()||inside))art.dataset.playing='true';else delete art.dataset.playing;
  };
  target.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fine.matches){inside=true;sync();}});
  const leave=()=>{inside=false;sync();};target.addEventListener('pointerleave',leave);target.addEventListener('pointercancel',leave);
  reduced.addEventListener('change',sync);fine.addEventListener('change',leave);touch.addEventListener('change',leave);compact.addEventListener('change',leave);
  document.addEventListener('visibilitychange',()=>{inside=!document.hidden&&fine.matches&&target.matches(':hover');sync();});
  window.addEventListener('pagehide',()=>{visible=false;inside=false;sync();});
  if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{for(const entry of entries){visible=entry.isIntersecting&&entry.intersectionRatio>0;if(!visible)inside=false;sync();}},{threshold:0});observer.observe(art);
  }else{
   const measure=()=>{const r=art.getBoundingClientRect();visible=r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;sync();};window.addEventListener('scroll',measure,{passive:true});window.addEventListener('resize',measure);measure();
  }
  sync();
 });
})();
