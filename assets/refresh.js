/* Progressive, dependency-free refinements. Native WordPress forms remain native. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motion=!reduced.matches,frame=0;
const progress=document.createElement('div');progress.className='sp-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
const hero=$('.home .fusion-page-title-bar');
if(hero){const bg=getComputedStyle(hero).backgroundImage;if(bg!=='none'){hero.classList.add('sp-motion-hero');const layer=document.createElement('div');layer.className='sp-hero-bg';layer.style.backgroundImage=bg;layer.setAttribute('aria-hidden','true');hero.prepend(layer);hero.style.backgroundImage='none';const controls=document.createElement('div');controls.className='sp-motion-controls';const btn=document.createElement('button');btn.type='button';btn.textContent=motion?'Pause motion':'Enable motion';btn.setAttribute('aria-pressed',String(!motion));controls.append(btn);hero.append(controls);btn.addEventListener('click',()=>{motion=!motion;btn.textContent=motion?'Pause motion':'Enable motion';btn.setAttribute('aria-pressed',String(!motion));document.body.classList.toggle('sp-motion-off',!motion);schedule()})}}
document.body.classList.toggle('sp-motion-off',!motion);
function update(){frame=0;const y=window.scrollY,total=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--sp-scroll',String(total>0?y/total:0));document.body.classList.toggle('sp-scrolled',y>80);if(hero&&motion)document.documentElement.style.setProperty('--sp-hero-shift',Math.min(y*.13,75)+'px')}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();reduced.addEventListener('change',()=>{motion=!reduced.matches;document.body.classList.toggle('sp-motion-off',!motion);schedule()});
const top=document.createElement('button');top.className='sp-backtop';top.type='button';top.textContent='↑';top.setAttribute('aria-label','Back to top');document.body.append(top);top.addEventListener('click',()=>{window.scrollTo({top:0,behavior:motion?'smooth':'instant'});const skip=$('.sp-brand,.fusion-logo-link');if(skip)skip.focus({preventScroll:true})});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('sp-pending');observer.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px -24px 0px'});$$('#main .fusion-fullwidth,#main article.post,#main > section').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight&&el.getBoundingClientRect().height>40){el.classList.add('sp-reveal','sp-pending');observer.observe(el)}})}
// Static preview interactions. Existing WordPress runtime keeps its own forms, menus and search.
if(!document.body.classList.contains('sp-preview'))return;
const menu=$('.sp-menu-button'),nav=$('#sp-nav');
function closeMenus(){ $$('.sp-dropdown').forEach(b=>b.setAttribute('aria-expanded','false')) }
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('sp-open',open);if(!open)closeMenus()});
$$('.sp-dropdown').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';closeMenus();b.setAttribute('aria-expanded',String(open))}));
document.addEventListener('click',e=>{if(!e.target.closest('.sp-header')){closeMenus();nav?.classList.remove('sp-open');menu?.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const opened=$('.sp-dropdown[aria-expanded=true]');if(opened){closeMenus();opened.focus()}else if(nav?.classList.contains('sp-open')){nav.classList.remove('sp-open');menu.setAttribute('aria-expanded','false');menu.focus()}}});
$$('.sp-partners').forEach(box=>{const rail=$('.sp-partner-rail',box),pause=$('.sp-partner-pause',box);let paused=reduced.matches,hover=false,last=0,carry=0;const originals=[...rail.children];if(!originals.length)return;originals.forEach(im=>{const clone=im.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.alt='';rail.append(clone)});function setPause(v){paused=v;pause.textContent=v?'Resume logos':'Pause logos';pause.setAttribute('aria-pressed',String(v))}setPause(paused);pause.addEventListener('click',()=>setPause(!paused));rail.addEventListener('mouseenter',()=>hover=true);rail.addEventListener('mouseleave',()=>hover=false);rail.addEventListener('focusin',()=>hover=true);rail.addEventListener('focusout',()=>hover=false);rail.addEventListener('touchstart',()=>setPause(true),{passive:true});$('.sp-partner-prev',box).addEventListener('click',()=>{setPause(true);rail.scrollBy({left:-334,behavior:motion?'smooth':'instant'})});$('.sp-partner-next',box).addEventListener('click',()=>{setPause(true);rail.scrollBy({left:334,behavior:motion?'smooth':'instant'})});function tick(now){const dt=Math.min(now-last,50);last=now;if(!paused&&!hover&&!document.hidden&&rail.getBoundingClientRect().top<innerHeight&&rail.getBoundingClientRect().bottom>0){carry+=dt*.026;if(carry>=1){rail.scrollLeft+=Math.floor(carry);carry%=1}const cycle=originals.length*(originals[0].getBoundingClientRect().width+parseFloat(getComputedStyle(rail).gap));if(rail.scrollLeft>=cycle)rail.scrollLeft-=cycle}requestAnimationFrame(tick)}requestAnimationFrame(tick)});
const dialog=document.createElement('dialog');dialog.className='sp-search-dialog';dialog.setAttribute('aria-labelledby','sp-search-title');dialog.innerHTML='<div class="sp-search-head"><h2 id="sp-search-title">Search Spartec</h2><button type="button" class="sp-search-close" aria-label="Close search">×</button></div><label for="sp-search-input">What are you looking for?</label><input id="sp-search-input" type="search" placeholder="Search services, materials, articles…" autocomplete="off"><div class="sp-search-status" role="status">Search across all pages in this preview.</div><div class="sp-search-results"></div>';document.body.append(dialog);const input=$('input',dialog),results=$('.sp-search-results',dialog),status=$('.sp-search-status',dialog);let opener=null;
function search(){const q=input.value.trim().toLowerCase();results.replaceChildren();if(!q){status.textContent='Search across all pages in this preview.';return}const terms=q.split(/\s+/);const matches=(window.SPARTEC_SEARCH||[]).map(item=>({...item,score:terms.reduce((v,t)=>v+(item.title.toLowerCase().includes(t)?8:0)+(item.text.toLowerCase().includes(t)?1:0),0)})).filter(item=>terms.every(t=>(item.title+' '+item.text).toLowerCase().includes(t))).sort((a,b)=>b.score-a.score);status.textContent=matches.length?`${matches.length} results for “${input.value.trim()}”`:'No results. Try “carbon”, “trimming” or “engineering”.';matches.slice(0,40).forEach(item=>{const a=document.createElement('a');a.href=(document.body.dataset.root||'./')+item.path;a.textContent=item.title;const snippet=document.createElement('small');let idx=item.text.toLowerCase().indexOf(terms[0]);snippet.textContent=(idx>50?'…':'')+item.text.slice(Math.max(0,idx-50),Math.max(0,idx-50)+190)+'…';a.append(snippet);results.append(a)})}
function showSearch(q='',from=document.activeElement){opener=from;dialog.showModal();input.value=q;search();input.focus()}
$$('.sp-search-button').forEach(b=>b.addEventListener('click',()=>showSearch('',b)));$('.sp-search-close',dialog).addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});input.addEventListener('input',search);$$('.sp-inline-search').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();showSearch($('input[name=s]',f)?.value||'')}));
// Anchor navigation uses native history and honors reduced motion.
$$('a[href^="#"]').forEach(a=>{if(a.getAttribute('href')==='#')a.addEventListener('click',e=>e.preventDefault())});
})();
document.querySelectorAll('.sp-play-video').forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.title='Spartec: Part Trimming & Composite Tooling';frame.src='https://www.youtube-nocookie.com/embed/YOP9AHLJ7DM?autoplay=1&rel=0';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.allowFullscreen=true;button.parentElement.replaceChildren(frame)}));


/* Shared editorial motion: elements remain visible if JS or observers fail. */
(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(!('IntersectionObserver' in window))return;
const selector='.division-card,.cap-card,.sp-market-section,.sc-process,.sp-who-work-grid>a,.division-topics>article,.market-list>a,.reasons>li,.next-intro>div,.sp-approach-layout>div,.sp-approach-layout>figure,.sp-who-story>div,.sp-who-facilities>div,.sc-intro>div,.sc-related-links>a,.sp-who-hero-copy,.sc-hero-copy,.sp-mini-hero,.division-detail';
const items=[...document.querySelectorAll(selector)];
const observer=new IntersectionObserver(entries=>{
  entries.filter(e=>e.isIntersecting).forEach((e,i)=>{
    observer.unobserve(e.target);
    if(reduce.matches||e.target.contains(document.activeElement))return;
    e.target.style.setProperty('--sp-motion-delay',Math.min(i,4)*65+'ms');
    e.target.classList.add('sp-cinema-item');
    e.target.addEventListener('animationend',()=>{e.target.classList.remove('sp-cinema-item');e.target.style.removeProperty('--sp-motion-delay')},{once:true});
  });
},{threshold:0,rootMargin:'0px 0px -30px 0px'});
items.forEach(el=>observer.observe(el));
reduce.addEventListener('change',()=>{if(reduce.matches)items.forEach(el=>{el.classList.remove('sp-cinema-item');el.style.removeProperty('--sp-motion-delay')})});
})();


/* Corporate identity: identify both entities without assigning a US address. */
(()=>{'use strict';
document.querySelectorAll('.f-contact-wrap, .sp-mini-footer').forEach(box=>{
  if(box.querySelector('.sp-us-entity'))return;
  const name=[...box.querySelectorAll('p,strong')].find(el=>/^Spartec Composites Inc\.?\s*$/.test(el.textContent.trim()));
  if(!name)return;
  const label=document.createElement('p');
  label.className='sp-us-entity';label.style.marginTop='12px';label.style.fontSize='13px';label.style.lineHeight='1.5';
  label.textContent='Spartec Composites USA Inc.';
  const contact=name.parentElement;
  if(box.classList.contains('sp-mini-footer'))contact.append(label);else box.append(label);
});
document.querySelectorAll('.fusion-copyright-notice span').forEach(el=>{
  if(el.childElementCount===0&&/^Spartec Composites Inc\.?\s*©\s*$/.test(el.textContent.trim()))el.textContent='© Spartec Composites Inc. | Spartec Composites USA Inc.';
});
})();
