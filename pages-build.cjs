'use strict';
// Cloudflare Pages only. GitHub Pages continues serving the single MP4.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const partSize=8*1024*1024;
const videoPath='/media/munch-machine.mp4';

// Only the film URL invokes this function. Stream byte ranges so the native
// player can seek without downloading the whole film or transcoding it.
async function serve(request,env){
  const url=new URL(request.url);
  if(url.pathname!==videoPath)return env.ASSETS.fetch(request);
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const headers=new Headers({'Content-Type':'video/mp4','Accept-Ranges':'bytes',
    'Cache-Control':'public, max-age=3600','ETag':'"'+tag+'"'});
  const range=request.headers.get('Range');
  let first=0,last=length-1,status=200;
  if(range && (!request.headers.has('If-Range') || request.headers.get('If-Range')===headers.get('ETag'))){
    const m=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
    if(m && (m[1]||m[2])){
      first=m[1]?Number(m[1]):Math.max(0,length-Number(m[2]));
      if(m[1] && m[2])last=Math.min(last,Number(m[2]));
      if(first>last)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
      headers.set('Content-Range','bytes '+first+'-'+last+'/'+length);
      status=206;
    }
  }
  const size=last-first+1;
  headers.set('Content-Length',String(size));
  if(request.method==='HEAD')return new Response(null,{status,headers});
  const stream=new FixedLengthStream(size);
  async function send(){
    for(let i=Math.floor(first/partSize);i<=Math.floor(last/partSize);i++){
      const start=i*partSize;
      const a=Math.max(0,first-start),b=Math.min(last-start,partSize-1);
      const file=new URL('/media/film-'+tag+'-'+i+'.bin',url);
      const part=await env.ASSETS.fetch(new Request(file,{headers:{Range:'bytes='+a+'-'+b}}));
      if(!part.ok || !part.body)throw Error('Missing film segment '+i);
      if(part.status===206 || (a===0 && b+1===Math.min(partSize,length-start))){
        await part.body.pipeTo(stream.writable,{preventClose:true});
      }else{
        const data=new Uint8Array(await part.arrayBuffer());
        const writer=stream.writable.getWriter();
        try{await writer.write(data.subarray(a,b+1))}finally{writer.releaseLock()}
      }
    }
    await stream.writable.close();
  }
  send().catch(err=>stream.writable.abort(err).catch(()=>{}));
  return new Response(stream.readable,{status,headers});
}

function build(out){
  fs.mkdirSync(path.join(out,'media'),{recursive:true});
  for(const name of ['index.html','dot.svg']){
    fs.copyFileSync(path.join(__dirname,name),path.join(out,name));
  }
  for(const name of fs.readdirSync(path.join(__dirname,'media'))){
    if(!/^[\w-]+\.(webp|avif|mp4)$/.test(name) || '/media/'+name===videoPath)continue;
    const from=path.join(__dirname,'media',name);
    assert(fs.statSync(from).size<=25*1024*1024,'Oversized asset '+name);
    fs.copyFileSync(from,path.join(out,'media',name));
  }
  const bytes=fs.readFileSync(path.join(__dirname,videoPath));
  const tag=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,16);
  const count=Math.ceil(bytes.length/partSize);
  for(let i=0;i<count;i++){
    fs.writeFileSync(path.join(out,'media','film-'+tag+'-'+i+'.bin'),bytes.subarray(i*partSize,(i+1)*partSize));
  }
  fs.writeFileSync(path.join(out,'_routes.json'),JSON.stringify({version:1,include:[videoPath],exclude:[]}));
  const definitions='const {videoPath,partSize,tag,length}='+JSON.stringify({videoPath,partSize,tag,length:bytes.length})+';\n';
  fs.writeFileSync(path.join(out,'_worker.js'),definitions+serve.toString()+'\nexport default {fetch:serve};\n');
  fs.writeFileSync(path.join(out,'_headers'),'/media/*.avif\n  Cache-Control: public, max-age=604800\n');
  console.log('Pages ready. Film bytes:',bytes.length,'segments:',count);
}
if(require.main===module)build(path.join(__dirname,'_site'));
module.exports=build;
