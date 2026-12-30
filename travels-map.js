(() => {
  "use strict";
  const overview = document.getElementById("road-overview-map");
  const root = overview || document.getElementById("travels");
  const data = window.PortfolioTravelsData;
  if (!root || !data) return;
  const {states, events, studies, world} = data;
  const q = selector => root.querySelector(selector);
  const qa = selector => Array.from(root.querySelectorAll(selector));
  const text = (selector,value) => {q(selector).textContent = value;};
  const pressed = (element,value) => element.setAttribute("aria-pressed",String(value));
  const element = (name,style,content) => {
    const el = document.createElement(name);
    if (style) el.className=style;
    if (content) el.textContent=content;
    return el;
  };
  const svg = (name,attrs) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg",name);
    for (const [key,value] of Object.entries(attrs || {})) el.setAttribute(key,String(value));
    return el;
  };
  const option = (value,title) => new Option(title,value);
  const limit = (n,low,high) => Math.min(high,Math.max(low,n));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const months = new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});
  const shortMonths = new Intl.DateTimeFormat("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
  const date = (e,short=false) => (short ? shortMonths : months).format(new Date(e.date+"-15T12:00:00Z"));
  const city = e => e.city+", "+e.region;
  const shortOrg = e => e.org.replace("UT Dallas PNM Research Conference","UT Dallas PNM").replace("UT Dallas PNM PhD Colloquium","PNM PhD Colloquium");
  const order = events.map((_,i)=>i);
  const years = [...new Set(events.map(e=>e.date.slice(0,4)))];
  const conferences = [...new Set(events.map(e=>e.org))].sort((a,b)=>a.localeCompare(b));
  const studyIds = Object.keys(studies).sort((a,b)=>studies[a].name.localeCompare(studies[b].name));
  const faces = new Map(), worldFaces = new Map();

  const viewport=q(".viewport"), stage=q(".stage"), coach=q(".coach"), sign=q(".sign");
  const movingPath=q("[data-leg]"), relief=q("[data-relief]"), markerLayer=q("[data-markers]");
  const track=q("[data-leg-track]"), tip=q("[data-leg-tip]"), beacon=q("[data-here]");
  const filter=q("[data-filter]"), rail=q(".stops"), jump=q("#travel-jump"), picker=q("#travel-study"), play=q("[data-play]");
  const comparison=q(".comparison"), compareSelect=q("#travel-comparison"), photo=q(".photograph"), pop=q("[data-popover]");
  const stopPhoto=q("[data-stop-photo]");
  const fullRoute=!document.querySelector("#travel-photographs") ? overview?.closest("section")?.querySelector(".road-overview-intro a") : null;
  const photosByStop=new Map();
  for(const photo of window.atlasPhotoJournal || []){
    if(photo.travel !== true || !photo.archiveId)continue;
    if(!photosByStop.has(photo.archiveId))photosByStop.set(photo.archiveId,[]);
    photosByStop.get(photo.archiveId).push(photo);
  }
  let mode="conference", year="all", conference="all", view="us", route=order.slice(), pos=0;
  let reader="stop", localStudy="", allStudy="merit", displayedStudy="";
  let zoom=1, geom=null, point=null, flight=null, playing=false, delay=0, frame=0;
  let resizeFrame=0, railEnd=0, railTarget=0, dragging=null, popSource=null, clusters=[];
  let worldZoom=1, usZoom=1, wheelAngle=0, wheelRadius=4;
  let arrived=true;
  const campusEvent=events.find(e=>e.city==="Richardson");
  const current=()=>events[route[pos]];
  const position=e=>view==="world"?e.world:e.xy;
  const ground=e=>view==="world"?e.world:[e.xy[0]-.8,e.xy[1]-5.8];
  const filtered=()=>order.filter(i=>mode==="year"
    ? year==="all" || events[i].date.startsWith(year)
    : conference==="all" || events[i].org===conference);

  function saveLocation() {
    if(overview && (!document.querySelector('#travel-photographs')||location.hash==='#travel-photographs'||location.hash==='#contact'||location.hash==='#field-notes'))return;
    const state=new URLSearchParams();
    state.set("stop",current().key);
    if(mode==="conference")state.set("conference",conference);
    if(mode==="year" && year!=="all")state.set("year",year);
    if(view==="world")state.set("map","world");
    if(reader==="all")state.set("study",allStudy);
    try { history.replaceState(history.state,"","#"+state); } catch { /* file previews may disallow history writes */ }
  }
  function readLocation() {
    const params=new URLSearchParams(location.search), hash=new URLSearchParams(location.hash.slice(1));
    if(hash.has("conference") && (hash.get("conference")==="all" || conferences.includes(hash.get("conference")))){
      mode="conference";conference=hash.get("conference");
    } else if(years.includes(hash.get("year"))) { year=hash.get("year"); }
    route=filtered();
    const normalize=s=>(s||"").replace(/[–—]/g,"-").toLowerCase().trim();
    const photoId=params.get("photo");
    const photoStop=photoId && (window.atlasPhotoJournal || []).find(p=>p.travel===true && p.id===photoId)?.archiveId;
    const stop=hash.get("stop") || params.get("photoStop") || params.get("route") || photoStop;
    let idx=events.findIndex(e=>e.key===stop);
    if(idx<0 && params.has("event") && params.has("month")) {
      idx=events.findIndex(e=>normalize(e.org)===normalize(params.get("event")) && e.date===params.get("month"));
    }
    pos=Math.max(0,route.indexOf(idx));
    localStudy=params.get('paper')||'';
    view="us";
    if(studyIds.includes(hash.get("study"))){reader="all";allStudy=hash.get("study");}
    zoom=view==="us"?usZoom:worldZoom;
  }
  function previewPlace(node,getVisits,name) {
    const hint=q('[data-map-hint]');
    function show() {
      const visits=getVisits();
      if(!visits.length)return;
      const labels=[...new Set(visits.map(shortOrg))];
      hint.textContent=name+" · "+(visits.length===1?labels[0]+" "+visits[0].date.slice(0,4):visits.length+" visits");
    }
    function clear(){hint.textContent="Select a state or city.";}
    for(const event of ['pointerenter','focus'])node.addEventListener(event,show);
    for(const event of ['pointerleave','blur'])node.addEventListener(event,clear);
  }
  function buildBase() {
    const defs=q("[data-defs]"), shelf=q("[data-shelf]"), land=q("[data-land]");
    const regional=q("[data-region-base]"), global=q("[data-world-base]");
    function gradient(id,first,last) {
      const grad=svg("linearGradient",{id,x1:"10%",y1:"0%",x2:"75%",y2:"100%"});
      grad.append(svg("stop",{offset:"0%","stop-color":first}),svg("stop",{offset:"100%","stop-color":last}));
      defs.append(grad);
    }
    gradient("travel-active","var(--t-gold-light)","var(--t-gold)");
    for(let i=0;i<6;i++){
      const fill="var(--t-fill"+i+")";
      gradient("travel-paint-"+i,"color-mix(in srgb,"+fill+" 81%,var(--t-outline))","color-mix(in srgb,"+fill+" 92%,var(--t-coast))");
    }
    for(const path of world.regional)regional.append(svg("path",{d:path,class:"country-neighbor"}));
    regional.append(svg("path",{d:world.regionalGrid,class:"graticule"}));
    global.append(svg("path",{d:world.shore,class:"globe-sphere"}));
    for(const c of world.countries)global.append(svg("path",{d:c.d,class:"world-country"+(c.id==="USA"?" home":"")}));
    global.append(svg("path",{d:world.grid,class:"graticule"}));
    for(const s of states){
      const id="travel-state-"+s.id,worldId="travel-world-"+s.id;
      defs.append(svg("path",{id,d:s.d}),svg("path",{id:worldId,d:s.world}));
      shelf.append(svg("use",{href:"#"+id,transform:"translate(.85 4)",class:"state-base"}));
      const face=svg("use",{href:"#"+id,class:"land",fill:"url(#travel-paint-"+Number(s.id)%6+")","data-fips":s.id});
      land.append(face);faces.set(s.id,face);
      if(events.some(event=>event.state===s.id)) {
        face.dataset.visitable="true";
        face.setAttribute("role","button");
        face.setAttribute("tabindex","0");
        face.setAttribute("aria-label","Conference visits in "+s.name);
        const choose=()=>{
          let visits=route.map((index,j)=>events[index].state===s.id?j:-1).filter(j=>j>=0);
          if(!visits.length)return;
          openCluster({key:"state-"+s.id,visits,places:visits.map(j=>({e:events[route[j]]}))},face);
        };
        face.addEventListener("click",choose);
        previewPlace(face,()=>route.filter(i=>events[i].state===s.id).map(i=>events[i]),s.name);
        face.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();choose();}});
      }
      const worldFace=svg("use",{href:"#"+worldId,class:"world-state"});
      global.append(worldFace);worldFaces.set(s.id,worldFace);
    }
  }
  function renderDropdowns() {
    const visits=route.map(i=>events[i]);
    const byYear=false, names=conferences;
    const buttons=['all',...conferences].map(org=>{const b=element('button','',org==='all'?'All':shortOrg(events.find(e=>e.org===org)));b.type='button';b.dataset.conference=org;pressed(b,org===conference);return b;});
    q('[data-conference-filters]').replaceChildren(...buttons);
    qa("[data-mode]").forEach(b=>pressed(b,b.dataset.mode===mode));
    filter.replaceChildren(option("all","All events"),...names.map(n=>{
      const e=events.find(e=>e.org===n);
      return option(n,shortOrg(e));
    }));
    filter.value=byYear?year:conference;filter.setAttribute("aria-label",byYear?"Choose a year":"Choose a conference");
    jump.replaceChildren(...route.map(i=>option(String(i),date(events[i])+" · "+shortOrg(events[i])+" · "+city(events[i]))));
    clearTimeout(railEnd);railTarget=0;
    rail.replaceChildren(...route.map((idx,j)=>{
      const e=events[idx],b=element("button");b.type="button";b.dataset.stop=String(j);
      b.setAttribute("aria-label",date(e,true)+" "+e.city+", "+e.region+". "+e.org);
      b.append(element("span","when",date(e,true))," ",element("span","where",e.city),element("span","stop-org",shortOrg(e)));
      return b;
    }));
    const tail=element("span","rail-tail");tail.setAttribute("aria-hidden","true");rail.append(tail);
    q(".itinerary").hidden=false;
    q(".jump-field").hidden=route.length<2;
    q(".playback").hidden=route.length<2;
    for (const [id,node] of faces) {
      const enabled=visits.some(e=>e.state===id);
      if(node.hasAttribute("role")){
        node.dataset.visitable=String(enabled);
        node.setAttribute('tabindex',enabled?'0':'-1');
        node.setAttribute('aria-disabled',String(!enabled));
      }
    }
  }
  const railLeft=el=>el.getBoundingClientRect().left-rail.getBoundingClientRect().left+rail.scrollLeft;
  function alignRail() {
    for(const b of rail.querySelectorAll("button")){
      if(Number(b.dataset.stop)===pos)b.setAttribute("aria-current","step");
      else b.removeAttribute("aria-current");
    }
    const active=rail.querySelector('[aria-current="step"]');
    if(!active || q(".itinerary").hidden)return;
    clearTimeout(railEnd);railTarget=limit(railLeft(active)-(rail.clientWidth-active.offsetWidth)/2,0,rail.scrollWidth-rail.clientWidth);
    rail.scrollTo({left:railTarget,behavior:"instant"});
  }
  function updateComparison() {
    const spec=studies[displayedStudy]?.compare;
    if(!spec)return;
    const row=spec.options[Number(compareSelect.value)||0];
    text(".measure",row.value);text(".measure-text",row.detail);
  }
  function showStudy(id) {
    const s=studies[id],changed=displayedStudy!==id;
    displayedStudy=id||"";
    q(".study").hidden=!s;q(".nonpresentation").hidden=!!s;
    if(!s) {
      comparison.open=false;
      const e=current();text(".nonpresentation .travel-kicker",e.role);text(".nonpresentation h3",e.activity);text("[data-role-note]",e.note);return;
    }
    text(".study-label",s.name);
    text(".study h3",s.question);text(".takeaway",s.takeaway);text(".evidence",s.evidence);
    q(".study-link").href="research.html#study-"+id;
    if(changed)comparison.open=false;
    comparison.hidden=!s.compare;
    if(s.compare){
      text(".compare-body label",s.compare.label);
      if(changed || !compareSelect.options.length)compareSelect.replaceChildren(...s.compare.options.map((o,i)=>option(String(i),o.name)));
      updateComparison();
    }
  }
  function visitPhotos(){
    const photos=photosByStop.get(current().key) || [];
    const lead=photos.find(record=>record.lead===true && record.leadEligible!==false) ||
      photos.find(record=>record.leadEligible!==false);
    return {photos,lead};
  }
  function showPhoto(figure,record,thumbnail){
    const img=figure.querySelector("img");
    const caption=figure.querySelector("figcaption");
    const details=caption.querySelector(".stop-photo-details");
    const title=caption.querySelector("[data-photo-heading]");
    const meta=caption.querySelector("[data-photo-meta]");
    const copy=caption.querySelector("[data-photo-copy]");
    if(details && figure.dataset.photoId!==record?.id) details.open=false;
    figure.hidden=!record;
    img.hidden=caption.hidden=!record;
    if(!record){
      img.removeAttribute("src");
      img.alt="";
      delete figure.dataset.photoId;
      if(copy) {
        title.replaceChildren();meta.replaceChildren();copy.replaceChildren();
      } else caption.textContent="";
      return;
    }
    figure.dataset.photoId=record.id;
    const src=record.image;
    if(img.getAttribute("src")!==src)img.setAttribute("src",src);
    img.alt=record.alt || record.title;
    window.PhotoFrame.apply(img,img.parentElement,record,'map');
    if(!copy) {
      caption.textContent=thumbnail ? record.title : record.caption || record.title;
      return;
    }
    const info=[record.place,record.date || record.year].filter(Boolean);
    meta.textContent=info.length ? info.join(" · ") : "";
    meta.hidden=!info.length;
    if(window.atlasPhotoCaptions) {
      window.atlasPhotoCaptions.render(copy,record,{titleNode:title});
    } else {
      title.textContent=record.title;copy.textContent=record.caption || "";copy.hidden=!record.caption;
    }
    if(details) details.hidden=copy.hidden;
  }
  const photoPositions=new Map();
  function renderStopPhoto(){
    const {photos,lead}=visitPhotos(),e=current();
    const ordered=lead?[lead,...photos.filter(p=>p!==lead)]:photos;
    const index=(photoPositions.get(e.key)||0)%Math.max(1,ordered.length),record=ordered[index];
    showPhoto(stopPhoto,record,true);
    const link=q('[data-stop-photos]'),count=q('[data-stop-photo-count]');
    q('[data-no-stop-photo]').hidden=!!photos.length;
    for(const button of qa('[data-stop-photo-prev],[data-stop-photo-next]'))button.disabled=photos.length<2;
    q(".stop-photo-nav").classList.toggle("one-photo",photos.length===1);
    if(!record){count.textContent='';return;}
    link.setAttribute('aria-label','Full view: '+record.title);
    count.textContent=(index+1)+' / '+photos.length;
  }
  const photoLink=q('[data-stop-photos]');
  function changePhoto(to){
    hold();photoPositions.set(current().key,to);renderStopPhoto();
  }
  function stepPhoto(step){
    const n=visitPhotos().photos.length;
    if(n>1)changePhoto(((photoPositions.get(current().key)||0)+step+n)%n);
  }
  for(const [selector,step] of [['[data-stop-photo-prev]',-1],['[data-stop-photo-next]',1]])
    q(selector).addEventListener('click',()=>stepPhoto(step));
  const swiped=window.atlasPhotoJournalView?.swipeOn(photoLink,stepPhoto);
  photoLink.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!window.atlasPhotoJournalView?.open)return;
    event.preventDefault();
    if(swiped?.(event))return;
    hold();
    const {lead,photos}=visitPhotos();
    const ordered=lead?[lead,...photos.filter(p=>p!==lead)]:photos;
    window.atlasPhotoJournalView.open(ordered,photoPositions.get(current().key)||0,photoLink,changePhoto);
  });
  stopPhoto.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.metaKey||event.ctrlKey)return;
    event.preventDefault();stepPhoto(event.key==='ArrowRight'?1:-1);
  });
  function renderStudy() {
    const e=current(),all=reader==="all";
    if(overview){
      const read=q("[data-read]"), related=q("[data-related]");
      if(localStudy)read.href="research.html#study-"+encodeURIComponent(localStudy);
      else read.removeAttribute("href");
      if(e.related)related.href="research.html#study-"+encodeURIComponent(e.related);
      else related.removeAttribute("href");
      return;
    }
    pressed(q("[data-at]"),!all);pressed(q("[data-all]"),all);
    q(".all-choose").hidden=!all;picker.value=allStudy;
    showPhoto(photo,all ? null : visitPhotos().lead,false);
    showStudy(all?allStudy:localStudy);
  }
  function openStudy(which,focus) {
    hold();reader=which;
    if(reader==="all" && localStudy)allStudy=localStudy;
    renderStudy();saveLocation();
    if(focus){
      const target=reader==="all"?picker:q("#reader-heading");
      target.focus({preventScroll:true});
      q(".reader").scrollIntoView({block:"start",behavior:reduced.matches?"instant":"smooth"});
    }
  }
  function present() {
    const e=current();
    root.dataset.currentStop=e.key;
    root.style.setProperty("--travel-progress",(100 * (pos + 1) / route.length) + "%");
    if(fullRoute)fullRoute.href="./travels.html#"+new URLSearchParams({stop:e.key});
    renderStopPhoto();
    text('[data-map-hint]','Select a state or city.');
    text(".stop-count","Stop "+(pos+1)+" of "+route.length);text("[data-short-date]",date(e,true));
    text("#current-city",city(e));text(".event-line",e.orgName);
    text("[data-state-name]",states.find(s=>s.id===e.state).name);
    jump.value=String(route[pos]);alignRail();
    const list=q(".papers");list.replaceChildren();list.hidden=!e.papers.length;
    q(".activity").hidden=!!e.papers.length;q("[data-read]").hidden=!!overview||!e.papers.length;q("[data-related]").hidden=!e.related;
    if(!e.papers.length){
      localStudy="";text(".activity .kind",e.role);text(".activity h3",e.activity);text("[data-activity-note]",e.related?e.note:"");
    } else {
      if(!e.papers.some(p=>p.id===localStudy))localStudy=e.papers[0].id;
      const several=e.papers.length>1;
      for(const p of e.papers){
        const row=element(overview?'a':several?"button":"div","paper");
        if(overview){
          row.href="research.html#study-"+encodeURIComponent(p.id);
          if(p.id===localStudy && new URLSearchParams(location.search).get('paper')===p.id)row.classList.add("linked-talk");
        }else if(several){row.type="button";row.dataset.paper=p.id;pressed(row,p.id===localStudy);}
        row.append(element("span","kind",p.formats.join(" & ")),element("span","paper-title",p.title),element("span","study-action","Read study →"));list.append(row);
      }
    }
    text("[data-status]",city(e)+". "+e.orgName+", "+date(e)+". "+(e.papers.length ? e.papers.map(p=>p.formats.join(" and ")+", "+p.title).join(". ") : e.role));
    describeMap();renderStudy();
  }
  function describeMap() {
    const e=current();
    text("#travel-map-title",view==="world"?"World map of U.S. conference visits":"U.S. conference visits by state");
    text("#travel-map-descr",shortOrg(e)+" in "+city(e)+", "+date(e)+". "+(view==="world"?"Global view. All documented conference stops are in the United States.":"The selected state or district is raised. Country boundaries show the surrounding region."));
    root.classList.toggle("world-mode",view==="world");
    qa("[data-map-view]").forEach(b=>pressed(b,b.dataset.mapView===view));
    for(const name of ["[data-region-base]","[data-shelf]","[data-land]","[data-state-labels]"])q(name).toggleAttribute("hidden",view!=="us");
    q("[data-world-base]").toggleAttribute("hidden",view!=="world");
  }
  const pixel=xy=>[geom.left+(xy[0]+30)*geom.scale,geom.top+(xy[1]+31)*geom.scale];
  function curve(a,b) {
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]),bend=view==="us"?Math.min(40,length*.17):Math.min(5,length*.085);
    return "M"+a.join(",")+" Q"+((a[0]+b[0])/2).toFixed(2)+","+Math.max(-9,(a[1]+b[1])/2-bend).toFixed(2)+" "+b.join(",");
  }
  function geography(settled,rise) {
    const e=current(),earlier=route.slice(0,pos).map(i=>events[i]),seen=new Set(earlier.map(v=>v.state));
    arrived=settled;
    faces.forEach((face,id)=>face.classList.toggle("visited",seen.has(id)));
    worldFaces.forEach((face,id)=>face.classList.toggle("visited",seen.has(id)));
    relief.replaceChildren();relief.classList.toggle("rising",!!rise);
    if(settled && view==="us"){
      for(let i=0;i<=6;i++){
        const layer=svg("use",{href:"#travel-state-"+e.state,class:i===6?"land active r-layer":"r-layer",fill:"var(--t-gold)","data-active":e.state});
        layer.style.setProperty("--lx",(-.8*i/6)+"px");layer.style.setProperty("--ly",(-5.8*i/6)+"px");relief.append(layer);
      }
    } else if(settled) {
      relief.append(svg("use",{href:"#travel-world-"+e.state,class:"world-active","data-active":e.state}));
    } else {
      const shape=(view==="world"?"#travel-world-":"#travel-state-")+e.state;
      relief.append(svg("use",{href:shape,class:"approaching-state"}));
    }
    const paths=q("[data-traces]"),next=q("[data-plan]");
    paths.replaceChildren();next.replaceChildren();
    for(let i=1;i<route.length;i++){
      const a=events[route[i-1]],b=events[route[i]];
      if(i===pos || city(a)===city(b))continue;
      const previous=i<pos;
      (previous?paths:next).append(svg("path",{class:previous?"trail":"planned-leg",d:curve(position(a),position(b))}));
    }
    // The exact locations remain visible when neighbouring city buttons share a menu.
    const dots=q("[data-city-dots]"),locations=new Map();
    for(const i of route)locations.set(city(events[i]),position(events[i]));
    dots.replaceChildren(...Array.from(locations.values(),([cx,cy])=>svg("circle",{cx,cy,r:view==="world"?1.45:2.1,class:"raw-stop"})));
    beacon.style.display=settled?"":"none";
    beacon.setAttribute("transform","translate("+ground(e).join(" ")+")");
    beacon.querySelector(".arrival-wave")?.remove();
    if(rise)beacon.prepend(svg("circle",{class:"arrival-wave",r:view==="world"?7:10}));
    markers();mapLabels();
  }
  function groupCities() {
    const places=new Map();
    route.forEach((idx,j)=>{
      const e=events[idx],key=city(e);
      if(!places.has(key))places.set(key,{e,visits:[],px:pixel(position(e))});
      places.get(key).visits.push(j);
    });
    const groups=[],gap=coarse.matches?44:33;
    for(const place of places.values()){
      // Merge touched city targets, including transitive overlaps on a small world map.
      const adjacent=groups.filter(group=>group.some(other=>Math.hypot(other.px[0]-place.px[0],other.px[1]-place.px[1])<gap));
      const merged=adjacent.flat().concat(place);
      for(const group of adjacent)groups.splice(groups.indexOf(group),1);
      groups.push(merged);
    }
    return groups.map(places=>{
      const visits=places.flatMap(p=>p.visits).sort((a,b)=>a-b),selected=visits.includes(pos);
      const x=places.reduce((sum,p)=>sum+p.px[0],0)/places.length,y=places.reduce((sum,p)=>sum+p.px[1],0)/places.length;
      const xy=selected && arrived ? pixel(ground(current())) : [x,y];
      return {places,visits,selected,xy,key:places.map(p=>p.e.city).sort().join("|")};
    });
  }
  function markers() {
    if(!geom)return;
    const priorFocus=document.activeElement?.closest(".map-marker")?.dataset.place;
    clusters=groupCities();
    markerLayer.replaceChildren();
    const labels=[];
    for(const [idx,group] of clusters.entries()){
      const [x,y]=group.xy, places=group.places.map(p=>p.e.city), count=group.visits.length;
      const b=element("button","map-marker"+(count>1?" has-count":""));
      b.type="button";b.dataset.cluster=idx;b.dataset.place=group.key;
      b.dataset.active=group.selected && arrived?"yes":"no";
      b.dataset.past=group.visits.some(item=>item<pos)?"yes":"no";
      b.style.left=x+"px";b.style.top=y+"px";
      b.setAttribute("aria-label",places.join(", ")+". "+count+(count===1?" visit":" visits")+".");
      b.setAttribute("aria-controls",count>1?"travel-marker-choices":"current-city");
      const dot=element("span","marker-symbol",count>1?String(count):"");dot.setAttribute("aria-hidden","true");b.append(dot," ");
      const campus=places.length===1 && places[0]===campusEvent.city;
      const showLabel=view==="us" && !group.selected && places.length===1 && (campus || viewport.clientWidth>580 || zoom>=1.6);
      if(showLabel){
        const label=campus?"UT Dallas":places[0],w=label.length*6.2,preferLeft=(campus && viewport.clientWidth<500)||group.places[0].e.region==="MA" || group.places[0].e.region==="DC";
        const left=preferLeft?x-w-15:x+14;const box=[left,y-7,left+w,y+7];
        const overlaps=labels.some(r=>r[0]<box[2]+4 && r[2]>box[0]-4 && r[1]<box[3]+2 && r[3]>box[1]-2)
          || clusters.some(other=>other!==group && other.xy[0]>box[0]-12 && other.xy[0]<box[2]+12 && Math.abs(other.xy[1]-y)<14);
        const avoid=pixel(ground(current())),nearBus=Math.abs(x-avoid[0])<75 && Math.abs(y-avoid[1])<42;
        if(!overlaps && !nearBus){
          const tag=element("span","marker-label",label);tag.setAttribute("aria-hidden","true");b.append(tag);
          b.classList.toggle("label-left",preferLeft);labels.push(box);
        }
      }
      previewPlace(b,()=>group.visits.map(i=>events[route[i]]),places.join(' / '));
      markerLayer.append(b);
    }
    if(priorFocus)Array.from(markerLayer.children).find(b=>b.dataset.place===priorFocus)?.focus({preventScroll:true});
  }
  function mapLabels() {
    if(!geom)return;
    const symbols=clusters.map(c=>c.xy);
    const region=q("[data-geo-labels]"),stateText=q("[data-state-labels]");region.replaceChildren();stateText.replaceChildren();
    for(const label of world.geoLabels.filter(l=>l.mode===view)){
      const [x,y]=pixel(label.xy),w=label.label.length*(label.water?6.4:6.9);
      if(x-w/2<4 || x+w/2>geom.width-4 || y<12 || y>geom.height-4)continue;
      if(symbols.some(p=>Math.abs(p[0]-x)<w/2+16 && Math.abs(p[1]-y)<20))continue;
      const txt=svg("text",{x:label.xy[0],y:label.xy[1],class:"map-geo-text"+(label.water?" water":""),"font-size":(label.water?12:10.2)/geom.scale});
      txt.textContent=label.water?label.label:label.label.toUpperCase();region.append(txt);
    }
    if(view!=="us" || (viewport.clientWidth<550 && zoom<1.75))return;
    const cramped=new Set(["DC","DE","NJ","RI","CT","NH","VT","MA","MD","HI"]);
    for(const s of states){
      if(cramped.has(s.code) || s.id===current().state)continue;
      const [x,y]=pixel(s.center);
      if(symbols.some(p=>Math.abs(p[0]-x)<42 && Math.abs(p[1]-y)<14))continue;
      const tag=svg("text",{x:s.center[0],y:s.center[1]+2,class:"map-state-text"});
      tag.style.fontSize=(Math.max(8,Math.min(11,8*geom.scale))/geom.scale)+"px";
      tag.textContent=s.code;stateText.append(tag);
    }
  }
  function closePopover(focus=false) {
    if(pop.hidden)return;
    const key=popSource;popSource=null;pop.hidden=true;
    if(focus && key)Array.from(markerLayer.children).find(b=>b.dataset.place===key)?.focus({preventScroll:true});
  }
  function visitFromMarker(j) {
    closePopover();navigate(j);
    q("#current-city").focus({preventScroll:true});
  }
  function openCluster(cluster,button) {
    hold();
    if(cluster.visits.length===1){visitFromMarker(cluster.visits[0]);return;}
    if(!pop.hidden && popSource===cluster.key){closePopover(true);return;}
    popSource=cluster.key;pop.hidden=false;
    const names=[...new Set(cluster.places.map(s=>s.e.city))];
    text("#city-choices",names.length===1?names[0]+" visits":"Choose a visit");
    const shell=q(".map-shell").getBoundingClientRect(),anchor=button.getBoundingClientRect();
    const list=q("[data-pop-list]");
    if(cluster.visits.length>3 || cluster.visits.length>2 && shell.height<280){
      const select=element("select");
      select.setAttribute("aria-label","Choose a conference visit");
      const placeholder=option("","Choose a visit");
      placeholder.disabled=true;
      select.replaceChildren(placeholder,...cluster.visits.map(j=>{
        const e=events[route[j]];
        return option(String(j),shortOrg(e)+" · "+date(e)+" · "+city(e));
      }));
      select.value="";
      select.addEventListener("change",()=>visitFromMarker(Number(select.value)));
      list.replaceChildren(select);
    }else{
      list.replaceChildren(...cluster.visits.map(j=>{
        const e=events[route[j]],row=element("button");row.type="button";row.dataset.visit=String(j);
        row.append(element("strong","",shortOrg(e)),element("small","",date(e)+" · "+city(e)));return row;
      }));
    }
    const x=limit(anchor.left-shell.left+anchor.width+7,7,Math.max(7,shell.width-pop.offsetWidth-7));
    const y=limit(anchor.top-shell.top-10,7,Math.max(7,shell.height-pop.offsetHeight-7));
    pop.style.left=x+"px";pop.style.top=y+"px";
    list.querySelector("button,select")?.focus({preventScroll:true});
  }
  function positionArt() {
    if(!geom || !point)return;
    const [x,y]=pixel(point);
    coach.style.transform="translate3d("+x+"px,"+Math.max(wheelRadius*6.85,y-4)+"px,0) translate(-50%,-100%)";
    if(!sign.hidden) {
      const w=sign.offsetWidth,h=sign.offsetHeight;
      const groups=clusters.filter(c=>!c.selected);
      // Keep the selected label away from other interactive map targets.
      const options=[[x-w/2,y+14],[x-w-22,y+8],[x+22,y+8],[x-w/2,y-h-31]]
        .map(([left,top])=>[limit(left,3,geom.width-w-3),limit(top,3,Math.max(3,geom.height-h-3))]);
      const overlaps=([l,t])=>groups.some(({xy:[a,b]})=>a>l-14&&a<l+w+14&&b>t-14&&b<t+h+14);
      const [left,top]=options.find(box=>!overlaps(box))||options[0];
      sign.style.left=left+"px";sign.style.top=top+"px";
    }
  }
  function centerOn(xy) {
    if(!geom || !xy)return;
    const [x,y]=pixel(xy);
    viewport.scrollLeft=limit(x-viewport.clientWidth*.5,0,viewport.scrollWidth-viewport.clientWidth);
    viewport.scrollTop=limit(y-viewport.clientHeight*.5,0,viewport.scrollHeight-viewport.clientHeight);
  }
  function sizeMap(recenter) {
    for(let i=0;i<2;i++){
      const vw=viewport.clientWidth,vh=viewport.clientHeight;
      if(!vw || !vh)return;
      const scale=Math.min(vw/760,vh/448)*zoom;
      const w=Math.max(vw,Math.round(760*scale)),h=Math.max(vh,Math.round(448*scale));
      stage.style.width=w+"px";stage.style.height=h+"px";
      geom={width:w,height:h,scale:Math.min(w/760,h/448)};
      geom.left=(w-760*geom.scale)/2;geom.top=(h-448*geom.scale)/2;
    }
    wheelRadius=Math.max(1,coach.offsetWidth*.06175);
    viewport.classList.toggle("draggable",zoom>1.01);
    q("[data-minus]").disabled=zoom<=1;q("[data-plus]").disabled=zoom>=3.4;
    markers();mapLabels();positionArt();
    if(recenter)centerOn(point);
  }
  function changeZoom(step) {
    closePopover();
    zoom=step==="fit"?1:limit(Number((zoom+step).toFixed(2)),1,3.4);
    if(view==="us")usZoom=zoom;else worldZoom=zoom;
    sizeMap(true);
  }
  function selectView(which) {
    if(view===which)return;
    hold();cancelFlight();closePopover();view=which;zoom=view==="us"?usZoom:worldZoom;
    describeMap();point=ground(current());sizeMap(false);land();centerOn(point);saveLocation();
  }
  function controls() {
    play.dataset.running=String(playing||!!(flight&&!flight.paused));
    q("[data-prev]").disabled=pos===0;q("[data-next]").disabled=pos===route.length-1;
    play.disabled=route.length<=1;
    play.textContent=playing || (flight&&!flight.paused)?"Pause":flight?"Resume":pos===route.length-1 && route.length>1?"Replay":"Play route";
  }
  function clearDelay(){clearTimeout(delay);delay=0;}
  function cancelFlight(){
    cancelAnimationFrame(frame);frame=0;flight=null;coach.classList.remove("moving");
    coach.style.removeProperty("--coach-bank");
    coach.style.removeProperty("--suspension");
    coach.classList.remove("braking");
    tip.setAttribute("hidden","");track.removeAttribute("d");
  }
  function hold() {
    playing=false;clearDelay();
    if(flight&&!flight.paused){flight.paused=true;cancelAnimationFrame(frame);frame=0;coach.classList.remove("moving");}
    controls();
  }
  function nextWhenReady() {
    clearDelay();
    if(pos===route.length-1)playing=false;
    if(playing)delay=setTimeout(()=>selectStop(pos+1,true),reduced.matches?3500:1800);
    controls();
  }
  function land(rise=false) {
    const activeLeg=flight && movingPath.getAttribute("d");
    cancelFlight();
    const e=current(),previous=pos?events[route[pos-1]]:campusEvent;
    geography(true,rise&&!reduced.matches);
    movingPath.style.strokeDasharray="";movingPath.style.strokeDashoffset="";
    movingPath.setAttribute("d",activeLeg || (previous && city(previous)!==city(e)?curve(position(previous),ground(e)):""));
    point=ground(e);
    if(!rise)coach.classList.toggle('west',!!previous && ground(previous)[0]>point[0]);
    saveLocation();
    sign.replaceChildren(element("b","",e.city),element("span","",shortOrg(e)+" · "+e.date.slice(0,4)));
    sign.hidden=false;
    positionArt();
    if(zoom>1 && !dragging)centerOn(point);
    nextWhenReady();
  }
  function animate() {
    flight.paused=false;flight.start=performance.now()-flight.elapsed;
    coach.classList.add("moving");controls();
    function tick(now) {
      if(!flight||flight.paused)return;
      flight.elapsed=Math.max(0,now-flight.start);
      // Constant cruise between gentle acceleration and braking. Sample by arc length.
      const t=Math.min(1,flight.elapsed/flight.duration),ramp=.22,cruise=1/(1-ramp);
      const ease=t<ramp?cruise*t*t/(2*ramp):t>1-ramp?1-cruise*(1-t)**2/(2*ramp):cruise*(t-ramp/2);
      const length=ease*flight.length;
      const p=movingPath.getPointAtLength(length);
      const ahead=movingPath.getPointAtLength(Math.min(length+3,flight.length));
      const rear=movingPath.getPointAtLength(Math.max(length-3,0));
      const dx=ahead.x-rear.x,dy=ahead.y-rear.y;
      const slope=Math.atan2(dy*(dx<0?-1:1),Math.abs(dx))*180/Math.PI;
      // Keep the wheels tied to the map distance. Stop them exactly when playback pauses.
      const speed=Math.min(1,t/ramp,(1-t)/ramp);
      wheelAngle=(wheelAngle+(length-flight.travelled)*geom.scale/wheelRadius*180/Math.PI)%360;
      flight.travelled=length;
      coach.style.setProperty('--turn',wheelAngle.toFixed(2)+'deg');
      coach.style.setProperty('--suspension',(.38*Math.sin(length*geom.scale/7.5)*speed).toFixed(2)+'px');
      coach.classList.toggle('braking',t>1-ramp);
      const bank=limit(slope*.38,-10,10)*Math.min(1,t*6,(1-t)*6)+(t>.78?1.8*Math.sin((t-.78)/.22*Math.PI):0);
      coach.style.setProperty("--coach-bank",bank.toFixed(1)+"deg");
      tip.setAttribute("cx",p.x);tip.setAttribute("cy",p.y);
      point=[p.x,p.y];positionArt();movingPath.style.strokeDashoffset=String(flight.length*(1-ease));
      if(zoom>1&&!dragging)centerOn(point);
      if(t>=1)land(true);else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function selectStop(j,shouldMove) {
    const start=point?.slice();
    clearDelay();cancelFlight();closePopover();
    pos=j;reader="stop";localStudy="";
    if(comparison)comparison.open=false;
    present();
    const target=ground(current()),distance=start?Math.hypot(target[0]-start[0],target[1]-start[1]):0;
    if(!shouldMove||reduced.matches||distance<1.5){land(shouldMove);return;}
    sign.hidden=true;geography(false,false);movingPath.setAttribute("d",curve(start,target));
    track.setAttribute("d",movingPath.getAttribute("d"));
    tip.setAttribute("cx",start[0]);tip.setAttribute("cy",start[1]);
    tip.setAttribute("r",view==="world"?1.85:3.1);tip.removeAttribute("hidden");
    const length=movingPath.getTotalLength();movingPath.style.strokeDasharray=length+" "+(length+1);movingPath.style.strokeDashoffset=String(length);
    coach.classList.toggle("west",target[0]<start[0]);
    flight={start:0,elapsed:0,duration:limit(520+length*2.35,700,1860),travelled:0,length,paused:false};
    animate();
  }
  function navigate(j) {if(j>=0&&j<route.length){playing=false;selectStop(j,true);saveLocation();}}
  function refilter() {playing=false;clearDelay();cancelFlight();closePopover();route=filtered();pos=0;renderDropdowns();selectStop(0,false);saveLocation();}

  markerLayer.addEventListener("click",e=>{const b=e.target.closest("[data-cluster]");if(b)openCluster(clusters[Number(b.dataset.cluster)],b);});
  q("[data-close-pop]").addEventListener("click",()=>closePopover(true));
  q("[data-pop-list]").addEventListener("click",e=>{const b=e.target.closest("[data-visit]");if(b)visitFromMarker(Number(b.dataset.visit));});
  root.addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden){e.preventDefault();closePopover(true);}});
  document.addEventListener("pointerdown",e=>{if(!pop.hidden&&!pop.contains(e.target)&&!e.target.closest(".map-marker"))closePopover();});
  viewport.addEventListener("pointerdown",e=>{
    if(!e.isPrimary || e.button!==0 || zoom<=1 || e.target.closest("button"))return;
    hold();dragging={id:e.pointerId,x:e.clientX,y:e.clientY,l:viewport.scrollLeft,t:viewport.scrollTop,horizontal:e.pointerType==="touch"};
    if(!dragging.horizontal){viewport.setPointerCapture(e.pointerId);viewport.classList.add("dragging");}
  });
  viewport.addEventListener("pointermove",e=>{
    if(!dragging||dragging.id!==e.pointerId)return;
    const dx=dragging.x-e.clientX,dy=dragging.y-e.clientY;
    if(dragging.horizontal && !viewport.hasPointerCapture(e.pointerId)){
      if(Math.abs(dx)<8 || Math.abs(dy)>Math.abs(dx))return;
      viewport.setPointerCapture(e.pointerId);
    }
    viewport.scrollLeft=dragging.l+dx;
    if(!dragging.horizontal)viewport.scrollTop=dragging.t+dy;
  });
  for(const name of ["pointerup","pointercancel","lostpointercapture"])viewport.addEventListener(name,()=>{dragging=null;viewport.classList.remove("dragging");});
  viewport.addEventListener("keydown",e=>{
    if(e.target!==viewport)return;
    const move={ArrowLeft:[-65,0],ArrowRight:[65,0],ArrowUp:[0,-65],ArrowDown:[0,65]}[e.key];
    if(move && zoom>1){e.preventDefault();hold();viewport.scrollBy(...move);}
    else if(e.key==="+" || e.key==="=" || e.key==="-"){e.preventDefault();changeZoom(e.key==="-"?-.4:.4);}
  });
  for(const name of ["wheel","touchstart"])viewport.addEventListener(name,()=>{if(zoom>1&&(playing||flight))hold();},{passive:true});
  rail.addEventListener("click",e=>{const b=e.target.closest("[data-stop]");if(b)navigate(Number(b.dataset.stop));});
  rail.addEventListener("keydown",e=>{
    const i=Number(e.target.closest("[data-stop]")?.dataset.stop);
    if(!Number.isInteger(i))return;
    const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:route.length-1}[e.key];if(next===undefined)return;
    e.preventDefault();const j=limit(next,0,route.length-1);navigate(j);
    rail.querySelector('[data-stop="'+j+'"]').focus({preventScroll:true});
  });
  qa("[data-map-view]").forEach(b=>b.addEventListener("click",()=>selectView(b.dataset.mapView)));
  qa("[data-mode]").forEach(b=>b.addEventListener("click",()=>{if(mode!==b.dataset.mode){mode=b.dataset.mode;refilter();}}));
  filter.addEventListener('change',()=>{conference=filter.value;refilter();});
  q('[data-conference-filters]').addEventListener('click',event=>{const button=event.target.closest('[data-conference]');if(!button)return;conference=button.dataset.conference;mode='conference';refilter();qa('[data-conference]').find(b=>b.dataset.conference===conference)?.focus({preventScroll:true});});
  jump.addEventListener("change",()=>navigate(route.indexOf(Number(jump.value))));
  q("[data-next]").addEventListener("click",()=>navigate(pos+1));q("[data-prev]").addEventListener("click",()=>navigate(pos-1));
  play.addEventListener("click",()=>{
    closePopover();
    if(playing||(flight&&!flight.paused))hold();
    else if(flight){playing=true;animate();}
    else if(pos===route.length-1){
      playing=true;point=ground(campusEvent);selectStop(0,true);
    }
    else{playing=true;selectStop(pos+1,true);}
    saveLocation();
  });
  q("[data-minus]").addEventListener("click",()=>changeZoom(-.4));q("[data-plus]").addEventListener("click",()=>changeZoom(.4));q("[data-fit]").addEventListener("click",()=>changeZoom("fit"));
  if(!overview){
    q("[data-browse]").addEventListener("click",()=>openStudy("all",true));
    q("[data-at]").addEventListener("click",()=>openStudy("stop",false));
    q("[data-all]").addEventListener("click",()=>openStudy("all",false));
    q("[data-read]").addEventListener("click",()=>openStudy("stop",true));
    q("[data-related]").addEventListener("click",()=>{allStudy=current().related;openStudy("all",true);});
    picker.addEventListener("change",()=>{allStudy=picker.value;renderStudy();saveLocation();});
    picker.replaceChildren(...studyIds.map(id=>option(id,studies[id].name)));
    comparison.querySelector("summary").addEventListener("click",hold);
    compareSelect.addEventListener("change",updateComparison);

  }
  q(".papers").addEventListener("click",e=>{
    const b=e.target.closest("[data-paper]");if(!b)return;
    hold();reader="stop";localStudy=b.dataset.paper;
    qa("[data-paper]").forEach(el=>pressed(el,el.dataset.paper===localStudy));renderStudy();saveLocation();
  });
  reduced.addEventListener("change",()=>{if(reduced.matches&&flight){hold();land();}});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)hold();});
  readLocation();buildBase();renderDropdowns();describeMap();sizeMap(false);present();land();
  const observer=new ResizeObserver(()=>{
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{sizeMap(true);alignRail();});
  });
  observer.observe(viewport);
  root.dataset.travelReady = "true";
})();
