(() => {
 const root=document.documentElement;
 const panel=document.querySelector('.type-study-panel');
 const title=document.querySelector('#about-title');
 const lead=document.querySelector('.about-story > .large');
 const intro=document.querySelector('.landing-intro');
 const copy=document.querySelector('.about-copy');
 const original={title:title.innerHTML,lead:lead.innerHTML,intro:intro.innerHTML,copy:copy.innerHTML};
 const directions={
  editorial:{title:'A way of seeing.',intro:'An eye for feeling. A mind for making.',lead:'I came to design through code. My way of seeing grew beyond the screen.',copy:'<p>Modelling taught me to notice a first impression. Public speaking taught me to consider what stays. In interaction design, I bring those perspectives together: how an experience feels, how it works, and how people find their way through it.</p><p>I’m from India, now based in Toronto. Moving between the two made me more aware of what people are expected to figure out for themselves. That question runs through my work—from navigating a city to understanding the cost of studying abroad.</p>',note:'Editorial · Cormorant Garamond + Manrope · Composed, personal, quietly confident.'},
  soft:{title:'How I found my way here.',intro:'Curiosity brought me here. Making keeps me here.',lead:'Code was my beginning. Design gave me another way to understand people.',copy:'<p>I pay attention to first impressions, and to what happens after them. Modelling and public speaking have both shaped that habit. Designing for a screen lets me carry it into the things I make.</p><p>I’m a designer and developer from India, now living in Toronto. Moving here made me notice the small uncertainties of being new somewhere. My projects often begin with those everyday questions: what would help someone understand, decide, or feel more at ease?</p>',note:'Sensitive · Fraunces + Manrope · Reflective, warm, conversational.'},
  studio:{title:'Perspective into practice.',intro:'From first impression to working interaction.',lead:'I design and build digital experiences, bringing code, visual communication, and human behaviour together.',copy:'<p>My starting point was code. Interaction design expanded how I think about the people using what I build. Modelling sharpened my attention to presentation; public speaking made me consider how a message is received.</p><p>Based in Toronto and originally from India, I work across research, interface design, prototypes, and front-end development. I’m interested in turning complicated information and unfamiliar experiences into something people can navigate.</p>',note:'Studio · Manrope with a Cormorant signature · Direct, structured, professionally assured.'}
 };
 function show(key){
  root.dataset.typeStudy=key;
  const d=directions[key]||original;
  title.innerHTML=d.title;lead.innerHTML=d.lead;intro.innerHTML=d.intro;copy.innerHTML=d.copy;
  panel.querySelector('.type-study-note').textContent=d.note||'Original · Current published typography and wording, shown for comparison.';
  panel.querySelectorAll('[data-study]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.study===key)));
 }
 panel.addEventListener('click',e=>{const button=e.target.closest('[data-study]');if(button)show(button.dataset.study);});
 show('editorial');
})();
