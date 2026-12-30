'use strict';

function inVideoFullscreen(){
  const full=document.fullscreenElement||document.webkitFullscreenElement;
  return full?.tagName==='VIDEO'||Boolean(document.querySelector('video')?.webkitDisplayingFullscreen);
}

function installPointer() {
  const pointer=document.querySelector('.pointer');
  const letters=document.querySelector('.letters');
  const quiet=matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const words=['YixinLin','PROJECT','林奕昕','VIDEO','PHOTOGRAPHY','DESIGN','ARCHITECTURE','URBANISM'];
  const trailPages=new Set(['/','/projects','/video','/photography']);
  const maxWords=8, lifetime=650;
  const trail=[], points=[];
  let word=-1, last=-Infinity, frame=0, horizontal=40;
  let enabled=false, x=-50, y=-50, press=null;
  let cursorFrame=0, hoverTarget=null, lastDrawnPoint=null;
  let videoActive=inVideoFullscreen();

  function clearTrail(){
    cancelAnimationFrame(frame);
    frame=0;
    points.length=0;
    lastDrawnPoint=null;
    last=-Infinity;
    for(const el of trail)el.hidden=true;
  }
  function clear(){
    clearTrail();
    press=null;
  }
  // Place each word a fixed distance along the actual path, interpolating
  // between samples so the whole trail glides even on a slow mouse.
  function drawTrail(now){
    frame=0;
    if(!points.length || now-last>=lifetime){clearTrail();return;}
    let j=points.length-1;
    const head=points[j];
    const moved=head!==lastDrawnPoint;
    lastDrawnPoint=head;
    for(let n=0;n<maxWords;n++){
      const el=trail[n];
      const s=head.s-.78-n;
      while(j>0&&points[j-1].s>s)j--;
      if(!j || s<0){if(!el.hidden)el.hidden=true;continue;}
      const a=points[j-1], b=points[j];
      const t=(s-a.s)/(b.s-a.s);
      const age=Math.max(0,now-(a.time+(b.time-a.time)*t))/lifetime;
      if(age>=1){if(!el.hidden)el.hidden=true;continue;}
      const fade=1-age*age*(3-2*age);
      if(moved){
        const left=a.x+(b.x-a.x)*t, top=a.y+(b.y-a.y)*t;
        if(el.hidden)el.hidden=false;
        el.style.transform='translate3d('+left+'px,'+top+'px,0) translate(-50%,-50%)';
      }
      el.style.opacity=(.92-.10*n)*fade*Math.min(1,.18+s*3);
    }
    frame=requestAnimationFrame(drawTrail);
  }
  function trace(now) {
    if(quiet.matches || !trailPages.has(selectedPage))return;
    if(!points.length || now-last>(press?lifetime:330)) {
      points.length=0;
      word=word<0?0:(word+1+Math.floor(Math.random()*(words.length-1)))%words.length;
      while(trail.length<maxWords){
        const node=document.createElement('i');
        node.hidden=true;
        trail.push(node);
        letters.append(node);
      }
      const label=words[word];
      for(const el of trail)el.textContent=label;
      horizontal=Math.max(31,4+label.length*(label==='林奕昕'?10:5.45));
    }
    const prev=points.at(-1);
    const distance=prev?Math.hypot((x-prev.x)/horizontal,(y-prev.y)/23):0;
    if(prev && distance<.016)return;
    const s=(prev?.s||0)+distance;
    points.push({x,y,s,time:now});
    while(points.length>2 && (points[1].s<s-maxWords || points[1].time<now-lifetime))points.shift();
    last=now;
    if(!frame)frame=requestAnimationFrame(drawTrail);
  }
  function hide(){
    cancelAnimationFrame(cursorFrame);
    cursorFrame=0;
    hoverTarget=null;
    root.classList.remove('mouse-on');
    enabled=false;
    clear();
  }
  // Preserve the mouse path for the lettering, but read gallery geometry
  // and write the cursor transform only once per display frame.
  function paintCursor(){
    cursorFrame=0;
    const target=hoverTarget?.isConnected ? hoverTarget : document.elementFromPoint(x,y);
    const shot=target?.closest('[data-turn]');
    const rect=shot?.getBoundingClientRect();
    pointer.style.transform='translate3d('+(x-12)+'px,'+(y-12)+'px,0)';
    pointer.classList.toggle('flip',Boolean(shot));
    pointer.classList.toggle('back',!!rect && x<rect.left+rect.width/2);
  }
  function queueCursor(target){
    if(!enabled)return;
    hoverTarget=target;
    if(!cursorFrame)cursorFrame=requestAnimationFrame(paintCursor);
  }
  function refresh(){
    queueCursor(null);
  }
  window.addEventListener('pointermove',event=>{
    if(videoActive||event.pointerType!=='mouse'){if(enabled)hide();return;}
    if(!enabled) {
      enabled=true;
      root.classList.add('mouse-on');
    }
    x=event.clientX; y=event.clientY;
    queueCursor(event.target);
    if(press && Math.hypot(x-press.x,y-press.y)>7)press.moved=true;
    trace(performance.now());
  },{passive:true});
  document.addEventListener('dragstart',e=>{
    if(e.target.closest('a,img'))e.preventDefault();
  });
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)hide()});
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse') {hide();return;}
    if(e.button===0)press={x:e.clientX,y:e.clientY,moved:false};
  });
  document.addEventListener('pointerup',()=>{
    const held=press;
    setTimeout(()=>{if(press===held)press=null},0);
  });
  document.addEventListener('pointercancel',hide);
  // Drawing a path across an image should not open it or turn the page on release.
  document.addEventListener('click',e=>{
    if(press?.moved && e.detail && e.target.closest('a,button,[data-turn]')){
      e.preventDefault();
      e.stopPropagation();
    }
    press=null;
  },true);
  document.addEventListener('pointerover',e=>queueCursor(e.target));
  window.addEventListener('blur',hide);
  window.addEventListener('scroll',refresh,{passive:true});
  function syncFullscreen(event){
    if(event.type==='webkitbeginfullscreen')videoActive=true;
    else if(event.type==='webkitendfullscreen')videoActive=false;
    else videoActive=inVideoFullscreen();
    // Restore native hit testing and pointer visibility over the player's own controls.
    hide();
  }
  for(const type of ['fullscreenchange','webkitfullscreenchange','webkitbeginfullscreen','webkitendfullscreen']){
    document.addEventListener(type,syncFullscreen,true);
  }
  quiet.addEventListener('change',clear);
  return ()=>{clear();refresh()};
}
