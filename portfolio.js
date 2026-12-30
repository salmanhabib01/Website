'use strict';
(() => {
  document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
  const plans=[...document.querySelectorAll('.plan-tabs button')];
  function showPlan(selected) {
    for (const tab of plans) {
      tab.setAttribute('aria-pressed',String(tab===selected));
      document.getElementById(tab.getAttribute('aria-controls')).hidden=tab!==selected;
    }
  }
  if(plans.length) {
    showPlan(plans.find(t=>'#'+t.getAttribute('aria-controls')===location.hash)||plans[0]);
    for(const tab of plans)tab.addEventListener('click',()=>showPlan(tab));
  }
  const form=document.getElementById('inquiry');
  if(form) {
    const topic=document.getElementById('topic'), subject=form.elements.su;
    const key=new URLSearchParams(location.search).get('topic');
    if([...topic.options].some(o=>o.value===key))topic.value=key;
    let suggested='';
    function preset() {
      const next=topic.value==='general'?'':topic.selectedOptions[0].text;
      if(!subject.value||subject.value===suggested)subject.value=next;
      suggested=next;
    }
    preset();
    topic.addEventListener('change',preset);
    form.addEventListener('formdata',event=>{
      const label=topic.selectedOptions[0].text;
      if(topic.value!=='general'&&subject.value!==label)event.formData.set('su',label+' | '+subject.value);
    });
  }
  const posts=[...document.querySelectorAll('[data-post]')];
  for(const b of posts)b.addEventListener('click',()=>{
    const show=b.getAttribute('aria-expanded')!=='true';
    for(const btn of posts) {
      const dest=document.getElementById(btn.getAttribute('aria-controls'));
      const active=btn===b&&show;
      dest.hidden=!active;
      dest.replaceChildren();
      btn.setAttribute('aria-expanded',String(active));
      if(!active)continue;
      const frame=document.createElement('iframe');
      frame.src='https://www.linkedin.com/embed/feed/update/urn:li:activity:'+btn.dataset.post;
      frame.title='LinkedIn post by Salman Bin Habib, '+btn.textContent;
      frame.referrerPolicy='no-referrer';
      dest.appendChild(frame);
    }
  });

  // Keep each photograph in its original layout and use its original source in the viewer.
  let viewer;
  function showImage(pic) {
    if(!viewer) {
      viewer=document.createElement('dialog');
      viewer.className='photo-viewer';
      viewer.setAttribute('aria-label','Full photograph');
      viewer.innerHTML='<form method="dialog"><button aria-label="Close photograph" autofocus>Close ×</button></form><img alt="">';
      viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
      document.body.append(viewer);
    }
    const image=viewer.querySelector('img');
    image.alt=pic.alt;
    image.src=pic.currentSrc||pic.src;
    viewer.showModal();
  }
  for(const pic of document.querySelectorAll('.home-portrait img,.teaching-main figure img,.se-main figure img,.se-gallery-image img,.graduate-photo img,.profile-lead img')) {
    if(pic.closest('a,button,summary')||!pic.alt)continue;
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.className='open-still';
    trigger.title='View full photograph';
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-label','View full photograph of '+pic.alt);
    pic.before(trigger);
    trigger.appendChild(pic);
    trigger.addEventListener('click',()=>showImage(pic));
  }
})();
