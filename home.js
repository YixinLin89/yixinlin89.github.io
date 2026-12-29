'use strict';

// Shared by the live app and the static first rows embedded at publish time.
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const tinyImage=id=>previews[id] ? 'data:image/webp;base64,'+previews[id].tiny : src(id);
function thumbnail(id, extra='', priority=false) {
  const path=tinyImage(id);
  return `<img class="${extra}" data-key="${esc(id)}" lang="${langTag()}" alt="${esc(media[id][language])}"
    ${priority?'fetchpriority="high"':''} decoding="async" draggable="false" src="${path}">`;
}
function home(rows=homeRows) {
  const spreads = rows.map((row,i)=>{
    const plates=row.map(([id,ratio],j)=>{
      const project=projects[Number(id.split('-')[0])-1];
      const drawing=['3-20','4-9','5-12','6-2','6-3'].includes(id);
      const crop=id.startsWith('2-f')?'scene':drawing?'drawing':'';
      const mobileRatio=crop==='scene'?1.77:media[id].ratio;
      return `<a class="plate${ratio<.8?' mobile-portrait':''}" aria-label="${esc(project.title)}"
          href="#/projects/${project.slug}" style="--ratio:${ratio};--mobile-ratio:${mobileRatio}">
          ${thumbnail(id,crop,i===0 && j<3)}</a>`;
    }).join('');
    const mobileLap=row.reduce((total,[,ratio])=>total+ratio,0)*8.8;
    return `<div class="spread" style="--mobile-lap:${mobileLap.toFixed(2)}s">
      <div class="track"><div class="strip">${plates}</div></div>
    </div>`;
  }).join('');
  return `<h1 class="sr-only">YixinLin</h1><div class="edition">${spreads}</div>`;
}
