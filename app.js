'use strict';

const main = document.querySelector('main');
const header = document.querySelector('.masthead');
const root = document.documentElement;
const pad = n => String(n).padStart(2,'0');
let language = 'en';
const langTag = () => language==='zh' ? 'zh-CN' : 'en';
const paragraphs = text => text.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('');
const reading = lang => 'lang="'+(lang==='zh'?'zh-CN':'en')+'" data-reading="'+lang+'" aria-hidden="'+(language!==lang)+'"';
function prose(entry) {
  // Both translations occupy the same grid cell so changing language cannot move the gallery.
  return '<div class="translations">'+['en','zh'].map(lang=>
    '<div class="prose" '+reading(lang)+'>'+paragraphs(entry[lang])+'</div>'
  ).join('')+'</div>';
}
const src = (id, small=false) => media[id].file || 'media/' + id + (small ? '-sm' : '') + '.webp';
let revealObserver;
let gallery = null;
let disposePreview = null;
let section = '';
let selectedPage = '';
let resetCursor = () => {};
const scrollMemory = new Map();
let clickedCover=null, visit=null, rowTimes=[];

// Remember which instance was clicked, including the duplicate strip in a loop.
main.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('.plate,.directory:not(.film-index) .tile');
  if(link)clickedCover=link.querySelector('img');
});
function coverFor(entry) {
  const candidates=main.querySelectorAll(entry.from==='/'?'.plate img':'.directory .square img');
  const same=Array.from(candidates).filter(img=>img.dataset.key===entry.key);
  return same[entry.copy?1:0]||same[0];
}
function landing(detail) {
  const hit=clickedCover;
  clickedCover=null;
  if(hit?.isConnected && hit.closest('a').hash==='#'+detail){
    const data={from:selectedPage,detail,key:hit.dataset.key,copy:!!hit.closest('.strip[aria-hidden]')};
    // Keep hash links clean, while browser back/forward remembers the exact image.
    history.replaceState({...history.state,landing:data},'');
    return data;
  }
  const saved=history.state?.landing;
  return saved?.detail===detail?saved:null;
}
function addFooter(){
  main.append(document.querySelector('#home-end').content.cloneNode(true));
  const footer=main.querySelector('.colophon');
  footer.querySelector('.signature-contact').href='mailto:'+info.email;
  footer.querySelector('.to-top').addEventListener('click',()=>{
    header.querySelector('.name').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function useLanguage(next) {
  language=next;
  for(const button of header.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(next===button.dataset.language));
  }
  for(const copy of main.querySelectorAll('[data-reading]')){
    copy.setAttribute('aria-hidden',String(copy.dataset.reading!==next));
  }
  main.querySelectorAll('img[data-key]').forEach(img=>{
    img.alt=media[img.dataset.key][next];
    img.lang=langTag();
  });
}
header.querySelectorAll('[data-language]').forEach(btn=>{
  btn.addEventListener('click',()=>useLanguage(btn.dataset.language));
});
function fields(entries) {
  return '<dl class="fields">'+entries.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')+'</dl>';
}
function tile(href,cover,title,metadata='',extra='',priority=false) {
  return `<a href="${href}" class="tile">
    <div class="square">${thumbnail(cover,extra,priority)}</div>
    <div class="caption"><h2 class="tile-title">${esc(title)}</h2>${metadata}</div></a>`;
}
// A decorative end mark, independent of image loading and gallery navigation.
const directoryEnd = `<div class="directory-end" aria-hidden="true">
  <span class="dot-orbit"></span>
  <span class="tile-title">Always loading</span>
</div>`;
function projectDirectory() {
  const tiles=projects.map((p,i)=>tile('#/projects/'+p.slug,p.cover||series[p.slug][0],p.title,
    fields([['Location',p.location],['Type',p.type],['Date',p.date]]),'',i<3));
  return '<h1 class="sr-only">Project</h1><div class="directory">'+tiles.join('')+directoryEnd+'</div>';
}
const cityLabel=city=>[city.name,city.country].filter(Boolean).join(', ');
function cityDirectory() {
  const tiles=[...cities].sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'}))
    .map((c,i)=>tile('#/photography/'+c.slug,c.cover,cityLabel(c),'','',i<3));
  return '<h1 class="sr-only">Photography</h1><div class="directory city-directory">'+tiles.join('')+directoryEnd+'</div>';
}
function videoDirectory() {
  return `<h1 class="sr-only">Video</h1><div class="directory film-index">
    ${tile('#/video/'+film.slug,film.cover,film.title,
       fields([['Location',film.location],['Type',film.type],['Date',film.date]]),'scene',true)}
    ${directoryEnd}</div>`;
}
function attachFilmPreview(square){
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');
  const preview=document.createElement('video');
  preview.className='film-preview';
  preview.setAttribute('aria-hidden','true');
  preview.tabIndex=-1;
  preview.muted=true;
  preview.loop=true;
  preview.playsInline=true;
  preview.preload='none';
  square.append(preview);
  let timer, active=false;
  function start(){
    if(active||quiet.matches||document.hidden)return;
    active=true;
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(!preview.src)preview.src=film.preview;
      preview.play().then(()=>{
        if(active)preview.classList.add('playing');
      }).catch(()=>preview.classList.remove('playing'));
    },400);
  }
  function reset(){
    preview.pause();
    if(preview.currentTime)preview.currentTime=0;
  }
  function stop(){
    active=false;
    clearTimeout(timer);
    preview.classList.remove('playing');
    timer=setTimeout(reset,260);
  }
  square.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()});
  square.addEventListener('pointerleave',stop);
  const link=square.closest('a');
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))start()});
  link.addEventListener('blur',stop);
  document.addEventListener('visibilitychange',stop);
  quiet.addEventListener('change',stop);
  return ()=>{
    document.removeEventListener('visibilitychange',stop);
    quiet.removeEventListener('change',stop);
    clearTimeout(timer);
    reset();
  };
}
function projectDetail(p) {
  const related=p.slug===film.slug?`<a href="#/video/${film.slug}" class="text-link">Watch film</a>`:'';
  return `<article class="folio">
    <div class="intro">
      <h1>${esc(p.title)}</h1>
      <p class="credits">${p.location}<br>${esc(p.credit||'Individual work')}<br>${p.date}</p>
      ${prose(p)}${related}
    </div>
    <div class="gallery"></div>
  </article>`;
}
function videoDetail() {
  const stills=film.stills.map((id,index)=>`<button type="button" class="still" data-still="${index}" aria-label="View still ${index+1}">${thumbnail(id)}</button>`).join('');
  return `<article class="film-page">
    <div class="intro">
      <h1>${film.title}</h1>
      <p class="subtitle">${film.type}</p>
      <p class="credits">Yixin Lin<br>${film.location}<br>${film.date}</p>
      ${prose(film)}
      <a class="text-link" href="#/projects/${film.slug}">View project</a>
    </div>
    <div class="movie">
      <video aria-label="Munch Machine by Yixin Lin" src="${film.file}" controls playsinline preload="none">
        <a href="${film.file}">Open Munch Machine</a>
      </video>
      <p class="movie-fallback" hidden>Open the <a href="${film.file}" class="text-link">local MP4</a> in your video player.</p>
      <div class="stills">${stills}</div>
    </div>
  </article>`;
}
function profile() {
  const phoneLink = info.phone
    ? `<a href="tel:${info.phone.replace(/[^+0-9]/g,'')}">${esc(info.phone)}</a>`
    : '';
  const copy=['en','zh'].map(lang=>{
    const name=lang==='zh'?info.zhName:info.name;
    const entries=info.entries.map(([year,en,zh])=>
      `<div><dt>${year}</dt><dd>${esc(lang==='zh'?zh:en)}</dd></div>`
    ).join('');
    return `<div class="profile-copy" ${reading(lang)}>
        <h1>${esc(name)}</h1>
        <div class="contact">
          ${phoneLink}
          <a href="mailto:${info.email}">${info.email}</a>
        </div>
        <div class="prose">${paragraphs(info[lang])}</div>
        <dl class="timeline">${entries}</dl>
      </div>`;
  }).join('');
  return `<section class="profile"><div class="person">
      <div class="portrait"><img data-key="portrait" lang="${langTag()}" alt="${esc(media.portrait[language])}" fetchpriority="high"></div>
      ${copy}
    </div></section>`;
}

