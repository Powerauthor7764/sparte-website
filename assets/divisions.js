(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const deferMotion=()=>reduced.matches||navigator.connection?.saveData;
const hero=document.querySelector('.division-hero');
if(hero){
  const slides=[...hero.querySelectorAll('.division-slide')];
  const buttons=[...hero.querySelectorAll('[data-go]')];
  const pause=hero.querySelector('.division-pause');
  const status=hero.querySelector('.division-status');
  let current=0, paused=deferMotion(), onScreen=true, timer;
  function show(next,manual=false){
    current=next;
    slides.forEach((slide,i)=>{
      slide.classList.toggle('active',i===current);
      slide.setAttribute('aria-hidden',String(i!==current));
      slide.inert=i!==current;
      buttons[i].setAttribute('aria-pressed',String(i===current));
    });
    if(manual)status.textContent=buttons[current].textContent.trim()+' selected';
  }
  function schedule(){
    clearTimeout(timer);
    const running=onScreen&&!document.hidden&&!paused;
    hero.classList.toggle('motion-paused',!running);
    pause.textContent=paused?'Play slideshow':'Pause slideshow';
    if(running)timer=setTimeout(()=>{show((current+1)%slides.length);schedule()},8000);
  }
  buttons.forEach((button,i)=>{
    const select=index=>{paused=true;show(index,true);schedule()};
    button.addEventListener('click',()=>select(i));
    button.addEventListener('keydown',event=>{
      const keys={Home:0,End:buttons.length-1,ArrowLeft:(i+buttons.length-1)%buttons.length,ArrowRight:(i+1)%buttons.length};
      if(!(event.key in keys))return;
      event.preventDefault();
      select(keys[event.key]);
      buttons[current].focus();
    });
  });
  pause.addEventListener('click',()=>{paused=!paused;schedule()});
  hero.addEventListener('focusin',e=>{if(e.target!==pause){paused=true;schedule()}});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{paused=deferMotion();schedule()});
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;schedule()},{rootMargin:'-85px 0px 0px'}).observe(hero);
  }
  show(0);
  schedule();
}

const board=document.querySelector('.division-board');
const control=document.querySelector('.tile-motion');
if(board&&control){
  const videos=[...board.querySelectorAll('video[data-src]')];
  let requested=!deferMotion(), visible=false, approaching=false;
  const active=()=>requested&&visible&&!document.hidden;
  const loading=new Set();
  const localURLs=new Map();
  function start(video){
    if(!active()||!video.hasAttribute('src')||!video.paused||video.error)return;
    video.play().catch(e=>{
      if(e.name==='AbortError')return;
      if(e.name==='NotAllowedError'&&active()){requested=false;sync()}
      else video.classList.remove('has-frame');
    });
  }
  async function prepare(video){
    if(loading.has(video)||video.hasAttribute('src'))return;
    loading.add(video);
    video.muted=true;
    let src=video.dataset.src;
    // Keep one complete local copy of each short clip. Seeking on every loop
    // must not depend on a new network range request.
    try{
      const response=await fetch(src,{credentials:'same-origin'});
      if(!response.ok||!response.headers.get('content-type')?.includes('video/mp4'))throw Error('Use native source');
      const blob=await response.blob();
      if(!blob.size)throw Error('Empty video');
      src=URL.createObjectURL(blob);
      localURLs.set(video,src);
    }catch{ /* let the native player request the original MP4 instead */ }
    loading.delete(video);
    video.preload='auto';
    video.src=src;
    if(active())start(video);
  }
  function sync(){
    const action=requested?'Pause videos':'Play videos';
    control.classList.toggle('is-playing',requested);
    control.querySelector('b').textContent=action;
    control.setAttribute('aria-label',action);
    videos.forEach(video=>{
      if(requested&&!document.hidden&&(approaching||visible))prepare(video);
      if(active())start(video);
      else if(!video.paused)video.pause();
    });
  }
  videos.forEach(video=>{
    video.addEventListener('playing',()=>video.classList.add('has-frame'));
    video.addEventListener('error',()=>{
      video.classList.remove('has-frame');
      if(localURLs.has(video)){
        URL.revokeObjectURL(localURLs.get(video));
        localURLs.delete(video);
        video.src=video.dataset.src;
        start(video);
      }
    });
    video.addEventListener('canplay',()=>start(video));
  });
  control.hidden=false;
  control.addEventListener('click',()=>{requested=!requested;sync()});
  reduced.addEventListener('change',()=>{requested=!deferMotion();sync()});
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',event=>{
    if(!event.persisted)localURLs.forEach(src=>URL.revokeObjectURL(src));
  });
  // The entire grid is one playback region. A card crossing the edge of the
  // viewport must not pause the other five or restart a partially played clip.
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{approaching=entry.isIntersecting;sync()},{rootMargin:'0px 0px 25% 0px'}).observe(board);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{rootMargin:'-78px 0px 0px'}).observe(board);
  }else{
    const update=()=>{
      const box=board.getBoundingClientRect();
      approaching=box.top<innerHeight*1.25&&box.bottom>0;
      visible=box.top<innerHeight&&box.bottom>78;
      sync();
    };
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    update();
  }
  sync();
}
const form=document.querySelector('.sp-contact-form');if(form){const label=document.createElement('label');label.className='division-select';label.textContent='Which division can help?';const select=document.createElement('select');select.name='division';['General inquiry','Defense','Industrial','Automotive','Commercial','UAV','Naval'].forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name==='General inquiry'?name:'Spartec '+name+(name==='UAV'?' & Drone':'');select.append(o)});label.append(select);form.querySelector(".sp-form-note").after(label);function setDivision(){
  const match=location.hash.match(/^#division-(defense|industrial|automotive|commercial|uav|naval)$/i);
  if(!match)return;
  const key=match[1].toLowerCase();
  select.value=key==='uav'?'UAV':key[0].toUpperCase()+key.slice(1);
}
setDivision();
window.addEventListener('hashchange',setDivision);}
})();
