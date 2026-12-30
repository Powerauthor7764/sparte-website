(()=>{'use strict';
const board=document.querySelector('.six-pack');
const control=board?.querySelector('.tile-motion');
if(control){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function setMotion(play){
    board.classList.toggle('is-playing',play);
    const action=play?'Pause image motion':'Play image motion';
    control.title=action;
    control.setAttribute('aria-label',action);
  }
  control.hidden=false;
  setMotion(!reduced.matches);
  control.addEventListener('click',()=>setMotion(!board.classList.contains('is-playing')));
  reduced.addEventListener('change',()=>setMotion(!reduced.matches));
}
const form=document.querySelector('.sp-contact-form');if(form){const label=document.createElement('label');label.className='division-select';label.textContent='Which division can help?';const select=document.createElement('select');select.name='division';['General enquiry','Defense','Industrial','Automotive','Commercial','UAV','Naval'].forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name==='General enquiry'?name:'Spartec '+name+(name==='UAV'?' & Drone':'');select.append(o)});label.append(select);form.prepend(label);function setDivision(){
  const match=location.hash.match(/^#division-(defense|industrial|automotive|commercial|uav|naval)$/i);
  if(!match)return;
  const key=match[1].toLowerCase();
  select.value=key==='uav'?'UAV':key[0].toUpperCase()+key.slice(1);
}
setDivision();
window.addEventListener('hashchange',setDivision);}
})();