function openStills(button) {
  const player=main.querySelector('video');
  player.pause();
  const panel=document.createElement('div');
  panel.className='lightbox';
  panel.innerHTML='<div class="gallery"></div>';
  main.append(panel);
  gallery=createViewer(panel.firstElementChild,film.stills,film.title,Number(button.dataset.still), ()=>{
    gallery.dispose();
    panel.remove();
    gallery=null;
    button.focus({preventScroll:true});
  });
  gallery.expand(true);
}

// Reserve the layout, then display only complete, decoded photographs.
const previewUrl=(id,size)=>'media/'+id+'-'+size+'.avif?v='+previews[id].version;
const recentPreviews=new Map();
const desktopCovers=matchMedia('(min-width:760px) and (any-pointer:fine)');
let pageRequests=new AbortController();

// A slow connection can still deliver a perfectly good image. Stop obsolete
// requests immediately on navigation, but leave active downloads time to finish.
let slowMedia=location.protocol!=='file:' && performance.now()>4000;
function compactSize(id){return previews[id]?.compact || 960}
async function decodedImage(url,priority,signal,timeout=60000){
  if(signal.aborted)return null;
  const buffer=new Image();
  buffer.decoding='async';
  buffer.fetchPriority=priority;
  const cancel=()=>buffer.removeAttribute('src');
  signal.addEventListener('abort',cancel,{once:true});
  const timer=setTimeout(cancel,timeout);
  const started=performance.now();
  try {
    buffer.src=url;
    await buffer.decode();
    if(!signal.aborted && performance.now()-started>3500)slowMedia=true;
    return signal.aborted || !buffer.naturalWidth ? null : buffer;
  } catch {return null}
  finally {
    clearTimeout(timer);
    signal.removeEventListener('abort',cancel);
  }
}

