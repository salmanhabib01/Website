'use strict';
(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  if(location.hash==='#photo-journal')location.replace('about.html'+location.search+location.hash);
  const paperPaths={"fees":"/papers/revenue-reliance-vulnerability.html","canada":"/papers/canadian-charity-distress.html","merit":"/papers/merit-diversity.html","business":"/papers/unrelated-business-growth.html"};
  const C=window.CONTENT;
  const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nf=v=>Number(v).toLocaleString('en-US'),pct=v=>v.toFixed(1)+'%';
  const authors=list=>window.atlasNames.authorList(list),names=text=>window.atlasNames.annotate(text);
  const works=new Map(C.works.map(w=>[w.id,w])),studies=C.studies,byId=id=>studies.find(s=>s.id===id);
  const topics=['','Nonprofit finance','Public finance','Public management','Public policy'];
  const status=id=>works.get(id).status;
  const scope=s=>s.scope|| (s.id==='resilience'?'Canada in this display; U.S. and Canada in the wider project':s.places.includes('Texas')?'Texas, United States':s.places.join(' and ')||'Public agencies');
  const storage={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
  let current='fees',view={mode:0,year:2024,choice:0,guide:0,fee:0},displayMode=storage.get('atlas-draft-study-view')||'guided';
  const setHash=value=>history.replaceState(null,'','#'+value);
  const statusLabel=s=>status(s.id)||s.status;
  let statusFilter='all';
  const statusOptions=[['all','All studies'],['Working paper','Working papers'],['Under review','Under review'],['Revise and resubmit','Revise and resubmit'],['In press','In press'],['In progress','In progress'],['Proposed study','Proposed studies'],['Accepted for presentation','Accepted for presentation']];
  function matches(){return studies.filter(s=>statusFilter==='all'||statusLabel(s)===statusFilter);}
  function renderStudyList(){
    $('#status-compact').replaceChildren(...statusOptions.map(([value,label])=>new Option(label,value,false,value===statusFilter)));
    const list=matches();$('#study-count').textContent=list.length+' '+(list.length===1?'study':'studies');
    $('#study-statuses').innerHTML=statusOptions.map(([value,label])=>'<button type="button" data-study-status="'+value+'" aria-pressed="'+(value===statusFilter)+'">'+label+'</button>').join('');
    $('[data-clear-study-filters]').hidden=statusFilter==='all';
    $('#study-list').innerHTML=list.map(s=>'<button type="button" data-study="'+s.id+'" aria-pressed="'+(s.id===current)+'"><span>'+escape(s.name)+'</span><small>'+escape(topics[s.topic])+'</small></button>').join('');
    $('#study-mobile-select').innerHTML=list.length?list.map(s=>'<option value="'+s.id+'"'+(s.id===current?' selected':'')+'>'+escape(s.name)+'</option>').join(''):'<option>No matching studies</option>';
    $('#study-mobile-select').disabled=!list.length;
    $('#study-cards').innerHTML=list.length?list.map(s=>window.AtlasStudyPreviews.html(s)).join(''):'<p class="empty-state">No matching studies. Try another status or clear the filters.</p>';
    let empty=$('#study-empty');if(!empty){empty=document.createElement('p');empty.id='study-empty';empty.className='empty-state';empty.textContent='No matching studies. Try another status or clear the filters.';$('#study-reading-area').after(empty);}empty.hidden=!!list.length||displayMode==='cards';
  }
  function defaultView(id){return{mode:0,year:id==='resilience'?2023:id==='merit'?2012:2024,choice:0,guide:0,fee:0};}
  function talkLink(id){
    const visits=(window.PortfolioTravelsData?.events || []).filter(e=>e.papers.some(p=>p.id===id));
    const last=visits.at(-1);
    if(!last)return '';
    const org=last.org.replace('UT Dallas PNM Research Conference','UT Dallas PNM');
    return '<a href="travels.html?route='+encodeURIComponent(last.key)+'&amp;paper='+encodeURIComponent(id)+'">'+escape(org)+' · '+escape(last.city)+' '+last.date.slice(0,4)+'</a>';
  }
  const related={fees:'business',business:'fees',canada:'resilience',resilience:'canada',texas:'housing',housing:'texas',counter:'daca',merit:'counter',daca:'counter',community:'canada',programs:'fees',blockchain:'ai',ai:'merit'};
  let model=null,modelState={};
  function renderStudy(id,scroll=false){
    const s=byId(id);if(!s)return;current=id;view=defaultView(id);const w=works.get(id),concept=['ai','programs'].includes(id),chronology=id==='daca',list=matches(),at=list.findIndex(x=>x.id===id);
    const sample=id==='resilience'?'74,811 Canadian filings in the 2023 display':s.data;
    $('#study-detail').innerHTML=`<div class="study-navigation"><span>${at>=0?'Study '+(at+1)+' of '+list.length:'Selected study'}</span><div><button data-step-study="-1" aria-label="Previous study" ${at<=0?'disabled':''}>Previous</button><button data-step-study="1" ${at>=list.length-1?'disabled':''}>Next study</button></div></div>
      <div class="study-overview"><div class="study-meta"><span class="status">${escape(status(id))}</span><span>${escape(topics[s.topic])}</span></div><h3 id="study-title" tabindex="-1">${escape(w.title)}</h3><p class="study-byline">${authors(w.authors||['Salman Bin Habib'])}</p><p class="study-question">${escape(s.question)}</p>${paperPaths[id]?'<a class="paper-entry" href="'+paperPaths[id]+'">Read the study overview</a>':''}<p class="study-context">${escape(s.period)} · ${escape(scope(s))}</p></div>
      <div class="evidence-section"><div class="evidence-heading"><div><span class="step-label">${concept?'Research design':chronology?'Policy chronology':'Descriptive evidence'}</span><h4>${escape(s.chartTitle)}</h4></div></div><div id="chart-controls" class="chart-controls"></div><div id="chart" class="chart" aria-live="polite" aria-atomic="true"></div></div>
      <div class="study-bottom"><p class="why-block">${escape(s.takeaway)}</p>${['texas','fees'].includes(id)?'<div data-example="'+id+'"></div>':''}<details class="study-notes"><summary>Data and research notes</summary><dl><div><dt>Source</dt><dd>${escape(s.source)}</dd></div><div><dt>Sample</dt><dd>${escape(s.sample||sample)}</dd></div><div class="note-wide"><dt>Research approach</dt><dd>${escape(s.method)}</dd></div><div class="note-wide"><dt>About this display</dt><dd>${escape(s.sourceNote)}</dd></div><div class="note-wide"><dt>Interpretation</dt><dd>${escape(s.researchNote)}</dd></div><div class="note-wide"><dt>Current stage</dt><dd>${escape(w.dateLabel.startsWith(status(id))?w.dateLabel:status(id)+' · '+w.dateLabel)}</dd></div></dl></details>${window.ResearchDisplay.details(w)}<div class="study-links"><button type="button" class="copy-view" aria-live="polite">Copy study link</button><input aria-label="Copy this study URL" class="share-url" readonly hidden>${talkLink(id)}${w.publicationUrl?`<a href="${escape(w.publicationUrl)}" target="_blank" rel="noopener">Published study</a>`:''}</div><nav class="study-more" aria-label="Related work">Related study · <a href="#study-${related[id]}">${escape(byId(related[id]).name)}</a><a href="agenda.html#connections">Research agenda</a></nav></div>`;
    modelState={};
    model=window.FolioModel($('#study-detail [data-example]'),state=>{modelState=state;refreshShare();setHash(studyFragment())});
    $('#study-detail .copy-view').addEventListener('click',e=>copyComparison(e.currentTarget));
    renderStudyList();renderControls();renderChart();
    if(scroll){$('#study-detail').scrollIntoView({behavior:motion()?'smooth':'auto',block:'start'});$('#study-title').focus({preventScroll:true});}
  }
  function chooseStudy(id,scroll=true){if(!byId(id))return;window.AtlasStudyPreviews.reset();if(!matches().some(s=>s.id===id)){statusFilter='all';}if(displayMode==='cards'){const modal=$('#study-modal');$('#study-modal-content').append($('#study-detail'));renderStudy(id);if(!modal.open)modal.showModal();modal.scrollTop=0;$('#study-title').focus({preventScroll:true});}else renderStudy(id,scroll);setHash('study-'+id);}
  function closeStudy(){const modal=$('#study-modal');if(modal.open)modal.close();$('#study-reading-area').append($('#study-detail'));}
  function setView(mode){window.AtlasStudyPreviews.reset();closeStudy();displayMode=mode;$('#study-layout').dataset.view=mode;$('#study-reading-area').hidden=mode==='cards'||!matches().length;$('#study-empty').hidden=mode==='cards'||!!matches().length;$('#study-cards').hidden=mode!=='cards';$('#study-list').hidden=mode==='cards';$$('[data-study-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.studyView===mode)));storage.set('atlas-draft-study-view',mode);}
  function filterStudies(){
    window.AtlasStudyPreviews.reset();
    const list=matches();
    if(list.length&&!list.some(s=>s.id===current))renderStudy(list[0].id);
    else if(list.length){
      renderStudyList();
      const at=list.findIndex(s=>s.id===current);
      $('.study-navigation span').textContent='Study '+(at+1)+' of '+list.length;
      $('[data-step-study="-1"]').disabled=at<=0;
      $('[data-step-study="1"]').disabled=at>=list.length-1;
    }else renderStudyList();
    setHash(displayMode==='cards'||!list.length?'studies':studyFragment());$('#study-reading-area').hidden=displayMode==='cards'||!list.length;}
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function segmented(key,labels,selected,label){return `<div><span class="control-caption">${label}</span><div class="segmented" role="group" aria-label="${label}">${labels.map((text,i)=>`<button data-chart-key="${key}" data-value="${i}" aria-pressed="${i===selected}">${text}</button>`).join('')}</div></div>`;}
  function selectControl(key,label,items,value){return `<label>${label}<select data-chart-select="${key}">${items.map((text,i)=>`<option value="${i}"${i===value?' selected':''}>${text}</option>`).join('')}</select></label>`;}
  function renderControls(){
    let html='';const v=view;
    if(current==='fees')html=segmented('mode',['Program spending','Net assets'],v.mode,'Financial indicator');
    if(current==='texas')html=selectControl('choice','City population',C.observations.tx.map(r=>r.label),v.choice);
    if(current==='counter')html=segmented('guide',['Written guidance','No written guidance'],v.guide,'Help from the clerk')+segmented('fee',['New fees pause','Fees can continue'],v.fee,'What happens to fees');
    if(current==='business')html=segmented('mode',['Count filings','Count dollars'],v.mode,'Choose the denominator');
    if(current==='canada')html=segmented('mode',['20% decline','50% decline'],v.mode,'Decline in net assets');
    if(current==='community')html=segmented('mode',['With a score','Without a score'],v.mode,'Which question are we asking?');
    if(current==='resilience')html=segmented('mode',['Each filing','Each dollar'],v.mode,'How should we count?');
    if(current==='blockchain')html=segmented('mode',['Cryptocurrency','Blockchain'],v.mode,'Legislative topic');
    if(current==='daca')html=segmented('mode',['2017','2020','2021'],v.mode,'Select a policy episode');
    if(current==='programs')html=segmented('mode',C.observations.programs.map(p=>p[0]),v.mode,'Consider a program decision');
    if(current==='ai')html=segmented('mode',['Recommend','Decide','Appeal'],v.mode,'Follow an application');
    $('#chart-controls').innerHTML=html;
  }
  function table(headers,rows,caption='Values used in this display'){return `<details class="chart-table"><summary>View the chart as a table</summary><table><caption>${caption}</caption><thead><tr>${headers.map(h=>`<th scope="col">${escape(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${escape(v)}</td>`:`<th scope="row">${escape(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></details>`;}
  const metric=(value,description)=>`<div class="chart-main"><div class="chart-big">${value}</div><p class="chart-description">${description}</p></div>`;
  const ring=(value,description)=>`<div class="chart-main"><div class="ring" style="--part:${value}" aria-hidden="true"><strong>${pct(value)}</strong></div><p class="chart-description"><strong>${pct(value)}</strong> ${description}</p></div>`;
  const bar=(label,value,max=100,formatted=pct(value),secondary=false)=>`<div class="bar-row"><div class="bar-label"><span>${escape(label)}</span><strong>${formatted}</strong></div><div class="bar-track" aria-hidden="true"><div class="bar-fill${secondary?' secondary':''}" style="--value:${value/max*100}%"></div></div></div>`;
  const note=text=>`<p class="chart-note">${text}</p>`;
  const yearSlider=(start,end)=>`<label class="year-control"><span>${start}</span><input type="range" min="${start}" max="${end}" value="${view.year}" aria-label="Select year"><span>${end}</span></label>`;
  function columns(values,start,max,units=''){return `<div class="columns" role="group" aria-label="Annual ${units||'observations'}">${values.map((v,i)=>v===null?`<div class="column"><span class="no-coverage">No<br>coverage</span><small>${start+i}</small></div>`:`<button class="column" data-chart-year="${start+i}" aria-pressed="${start+i===view.year}" aria-label="${start+i}: ${units==='percent'?pct(v):nf(v)}"><span class="shaft" style="--height:${v/max*100}%"></span><small>${start+i}</small></button>`).join('')}</div>`;}
  function renderChart(){
    const v=view,O=C.observations;let html='';
    if(current==='fees'){
      const d=v.mode?O.declines.assets:O.declines.program,p=d.events/d.windows*100,label=v.mode?'net assets':'program spending',n=v.mode?186217:195167;
      html=metric(pct(p),`of three-year comparisons recorded a decline of at least 20% in ${label}, after inflation.`)+bar('Comparisons with a decline',p)+note(`${nf(d.events)} of ${nf(d.windows)} comparisons, covering ${nf(n)} charities. A charity can contribute more than one comparison.`)+table(['Measure','Count'],[['Comparisons with a decline',nf(d.events)],['All usable comparisons',nf(d.windows)],['Charities',nf(n)]]);
    } else if(current==='texas'){
      const row=O.tx[v.choice],i=v.year-2015,p=row.up[i]/row.cuts[i]*100,values=row.up.slice(1).map((n,j)=>n/row.cuts[j+1]*100);
      html=metric(pct(p),`${nf(row.up[i])} of ${nf(row.cuts[i])} cities that cut their rate in ${v.year} had a larger levy after inflation.`)+columns(values,2016,100,'percent')+yearSlider(2016,2024)+note('Each bar compares cities within one year. The population group changes the set of cities being compared.')+table(['Year','Cities cutting rate','Larger levy'],row.cuts.slice(1).map((n,j)=>[2016+j,n,row.up[j+1]]));
    } else if(current==='counter'){
      const n=[[119,116],[132,139]][v.guide][v.fee];
      const explanation=v.guide?"The clerk gives no written explanation of the review.":"The clerk gives you written instructions explaining the review and what happens if the request is denied.";
      const charges=v.fee?"If information is missing, new fees can accrue.":"New fees pause while you wait.";
      html='<div class="visit-letter"><span>Water bill review · Illustrated scenario</span>You ask the city to waive a late fee. '+explanation+" "+charges+"</div>"+metric(n,"people answered the comfort question in this scenario.")+note("Try changing the instructions or the fee rule. How would each visit feel?")+table(["Guidance","Fees","Responses"],[["Written","Pause",119],["Written","Continue",116],["None","Pause",132],["None","Continue",139]]);
    } else if(current==='business'){
      const value=v.mode?50.7:1.8;
      html=ring(value,`is the hospital share of ${v.mode?'all positive unrelated business revenue dollars':'all eligible charity filings'} in the study.`)+note('Switching the denominator changes the question. These are two shares of different totals, not parts of one whole.')+table(['Denominator','Hospital share'],[['Eligible charity filings','1.8%'],['Positive unrelated business revenue dollars','50.7%']]);
    } else if(current==='canada'){
      const value=v.mode?11.9:21.9;
      html=metric(pct(value),`of the 22,713 charities met the ${v.mode?50:20}% decline cutoff between 2012 and 2015.`)+`<div class="unit-grid" aria-hidden="true">${Array.from({length:100},(_,i)=>`<span class="${i<Math.round(value)?'lit':''}"></span>`).join('')}</div>`+note('Each square represents approximately one percentage point. The 50% decline group is part of the 20% decline group.')+table(['Decline cutoff','Share of baseline charities'],[['At least 20%','21.9%'],['At least 50%','11.9%']]);
    } else if(current==='merit'){
      const counts=[263475,266376,687687,376577,392752,421748,402380,481627,594846,612427];
      html=metric(nf(counts[v.year-2010]),`Federal Employee Viewpoint Survey responses in ${v.year}.`)+columns(counts,2010,720000,'responses')+yearSlider(2010,2019)+note('The study combines annual responses from 81 federal agencies. Counts describe survey participation, not unique employees.')+table(['Year','Responses'],counts.map((n,i)=>[2010+i,nf(n)]));
    } else if(current==='housing'){
      const labels=['Emergency shelter','Rapid rehousing','Street outreach','Other services'],counts=[62875,10480,9765,4681];
      html=labels.map((label,i)=>bar(label,counts[i]/87801*100,100,pct(counts[i]/87801*100),i>0)).join('')+note('Service categories across 87,801 intervals linking recorded encounters. Separately, the study identifies 1,084 transitions between service areas; these are not counts of unique movers.')+table(['Service','Intervals'],labels.map((label,i)=>[label,nf(counts[i])]).concat([['Total',nf(87801)]]));
    } else if(current==='resilience'){
      const row=O.rev.find(r=>r.year===v.year),values=v.mode?row.dollars:row.filing,labels=['Sales','Gifts','Domestic government','Other'];
      html=`<p class="small muted" style="margin-bottom:18px">${v.year} · ${nf(row.filings)} Canadian filings</p>`+labels.map((label,i)=>bar(label,values[i],100,pct(values[i]),i!==values.indexOf(Math.max(...values)))).join('')+yearSlider(2013,2023)+note(v.mode?'Each dollar: the share of total revenue after pooling dollars across all eligible filings.':'Each filing: the average of each charity filing’s revenue shares. Every eligible filing receives equal weight.')+table(['Revenue source',v.mode?'Share of pooled dollars':'Average share per filing'],labels.map((label,i)=>[label,pct(values[i])]));
    } else if(current==='community'){
      const total=162290,rated=17104,count=v.mode?total-rated:rated;
      html=ring(100*count/total,v.mode?"of matched nonprofits had no numerical score.":"of matched nonprofits had a numerical score.")+note(nf(count)+" of "+nf(total)+" organizations. A missing score is different from zero.")+table(["Rating coverage","Organizations"],[["With a score",nf(rated)],["Without a score",nf(total-rated)]]);
    } else if(current==='blockchain'){
      const counts=v.mode?[81,null,47,87,null,null]:[null,null,93,168,149,267];
      html=metric(nf(counts[v.year-2019]??counts.findLast(n=>n!==null)),`${v.mode?'blockchain':'cryptocurrency'} bill packages in ${counts[v.year-2019]!==null?v.year:v.mode?2022:2024}.`)+columns(counts,2019,280,'bill packages')+note('2021 and 2022 have coverage for both topics. An unavailable year is shown as a gap, not a zero.')+table(['Year','Bill packages'],counts.map((n,i)=>[2019+i,n===null?'No coverage':nf(n)]));
    } else if(current==='daca'){
      const [year,title,prompt]=O.episodes[v.mode],descriptions=['The 2017 notice gave some recipients a limited window to renew.','Court and agency decisions changed instructions more than once in 2020.','Renewals continued after a federal court restricted new grants in 2021.'];
      html=`<div class="concept"><span class="step-label">${year}</span><h5>${escape(title)}</h5><p>${escape(descriptions[v.mode])}</p><p class="small">${escape(prompt)}</p></div>`+note('Selected historical episodes from the study. This is not current immigration guidance.');
    } else if(current==='programs'){
      const [label,prompt]=O.programs[v.mode];
      html=`<div class="concept"><span class="step-label">Planned interview · ${label}</span><h5>${escape(prompt)}</h5><p class="small">Proposed interviews with 20 to 30 Canadian charity executives, lasting 45 to 60 minutes each.</p></div>`+note('The aim is to understand the choices behind the financial records. No participant findings are shown.');
    } else if(current==='ai'){
      const steps=['AI drafts a recommendation','An agency authorizes action','An applicant requests review'],questions=['Can the reviewer inspect the record behind this recommendation?','Who can stop the decision before it affects the applicant?','Can someone outside the original decision process reconsider the case?'];
      html=`<div class="concept"><span class="step-label">Illustrative decision point</span><h5>${steps[v.mode]}</h5><p>${questions[v.mode]}</p></div>`+note('A proposed conceptual study of delegated authority. The workflow illustrates the research question; it is not a tested agency system.');
    }
    const keepTable=$('#chart .chart-table')?.open;
    $('#chart').innerHTML=html;
    if(keepTable&&$('#chart .chart-table'))$('#chart .chart-table').open=true;
    refreshShare();
    const output=$('#study-detail .share-url');
    if(output)output.hidden=true;
    if(location.hash.split('?')[0]==='#study-'+current)setHash(studyFragment());
  }
  function openSource(id){const s=byId(id),w=works.get(id);if(!s)return;$('#drawer-content').innerHTML=`<h2 id="drawer-title">${escape(s.name)}</h2><span class="status">${escape(status(id))}</span><dl><dt>Source</dt><dd>${escape(s.source)}</dd><dt>Period and geography</dt><dd>${escape(s.period)} · ${escape(scope(s))}</dd><dt>Sample and unit of analysis</dt><dd>${escape(s.sample)}</dd><dt>About this display</dt><dd>${escape(s.sourceNote)}</dd><dt>Research approach</dt><dd>${escape(s.method)}</dd><dt>Interpretation and scope</dt><dd>${escape(s.researchNote)}</dd></dl><h3>Research title</h3><p class="source-title">${escape(w.title)}</p><p>${authors(w.authors||['Salman Bin Habib'])}</p><p>${escape(w.dateLabel)} · ${escape(w.venue||w.type)}</p>${w.publicationUrl?`<p><a href="${escape(w.publicationUrl)}" target="_blank" rel="noopener">Publisher record</a></p>`:''}${window.ResearchDisplay.details(w)}<p class="source-updated">Descriptive figures retain their stated source periods.</p>`;$('#source-drawer').showModal();}
  // Only share the study and its visible chart controls, never page query parameters.
  function studyFragment(){
    const params=new URLSearchParams();
    const defaults=defaultView(current);
    for(const key of Object.keys(defaults))if(view[key]!==defaults[key])params.set(key,String(view[key]));
    for(const [key,value] of Object.entries(modelState))params.set(key,value);
    return 'study-'+current+(params.size?'?'+params.toString():'');
  }
  function restoreComparison(query){
    const params=new URLSearchParams(query);
    if(model&&[...$('#study-detail .model').querySelectorAll('input')].some(el=>params.has(el.name))){
      model.restore(Object.fromEntries(params));
      modelState=Object.fromEntries($$('#study-detail .model input').map(el=>[el.name,+el.value]));
    }
    for(const b of $$('#chart-controls [data-chart-key]')){
      const key=b.dataset.chartKey;
      if(params.get(key)===b.dataset.value)view[key]=Number(b.dataset.value);
    }
    const menu=$('#chart-controls [data-chart-select]');
    if(menu&&[...menu.options].some(o=>o.value===params.get('choice')))view.choice=Number(params.get('choice'));
    if(current==='blockchain'&&view.mode)view.year=2022;
    renderControls();renderChart();
    const y=params.get('year'),range=$('#chart input[type="range"]');
    const valid=range?Number(y)>=Number(range.min)&&Number(y)<=Number(range.max):$$('#chart [data-chart-year]').some(b=>b.dataset.chartYear===y);
    if(valid&&/^\d{4}$/.test(y)){view.year=Number(y);renderChart();}
    setHash(studyFragment());
  }
  function refreshShare(){
    const button=$('#study-detail .copy-view');if(!button)return;
    clearTimeout(button.restoreLabel);
    const adjusted=studyFragment().includes('?');
    const chart=!['ai','programs','daca'].includes(current);
    button.textContent=adjusted&&chart?'Copy chart link':'Copy study link';
    button.title=adjusted?'Includes your current selections':'Opens this study in the Research Atlas';
    button.nextElementSibling.hidden=true;
  }
  async function copyComparison(button){
    const url=new URL(location.pathname,location.origin);
    url.hash=studyFragment();
    const output=button.nextElementSibling;
    try{
      await navigator.clipboard.writeText(url.href);
      button.textContent='Link copied';
      clearTimeout(button.restoreLabel);button.restoreLabel=setTimeout(()=>refreshShare(),2000);
    }catch{
      output.value=url.href;output.hidden=false;output.focus();output.select();
    }
  }
  function navigate(hash,scroll=true){const [fragment,query]=hash.split('?');const value=fragment.replace(/^#/,'').replace(/^study\//,'study-');if(value.startsWith('study-')&&byId(value.slice(6))){
      const levy=value==='study-texas'&&new URLSearchParams(query).get('example')==='levy';
      chooseStudy(value.slice(6),scroll&&!levy);
      if(query)restoreComparison(query);
      if(levy){
        const block=$('#study-detail [data-example]');
        block.scrollIntoView({behavior:motion()?'smooth':'auto',block:'center'});
        block.querySelector('input').focus({preventScroll:true});
        setHash('study-texas?example=levy');
      }
      return true;}if(value.startsWith('source-')&&byId(value.slice(7))){chooseStudy(value.slice(7),scroll);openSource(value.slice(7));return true;}if(value==='history'||value.startsWith('history-')){location.replace('agenda.html');return true;}return false;}
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b?.dataset.study){
      const id=b.dataset.study,metric=b.closest(".research-card")&&window.AtlasStudyPreviews.selection(id);
      chooseStudy(id);
      if(metric)restoreComparison(id==='counter'?'fee=1':'mode=1');
    }
    if(b?.dataset.studyView){
      setView(b.dataset.studyView);
      setHash(displayMode==='cards'?'studies':studyFragment());
    }
    if(b?.dataset.studyStatus){statusFilter=b.dataset.studyStatus;filterStudies();$('[data-study-status="'+statusFilter+'"]').focus({preventScroll:true});}
    if(b?.hasAttribute('data-clear-study-filters')){statusFilter='all';filterStudies();(matchMedia('(max-width:900px)').matches?$('#status-compact'):$('[data-study-status="all"]')).focus({preventScroll:true});}
    if(b?.dataset.stepStudy){const list=matches(),idx=list.findIndex(s=>s.id===current)+Number(b.dataset.stepStudy);if(list[idx])chooseStudy(list[idx].id);}
    if(b?.dataset.source)openSource(b.dataset.source);
    if(b?.dataset.chartKey){view[b.dataset.chartKey]=Number(b.dataset.value);if(current==='blockchain')view.year=view.mode?2022:2024;$$('[data-chart-key="'+b.dataset.chartKey+'"]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));renderChart();}
    if(b?.dataset.chartYear){view.year=Number(b.dataset.chartYear);renderChart();$(`[data-chart-year="${view.year}"]`)?.focus({preventScroll:true});}
    const a=e.target.closest('a[href^="#"]');if(a&&navigate(a.hash)){e.preventDefault();setHash(a.hash.slice(1));}
  });
  document.addEventListener('change',e=>{if(e.target.matches('[data-chart-select]')){view[e.target.dataset.chartSelect]=Number(e.target.value);renderChart();}if(e.target.matches('#chart input[type=range]')){view.year=Number(e.target.value);renderChart();$('#chart input[type=range]').focus({preventScroll:true});}});
  $('#status-compact').addEventListener('change',event=>{statusFilter=event.target.value;filterStudies();});
  $('#study-mobile-select').addEventListener('change',e=>chooseStudy(e.target.value,false));
  $('#drawer-close').addEventListener('click',()=>$('#source-drawer').close());
  $('#study-modal-close').addEventListener('click',closeStudy);$('#study-modal').addEventListener('close',()=>{if($('#study-modal').open)return;$('#study-reading-area').append($('#study-detail'));if(displayMode==='cards'&&location.hash.startsWith('#study-'))setHash('studies');if(displayMode==='cards')$('#study-cards [data-study="'+current+'"]')?.focus({preventScroll:true});});
  for(const dialog of $$('dialog'))dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  function theme(t){document.documentElement.dataset.theme=t;$('#theme-toggle span').textContent=t==='dark'?'Light mode':'Dark mode';$('#theme-toggle').setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');}
  $('#theme-toggle').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);storage.set('guided-draft-theme',t);});theme(storage.get('guided-draft-theme')||'light');
  window.addEventListener('hashchange',()=>navigate(location.hash));
  current='fees';
  const firstHash=location.hash;
  renderStudy(current);setView(displayMode);if(firstHash)requestAnimationFrame(()=>navigate(firstHash,true));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.p-menu').open=false;});document.addEventListener('click',e=>{const m=document.querySelector('.p-menu');if(m.open&&!m.contains(e.target))m.open=false;});
  window.DraftStudies={open:chooseStudy,setView};
})();
