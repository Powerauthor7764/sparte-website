(()=>{'use strict';
const board=document.querySelector('.six-pack');
const control=board?.querySelector('.tile-motion');
if(control){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const videos=Array.from(board.querySelectorAll('video[data-src]'));
  let requested=!reduced.matches&&!navigator.connection?.saveData;
  let visible=true;
  const active=()=>requested&&visible&&!document.hidden;
  function sync(){
    const play=active();
    board.classList.toggle('is-playing',play);
    const action=requested?'Pause division motion':'Play division motion';
    control.title=action;
    control.setAttribute('aria-label',action);
    videos.forEach((video,index)=>{
      clearTimeout(video.startTimer);
      if(!play){video.pause();return}
      if(!video.paused)return;
      video.startTimer=setTimeout(()=>{
        if(!active()||video.error)return;
        video.muted=true;
        if(!video.hasAttribute('src'))video.src=video.dataset.src;
        video.play().catch(error=>{
          if(error.name!=='AbortError')video.classList.remove('has-frame');
        });
      },video.hasAttribute('src')?0:index*130);
    });
  }
  videos.forEach(video=>{
    // Follow the moving subject when a portrait tile crops the wide shot.
    const tile=video.parentElement;
    if(tile?.classList.contains('tile-commercial')||tile?.classList.contains('tile-defense')){
      const van=tile.classList.contains('tile-commercial');
      const frame=()=>{
        const t=video.currentTime;
        const position=van?Math.min(100,Math.max(0,17*t-3)):Math.min(90,12+t*13);
        tile.style.setProperty('--subject-x',position+'%');
      };
      video.addEventListener('timeupdate',frame);
      video.addEventListener('playing',frame);
    }
    video.addEventListener('playing',()=>video.classList.add('has-frame'));
    video.addEventListener('error',()=>video.classList.remove('has-frame'));
  });
  control.hidden=false;
  control.addEventListener('click',()=>{requested=!requested;sync()});
  reduced.addEventListener('change',()=>{requested=!reduced.matches&&!navigator.connection?.saveData;sync()});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(board);
  }
  sync();
}
const form=document.querySelector('.sp-contact-form');if(form){const label=document.createElement('label');label.className='division-select';label.textContent='Which division can help?';const select=document.createElement('select');select.name='division';['General enquiry','Defense','Industrial','Automotive','Commercial','UAV','Naval'].forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name==='General enquiry'?name:'Spartec '+name+(name==='UAV'?' & Drone':'');select.append(o)});label.append(select);form.querySelector(".sp-form-note").after(label);function setDivision(){
  const match=location.hash.match(/^#division-(defense|industrial|automotive|commercial|uav|naval)$/i);
  if(!match)return;
  const key=match[1].toLowerCase();
  select.value=key==='uav'?'UAV':key[0].toUpperCase()+key.slice(1);
}
setDivision();
window.addEventListener('hashchange',setDivision);}
})();
