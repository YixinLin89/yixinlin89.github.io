'use strict';

// The moving layer uses the image's intrinsic proportions. Animate the crop
// separately so that a square cover can open into a full, undistorted print.
const pictureMotion=(()=>{
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');
  let finish=null;
  const stop=()=>finish?.();
  const supported=()=>!quiet.matches && typeof Element.prototype.animate==='function';

  function frame(image){
    if(!image)return null;
    const box=image.getBoundingClientRect();
    const clip=image.parentElement.getBoundingClientRect();
    const row=image.closest('.spread')?.getBoundingClientRect()||clip;
    const ratio=media[image.dataset.key].ratio;
    const fit=getComputedStyle(image).objectFit==='cover'?Math.max:Math.min;
    const w=fit(box.width,box.height*ratio),h=w/ratio;
    const x=box.left+(box.width-w)/2,y=box.top+(box.height-h)/2;
    const left=Math.max(x,clip.left,row.left,0);
    const right=Math.min(x+w,clip.right,row.right,document.documentElement.clientWidth);
    const top=Math.max(y,clip.top,header.getBoundingClientRect().bottom);
    const bottom=Math.min(y+h,clip.bottom,innerHeight);
    if(right-left<1 || bottom-top<1)return null;
    return {x,y,w,h,clipPath:'inset('+[
      (top-y)/h,(x+w-right)/w,(y+h-bottom)/h,(left-x)/w
    ].map(v=>(Math.max(0,v)*100)+'%').join(' ')+')'};
  }
  function capture(image,opening){
    if(!image?.naturalWidth || !supported())return null;
    const from=frame(image);
    if(!from)return null;
    const fading=[];
    if(opening){
      // Only copy images intersecting the viewport, not the whole scrolling page.
      for(const other of main.querySelectorAll('.plate img,.directory .square img')){
        if(other===image || !other.complete || !other.naturalWidth)continue;
        const bounds=frame(other);
        if(bounds)fading.push([other,bounds]);
      }
    }
    return {from,source:image,fading};
  }
  function layer(overlay,img,box,kind){
    // Move already decoded nodes. A second request for the same URL may
    // miss the browser cache, especially on a cold or revalidated page.
    img.className='';
    img.alt='';
    img.setAttribute('aria-hidden','true');
    img.removeAttribute('data-trim');
    const frame=document.createElement('div');
    frame.className=kind;
    frame.style.width=box.w+'px';
    frame.style.height=box.h+'px';
    img.removeAttribute('style');
    frame.dataset.key=img.dataset.key;
    frame.append(img);
    overlay.append(frame);
    return frame;
  }
  function move(snapshot,target,opening,photo,release,viewer){
    const to=snapshot && target && frame(target);
    if(!to || !supported()){release();return;}
    const {from,source,fading}=snapshot;
    const overlay=document.createElement('div');
    overlay.className='picture-transition';
    overlay.setAttribute('aria-hidden','true');
    document.body.append(overlay);
    const place=(b,base)=>({
      transform:'translate3d('+b.x+'px,'+b.y+'px,0) scale('+b.w/base.w+','+b.h/base.h+')',
      clipPath:b.clipPath
    });
    for(const [other,bounds] of fading){
      const ghost=layer(overlay,other,bounds,'fading-plate');
      Object.assign(ghost.style,place(bounds,bounds));
      const fade=ghost.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out',fill:'forwards'});
      fade.onfinish=()=>ghost.remove();
    }
    const changed=source.dataset.key!==target.dataset.key;
    const flying=layer(overlay,source,to,'image-flight');
    target.classList.add('in-transit');
    const duration=opening ? (photo?840:620) : 540;
    const timing={duration,easing:'cubic-bezier(.42,0,.12,1)',fill:'both'};
    const start=place(from,to),end=place(to,to);
    const travel=flying.animate([start,end],timing);
    if(changed && opening){
      // Uncrop the moving cover at its own ratio before dissolving to page one.
      const scale=Math.min(to.w/from.w,to.h/from.h);
      const w=from.w*scale,h=from.h*scale;
      const full={x:to.x+(to.w-w)/2,y:to.y+(to.h-h)/2,w,h,clipPath:'inset(0%)'};
      travel.effect.setKeyframes([start,place(full,to)]);
    }else if(changed){
      // After paging through a series, dissolve back to the opening thumbnail
      // without stretching either image to the other one's aspect ratio.
      const scale=Math.max(from.w/to.w,from.h/to.h);
      const w=to.w*scale,h=to.h*scale;
      const first={x:from.x+(from.w-w)/2,y:from.y+(from.h-h)/2,w,h,
        clipPath:'inset('+(50*(1-from.h/h))+'% '+(50*(1-from.w/w))+'%)'};
      const cover=layer(overlay,target.cloneNode(),to,'image-flight');
      travel.effect.setKeyframes([start,{...start,opacity:0,offset:.33},{...start,opacity:0}]);
      cover.animate([place(first,to),end],timing);
      cover.animate([{opacity:0},{opacity:1}],{duration:200,fill:'both'});
    }
    if(photo&&opening){
      flying.animate([
        {filter:'brightness(1) saturate(1) contrast(1)'},
        {filter:'brightness(1.34) saturate(.12) contrast(.75)',offset:.26},
        {filter:'brightness(1.06) saturate(.64) contrast(1.05)',offset:.64},
        {filter:'brightness(1) saturate(1) contrast(1)'}
      ],{duration,easing:'ease-in-out'});
    }
    const cleanup=()=>{
      if(finish!==cleanup)return;
      finish=null;
      target.classList.remove('in-transit');
      // Only the temporary frame has animated viewport coordinates. The
      // decoded picture can move straight into the gallery's local layout.
      overlay.remove();
      if(opening && !changed){
        source.removeAttribute('aria-hidden');
        viewer.land(source);
      }
      release();
    };
    finish=cleanup;
    const ready=opening ? (changed ? viewer.ready : null) : target.decode().catch(()=>{});
    Promise.all([travel.finished,ready]).then(()=>{
      if(finish!==cleanup)return;
      if(!changed||!opening){cleanup();return;}
      target.classList.remove('in-transit');
      target.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
      flying.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).finished.then(cleanup,cleanup);
    },cleanup);
    // The live viewer should always take priority over a running transition.
  }
  for(const event of ['resize','pointerdown','wheel','keydown']){
    window.addEventListener(event,stop,{capture:true,passive:true});
  }
  quiet.addEventListener('change',stop);
  return {capture,move,stop};
})();
