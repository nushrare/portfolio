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

 const audio=document.querySelector('#anushka-voice'),dock=document.querySelector('.voice-dock'),button=document.querySelector('[data-voice-toggle]'),entry=document.querySelector('#voice-entry');
 if(!audio||!dock||!button||!entry)return;
 document.documentElement.classList.add('voice-ready');
 const label=button.querySelector('[data-voice-label]'),icon=button.querySelector('[data-voice-icon]'),detail=button.querySelector('[data-voice-detail]'),status=document.querySelector('#voice-status');
 const text={play:hi?'Her की आवाज़ सुनें':'Listen to Her',pause:hi?'आवाज़ रोकें':'Pause Her voice',resume:hi?'फिर से सुनें':'Resume Her voice',replay:hi?'दोबारा सुनें':'Replay Her voice',failed:hi?'रिकॉर्डिंग अभी नहीं चल सकी। फिर से कोशिश करें।':'The recording could not start. Try the play control.'};
 let failed=false;
 const sync=()=>{const playing=!audio.paused&&!audio.ended;label.textContent=failed?(hi?'आवाज़ फिर से चलाएँ':'Try Her voice again'):playing?text.pause:audio.ended?text.replay:audio.currentTime>0?text.resume:text.play;button.setAttribute('aria-label',label.textContent);button.setAttribute('aria-pressed',String(playing));icon.innerHTML=playing?'<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor"/>':'<path d="m7 4 13 8-13 8z" fill="currentColor"/>';detail.textContent=hi?'मूल परिचय · English':'Recorded introduction · English';};
 const mobileLabel=button.querySelector('[data-voice-mobile-label]');const syncMobile=()=>{if(mobileLabel)mobileLabel.textContent=failed?(hi?'फिर कोशिश करें':'Retry'):!audio.paused&&!audio.ended?(hi?'रोकें':'Pause'):audio.ended?(hi?'फिर सुनें':'Replay'):audio.currentTime>0?(hi?'फिर सुनें':'Resume'):(hi?'सुनें':'Play');};['play','pause','ended','loadedmetadata','error'].forEach(e=>audio.addEventListener(e,syncMobile));syncMobile();
 const play=async()=>{failed=false;try{await audio.play();status.textContent='';}catch(error){failed=true;status.textContent=text.failed;}sync();syncMobile();};
 button.addEventListener('click',()=>{if(audio.paused||audio.ended){if(audio.ended)audio.currentTime=0;play();}else audio.pause();});
 ['play','pause','ended','loadedmetadata'].forEach(e=>audio.addEventListener(e,sync));audio.addEventListener('error',()=>{failed=true;status.textContent=text.failed;sync();});
 const enter=(withVoice)=>{try{sessionStorage.setItem('portfolio-voice-entry','seen');}catch(error){}entry.close();dock.hidden=false;if(withVoice)play();else audio.pause();document.querySelector('.portrait-lettering a')?.focus({preventScroll:true});};
 entry.querySelector('[data-enter-voice]').addEventListener('click',()=>enter(true));entry.querySelector('[data-enter-silent]').addEventListener('click',()=>enter(false));entry.addEventListener('cancel',event=>{event.preventDefault();enter(false);});
 entry.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const first=entry.querySelector('[data-enter-voice]'),last=entry.querySelector('[data-enter-silent]');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
 let seen=false;try{seen=sessionStorage.getItem('portfolio-voice-entry')==='seen';}catch(error){}
 const reviewEntry=new URLSearchParams(location.search).get('voice')==='choose';
 if(reviewEntry||(!seen&&(!location.hash||location.hash==='#about'))){dock.hidden=true;entry.showModal();}else dock.hidden=false;

 const footer=document.querySelector('.closing-footer');
 if(footer){let pending=false;const place=()=>{pending=false;const bottom=parseFloat(getComputedStyle(dock).bottom)||16;const lift=Math.max(0,innerHeight-footer.getBoundingClientRect().top-bottom+12);dock.style.setProperty('--voice-footer-lift',lift.toFixed(2)+'px');};const queue=()=>{if(!pending){pending=true;requestAnimationFrame(place);}};['scroll','resize','pageshow','load'].forEach(e=>addEventListener(e,queue,{passive:true}));new ResizeObserver(queue).observe(footer);place();}
 addEventListener('pagehide',()=>audio.pause());sync();
})();
