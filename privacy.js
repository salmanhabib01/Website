'use strict';
(() => {
 const names={'':'Home',index:'Home',about:'About',agenda:'Research agenda',contact:'Contact',hiring:'Hiring',materials:'Materials',publications:'Publications',research:'Research',service:'Service',teaching:'Teaching','texas-state':'Texas State projects',travels:'Conference travels'};
 names['civic-intelligence-lab']=names.lab='Civic Intelligence Lab';
 const page=location.pathname.startsWith('/papers/')?'Research':names[location.pathname.split('/').pop().replace(/\.html$/,'')];
 const pref='sbh-audience-v2', key='sbh-session-v2', old='atlas-privacy-v1';
 const signal=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
 const cookie=()=>document.cookie.split(';').map(s=>s.trim()).find(s=>s.startsWith(pref+'='))?.slice(pref.length+1);
 const write=(k,v,age=15552000)=>{document.cookie=k+'='+v+'; Path=/; SameSite=Lax; Max-Age='+age+(location.protocol==='https:'?'; Secure':'')};
 const forget=()=>{try{sessionStorage.removeItem(key)}catch{}};
 const choice=()=>{try{return cookie()}catch{return undefined}};
 const can=()=>!retired&&page&&!signal()&&choice()==='on';
 const uid=()=>crypto.randomUUID();
 let retired=false;
 try{
   const previous=localStorage.getItem(old);
   if(!choice()&&(previous==='essential'||/(?:^|;\s*)sbh-analytics=off(?:;|$)/.test(document.cookie)))write(pref,'off');
   write('sbh-analytics','',0);
   localStorage.removeItem(old);localStorage.removeItem('atlas-views-v1');
   if(signal()&&choice()==='on')write(pref,'off');
 }catch{}
 if(!can())forget();
 let sid,started=null,carry=0,viewId,prior,viewPromise,timer,latest=0;
 const outstanding=new Set();
 function stop(){
   clearInterval(timer);timer=undefined;
   for(const c of outstanding)c.abort();
   outstanding.clear();forget();started=null;carry=0;sid=null;viewId=null;viewPromise=null;
 }
 function saveSession(){
   const at=Date.now();
   if(sid&&at-latest>1800000){sid=null;viewId=null;viewPromise=null;carry=0;}
   if(!sid){
     let last;
     try{last=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
     const valid=last&&at-last.at<1800000&&/^[0-9a-f-]{36}$/.test(last.id);
     sid=valid?last.id:uid();
     prior=valid&&Object.values(names).includes(last.page)?last.page:undefined;
   }
   latest=at;
   try{sessionStorage.setItem(key,JSON.stringify({id:sid,at,page}))}catch{}
 }
 async function send(kind,extra={},id=uid()){
   if(!can()||!sid)return false;
   const body=JSON.stringify({kind,page,view:id,session:sid,...extra});
   for(let i=0;i<2&&can()&&sid;i++){
     const c=new AbortController();outstanding.add(c);
     try{
       const r=await fetch('/api/view',{method:'POST',credentials:'same-origin',keepalive:true,cache:'no-store',headers:{'Content-Type':'application/json'},body,signal:c.signal});
       if(r.ok)return (await r.json()).recorded===true;
       if(r.status<500)return false;
     }catch{if(c.signal.aborted)return false}finally{outstanding.delete(c)}
   }
   return false;
 }
 function begin(){
   if(document.hidden||!can())return;
   saveSession();
   if(!viewId){viewId=uid();ga();viewPromise=send('view',{previous:prior},viewId)}
   if(started===null)started=performance.now();
   if(!timer)timer=setInterval(()=>flush(false),30000);
 }
 function flush(end){
   if(!can()){stop();return}
   if(started!==null){
     const t=performance.now();carry+=Math.min(120000,Math.max(0,t-started));
     started=end?null:t;
     const seconds=Math.floor(carry/1000);
     if(seconds){carry-=seconds*1000;saveSession();if(sid)send('time',{seconds})}
   }
   if(end){clearInterval(timer);timer=undefined}
 }
 document.addEventListener('visibilitychange',()=>document.hidden?flush(true):begin());
 window.addEventListener('pagehide',()=>flush(true));
 window.addEventListener('pageshow',e=>{if(e.persisted){viewId=null;sid=null;begin()}});
 function interact(action){
   if(!can()||document.hidden)return;
   begin();if(sid){send('action',{action});if(tag)window.gtag('event','portfolio_interaction',{interaction_type:action});}
 }
 document.addEventListener('click',e=>{
   if(!can()||!e.isTrusted)return;
   if(page===names.lab && e.target.matches?.('research-sky') && e.composedPath?.().some(n=>n.matches?.('.star,[data-act="random"],[data-act="connect"],[data-act="pair"],[data-act="aipair"],[data-act="select"],[data-act="example"]'))) {
     interact('Constellation explored');
     return;
   }
   const target=e.target.closest('button,a,summary');if(!target)return;
   const hit=sel=>target.matches(sel);
   if(hit('a[href*="CV-"][href*=".pdf"]'))interact('CV opened');
   else if(hit('[data-study],a[href*="#study-"],#next-study,#prev-study,[data-next-study],[data-previous-study]'))interact('Study opened');
   else if(hit('[data-study-status]'))interact('Study filter');
   else if(hit('[data-study-view]'))interact('Study format');
   else if(hit('[data-chart-key],[data-chart-year]')||target.closest('#home-feature,#chart-controls'))interact('Chart explored');
   else if(hit('#home-next-study'))interact('Featured study');
   else if(hit('[data-stop],[data-trip],[data-route],a[href*="travels.html?route="]')||target.closest('#road-timeline,.travel-timeline'))interact('Conference selected');
   else if(hit('a[href*="doi.org"]'))interact('Publication opened');
   else if(target.closest('#world-map,.orbit-controls,.road-map'))interact('Map explored');
 },true);
 document.addEventListener('change',e=>{
  if(!e.isTrusted)return;
  if(e.target.matches('#feature-select'))interact('Featured study');
  else if(e.target.matches('[data-chart-select],input[type=range]')&&e.target.closest('#study-detail,#home-feature,#current-research,.folio-current,#chart-controls,.model'))interact('Chart explored');
 },true);
 const analyticsId='G-YMW9XNQ1HB';
 let tag=false;
 function ga(){
   if(!can()||!/^G-[A-Z0-9]{6,15}$/.test(analyticsId))return;
   window['ga-disable-'+analyticsId]=false;
   window.dataLayer=window.dataLayer||[];
   const gtag=window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
   if(!tag){
     gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'});
     gtag('js',new Date());
     const canonical=document.querySelector('link[rel=canonical]')?.href||location.origin+location.pathname;
     gtag('config',analyticsId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:canonical,page_referrer:'',cookie_expires:15552000});
     const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+analyticsId;
     document.head.append(s);tag=true;
   }
   gtag('event','page_view',{page_title:document.title,page_location:document.querySelector('link[rel=canonical]')?.href||location.origin+location.pathname});
 }
 function disable(){
   window['ga-disable-'+analyticsId]=true;
   try{
     for(const entry of document.cookie.split(';')){
       const k=entry.trim().split('=')[0];
       if(/^_ga(?:_[A-Z0-9]+)?$/.test(k)){
         write(k,'',0);
         if(location.hostname.endsWith('salmanbinhabib.org'))document.cookie=k+'=; Max-Age=0; Path=/; Domain=salmanbinhabib.org';
       }
     }
   }catch{}
 }
 const openPrivacy=document.querySelector('[data-open-privacy]');
 const signalText=()=>navigator.globalPrivacyControl===true?'Global Privacy Control':'Do Not Track';
 const explanation=()=>'<p>Your browser sends a '+signalText()+' request. We honor it by keeping optional analytics off. All pages and email updates are available.</p>';
 const options=()=>'<div class="privacy-options">'+(signal()?'<button type="button" data-consent="off">Continue with essential settings</button>':'<button type="button" data-consent="off">Reject optional cookies</button><button type="button" data-consent="on">Accept optional cookies</button>')+'</div>';
 const summary='Essential storage remembers your settings. With permission, this site uses Google Analytics and a private traffic report to measure page visits, navigation, time on visible pages, research interactions, device type and approximate country.';
 const preview=new URLSearchParams(location.search).get('consent')==='preview';
 const banner=document.createElement('aside'),dialog=document.createElement('dialog'),news=document.createElement('dialog');
 banner.className='consent-notice';banner.setAttribute('aria-labelledby','notice-title');
 banner.hidden=!preview&&['off','on'].includes(choice());
 banner.innerHTML='<div class="notice-wrap"><div class="notice-copy"><h2 id="notice-title">Cookies and privacy</h2>'+(signal()?explanation():'<p>'+summary+'</p>')+'<button class="notice-detail" type="button">Privacy policy and cookie settings</button><p role="status"></p></div>'+options()+'</div>';
 function modal(el,id,title,content){
   el.className='site-privacy';el.setAttribute('aria-labelledby',id);
   el.innerHTML='<form method="dialog"><button class="privacy-close" aria-label="Close" autofocus>×</button></form><h2 id="'+id+'">'+title+'</h2>'+content;
 }
 modal(dialog,'privacy-title','Privacy &amp; preferences','<p>'+summary+'</p>'+(signal()?explanation():'')+
   '<p role="status"></p>'+options()+
   '<details><summary>What is recorded</summary><p>Visits use a random tab ID that expires after 30 minutes of inactivity. The private report groups activity by UTC day and page, including steps between pages. It excludes IP addresses, form text and email. Temporary IDs for counting visits are cleared after two days as new visits arrive.</p><p>Google Analytics uses cookies and processes usage information after acceptance. Advertising features are off. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a></p><p>Change your choice here at any time. Rejecting stops future analytics and removes analytics cookies. Your choice lasts six months.</p></details>'+
   '<details><summary>Other services and email updates</summary><p>Hosting providers may keep technical logs. Map, search and font services can receive your network address and place queries. LinkedIn posts load on request. Gmail receives a message draft when you open it. Email updates require separate consent. Your address, signup time, source page and consent are kept privately. To unsubscribe, email salman.habib@utdallas.edu.</p></details>'+
   '<button class="privacy-clear" type="button">Clear saved preferences</button>');
 modal(news,'research-updates-title','Research updates','<form class="research-optin"><label for="updates-email">Email address</label><input id="updates-email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.org"><label class="update-label"><input type="checkbox" required><span>Email me when Salman publishes new research or makes a new dataset available.</span></label><p>Independent of analytics. To unsubscribe, email salman.habib@utdallas.edu.</p><button type="submit">Subscribe</button></form><p role="status"></p>');
 const style=document.createElement('style');
 style.textContent='.privacy-options button:only-child{grid-column:1/-1} .site-privacy{max-height:88dvh;overflow:auto} .site-privacy a{text-decoration:underline}.site-privacy .research-optin{display:grid;gap:16px;font-size:1rem}.research-optin input[type=email]{width:100%;color:inherit;background:transparent;border:1px solid currentColor;padding:12px;font:inherit}.research-optin .update-label{display:flex;gap:12px;align-items:flex-start;line-height:1.5}.research-optin input[type=checkbox]{width:20px;height:20px;flex:none}.site-privacy .research-optin button{width:fit-content;background:#541b29;color:white;border:1px solid #b99a61;padding:12px 24px;font-weight:600}';
 document.head.append(style);document.body.append(banner,dialog,news);
 const subscribe=document.createElement('button');subscribe.type='button';subscribe.textContent='Research updates';subscribe.setAttribute('aria-haspopup','dialog');
 openPrivacy.before(subscribe);
 subscribe.addEventListener('click',()=>news.showModal());
 const form=news.querySelector('.research-optin');
 form.addEventListener('submit',async e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const submit=form.querySelector('button'),status=news.querySelector('[role=status]');
   if(submit.disabled)return;
   submit.disabled=true;status.textContent='Saving your subscription…';
   try{
     const r=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({email:form.querySelector('[type=email]').value.trim(),page,consent:form.querySelector('[type=checkbox]').checked}),signal:AbortSignal.timeout(15000)});
     if(!r.ok||!(await r.json()).accepted)throw Error();
     form.reset();status.textContent='You’re subscribed to research updates.';
   }catch{status.textContent='We could not confirm your signup. Please try again or email salman.habib@utdallas.edu.'}
   finally{submit.disabled=false}
 });
 const ready=()=>document.dispatchEvent(new Event('atlas:preferences-ready'));
 function show(){
   dialog.querySelector('[role=status]').textContent=can()?'Optional analytics are on.':'Optional analytics are off.';
   if(!dialog.open)dialog.showModal();
 }
 function update(next){
   if(signal()&&next==='on')return;
   const wasOn=can();retired=next==='off';
   try{write(pref,next)}catch{}
   if(next==='off'){stop();disable();try{localStorage.setItem('sbh-optout',String(Date.now()))}catch{}}
   if(choice()!==next){
     (dialog.open?dialog:banner).querySelector('[role=status]').textContent='Your browser blocked saving this setting. Optional analytics will stay off.';
     if(next==='on')return;
   }else if(next==='on')begin();
   banner.hidden=true;
   if(preview){const url=new URL(location.href);url.searchParams.delete('consent');history.replaceState(history.state,'',url)}
   if(dialog.open)dialog.close();ready();
   if(wasOn&&next==='off'&&tag)location.reload();
 }
 for(const panel of [banner,dialog])panel.addEventListener('click',event=>{
   const selected=event.target.closest('[data-consent]');
   if(selected)update(selected.dataset.consent);
 });
 openPrivacy.addEventListener('click',show);
 banner.querySelector('.notice-detail').addEventListener('click',show);
 dialog.querySelector('.privacy-clear').addEventListener('click',()=>{
   stop();disable();
   try{
     write(pref,'',0);
     const owned=k=>['atlas-welcome-v2','atlas-draft-welcome','atlas-draft-audience','atlas-draft-study-view','atlas-draft-last-study','guided-draft-theme','atlas-home-feature','atlas-field-note','atlas-field-notes-v1','atlas-field-notes-v2'].includes(k)||k.startsWith('salman.journal.opening.');
     for(const storage of [localStorage,sessionStorage])Object.keys(storage).filter(owned).forEach(k=>storage.removeItem(k));
     const state={...history.state};Object.keys(state).filter(owned).forEach(k=>delete state[k]);history.replaceState(state,'');
   }catch{}
   location.reload();
 });
 window.addEventListener('storage',e=>{if(e.key==='sbh-optout'&&!can()){stop();disable();if(tag)location.reload()}});
 window.addEventListener('focus',()=>{if(!can()){stop();disable();if(tag)location.reload()}});
 if(can())begin();else disable();
 if(banner.hidden)ready();
 if(new URLSearchParams(location.search).get('privacy')==='open')show();
})();
