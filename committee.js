'use strict';
(() => {
  const nav=document.querySelector('.candidate-nav');
  const links=Array.from(nav.querySelectorAll('a'));
  const sections=links.map(a=>document.getElementById(a.hash.slice(1)));
  const bar= document.querySelector('.p-header');
  const mobileJump=document.createElement('label');
  mobileJump.className='committee-jump';
  mobileJump.append('On this page');
  const jump=document.createElement('select');
  jump.setAttribute('aria-label','Jump to a section');
  links.forEach(a=>jump.add(new Option(a.textContent, a.hash)));
  mobileJump.append(jump);
  nav.prepend(mobileJump);
  jump.addEventListener('change',()=>{
    const target=sections[jump.selectedIndex];
    if(!target)return;
    if(location.hash!==jump.value)history.pushState(null,'',jump.value);
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:'instant'});
    update();
  });
  let pending=false;
  function trackSection(){
    pending=false;
    const limit=bar.getBoundingClientRect().height+(matchMedia('(max-width:800px)').matches?nav.getBoundingClientRect().height:0)+68;
    let selected=0;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=limit)selected=i;});
    const bottom=document.documentElement.scrollHeight-innerHeight-scrollY<3;
    if(bottom)selected=links.length-1;
    if(location.hash && !bottom){
      const idx=links.findIndex(a=>a.hash===location.hash);
      if(idx>=0 && sections[idx].getBoundingClientRect().top<=limit+55 && sections[idx].getBoundingClientRect().top>0)selected=idx;
    }
    links.forEach((link,i)=>{
      if(selected!==i){link.removeAttribute('aria-current');return;}
      if(!link.hasAttribute('aria-current')){
        link.setAttribute('aria-current','location');
        jump.selectedIndex=i;
      }
    });
  }
  const update=()=>{if(!pending){pending=true;requestAnimationFrame(trackSection);}};
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  document.addEventListener('toggle',update,true);
  update();
  const files=[...document.querySelectorAll('[data-type]')];
  const filters=[...document.querySelectorAll('[data-docs]')];
  function filter(kind) {
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.docs===kind)));
    files.forEach(doc=>{doc.hidden=kind!=='all'&&doc.dataset.type!==kind;});
    document.getElementById('cv-doc-count').textContent=files.filter(doc=>!doc.hidden).length+' documents';
    update();
  }
  for(const btn of filters)btn.addEventListener('click',()=>filter(btn.dataset.docs));
  for(const link of document.querySelectorAll('[data-jump]'))link.addEventListener('click',()=>filter(link.dataset.jump));
  const dialog=document.querySelector('.doc-viewer'),area=dialog.querySelector('.doc-content');
  let current=1, total=0, prefix='', title='';
  const controls=document.createElement('div');
  controls.className='reader-tools';
  controls.innerHTML='<button type="button" data-prev aria-label="Previous page">←</button><span role="status"></span><button type="button" data-next aria-label="Next page">→</button><button type="button" data-zoom>Enlarge</button>';
  area.after(controls);
  const prev=controls.querySelector('[data-prev]'),next=controls.querySelector('[data-next]'),zoom=controls.querySelector('[data-zoom]');
  const page=document.createElement('img');
  page.draggable=false;
  function setZoom(enabled){
    zoom.textContent=enabled?'Fit page':'Enlarge';
    area.classList.toggle('large',enabled);
    area.scrollTo(0,0);
  }
  function render(n){
    if(n<1||n>total)return;
    current=n;
    const label='Page '+n+' of '+total;
    controls.querySelector('span').textContent=label;
    prev.disabled=n===1;
    next.disabled=n===total;
    prev.hidden=next.hidden=total===1;
    page.alt=title+' · '+label;
    page.src=prefix+n+'.webp';
    area.replaceChildren(page);
    area.scrollTo(0,0);
  }
  page.addEventListener('error',()=>{
    if(!dialog.open)return;
    const note=document.createElement('p');
    note.textContent='This page couldn’t be displayed. Use the PDF link above to open the original.';
    area.replaceChildren(note);
  });
  prev.onclick=()=>render(current-1);
  next.onclick=()=>render(current+1);
  zoom.onclick=page.onclick=()=>setZoom(!area.classList.contains('large'));
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      render(current+(event.key==='ArrowLeft'?-1:1));
    }
  });
  for(const a of document.querySelectorAll('.view-doc'))a.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    const name=a.previousElementSibling.querySelector('.kicker').textContent;
    document.getElementById('doc-title').textContent=name;
    document.getElementById('pdf-external').href=a.href;
    title=name;
    total=Number(a.dataset.pages);
    prefix=a.href.replace(/\/([^/]+)\.pdf$/,'/pages/$1-');
    setZoom(false);
    render(1);
    dialog.showModal();
  });
  dialog.addEventListener('close',()=>{area.replaceChildren();page.removeAttribute('src');});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
})();
