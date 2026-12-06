/* About-only enhancements; native audio and normal scrolling remain fallbacks. */
(() => {
 const hi=document.documentElement.lang==='hi';
 const strip=document.querySelector('.photo-threshold'),entrance=document.querySelector('.beyond-entrance');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(strip&&entrance){
  const original=strip.querySelector('.photo-strip-crop'),controls=[...document.querySelectorAll('[data-strip-step]')],motion=document.querySelector('[data-strip-motion]');
  const track=document.createElement('div');track.className='photo-strip-track';original.before(track);track.append(original);
  let clones=[],period=0,position=0,raf=0,last=0,visible=false,hovered=false,focused=false,userPaused=false,manualPaused=false;
  const fixed=()=>reduce.matches||document.documentElement.dataset.reviewMotion==='still';
  const normalise=value=>period?period+((value-period)%period+period)%period:value;
  const sync=()=>{
   const disabled=fixed(),paused=userPaused||manualPaused;
   if(motion){motion.hidden=false;motion.disabled=disabled;motion.setAttribute('aria-pressed',String(disabled||paused));motion.textContent=disabled?(hi?'गति बंद':'Motion off'):paused?(hi?'चलाएँ':'Resume'):(hi?'रोकें':'Pause');motion.setAttribute('aria-label',disabled?(hi?'स्वचालित कैरोसेल गति बंद है':'Automatic carousel motion is off'):paused?(hi?'स्वचालित कैरोसेल गति चालू करें':'Resume automatic carousel motion'):(hi?'स्वचालित कैरोसेल गति रोकें':'Pause automatic carousel motion'));}
   controls.forEach(b=>{b.disabled=disabled?(Number(b.dataset.stripStep)<0?strip.scrollLeft<=1:strip.scrollLeft>=strip.scrollWidth-strip.clientWidth-1):false;});
  };
  const playing=()=>!fixed()&&!userPaused&&!manualPaused&&!hovered&&!focused&&visible&&!document.hidden;
  const tick=time=>{
   raf=0;if(!playing()){last=0;strip.dataset.motion='paused';return;}
   if(last){position+=(time-last)*Math.min(1,64/Math.max(1,time-last))*(innerWidth<700?28:34)/1000;const next=normalise(position);if(Math.abs(next-position)>period*.5)strip.dataset.cycles=String(Number(strip.dataset.cycles||0)+1);position=next;strip.scrollLeft=position;}
   last=time;strip.dataset.motion='running';raf=requestAnimationFrame(tick);
  };
  const schedule=()=>{sync();if(playing()){if(!raf){position=normalise(strip.scrollLeft);strip.scrollLeft=position;last=0;raf=requestAnimationFrame(tick);}}else{if(raf)cancelAnimationFrame(raf);raf=0;last=0;strip.dataset.motion=fixed()?'off':'paused';}};
  const build=()=>{
   strip.dataset.loop=String(!fixed());
   const fraction=period?((strip.scrollLeft%period)+period)%period/period:0;
   clones.forEach(c=>c.remove());clones=[];
   period=original.getBoundingClientRect().width;
   if(!fixed())for(let i=0;i<2;i++){const clone=original.cloneNode(true);clone.classList.add('photo-strip-duplicate');clone.setAttribute('aria-hidden','true');clone.inert=true;clone.querySelectorAll('img').forEach(img=>{img.alt='';img.loading='eager';});track.append(clone);clones.push(clone);}
   position=fixed()?Math.min(fraction*period,Math.max(0,period-strip.clientWidth)):period+fraction*period;strip.scrollLeft=position;schedule();
  };
  const manual=()=>{manualPaused=true;position=strip.scrollLeft;schedule();};
  ['pointerdown','touchstart','wheel','keydown'].forEach(e=>strip.addEventListener(e,manual,{passive:true}));
  strip.addEventListener('pointerenter',()=>{hovered=true;schedule();});strip.addEventListener('pointerleave',()=>{hovered=false;schedule();});
  const region=strip.parentElement;
  region.addEventListener('focusin',event=>{focused=event.target.matches(':focus-visible')||strip.contains(event.target);schedule();});region.addEventListener('focusout',event=>{if(!region.contains(event.relatedTarget)){focused=false;schedule();}});
  controls.forEach(b=>b.addEventListener('click',()=>{manual();let target=strip.scrollLeft+Number(b.dataset.stripStep)*strip.clientWidth*.7;if(!fixed()&&(target<0||target>strip.scrollWidth-strip.clientWidth)){strip.scrollLeft=normalise(strip.scrollLeft);target=strip.scrollLeft+Number(b.dataset.stripStep)*strip.clientWidth*.7;}strip.scrollTo({left:target,behavior:fixed()?'instant':'smooth'});}));
  motion?.addEventListener('click',()=>{if(userPaused||manualPaused){userPaused=false;manualPaused=false;position=normalise(strip.scrollLeft);strip.scrollLeft=position;}else userPaused=true;schedule();});
  strip.addEventListener('scroll',()=>{if(!raf)position=strip.scrollLeft;sync();},{passive:true});
  document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',build);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.02}).observe(strip);
  let resize=0;addEventListener('resize',()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(build);},{passive:true});original.querySelector('img')?.addEventListener('load',build);build();
 }

})();
