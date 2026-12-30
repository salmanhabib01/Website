'use strict';
(()=>{
  const root=document.querySelector('.album'), dialog=document.querySelector('.album-zoom');
  if(!root)return;
  const $=(s,r=root)=>r.querySelector(s);
  const stage=$('.album-stage'),strip=$('.album-strip'),select=$('#collection');
  const viewport=$('.zoom-window',dialog),large=$('img',viewport);
  const catalog=window.atlasPhotoJournal.filter(p=>p.journal);
  const selected=['richardson-campus-path','dhaka-campus-visit','texas-state-lawn','minneapolis-april-portrait','philadelphia-aom','dallas-football'].map(id=>catalog.find(p=>p.id===id));
  let photos=selected,Index=0,scale=1,dx=0,dy=0,drag=null,token=0;
  function fit(img,p,ratio){
    const [l,t,r,b]=p.safe,aspect=p.width/p.height;
    const w=Math.min(1,ratio/aspect),h=Math.min(1,aspect/ratio);
    const pos=(a,z,size,pref)=>size===1?50:Math.max(0,Math.min(100,Math.max((z-size*100)/(1-size),Math.min(pref,a/(1-size)))));
    img.style.objectFit=(r-l>100*w||b-t>100*h)?'contain':'cover';
    img.style.objectPosition=img.style.objectFit==='contain'?'center':pos(l,r,w,p.focus[0])+'% '+pos(t,b,h,p.focus[1])+'%';
  }
  function description(node,p){
    const title=document.createElement('strong'),caption=document.createElement('div'),meta=document.createElement('small');
    title.textContent=p.title;meta.textContent=[p.place,p.year].filter(Boolean).join(' · ');
    window.atlasPhotoCaptions.render(caption,p,{listUnmentioned:false});
    node.replaceChildren(title,caption,meta);
  }
  function transform(){
    const iw=large.naturalWidth||1,ih=large.naturalHeight||1;
    const fit=Math.min(viewport.clientWidth/iw,viewport.clientHeight/ih);
    const clamp=(pos,size,box)=>Math.sign(pos)*Math.min(Math.abs(pos),Math.max(0,(size*fit*scale-box)/2));
    dx=clamp(dx,iw,viewport.clientWidth);dy=clamp(dy,ih,viewport.clientHeight);
    large.style.transform=`translate(${dx}px,${dy}px) scale(${scale})`;
    viewport.classList.toggle('panning',scale>1);
    $('[data-less]',dialog).disabled=scale<=1;
    $('[data-more]',dialog).disabled=scale>=4;
  }
  function zoom(value){scale=Math.min(4,Math.max(1,value));transform()}
  function showFull(){
    const p=photos[Index];large.src=p.image;large.alt=p.alt;
    $('[data-position]',dialog).textContent=(Index+1)+' / '+photos.length;
    description($('.album-caption',dialog),p);zoom(1);
  }
  function display(i){
    Index=i;
    const p=photos[i],img=new Image(),key=++token;
    img.alt=p.alt;fit(img,p,.8);
    img.onload=()=>{
      if(key!==token)return;
      const old=[...stage.querySelectorAll('img')];
      img.className='incoming';stage.prepend(img);
      requestAnimationFrame(()=>requestAnimationFrame(()=>img.classList.remove('incoming')));
      setTimeout(()=>old.forEach(pic=>pic.remove()),550);
    };
    img.src=p.image;
    description($('.album-caption'),p);
    [...strip.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
    const active=strip.children[i];
    if(active)strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
    if(dialog.open)showFull();
  }
  function thumbs(){
    strip.replaceChildren();
    photos.forEach((p,i)=>{
      const b=document.createElement('button'),img=new Image();
      b.type='button';b.setAttribute('aria-label','View '+p.title);
      img.loading='lazy';img.alt='';img.src=p.thumb||p.image;fit(img,p,.8);b.append(img);
      b.onclick=()=>{player.pause();player.go(i)};strip.append(b);
    });
  }
  thumbs();
  const player=window.FolioSlides.slides(root,()=>photos.length,display,4000);
  select.onchange=()=>{
    player.pause();
    photos=select.value==='selected'?selected:catalog.filter(p=>select.value==='all'||p.group===select.value);
    thumbs();player.go(0);
  };
  const requested=location.hash==='#campus-photos'?'campus':new URLSearchParams(location.search).get('album');
  if([...select.options].some(o=>o.value===requested)){select.value=requested;select.onchange()}
  window.addEventListener('hashchange',()=>{if(location.hash==='#campus-photos'){select.value='campus';select.onchange();}});
  document.querySelector('[data-personal]').onclick=()=>{select.value='personal';select.onchange()};
  stage.onclick=()=>{dialog.showModal();showFull()};
  root.addEventListener('keydown',e=>{
    if(e.target===select||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();player.move(e.key==='ArrowLeft'?-1:1);
    if(strip.contains(e.target))strip.children[Index].focus({preventScroll:true});
  });
  large.onload=transform;
  $('[data-next]',dialog).onclick=()=>player.move(1);
  $('[data-prev]',dialog).onclick=()=>player.move(-1);
  $('[data-dismiss]',dialog).onclick=()=>dialog.close();
  $('[data-more]',dialog).onclick=()=>zoom(scale+.5);
  $('[data-less]',dialog).onclick=()=>zoom(scale-.5);
  $('[data-fit]',dialog).onclick=()=>zoom(1);
  viewport.ondblclick=()=>zoom(scale>1?1:2);
  viewport.onwheel=e=>{if(!e.ctrlKey){e.preventDefault();zoom(scale+(e.deltaY<0?.25:-.25))}};
  viewport.onpointerdown=e=>{
    if(scale===1)return;
    viewport.setPointerCapture(e.pointerId);drag={x:e.clientX-dx,y:e.clientY-dy};
  };
  viewport.onpointermove=e=>{if(drag){dx=e.clientX-drag.x;dy=e.clientY-drag.y;transform()}};
  viewport.onlostpointercapture=()=>drag=null;
  window.FolioSlides.swipe(viewport,d=>{if(scale===1)player.move(d)});
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();const dir=e.key==='ArrowLeft'?-1:1;
      if(scale>1&&e.shiftKey){dx-=dir*60;transform()}else player.move(dir);
    }
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();dy+=e.key==='ArrowUp'?60:-60;transform()}
    if(e.key==='+'||e.key==='=')zoom(scale+.5);
    if(e.key==='-')zoom(scale-.5);
  };
  window.addEventListener('resize',()=>{if(dialog.open)transform()});
})();
