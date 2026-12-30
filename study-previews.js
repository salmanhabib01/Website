/* Card previews use the same public project records and descriptive counts as Guided. */
(() => {
  'use strict';
  let active = null;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const topics = ['', 'Nonprofit finance', 'Public finance', 'Public management', 'Public policy'];
  const get = id => active?.id===id ? active : {flipped:false,metric:0};
  function preview(s) {
    const i=get(s.id).metric, O=window.CONTENT.observations;
    let labels, value, copy, note, proportion;
    if(s.id==='fees') {
      labels=['Program spending','Net assets']; const d=i?O.declines.assets:O.declines.program;
      proportion=d.events/d.windows*100; value=proportion.toFixed(1)+'%';
      copy='of three-year comparisons had a decline of at least 20% in '+(i?'net assets.':'program spending.');
      note='After inflation. A charity can contribute several comparisons.';
    } else if(s.id==='canada') {
      labels=['20% decline','50% decline']; proportion=i?11.9:21.9; value=proportion+'%';
      copy='of 22,713 Canadian charities met this net asset decline threshold, 2012–2015.';
      note='The threshold groups overlap; a decline alone does not establish financial distress.';
    } else if(s.id==='business') {
      labels=['Share of filings','Share of UBI dollars']; proportion=i?50.7:1.8; value=proportion+'%';
      copy=i?'of positive unrelated business revenue came from hospitals.':'of eligible charity filings were from hospitals.';
      note='These views use different denominators: filings and revenue dollars.';
    } else if(s.id==='counter') {
      labels=['New fees pause','Fees continue']; value=i?'116':'119'; proportion=Number(value)/506*100;
      copy='people answered the comfort question in this scenario with written guidance.';
      note='Share of all 506 responses. Switch rules to compare participation.';
    } else return `<p class="preview-summary">${esc(s.summary || s.blurb)}</p><p class="preview-context">${esc(s.period)} · ${esc(s.places.join(' · '))}</p>`;
    return `<div class="preview-controls" role="group" aria-label="Compare ${esc(s.name)}">${labels.map((x,n)=>`<button type="button" data-preview-metric="${n}" aria-pressed="${n===i}">${esc(x)}</button>`).join('')}</div><div class="preview-result" aria-live="polite"><strong class="preview-value">${value}</strong><p>${esc(copy)}</p><div class="preview-meter" aria-hidden="true"><i style="width:${proportion}%"></i></div><p class="preview-note">${esc(note)}</p></div>`;
  }
  function html(s) {
    const flipped=get(s.id).flipped;
    return `<article class="research-card${flipped?' is-flipped':''}" data-preview-id="${s.id}" data-topic="${s.topic}"><div class="card-turn"><div class="card-face card-front" ${flipped?'inert aria-hidden="true"':''}><div class="card-meta"><span>${esc(topics[s.topic])}</span><span class="status">${esc(s.status)}</span></div><h3>${esc(s.name)}</h3><p>${esc(s.question)}</p><span class="card-flip-hint">Turn card</span><button type="button" class="card-flip-target" data-flip-card aria-label="Turn card: ${esc(s.name)}" aria-expanded="${flipped}" aria-controls="preview-${s.id}"></button></div><div class="card-face card-back" id="preview-${s.id}" ${!flipped?'inert aria-hidden="true"':''}><div class="preview-top"><span>${['fees','canada','business','counter'].includes(s.id)?'Descriptive snapshot':'Study summary'}</span><button type="button" class="card-return" data-flip-card aria-label="Turn back: ${esc(s.name)}">Back to title</button></div><div class="preview-content">${preview(s)}</div></div></div><button type="button" class="card-open" aria-label="Explore this study: ${esc(s.name)}" data-study="${s.id}">Explore this study</button></article>`;
  }
  function showFace(card,turned){
    card.classList.toggle('is-flipped',turned);
    for(const face of card.querySelectorAll('.card-face')) {
      const hidden=face.classList.contains('card-front')===turned;
      face.inert=hidden;face.setAttribute('aria-hidden',String(hidden));
    }
    card.querySelector('.card-flip-target').setAttribute('aria-expanded',String(turned));
  }
  function reset(){
    if (!active) return;
    const id=active.id, card=document.querySelector('.research-card.is-flipped');
    active=null;
    if(!card)return;
    showFace(card,false);
    card.querySelector('.preview-content').innerHTML=preview(window.CONTENT.studies.find(s=>s.id===id));
  }
  document.addEventListener('click',event=>{
    const card=event.target.closest('[data-preview-id]'); if(!card)return;
    const id=card.dataset.previewId, record=get(id), metric=event.target.closest('[data-preview-metric]');
    if(active && id!==active.id)reset();
    if(metric && record.flipped) {
      record.metric=Number(metric.dataset.previewMetric);
      const s=window.CONTENT.studies.find(s=>s.id===id);
      card.querySelector('.preview-content').innerHTML=preview(s);
      card.querySelector(`[data-preview-metric="${record.metric}"]`).focus({preventScroll:true});
      return;
    }
    if(event.target.closest('[data-study],a,select,input'))return;
    if(event.target.closest('[data-flip-card]') || (record.flipped && event.target.closest('.card-back'))) {
      if(record.flipped)reset();
      else {active={id,flipped:true,metric:0};showFace(card,true);}
      card.querySelector(active?'.card-return':'.card-flip-target').focus({preventScroll:true});
    }
  });
  window.AtlasStudyPreviews={html,reset,selection:id=>get(id).metric};
})();