async function requestPreview(id,size,priority,signal,backup,desktop=false) {
  const sizes=!desktop && size===1440 ? [size,compactSize(id)] : [size];
  const sources=previews[id] && Number.isFinite(size)
    ? sizes.map(n=>({url:previewUrl(id,n),size:n})) : [];
  if(backup)sources.push({url:backup,size:desktop?Infinity:size});
  if(desktop && size===Infinity && previews[id])sources.push({url:previewUrl(id,2048),size:2048});
  for(const result of sources){
    const path=result.url;
    const buffer=await decodedImage(path,priority,signal);
    if(signal.aborted)return null;
    if(!buffer)continue;
    if(!recentPreviews.has(id) || recentPreviews.get(id).size<=result.size)recentPreviews.set(id,result);
    return {...result,image:buffer};
  }
  return null;
}

const previewLoads=new WeakMap();
// On touch screens upgrade visible previews one at a time. Both copies
// of a scrolling strip share the same request.
let coverObserver;
function watchCovers(signal){
  const pairs=new WeakMap(), visible=new Set();
  let active=false;
  async function pump(){
    if(active || signal.aborted || document.hidden)return;
    active=true;
    try{
      while(visible.size && !signal.aborted && !document.hidden){
        const img=visible.values().next().value;
        const pair=pairs.get(img);
        for(const node of pair)visible.delete(node);
        if(img.dataset.full || !img.isConnected || (desktopCovers.matches && img.closest('.plate,.tile')))continue;
        const id=img.dataset.key;
        const url=src(id);
        const ready=await decodedImage(url,'low',signal,120000);
        if(signal.aborted || !ready || (desktopCovers.matches && img.closest('.plate,.tile')))continue;
        for(const node of pair){
          observer?.unobserve(node);
          node.dataset.full='true';
          node.src=url;
        }
      }
    }finally{active=false}
  }
  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)visible.add(entry.target);
      else visible.delete(entry.target);
    }
    pump();
  }):null;
  signal.addEventListener('abort',()=>{observer?.disconnect();visible.clear()},{once:true});
  document.addEventListener('visibilitychange',pump,{signal});
  return (img,copy)=>{
    const pair=copy?[img,copy]:[img];
    for(const node of pair){
      pairs.set(node,pair);
      if(observer)observer.observe(node);
      else visible.add(node);
    }
    if(!observer)pump();
  };
}
function loadPreview(img,copy,priority,retry=true) {
  if(img.dataset.full)return;
  const id=img.dataset.key;
  const ratio=media[id].ratio;
  const width=img.clientWidth, height=img.clientHeight;
  const display=img.classList.contains('drawing') ? Math.min(width,height*ratio) : Math.max(width,height*ratio);
  // Cover crops can show only part of a wide or tall image. Size the file
  // for the entire rendered picture including its cropped edges.
  const desktop=desktopCovers.matches && !!img.closest('.plate,.tile');
  const longEdge=display / Math.min(1,ratio);
  const density=devicePixelRatio||1;
  const pixels=longEdge * (desktop ? Math.max(1.15,density) : Math.min(density,1.75));
  let size;
  if(desktop){
    size=[960,1440,2048].find(edge=>edge>=pixels) || Infinity;
  }else{
    size=(id==='portrait' || pixels<=560) ? 560 : pixels<=960 ? 960 : 1440;
  }
  const previous=previewLoads.get(img);
  if(previous?.desktop===desktop && previous.size>=size)return previous.done;
  const request={size,desktop};
  previewLoads.set(img,request);
  const signal=pageRequests.signal;
  request.done=(async()=>{
    const backup=src(id,!desktop && id!=='portrait');
    const ready=await requestPreview(id,size,priority,signal,backup,desktop);
    if(signal.aborted || !img.isConnected || previewLoads.get(img)!==request)return;
    if(!ready){
      previewLoads.delete(img);
      if(retry)setTimeout(()=>{
        if(!signal.aborted && img.isConnected && !previewLoads.has(img)){
          loadPreview(img,copy,priority,false);
        }
      },2000);
      return;
    }
    if(img.dataset.full)return;
    img.src=ready.url;
    if(copy)copy.src=ready.url;
    if(!desktop)coverObserver(img,copy);
  })();
  return request.done;
}

