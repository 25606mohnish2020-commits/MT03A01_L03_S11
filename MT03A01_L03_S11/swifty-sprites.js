/* Sprite playback for the cover and background-free avatars. The avatar circle
   and border belong to CSS; only the character frames animate. */
(function(global){
  'use strict';
  const sheets=global.SWIFTY_SHEETS||{},cache=new Map(),players=new WeakMap();
  function prepare(key){
    if(!sheets[key])return Promise.resolve(null);
    if(!cache.has(key))cache.set(key,new Promise(resolve=>{
      const image=new Image(); image.onload=()=>resolve({image,meta:sheets[key]});image.onerror=()=>resolve(null);image.src=sheets[key].src;
    }));return cache.get(key);
  }
  function clear(img){const p=players.get(img);if(p)p.stop();players.delete(img);delete img.dataset.swiftieSprite;delete img.dataset.swiftieFrame;
    ['background-image','background-size','background-position','background-repeat'].forEach(k=>img.style.removeProperty(k));}
  function frameAt(m,t){let n=0;const total=m.delays.reduce((a,b)=>a+b,0);t=m.once?Math.min(t,total-1):t%total;while(n<m.frames-1&&t>=m.delays[n])t-=m.delays[n++];return n;}
  function image(img,key,options={}){
    clear(img);let stopped=false,raf=0,resize;
    const player={stop(){stopped=true;cancelAnimationFrame(raf);if(resize)resize.disconnect();}};players.set(img,player);
    prepare(key).then(asset=>{
      // The lesson's Assets observer may swap the original URL for a cached
      // blob while this sheet decodes. The player token tracks pose changes.
      if(!asset||stopped||!img.isConnected)return;
      const m=asset.meta;img.dataset.swiftieSprite=key;
      img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${m.w}" height="${m.h}"/>`);
      img.style.backgroundImage=`url("${m.src}")`;img.style.backgroundRepeat='no-repeat';
      let index=0;const paint=()=>{const w=img.clientWidth,h=img.clientHeight;if(!w||!h)return;const cell=m.frameMap?m.frameMap[index]:index;
        const cover=getComputedStyle(img).objectFit==='cover',scale=(cover?Math.max:Math.min)(w/m.w,h/m.h),fw=m.w*scale,fh=m.h*scale;
        img.style.backgroundSize=`${fw*m.cols}px ${fh*m.rows}px`;img.style.backgroundPosition=`${(w-fw)/2-cell%m.cols*fw}px ${(h-fh)/2-Math.floor(cell/m.cols)*fh}px`;img.dataset.swiftieFrame=index;
      };
      resize=new ResizeObserver(paint);resize.observe(img);const start=performance.now();
      const tick=now=>{if(stopped||!img.isConnected){player.stop();return;}index=options.still?0:frameAt(m,now-start);paint();if(!options.still&&(!m.once||index<m.frames-1))raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);paint();
    });return player;
  }
  /* The landing's wave, on one canvas. (2026-12-17, user: "the file is loading with some glitch and lag") It is decoded, and its
     first frame drawn, UNDER the boot loader: drawn straight from the picture, the browser decoded the whole 3360 x 3300 sheet on
     the main thread the moment the loader lifted, and the screen stood still for ~0.2 s. `ready` now waits for a decoded copy (an
     ImageBitmap: made off the main thread from the lesson's own download of the file, opts.blob, where there is one; else from the
     picture, while the loader is still up). show() puts the canvas in place with frame 0 on it; start() only plays it. Once it
     has played (once, as before), the decoded copy is let go - the canvas keeps the last frame. */
  function landing(img,opts){
    if(!img)return null;
    opts=opts||{};
    let asset=null,cv=null,ctx=null,raf=0;
    const meta=sheets.wave;
    const bitmap=x=>typeof createImageBitmap==='function'?createImageBitmap(x).catch(()=>null):Promise.resolve(null);
    const fromBlob=()=>meta&&opts.blob?Promise.resolve().then(()=>opts.blob(meta.src)).then(b=>b?bitmap(b):null).catch(()=>null):Promise.resolve(null);
    /* (from the picture the decode is on the main thread: only once the loader is on screen - its spinner turns on its own meanwhile) */
    const painted=()=>new Promise(r=>{let go=false;const on=()=>{if(!go){go=true;setTimeout(r,0);}};requestAnimationFrame(on);setTimeout(on,250);});
    const ready=fromBlob().then(b=>b?{image:b,meta}:prepare('wave').then(a=>a?painted().then(()=>bitmap(a.image)).then(c=>({image:c||a.image,meta:a.meta})):null))
      .then(a=>{if(!a)return;asset=a;
        cv=document.createElement('canvas');cv.width=a.meta.w;cv.height=a.meta.h;cv.setAttribute('role','img');cv.dataset.swiftieSprite='wave';
        ctx=cv.getContext('2d');ctx.imageSmoothingQuality='high';try{draw(0);}catch(e){}});
    function draw(i){const m=asset.meta,cell=m.frameMap?m.frameMap[i]:i;ctx.clearRect(0,0,m.w,m.h);ctx.drawImage(asset.image,cell%m.cols*m.w,Math.floor(cell/m.cols)*m.h,m.w,m.h,0,0,m.w,m.h);cv.dataset.swiftieFrame=i;}
    function show(){if(!asset||!cv)return false;if(cv.isConnected)return true;if(!img.isConnected)return false;
      cv.className=img.className;cv.setAttribute('aria-label',img.alt||'Swifty');img.replaceWith(cv);return true;}
    function start(){if(!show())return false;const m=asset.meta,t0=performance.now();cancelAnimationFrame(raf);
      const tick=t=>{if(!cv.isConnected||!asset)return;const i=frameAt(m,t-t0);draw(i);if(i<m.frames-1)raf=requestAnimationFrame(tick);
        else if(asset.image.close){asset.image.close();asset=null;}};
      tick(t0);return true;
    }
    return{ready,show,start,restart(){if(!start()){img.removeAttribute('data-src');img.src='assets/gif/new_landing_swiftee_anim.webp';}},stop(){cancelAnimationFrame(raf);}};
  }
  global.SwiftieSprites={prepare,image,clear,landing};
})(window);
