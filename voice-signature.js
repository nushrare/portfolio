/* Optional original audio; scrolling only places the control, never changes playback. */
(() => {
 const audio=document.querySelector('#anushka-voice'),dock=document.querySelector('.voice-signature'),button=dock?.querySelector('[data-voice-toggle]'),entry=document.querySelector('#voice-entry'),slot=document.querySelector('.voice-signature-slot');
 if(!audio||!dock||!button||!entry||!slot)return;
 const hi=document.documentElement.lang==='hi',status=document.querySelector('#voice-status'),action=button.querySelector('[data-voice-action]');
 const words=hi?{play:'चलाएँ',pause:'रोकें',resume:'फिर चलाएँ',replay:'दोबारा सुनें',retry:'फिर कोशिश करें',failed:'रिकॉर्डिंग नहीं चल सकी। आवाज़ के चिह्न से फिर कोशिश करें।',language:'मूल रिकॉर्डिंग अंग्रेज़ी में'}:{play:'Play',pause:'Pause',resume:'Resume',replay:'Replay',retry:'Retry',failed:'The recording could not start. Try the voice signature again.',language:'Recorded in English'};
 let failed=false,previous='',pending=false;
 const place=()=>{
  pending=false;
  // Measure the fixed insets before anchoring; the two positions meet exactly.
  dock.dataset.docked='false';
  const fixed=dock.getBoundingClientRect(),target=slot.getBoundingClientRect();
  dock.style.setProperty('--voice-slot-left',target.left+'px');
  dock.style.setProperty('--voice-fixed-left',fixed.left+'px');
  dock.dataset.docked=String(target.top<=fixed.top);
  const rect=dock.getBoundingClientRect();dock.dataset.onscreen=String(rect.bottom>0&&rect.top<innerHeight);dock.dataset.inactive=String(document.hidden);
 };
 const queue=()=>{if(!pending){pending=true;requestAnimationFrame(place);}};
 const sync=()=>{
  const playing=!audio.paused&&!audio.ended;
  const state=failed?'retry':playing?'pause':audio.ended?'replay':audio.currentTime>0?'resume':'play';
  dock.dataset.state=playing?'playing':state;action.textContent=words[state];
  const label=hi?'Her voice signature — '+words[state]+'। '+words.language:words[state]+' Her voice signature — '+words.language;
  button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(playing));
  if(state!==previous){status.textContent=failed?words.failed:label;previous=state;}
  queue();
 };
 const play=async()=>{failed=false;try{await audio.play();}catch(error){failed=true;}sync();};
 button.addEventListener('click',()=>{if(audio.paused||audio.ended){if(audio.ended)audio.currentTime=0;play();}else audio.pause();});
 ['play','pause','ended','loadedmetadata'].forEach(e=>audio.addEventListener(e,sync));
 audio.addEventListener('error',()=>{failed=true;sync();});
 const enter=withVoice=>{try{sessionStorage.setItem('portfolio-voice-entry','seen');}catch(error){}entry.close();dock.hidden=false;if(withVoice)play();else audio.pause();document.querySelector('.portrait-lettering a')?.focus({preventScroll:true});queue();};
 entry.querySelector('[data-enter-voice]').addEventListener('click',()=>enter(true));entry.querySelector('[data-enter-silent]').addEventListener('click',()=>enter(false));
 entry.addEventListener('cancel',event=>{event.preventDefault();enter(false);});
 entry.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const first=entry.querySelector('[data-enter-voice]'),last=entry.querySelector('[data-enter-silent]');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
 document.documentElement.classList.add('voice-ready');
 let seen=false;try{seen=sessionStorage.getItem('portfolio-voice-entry')==='seen';}catch(error){}
 const force=new URLSearchParams(location.search).get('voice')==='choose';
 if(force||(!seen&&(!location.hash||location.hash==='#about'))){dock.hidden=true;entry.showModal();}else dock.hidden=false;
 ['scroll','resize','pageshow','load'].forEach(e=>addEventListener(e,queue,{passive:true}));document.addEventListener('visibilitychange',queue);new ResizeObserver(queue).observe(document.querySelector('main'));addEventListener('pagehide',()=>audio.pause());
 sync();place();
})();