function revealIndex(restoring=false) {
  const rows=main.querySelectorAll('.spread');
  const footer=main.querySelector('.colophon');
  const sliding=rows.length>0;
  const items=sliding ? rows : main.querySelectorAll('.directory > *');
  if(restoring)main.classList.add('returning');
  for(const row of rows) {
    const strip=row.querySelector('.strip');
    const copy=strip.cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    for(const link of copy.children)link.tabIndex=-1;
    strip.after(copy);
    row.classList.add('offscreen','loading-row');
  }
  if(restoring) {
    rows.forEach((row,i)=>{
      const animation=row.querySelector('.track').getAnimations?.()[0];
      if(animation&&rowTimes[i]!=null)animation.currentTime=rowTimes[i];
    });
  }

  function prepare(item) {
    const originals=item.querySelectorAll(sliding?'.strip:first-child img':'.square img');
    const copies=item.querySelectorAll('.strip[aria-hidden] img');
    const pending=[];
    const inView=img=>{
      const rect=img.getBoundingClientRect();
      return rect.top<innerHeight && rect.bottom>0 && rect.left<innerWidth && rect.right>0;
    };
    for(const [i,img] of originals.entries()){
      const copy=copies[i];
      const visible=inView(img) || (copy && inView(copy));
      const priority=visible ? (img.fetchPriority==='high'?'high':'auto') : 'low';
      const loading=loadPreview(img,copy,priority);
      if(visible || !desktopCovers.matches)pending.push(loading);
    }
    // A distant panel must not hold a fully decoded visible row still.
    if(sliding && pending.length && item.classList.contains('loading-row')){
      Promise.all(pending).then(()=>item.classList.remove('loading-row'));
    }
  }
  function reveal(item) {
    item.classList.remove('waiting','offscreen');
    if(item===footer)item.classList.add('arrived');
  }
  if(!('IntersectionObserver' in window)) {
    for(const item of items){prepare(item);reveal(item)}
    if(footer)reveal(footer);
    return;
  }

  // The loading margin does not start animations outside the viewport.
  const near=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting)prepare(target);
    }
  },{rootMargin:'150px 0px'});
  const resize=new ResizeObserver(entries=>{
    for(const {target} of entries)prepare(target);
  });
  const visible=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries) {
      if(isIntersecting){
        reveal(target);
        if(target===footer)visible.unobserve(target);
        else resize.observe(target);
      }else {
        if(sliding && target!==footer)target.classList.add('offscreen');
        resize.unobserve(target);
      }
    }
  });
  revealObserver={disconnect(){near.disconnect();visible.disconnect();resize.disconnect()}};
  const boxes=Array.from(items,item=>item.getBoundingClientRect());
  items.forEach((item,i)=>{
    const inView=boxes[i].bottom>0 && boxes[i].top<innerHeight;
    if(inView)prepare(item);
    if(!restoring || !inView)item.classList.add('waiting');
    visible.observe(item);
    near.observe(item);
  });
  if(footer) {
    if(!restoring || footer.getBoundingClientRect().top>=innerHeight)footer.classList.add('waiting');
    visible.observe(footer);
  }
}

