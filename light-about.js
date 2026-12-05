(() => {
 const header=document.querySelector('.structure-header'),portrait=document.querySelector('.portrait-opening');
 if(portrait&&header){
  const update=()=>header.toggleAttribute('data-over-portrait',portrait.getBoundingClientRect().bottom>header.getBoundingClientRect().height);
  update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('pageshow',update);addEventListener('popstate',update);
  new ResizeObserver(update).observe(portrait);
  document.querySelectorAll('.language-choice a').forEach(a=>a.addEventListener('click',()=>{a.hash=location.hash;}));
 }
})();

