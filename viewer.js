'use strict';

// An album's page counter doubles as a contact sheet. The strip floats over
// the photograph so opening it never moves the image or the navigation.
function createPhotoPicker(count,ids,select){
  const picker=count.parentElement;
  const rail=picker.querySelector('.photo-rail');
  const handlers=new AbortController();
  let hideTimer, current=0;
  function highlight(index){
    current=index;
    if(rail.inert)return;
    rail.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const thumb=rail.children[index];
    thumb.setAttribute('aria-current','true');
    if(rail.scrollWidth>rail.clientWidth){
      rail.scrollLeft=thumb.offsetLeft-(rail.clientWidth-thumb.offsetWidth)/2;
    }
  }
  function show(){
    clearTimeout(hideTimer);
    if(!rail.inert)return;
    if(!rail.children.length){
      for(const [i,id] of ids.entries()){
        const button=document.createElement('button');
        button.type='button';
        button.setAttribute('aria-label','Show photograph '+(i+1));
        const image=new Image();
        image.alt='';
        image.src='media/'+id+'-thumb.webp';
        button.append(image);
        button.addEventListener('click',event=>{
          select(i);
          if(event.pointerType==='touch')hide();
        });
        rail.append(button);
      }
    }
    rail.inert=false;
    count.setAttribute('aria-expanded','true');
    highlight(current);
  }
  function hide(){
    clearTimeout(hideTimer);
    if(rail.inert)return false;
    if(rail.contains(document.activeElement))count.focus({preventScroll:true});
    rail.inert=true;
    count.setAttribute('aria-expanded','false');
    return true;
  }
  picker.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});
  picker.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse'&&!rail.querySelector(':focus-visible'))hideTimer=setTimeout(hide,160);
  });
  count.addEventListener('click',e=>{
    if(e.pointerType==='mouse'||rail.inert)show();
    else hide();
  });
  picker.addEventListener('focusout',e=>{if(!picker.contains(e.relatedTarget))hide()});
  // A narrow browser window can overflow even with a mouse and no trackpad.
  rail.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.deltaX||rail.scrollWidth<=rail.clientWidth)return;
    const previous=rail.scrollLeft;
    rail.scrollLeft+=e.deltaY*(e.deltaMode===1?16:1);
    if(rail.scrollLeft!==previous)e.preventDefault();
  },{passive:false});
  document.addEventListener('pointerdown',e=>{
    if(!picker.contains(e.target))hide();
  },{signal:handlers.signal});
  return {highlight,hide,dispose(){clearTimeout(hideTimer);handlers.abort()}};
}

