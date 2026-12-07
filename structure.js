(() => {
'use strict';
const hi=document.documentElement.lang==='hi';
const suffix=hi?'-hi':'';
const file=name=>name==='home'?(hi?'hindi.html':'index.html'):name+suffix+'.html';
const dialogs=[...document.querySelectorAll('.portfolio-panel')];
let opener=null;
function openPanel(name,trigger){
 const next=document.getElementById('panel-'+name);if(!next)return;
 const previous=dialogs.find(d=>d.open);
 const original=opener;
 if(previous)previous.close();
 opener=original&&trigger?.closest('dialog')?original:trigger;
 document.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.panel===name)));
 next.showModal();
 requestAnimationFrame(()=>next.querySelector(name==='search'?'input':'.panel-close')?.focus());
 if(name==='search')loadSearch();
}
document.querySelectorAll('[data-panel]').forEach(button=>{
 button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','panel-'+button.dataset.panel);button.setAttribute('aria-expanded','false');
 button.addEventListener('click',()=>openPanel(button.dataset.panel,button));
});
for(const d of dialogs){
 d.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();d.close();return;}
  if(event.key!=='Tab')return;
  const stops=[...d.querySelectorAll('a[href],button,input,textarea,select,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);
  const first=stops[0],last=stops[stops.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 },true);

 d.querySelector('.panel-close').addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
 d.addEventListener('close',()=>{if(!dialogs.some(x=>x.open)){document.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-expanded','false'));opener?.focus();opener=null;}});
}
// Preserve legacy anchors while providing real, directly addressable destinations.
const legacy={about:'meet',beyond:'beyond',skills:'expertise'};
if(document.body.dataset.page==='home'&&legacy[location.hash.slice(1)])location.replace(file(legacy[location.hash.slice(1)]));
function filterProjects(){
 const controls=[...document.querySelectorAll('[data-project-filter]')];if(!controls.length)return;
 const allowed=['all','design','development','3d','favourites'];
 const requested=new URL(location.href).searchParams.get('filter');
 const filter=allowed.includes(requested)?requested:'all';
 controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.projectFilter===filter)));
 document.querySelectorAll('.language-choice a').forEach(a=>{const u=new URL(a.href);u.searchParams.set('filter',filter);a.href=u.href;});
 const cards=[...document.querySelectorAll('#work article')];let count=0;
 cards.forEach(card=>{
  const id=card.id.replace('project-','');
  const categories=card.dataset.projectCategories?card.dataset.projectCategories.split(/\s+/):id==='anuraga'?['development','design']:['safeway','checkless','craigslist'].includes(id)?['design']:['development'];
  const show=filter==='all'||(filter==='favourites'?id==='anuraga':categories.includes(filter));
  const box=card.closest('li')||card.closest('.project-feature-wrap');box.hidden=!show;if(show)count++;
 });
 document.querySelectorAll('.project-group').forEach(g=>g.hidden=![...g.querySelectorAll('li')].some(li=>!li.hidden));
 document.querySelector('.filter-status').textContent=hi?`${count} परियोजनाएँ`:`${count} ${count===1?'project':'projects'}${filter==='favourites'?' · Anushka’s selection':''}`;
}
document.querySelectorAll('[data-project-filter]').forEach(b=>b.addEventListener('click',()=>{
 const url=new URL(location.href);url.searchParams.set('filter',b.dataset.projectFilter);history.pushState(null,'',url);filterProjects();
}));
window.addEventListener('popstate',filterProjects);filterProjects();
let searchData=null,loading=null;
const field=document.getElementById('search-query'),results=document.getElementById('search-results'),status=document.getElementById('search-status');
async function loadSearch(){
 if(searchData)return;
 if(!loading)loading=fetch('search-index.json').then(r=>{if(!r.ok)throw Error('search');return r.json();}).then(data=>searchData=data.filter(x=>x.lang===(hi?'hi':'en'))).catch(()=>{status.textContent=hi?'खोज लोड नहीं हुई। कृपया फिर कोशिश करें।':'Search could not load. Please try again.';loading=null;});
 await loading;if(searchData)search();
}
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase();
function search(){
 if(!searchData)return;
 const q=normalize(field.value.trim());results.replaceChildren();
 if(!q){status.textContent=hi?'परियोजनाओं, कौशल और मेरे बारे में खोजें।':'Find projects, skills, and more about me.';return;}
 const terms=q.split(/\s+/);
 const matches=searchData.map(x=>({...x,score:terms.every(t=>normalize(x.text+' '+x.title).includes(t))?terms.reduce((n,t)=>n+(normalize(x.title).includes(t)?10:1),0):0})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
 // One most relevant result per URL, preserving section anchors.
 const unique=[...new Map(matches.map(x=>[x.url,x])).values()];
 status.textContent=unique.length?(hi?`${unique.length} परिणाम`:`${unique.length} ${unique.length===1?'result':'results'}`):(hi?'कोई परिणाम नहीं। दूसरा शब्द खोजें।':'No results. Try a project name, tool, or another topic.');
 for(const x of unique){
  const a=document.createElement('a');a.href=x.url;a.className='search-result';
  const title=document.createElement('strong');title.textContent=x.title;
  const context=document.createElement('span');const pos=normalize(x.text).indexOf(terms[0]);const start=Math.max(0,pos-45);context.textContent=(start?'… ':'')+x.text.slice(start,start+190)+(x.text.length>start+190?'…':'');
  a.append(title,context);results.append(a);
 }
}
field?.addEventListener('input',search);
document.getElementById('portfolio-search')?.addEventListener('submit',e=>{e.preventDefault();search();});
document.getElementById('portfolio-search')?.addEventListener('reset',()=>{requestAnimationFrame(()=>{search();field.focus();});});
// Mark the current destination without marking project filter choices as pages.
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.structure-header a,.structure-footer nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
})();