function render() {
  const path=location.hash.replace(/^#\/?/,'').replace(/\/+$/,'');
  if(path==='main') return;
  const [page,slug]=path.split('/');
  const previous=selectedPage;
  pictureMotion.stop();
  const next='/'+path;
  const returning=visit && visit.detail===previous && visit.from===next ? visit : null;
  const entry=landing(next);
  const opening=entry && entry.from===previous ? entry : null;
  const connection=opening||returning;
  if(previous)scrollMemory.set(previous,window.scrollY);
  if(previous==='/'){
    rowTimes=Array.from(main.querySelectorAll('.track'),el=>el.getAnimations?.()[0]?.currentTime);
  }
  const source=opening?coverFor(opening):returning?main.querySelector('.shot img'):null;
  const snapshot=pictureMotion.capture(source,!!opening);
  visit=entry;
  selectedPage=next;
  pageRequests.abort();
  pageRequests=new AbortController();
  coverObserver=watchCovers(pageRequests.signal);
  gallery?.dispose();
  gallery=null;
  disposePreview?.();
  disposePreview=null;
  revealObserver?.disconnect();
  section=page;
  resetCursor();
  let title='', content='', images;
  if(!page) content=home();
  else if (page==='projects') {
    const p=projects.find(p=>p.slug===slug);
    if(p) { title=p.title; content=projectDetail(p); images=series[p.slug]; }
    else { title='Project'; content=projectDirectory(); }
  } else if (page==='photography') {
    const city=cities.find(c=>c.slug===slug);
    if(city){
      title=cityLabel(city);
      content=`<section class="album"><h1><a href="#/photography" aria-description="Back to Photography">${esc(title)}</a></h1><div class="gallery"></div></section>`;
      images=city.images;
    } else { title='Photography'; content=cityDirectory(); }
  } else if (page==='video') {
    title=slug===film.slug?film.title:'Video';
    content=slug===film.slug?videoDetail():videoDirectory();
  } else if(page==='info') { title='Info'; content=profile(); }
  else { section=''; content=home(); }

  document.title=title?title+' — YixinLin':'YixinLin';
  for(const anchor of header.querySelectorAll('[data-page]')){
    if(anchor.dataset.page===section) anchor.setAttribute('aria-current',slug?'location':'page');
    else anchor.removeAttribute('aria-current');
  }
  header.classList.toggle('is-home',!section);
  main.innerHTML=content;
  if(!section)addFooter();
  if(section==='info')loadPreview(main.querySelector('.portrait img'),null,'high');
  if(images){
    // A project cover may be an excerpt from a later page.
    const initial=entry?.from==='/projects'?0:Math.max(0,images.indexOf(entry?.key));
    gallery=createViewer(main.querySelector('.gallery'),images,title,initial);
  }
  const previewSquare=main.querySelector('.film-index .square');
  if(previewSquare)disposePreview=attachFilmPreview(previewSquare);
  const player=main.querySelector('.movie video');
  if(player) {
    decodedImage(film.poster,'high',pageRequests.signal).then(ready=>{
      if(ready && player.isConnected)player.poster=film.poster;
    });
    for(const img of main.querySelectorAll('.still img'))loadPreview(img,null,'low');
    const fallback=main.querySelector('.movie-fallback');
    const reveal=()=>{fallback.hidden=false};
    player.addEventListener('error',reveal);
    if(player.error) reveal();
    main.querySelectorAll('.still').forEach(button=>button.addEventListener('click',()=>openStills(button)));
  }
  // Returning from a work restores the place in the index or home sequence.
  const fromDetail=previous.split('/').length>2;
  const y=fromDetail&&!slug ? scrollMemory.get(selectedPage)||0 : 0;
  if(previous)main.focus({preventScroll:true});
  window.scrollTo(0,y);
  if(main.querySelector('.edition,.directory'))revealIndex(!!returning);
  else if(snapshot && opening?.from==='/projects')main.lastElementChild.classList.add('from-grid');
  else main.lastElementChild?.classList.add('enter');
  // The gallery rectangle exists synchronously even on a cold connection.
  const target=opening?main.querySelector('.shot'):returning?coverFor(returning):null;
  if(target && returning && snapshot){
    target.loading='eager';
    const key=returning.key;
    target.src=recentPreviews.get(key)?.url || src(key);
  }
  pictureMotion.move(snapshot,target,!!opening,connection?.from==='/photography',()=>{
    main.classList.remove('returning');
  },gallery);
}

header.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(link && (location.hash||'#/')===link.hash) {
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus({preventScroll:true})});
window.addEventListener('hashchange',render);
document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||inVideoFullscreen()) return;
  if(event.key==='Escape'){
    if(gallery?.closePicker())return;
    if(gallery?.expanded) gallery.expand(false);
    else if(selectedPage.split('/').length>2) location.hash=visit?'#'+visit.from:'#/'+section;
    return;
  }
  if(gallery && ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    gallery.step(event.key==='ArrowRight'?1:-1);
  }
});
useLanguage(language);
render();
resetCursor=installPointer();
