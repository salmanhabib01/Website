'use strict';
(()=>{
  const $=(s,root=document)=>root.querySelector(s);
  if(location.hash==='#photo-journal'&&!document.getElementById('photo-journal'))location.replace('about.html'+location.search+location.hash);
  const works=new Map([...(window.CONTENT?.studies||[]),...(window.ADDITIONAL_WRITING||[])].map(w=>[w.id,w]));
  const visits=window.PortfolioTravelsData?.events||[];
  const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function swipe(node,fn){
    let start;
    node.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
    node.addEventListener('touchend',e=>{
      if(!start||e.touches.length)return;
      const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5)fn(dx<0?1:-1);
      start=null;
    },{passive:true});
  }
  function slides(host,count,render,delay=0) {
    const play=$('[data-play]',host), position=$('[data-position]',host);
    let i=0,playing=delay>0&&!reduce.matches,hover=false,focus=false,visible=false,timer;
    function schedule(){
      clearTimeout(timer);
      if(playing&&visible&&!hover&&!focus&&!document.hidden&&!document.querySelector('dialog[open]'))timer=setTimeout(()=>move(1),delay);
    }
    function sync(){
      if(!play)return;
      const label=host.classList.contains('album')?'slideshow':'teaching feedback';
      play.setAttribute('aria-label',(playing?'Pause ':'Play ')+label);
      play.querySelector('path').setAttribute('d',playing?'M9 5v14m6-14v14':'M6 4v16l13-8z');
      schedule();
    }
    function go(n){
      i=(n+count())%count();
      position.textContent=(i+1)+' / '+count();
      render(i);schedule();
    }
    function move(d){go(i+d)}
    function pause(){playing=false;sync()}
    $('[data-prev]',host).onclick=()=>move(-1);
    $('[data-next]',host).onclick=()=>move(1);
    swipe($('[data-slide]',host)||$('.album-stage',host),move);
    if(play){
      play.onclick=()=>{playing=!playing;focus=false;sync()};
      host.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
      host.addEventListener('pointerleave',()=>{hover=false;schedule()});
      host.addEventListener('focusin',()=>{focus=true;schedule()});
      host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget)){focus=false;schedule()}});
      document.addEventListener('visibilitychange',schedule);
      reduce.addEventListener('change',()=>{if(reduce.matches)pause()});
      new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
      new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(host);
      sync();
    }
    go(0);
    return {go,move,pause};
  }
  window.FolioSlides={slides,swipe};
  const quotes=[
    ['I liked how he challenged us and had high expectations for us.','Student evaluation','Managing Government Organizations','Fall 2025','pa-psci3310-fall-2025'],
    ['Very useful having supplementary class materials beyond the slides','Faculty observation','PA 3306','Spring 2025','pa3306-spring-2025'],
    ['I really like getting to create my own research project.','Student evaluation','PA 3306','Spring 2026','pa3306-spring-2026'],
    ['I loved how we got to pick the topic and everything we learned had something to do for our paper','Student evaluation','PA 3306','Spring 2026','pa3306-spring-2026']
  ];
  const feedback=$('[data-feedback]');
  if(feedback)slides(feedback,()=>quotes.length,i=>{
    const [text,who,course,term,hash]=quotes[i];
    $('[data-slide]',feedback).innerHTML=`<blockquote>“${text}”</blockquote><p>${who} · ${course} · ${term}</p>`;
    $('a',feedback).href='teaching.html#'+hash;
  },9000);

  const venue=w=>w.venue+(w.specialIssue?' · Special issue':'');
  const by=w=>w.authors.map(name=>name==='Salman Bin Habib'?'<strong>Salman Bin Habib</strong>':esc(name)).join(', ');
  const meta=w=>[w.type,w.status,w.status==='Published'?w.year:''].filter(Boolean).join(' · ');
  for(const record of document.querySelectorAll('.publication-record[data-project-id],.cv-pub[data-project-id]')){
    const w=works.get(record.dataset.projectId);
    if(!w)continue;
    const hiring=record.classList.contains('cv-pub');
    $('h3',record).textContent=w.title;
    $('h3',record).nextElementSibling.innerHTML=by(w);
    if(hiring)$('.kicker',record).textContent=meta(w)+' · '+venue(w);
    else{
      $('.publication-meta',record).textContent=meta(w);
      $('.publication-venue',record).textContent=venue(w);
    }
    if(w.publicationUrl){
      const a=$('a',record)||document.createElement('a');
      a.className='text-link';a.href=w.publicationUrl;a.target='_blank';a.rel='noopener noreferrer';
      a.textContent=w.publicationLabel||'Publisher record';if(!a.isConnected)record.append(a);
    }
  }
  const feature=$('[data-publications]');
  if(feature){
    const short=feature.classList.contains('compact-pubs');
    const chosen=[...(short?['merit','canada']:['canada','merit']),'national-libraries','nonprofit-ai-review','crowded-out'].map(k=>works.get(k));
    slides(feature,()=>chosen.length,i=>{
      const w=chosen[i],read=w.publicationUrl?`<a href="${esc(w.publicationUrl)}" target="_blank" rel="noopener noreferrer">Publisher record</a>`:`<a href="research.html#study-${w.id}">Explore the study</a>`;
      const description=w.id==='canada'?'We tested a U.S. model of financial distress using records from 22,713 Canadian charities.':w.id==='merit'?'We examined how federal employees assess merit in hiring and protection against favoritism.':w.summary;
      $('[data-slide]',feature).innerHTML=`<div class="pub-info"><p class="folio-tag">${esc(meta(w))}</p><h3>${esc(w.title)}</h3><p>${by(w)}</p><p><em>${esc(venue(w))}</em></p></div>
      <div class="pub-note">${short?'':'<p>'+esc(description)+'</p>'}${w.status==='Published'?'':'<p class="study-version">The published article may include updated findings.</p>'}<div class="theme-reads">${read}${short?'<a href="publications.html">All publications</a>':''}</div></div>`;
    });
  }
  const recent=$('[data-recent]');
  if(recent){
    function add(label,name,href,thumbnail){
      const a=document.createElement('a');
      a.href=href;
      a.innerHTML=thumbnail+`<span>${esc(label)}</span><strong>${esc(name)}</strong>`;
      recent.append(a);
    }
    const picture=key=>`<img alt="" loading="lazy" width="84" height="63" src="assets/${esc(key.replace('.webp','-small.webp'))}">`;
    const paper=works.get('canada');
    add(paper.status+' · '+paper.dateLabel.split(' · ').at(-1),paper.name,'research.html#study-'+paper.id,`<small aria-hidden="true">${esc(paper.venue)}</small>`);
    visits.filter(e=>e.papers.length).slice(-3).reverse().forEach(e=>{
      const topics={fees:'Charity finances',business:'business income',texas:'Texas property taxes',counter:'service encounters'};
      const label=e.papers.map(p=>topics[p.id]||works.get(p.id)?.name||p.title).map((topic,i)=>i&&topic.startsWith('Texas')?topic:i?topic[0].toLowerCase()+topic.slice(1):topic[0].toUpperCase()+topic.slice(1)).join(' and ');
      const date=new Date(e.date+'-01T12:00:00Z').toLocaleString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
      add(e.org+' · '+e.city+' · '+date,label,'travels.html?route='+e.key,picture(e.photo.key));
    });
    add('UT Dallas · April 2026','Susan Macaulay Public Service Award','service.html#service/macaulay',picture('life/macaulay-award.webp'));
  }
  const copy=$('[data-copy-email]');
  if(copy)copy.onclick=async()=>{
    const address=$('.email-address a');
    try{await navigator.clipboard.writeText(address.textContent);copy.textContent='Address copied'}
    catch{
      const r=document.createRange();r.selectNodeContents(address);getSelection().removeAllRanges();getSelection().addRange(r);
      copy.textContent='Address selected · Copy manually';
    }
    setTimeout(()=>copy.textContent='Copy Gmail address',3200);
  };
  const connections=$('#connections');
  if(connections){
    const rows=[
      ['How do charities sustain programs?','IRS Form 990 and Canadian T3010 returns','I plan to ask nonprofit executives about programs they declined to start and the funding those programs would have needed.',['fees','business','canada','resilience','community','programs']],
      ['How much can a city raise when its tax base changes?','Texas municipal property tax rates, taxable values and levies','How do limits on property taxes affect the mix of revenues available to a city?',['texas']],
      ['What happens when residents ask for help?','Survey experiments, federal workforce surveys and administrative records','When should a public employee be able to override an AI recommendation, and how should the agency document that decision?',['counter','merit','ai','daca','housing']]
    ];
    const tabs=[...connections.querySelectorAll('[data-branch]')];
    function display(index){
      tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      const [heading,source,next,ids]=rows[index];
      const relevant=visits.filter(e=>e.papers.some(p=>ids.includes(p.id))).slice(-3).reverse();
      $('.concept-copy',connections).innerHTML=`<div><h3>${esc(heading)}</h3><p>${esc(source)}</p><div class="theme-reads">${relevant.map(e=>'<a href="travels.html?route='+e.key+'">'+esc(e.org)+' '+e.date.slice(0,4)+'</a>').join('')}</div></div><div class="concept-studies"><h4>Related studies</h4>${ids.map(id=>'<a href="research.html#study-'+id+'">'+esc(works.get(id).name)+'</a>').join('')}</div><div><h4>Next question</h4><p>${esc(next)}</p></div>`;
    }
    tabs.forEach((b,i)=>b.onclick=()=>display(i));display(0);
  }
})();