function createViewer(view, ids, title, initial=0, dismiss=null) {
  const triangle='<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0L10 6 0 12Z"/></svg>';
  const fitIcon='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 7V2H7 M11 2H16V7 M16 11V16H11 M7 16H2V11"/></svg>';
  const closeIcon='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2L16 16M16 2L2 16"/></svg>';
  view.setAttribute('role','region');
  view.setAttribute('aria-label',title+' gallery');
  const album=!!view.closest('.album')&&ids.length>1;
  const counter=album?`<div class="photo-picker">
    <button type="button" class="count" aria-live="polite" aria-atomic="true" aria-controls="photo-rail" aria-expanded="false"></button>
    <div class="photo-rail" id="photo-rail" role="group" aria-label="Photographs" inert></div>
  </div>`:'<span class="count" aria-live="polite" aria-atomic="true"></span>';
  view.innerHTML=`<div class="stage"><div class="shot" data-turn></div></div>
    <div class="frame-footer">
      <button type="button" class="gallery-key prev" aria-label="Previous image">${triangle}</button>
      ${counter}
      <button type="button" class="gallery-key next" aria-label="Next image">${triangle}</button>
      <button type="button" class="fit" aria-label="Enlarge">${fitIcon}</button>
    </div>`;
  const stage=view.querySelector('.stage');
  const shot=view.querySelector('.shot');
  const count=view.querySelector('.count');
  const fit=view.querySelector('.fit');
  const prev=view.querySelector('.prev');
  const next=view.querySelector('.next');
  let expanded=false, disposed=false, index=initial, shown=initial, version=0, finger=null, lastSwipe=-1;
  const picker=album?createPhotoPicker(count,ids,i=>{if(i!==index)step(i-index)}):null;
  let warmed=[];
  let restore=[];
  let focusBefore=null;
  const mod=n=>(n+ids.length)%ids.length;
  if(ids.length<2) {
    prev.hidden=next.hidden=true;
    shot.removeAttribute('data-turn');
  }
  // Keep the interactive rectangle exactly over the uncropped image.
  function size(){
    const ratio=media[ids[shown]].ratio;
    const w=Math.min(stage.clientWidth,stage.clientHeight*ratio);
    if(w>0) {
      shot.style.width=w+'px';
      shot.style.height=w/ratio+'px';
    }
  }
  const resize=new ResizeObserver(size);
  resize.observe(stage);
  function preload(){
    warmed=[];
    if(ids.length<2)return;
    for(const idx of new Set([mod(index+1),mod(index-1)])){
      const image=new Image();
      image.fetchPriority='low';
      image.src=src(ids[idx]);
      warmed.push(image);
    }
  }
  function draw(first=false) {
    const id=ids[index];
    const token=++version;
    const target=index;
    const image=new Image();
    image.src=src(id);
    image.draggable=false;
    image.decoding='async';
    function mount() {
      if(disposed||token!==version) return;
      image.alt=media[id][language];
      image.lang=langTag();
      image.dataset.key=id;
      if(media[id].trim)image.dataset.trim=media[id].trim;
      count.textContent=pad(target+1)+'  /  '+pad(ids.length);
      count.setAttribute('aria-label','Image '+(target+1)+' of '+ids.length+(album?', thumbnails':''));
      picker?.highlight(target);
      const old=shot.querySelector('img');
      const oldSize=shot.style.cssText;
      shown=target;
      size();
      if(old && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        stage.querySelector('.outgoing')?.remove();
        const copy=old.cloneNode();
        copy.className='outgoing shot';
        copy.removeAttribute('data-key');
        copy.alt='';
        copy.style.cssText=oldSize+';pointer-events:none;object-fit:contain';
        stage.prepend(copy);
        const fade=copy.animate([{opacity:1},{opacity:0}],{duration:230,easing:'ease-out',fill:'both'});
        fade.onfinish=()=>copy.remove();
        image.className='changing';
      }
      shot.replaceChildren(image);
      preload();
    }
    if(first)mount();
    else image.decode().then(mount,mount);
  }
  function step(delta){
    if(disposed||ids.length<2)return;
    index=mod(index+delta);
    draw();
  }
  function expand(on) {
    if(expanded===on)return;
    picker?.hide();
    expanded=on;
    document.body.classList.toggle('focus-mode',on);
    view.classList.toggle('expanded',on);
    fit.innerHTML=on?closeIcon:fitIcon;
    fit.setAttribute('aria-label',on?'Close':'Enlarge');
    view.setAttribute('role',on?'dialog':'region');
    if(on){
      focusBefore=document.activeElement;
      view.setAttribute('aria-modal','true');
      // Pause keyboard access to the rest of the page while the viewer is enlarged.
      let node=view;
      while(node!==document.body) {
        for(const sibling of node.parentElement.children) {
          if(sibling!==node && !sibling.inert && !sibling.matches('.pointer-art,.letters')) {
            sibling.inert=true;
            restore.push(sibling);
          }
        }
        node=node.parentElement;
      }
      fit.focus({preventScroll:true});
    } else {
      view.removeAttribute('aria-modal');
      restore.forEach(node=>node.inert=false);
      restore=[];
      if(dismiss){dismiss();return;}
      (focusBefore?.isConnected?focusBefore:fit).focus({preventScroll:true});
    }
    size();
  }
  function dispose(){
    disposed=true;
    picker?.dispose();
    resize.disconnect();
    warmed=[];
    restore.forEach(node=>node.inert=false);
    document.body.classList.remove('focus-mode');
  }
  prev.addEventListener('click',()=>step(-1));
  next.addEventListener('click',()=>step(1));
  fit.addEventListener('click',()=>expand(!expanded));
  shot.addEventListener('click',event=>{
    if(performance.now()-lastSwipe<400)return;
    const box=shot.getBoundingClientRect();
    step(event.clientX<box.left+box.width/2?-1:1);
  });
  shot.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse')return;
    if(!event.isPrimary){finger=null;return;}
    finger={x:event.clientX,y:event.clientY,id:event.pointerId};
  });
  shot.addEventListener('pointercancel',()=>{finger=null});
  shot.addEventListener('pointerup',event=>{
    if(!finger||finger.id!==event.pointerId)return;
    const dx=event.clientX-finger.x,dy=event.clientY-finger.y;
    finger=null;
    if(Math.abs(dx)>32&&Math.abs(dx)>1.25*Math.abs(dy)){
      lastSwipe=performance.now();
      step(dx<0?1:-1);
    }
  });
  draw(true);
  return {step,expand,dispose,closePicker:()=>picker?.hide(),get expanded(){return expanded;}};
}
