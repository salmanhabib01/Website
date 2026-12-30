"use strict";

(() => {
  const form = document.getElementById("visitor-place-form");
  const stage = document.getElementById("origin-map-stage");
  if (!form || !stage) return;
  const input = document.getElementById("visitor-place-input");
  const status = document.getElementById("visitor-place-status");
  const options = document.getElementById("visitor-place-options");
  const fact = document.getElementById("visitor-place-fact");
  const files = new Map();
  let commonPromise, indexPromise, placeIndex, queryController, factController;
  let revision = 0, factRevision = 0;
  const online = () => location.protocol !== "file:" && navigator.onLine !== false;
  const normalize = text => String(text || "").normalize("NFKD").toLowerCase()
    .replace(/(\p{Script=Latin})\p{M}+/gu,"$1").replace(/[’'\u02bc]/g,"").replace(/[^\p{L}\p{N}\p{M}]+/gu," ").trim();

  function localFile(file, globalName) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    if (files.has(file)) return files.get(file);
    const load = new Promise((resolve,reject) => {
      const script = document.createElement("script");
      script.src = "./assets/places/"+file;
      script.onload = () => window[globalName] ? resolve(window[globalName]) : reject(new Error("Incomplete place index"));
      script.onerror = () => reject(new Error("Place index unavailable"));
      document.head.append(script);
    }).catch(error => { files.delete(file); throw error; });
    files.set(file,load);
    return load;
  }

  async function buildIndex(data) {
    const exact = new Map(), places = [], capitals = [];
    const countryTerms = new Map(), countryNames = new Map();
    const qualifiers = new Set(), regionCodes = new Map();
    const localeNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(navigator.languages,{type:"region"}) : null;
    function add(place, names) {
      place.primary = normalize(place.name);
      places.push(place);
      if (place.feature === "PPLC" && place.population>50000) capitals.push(place);
      for (const key of new Set([place.primary,...names.map(normalize)])) {
        if (!key) continue;
        const match = exact.get(key);
        if (!match) exact.set(key,place);
        else if (Array.isArray(match)) match.push(place);
        else exact.set(key,[match,place]);
      }
    }
    for (const [cc,[id,name,lat,lon,area,,aliases]] of Object.entries(data.countries)) {
      const translated = localeNames?.of(cc);
      const names = [name,...aliases];
      if (translated) names.push(translated);
      countryTerms.set(cc,new Set(names.map(normalize)));
      countryNames.set(cc,name);
      for (const term of [...names,cc]) qualifiers.add(normalize(term));
      add({id,name,lat,lon,cc,kind:"country",country:name,area,population:0},names);
    }
    for (const [id,name,code,lat,lon] of data.states) {
      const names = [code];
      if (code==="DC") names.push("Washington DC","Washington D.C.");
      qualifiers.add(normalize(name)); qualifiers.add(normalize(code));
      regionCodes.set("US."+normalize(name),code);
      add({id,name,lat,lon,cc:"US",kind:"region",country:"United States",code,population:0},names);
    }
    for (let i=0; i<data.cities.length; i++) {
      const [id,name,cc,code,lat,lon,population,feature,aliases] = data.cities[i];
      add({id,name,cc,code,lat,lon,population,feature,country:countryNames.get(cc),
        region:data.regions[cc+"."+code] || "",kind:"city"},aliases.split("|"));
      if (i && i%2200 === 0) await new Promise(resolve => setTimeout(resolve,0));
    }
    return {exact,places,capitals,countryTerms,countryNames,qualifiers,regionCodes};
  }

  function commonIndex() {
    if (!commonPromise) commonPromise=localFile("common.js","ATLAS_COMMON_PLACES").then(buildIndex)
      .then(index => { if (!placeIndex) placeIndex=index; return index; })
      .catch(error => { commonPromise=null; throw error; });
    return commonPromise;
  }
  function getIndex() {
    if (!indexPromise) indexPromise = localFile("gazetteer.js","ATLAS_PLACE_NAMES").then(buildIndex)
      .then(index => { placeIndex=index; return index; })
      .catch(error => { indexPromise=null; throw error; });
    return indexPromise;
  }
  const getHeritage = () => localFile("heritage.js","ATLAS_PLACE_HERITAGE");
  input.addEventListener("focus",() => { commonIndex().catch(() => {}); },{once:true});

  function sameRegion(place, qualifier, index) {
    const terms = new Set([place.region,place.code,place.district,place.cc,place.country].filter(Boolean).map(normalize));
    const regionCode = index?.regionCodes.get(place.cc+"."+normalize(place.region));
    if (regionCode) terms.add(normalize(regionCode));
    for (const term of index?.countryTerms.get(place.cc) || []) terms.add(term);
    const base = [...terms];
    for (const region of [place.region,place.code,place.district].filter(Boolean)) {
      for (const country of base) terms.add(normalize(region)+" "+country);
    }
    return terms.has(qualifier);
  }

  function queryParts(raw, index) {
    const comma = raw.search(/[,\uFF0C]/);
    if (comma>0) return {name:raw.slice(0,comma).trim(),qualifier:normalize(raw.slice(comma+1))};
    const key = normalize(raw), words = raw.trim().split(/\s+/);
    if (!index?.exact.has(key)) {
      for (let split=1;split<words.length;split++) {
        const qualifier = normalize(words.slice(split).join(" "));
        if (index?.qualifiers.has(qualifier)) return {name:words.slice(0,split).join(" "),qualifier};
      }
    }
    return {name:raw,qualifier:""};
  }

  function localSearch(raw, index) {
    const key = normalize(raw), matches = new Map();
    function collect(name, qualifier) {
      const records = index.exact.get(name);
      if (!records) return;
      for (const place of Array.isArray(records)?records:[records]) {
        if (qualifier && !sameRegion(place,qualifier,index)) continue;
        const score = (place.primary===name ? 104 : 94) + (qualifier?4:0) + (place.kind==="country"?3:0);
        if ((matches.get(place.id)?.score || 0)<score) matches.set(place.id,{place,score});
      }
    }
    collect(key,"");
    const comma = raw.search(/[,，]/);
    if (comma>0) collect(normalize(raw.slice(0,comma)),normalize(raw.slice(comma+1)));
    else {
      const words = key.split(" ");
      for (let split=words.length-1; split>0; split--) collect(words.slice(0,split).join(" "),words.slice(split).join(" "));
    }
    if (!matches.size && key.length>=3 && comma<0) {
      for (const place of index.places) if (place.primary.startsWith(key)) {
        matches.set(place.id,{place,score:40});
        if (matches.size>=80) break;
      }
    }
    return matches;
  }

  function rank(matches) {
    return [...matches.values()].sort((a,b) => b.score-a.score || b.place.population-a.place.population ||
      a.place.name.localeCompare(b.place.name));
  }
  function placeContext(place) {
    if (place.kind==="country") return "Country or territory";
    if (place.kind==="region") return place.cc==="US" && place.code!=="DC" ? "State, United States" : place.country || "Region";
    return [...new Set([place.district,place.region,place.country].filter(Boolean))].join(", ");
  }
  function emptyOptions() { options.hidden=true; options.replaceChildren(); }
  function reset() {
    revision++; factRevision++; queryController?.abort(); factController?.abort();
    emptyOptions(); status.textContent=""; fact.hidden=true; fact.replaceChildren();
  }
  for (const event of ["origin:reset","origin:city","origin:place"]) stage.addEventListener(event,() => {reset(); input.value="";});
  input.addEventListener("input",reset);

  function offer(matches) {
    const displayed=matches.slice(0,16);
    const existing=[...options.querySelectorAll("button")];
    if (!options.hidden && existing.length===displayed.length && existing.every((button,i) => button.dataset.placeId===String(displayed[i].place.id))) return;
    const previous = options.contains(document.activeElement) ? document.activeElement.dataset.placeId : null;
    const keep=new Set();
    for (const [i,{place}] of displayed.entries()) {
      const id=String(place.id);
      let item=existing.find(button => button.dataset.placeId===id)?.parentElement;
      if (!item) {
        item=document.createElement("li");
        const button=document.createElement("button"), context=document.createElement("span");
        button.type="button"; button.dataset.placeId=id; button.append(place.name);
        context.textContent=placeContext(place); if(context.textContent) button.append(context);
        button.addEventListener("click",() => select(place)); item.append(button);
      }
      keep.add(item);
      if (options.children[i]!==item) options.insertBefore(item,options.children[i] || null);
    }
    for (const item of [...options.children]) if (!keep.has(item)) item.remove();
    options.hidden=!options.children.length;
    if (previous) options.querySelector('[data-place-id="'+previous+'"]')?.focus({preventScroll:true});
  }
  form.addEventListener("keydown",event => {
    if (event.key==="Escape") { reset(); input.focus({preventScroll:true}); return; }
    if (options.hidden || !["ArrowDown","ArrowUp"].includes(event.key)) return;
    const buttons=[...options.querySelectorAll("button")], current=buttons.indexOf(document.activeElement);
    const next=event.key==="ArrowDown" ? (current+1)%buttons.length : (current<=0?buttons.length-1:current-1);
    event.preventDefault(); buttons[next].focus();
  });

  async function readJson(url, signal, internal, timeout) {
    if (!online() || signal.aborted) return null;
    const connection=new AbortController();
    const cancel=() => connection.abort();
    signal.addEventListener("abort",cancel,{once:true});
    const timer=setTimeout(cancel,timeout);
    try {
      const response=await fetch(url,{signal:connection.signal,mode:internal?"same-origin":"cors",
        credentials:internal?"same-origin":"omit",referrerPolicy:"no-referrer",redirect:"error"});
      return response.ok && response.headers.get("Content-Type")?.includes("json") ? await response.json() : null;
    } catch { return null; }
    finally { clearTimeout(timer);signal.removeEventListener("abort",cancel); }
  }
  function service(path, params, signal) {
    const url=new URL("/api/"+path,document.baseURI);
    url.search=new URLSearchParams(params);
    return readJson(url,signal,true,path==="place-search"?4500:7500);
  }
  async function worldwideSearch(query,signal) {
    const url=new URL("https://geocoding-api.open-meteo.com/v1/search");
    url.search=new URLSearchParams({name:query,count:"18",language:"en",format:"json"});
    const result=await readJson(url,signal,false,9500);
    if (!result || result.error || (result.results && !Array.isArray(result.results))) return null;
    const places=[];
    for (const row of result.results || []) {
      const feature=String(row.feature_code || "");
      if (!/^(?:PPL[A-Z0-9]*|PCL[A-Z]*|ADM1|TERR)$/.test(feature) || ["PPLQ","PPLH","PPLW"].includes(feature)) continue;
      if (!Number.isSafeInteger(row.id) || row.id<=0 || typeof row.name!=="string" || !row.name.trim() ||
        !Number.isFinite(row.latitude) || Math.abs(row.latitude)>90 || !Number.isFinite(row.longitude) || Math.abs(row.longitude)>180) continue;
      places.push({id:row.id,name:row.name.slice(0,150),lat:row.latitude,lon:row.longitude,feature,
        cc:String(row.country_code || "").toUpperCase().slice(0,2),country:String(row.country || "").slice(0,110),
        region:String(row.admin1 || "").slice(0,110),district:String(row.admin2 || "").slice(0,110),
        population:Math.max(0,Number(row.population)||0)});
    }
    return {places};
  }

  function areaZoom(area) {
    if (!area) return 2;
    return Math.max(1.4,Math.min(5.6,4.4*Math.pow(150000/area,.31)));
  }
  function distance(lat,lon,otherLat,otherLon) {
    const rad=Math.PI/180, a=Math.sin((otherLat-lat)*rad/2)**2+
      Math.cos(lat*rad)*Math.cos(otherLat*rad)*Math.sin((otherLon-lon)*rad/2)**2;
    return 12742.0176*Math.asin(Math.sqrt(Math.min(1,a)));
  }
  const geoLink = place => ["GeoNames · "+place.name,"https://www.geonames.org/"+place.id+"/"];
  const heritageLink = id => ["UNESCO","https://whc.unesco.org/en/list/"+id+"/"];
  const editorial = new Map([
    [1185241,["Dhaka’s rickshaw painters decorate their vehicles with birds, film stars and scenes from history. UNESCO recognized the craft in 2023.",["UNESCO","https://ich.unesco.org/en/Decisions/18.COM/8.b.23"]]],
    [4684888,["Fair Park still has Art Deco buildings from the 1936 Texas Centennial Exposition.",["National Park Service","https://npgallery.nps.gov/AssetDetail/NRIS/86003488"]]],
    [4717560,["Paris, Texas, has its own Eiffel Tower. A red cowboy hat tops it.",["Paris Economic Development Corporation","https://selectparistexas.com/quality-of-life/eiffel-tower/"]]],
    [4736286,["Five missions along the San Antonio River share one World Heritage listing with a ranch roughly 37 km farther south.",heritageLink(1466)]],
    [3530597,["Beneath today’s Mexico City lies Tenochtitlan. The Aztecs founded their capital on an island in Lake Texcoco.",heritageLink(412)]],
    [2643743,["A telescope in Greenwich helped set the world’s clocks. In 1884, its crosshairs marked the internationally agreed line of zero longitude.",["Royal Museums Greenwich","https://www.rmg.co.uk/royal-observatory/attractions/airy-transit-circle-telescope"]]],
    [2988507,["The Louvre and the Eiffel Tower belong to the same World Heritage site. The River Seine connects them.",heritageLink(600)]],
    [2147714,["Danish architect Jørn Utzon won the competition for Sydney’s Opera House in 1957. Its doors opened in 1973.",heritageLink(166)]],
    [1850147,["Le Corbusier designed the main building of Tokyo’s National Museum of Western Art. It was completed in 1959 to mark renewed ties between Japan and France.",["National Museum of Western Art","https://www.nmwa.go.jp/en/about/building.html"]]],
    [3652462,["Quito’s historic center sits on the slopes of the Pichincha volcano. Its churches bring Indigenous and European artistic traditions together.",heritageLink(2)]],
    [745044,["Three waterways frame Istanbul’s historic peninsula. The Golden Horn lies to the north, the Bosphorus to the east and the Sea of Marmara to the south.",heritageLink(356)]],
    [5128581,["The Statue of Liberty was built in Paris. Gustave Eiffel worked on the metal frame before the statue made its journey to New York Harbor.",heritageLink(307)]]
  ]);
  function heritageFact(place, sites) {
    if (place.kind==="country") {
      const site=sites.find(s => s[4].includes(place.cc) && s[1].length<120);
      if (site) return ["UNESCO added “"+site[1]+"” to its World Heritage List in "+site[2]+".",heritageLink(site[0])];
      return null;
    }
    if (place.kind!=="city") return null;
    let nearby=null, component="", best=35;
    for (const site of sites) {
      if (site[1].length>140) continue;
      for (const [lat,lon,label] of site[5]) {
        if (Math.abs(place.lat-lat)>.32) continue;
        const km=distance(place.lat,place.lon,lat,lon);
        if (km<best) { best=km; nearby=site; component=label || ""; }
      }
    }
    if (!nearby) return null;
    const range=best<1?"less than a kilometer":"about "+Math.round(best)+" km";
    const localName=component || nearby[1];
    const description=component ? "It is part of a UNESCO World Heritage site inscribed in "+nearby[2]+"." :
      "UNESCO added it to the World Heritage List in "+nearby[2]+".";
    return ["UNESCO maps “"+localName+"” "+range+" from central "+place.name+". "+description,heritageLink(nearby[0]),geoLink(place)];
  }
  function geographyFact(place) {
    const from=place.kind==="city" ? place.name : "The marked point for "+place.name;
    const equator=distance(place.lat,place.lon,0,place.lon);
    if (equator<170) {
      const side=place.lat>=0?"north":"south";
      return [from+" sits "+(equator<1?"within a kilometer of the equator":"about "+Math.round(equator)+" km "+side+" of the equator")+".",geoLink(place)];
    }
    let parallel=null, difference=1.5;
    for (const city of placeIndex?.capitals || []) {
      if (city.cc===place.cc || Math.abs(city.lat-place.lat)>=difference || distance(place.lat,place.lon,city.lat,city.lon)<2500) continue;
      parallel=city; difference=Math.abs(city.lat-place.lat);
    }
    if (parallel) {
      const km=Math.round(distance(place.lat,place.lon,parallel.lat,parallel.lon)/10)*10;
      return [from+" and "+parallel.name+" sit at nearly the same latitude, about "+km.toLocaleString("en-US")+" km apart along Earth’s surface.",geoLink(place),geoLink(parallel)];
    }
    const homes=[{id:1185241,name:"Dhaka",lat:23.7104,lon:90.40744},{id:4684888,name:"Dallas",lat:32.78306,lon:-96.80667}];
    const distances=homes.map(h => ({home:h,km:distance(place.lat,place.lon,h.lat,h.lon)})).sort((a,b) => a.km-b.km);
    const {home,km}=distances[0];
    return [from+" is closer to "+home.name+" than to "+distances[1].home.name+". The direct distance to "+home.name+" is about "+
      Math.max(1,Math.round(km)).toLocaleString("en-US")+" km.",geoLink(place),geoLink(home)];
  }
  function showFact(place, finding) {
    const [text,...links]=finding, strong=document.createElement("strong"), paragraph=document.createElement("p");
    const qualifier=place.cc==="US" && place.region ? place.region : place.country;
    strong.textContent=place.name+(place.kind==="city" && qualifier && qualifier!==place.name ? ", "+qualifier : "");
    paragraph.textContent=text+" "; fact.replaceChildren(strong,paragraph);
    for (const [i,[label,url]] of links.entries()) {
      if (i) paragraph.append(" · ");
      const anchor=document.createElement("a"); anchor.textContent=label;anchor.href=url;
      anchor.target="_blank";anchor.rel="noopener noreferrer";paragraph.append(anchor);
    }
    fact.hidden=false;
  }
  async function select(place) {
    const touchEntry=matchMedia("(pointer:coarse)").matches && form.contains(document.activeElement);
    reset();
    const current=++factRevision;
    input.value=place.name; emptyOptions();
    stage.dispatchEvent(new CustomEvent("origin:locate-visitor",{detail:{...place,
      zoom:place.kind==="country"?areaZoom(place.area):place.kind==="region"?3.5:5}}));
    if(touchEntry) input.blur();
    else if (document.activeElement===document.body) input.focus({preventScroll:true});
    if (editorial.has(place.id)) { showFact(place,editorial.get(place.id)); return; }
    const sites=await getHeritage().catch(() => []);
    if (current!==factRevision) return;
    const heritage=heritageFact(place,sites);
    showFact(place,heritage || geographyFact(place));
    if (heritage || !online() || place.kind!=="city") return;
    const controller=new AbortController(); factController=controller;
    const timer=setTimeout(() => controller.abort(),8200);
    const result=await service("place-fact",{id:String(place.id)},controller.signal); clearTimeout(timer);
    const info=result?.fact;
    if (current!==factRevision || !info || !/^Q[1-9][0-9]*$/.test(info.entity) || typeof info.name!=="string") return;
    if (info.relationship==="P190" || info.relationship==="P206") showFact(place,[
      info.relationship==="P190" ? info.name+" is one of "+place.name+"’s twin towns or sister cities." :
        "Wikidata records "+info.name+" as a body of water in or beside "+place.name+".",
      ["Wikidata","https://www.wikidata.org/wiki/"+info.entity+"#"+info.relationship]]);
  }

  form.addEventListener("submit",async event => {
    event.preventDefault(); reset();
    const raw=input.value.trim(), key=normalize(raw);
    if (!key) { status.textContent="Enter a city or country.";return; }
    const current=revision, controller=new AbortController(); queryController=controller;
    status.textContent="Finding your place…";
    const common=await commonIndex().catch(() => null);
    if (current!==revision) return;
    if (common) {
      const first=rank(localSearch(raw,common)).filter(match => match.score>=90);
      if (first.length===1 && first[0].place.kind==="country") { select(first[0].place); return; }
      if (first.length>1) {
        status.textContent="Choose your place, or add a state or country."; offer(first);
      }
    }
    const query=queryParts(raw,common), name=normalize(query.name);
    const matches=common ? localSearch(raw,common) : new Map();
    let response=await service("place-search",{q:query.name},controller.signal);
    if (current!==revision) return;
    if ((!Array.isArray(response?.places) || response.unavailable) && online()) {
      status.textContent="Checking Open-Meteo's worldwide place index.";
      response=await worldwideSearch(query.name,controller.signal);
      if (current!==revision) return;
    }
    for (const entry of response?.places || []) {
      if (matches.has(entry.id) || !entry.name || !Number.isFinite(entry.lat) || !Number.isFinite(entry.lon)) continue;
      const kind=/^(PCL|TERR)/.test(entry.feature)?"country":entry.feature==="ADM1"?"region":"city";
      const place={...entry,kind,primary:normalize(entry.name)};
      if (query.qualifier && !sameRegion(place,query.qualifier,common)) continue;
      matches.set(entry.id,{place,score:place.primary===name?103:36});
    }
    // Keep the full local index for unavailable lookups and names absent from the hosted index.
    if (!response || response.unavailable || !matches.size) {
      const index=await getIndex().catch(() => null);
      if (current!==revision) return;
      if (index) for (const [id,match] of localSearch(raw,index)) {
        if ((matches.get(id)?.score || 0)<match.score) matches.set(id,match);
      }
    }
    const ranked=rank(matches), exact=ranked.filter(match => match.score>=90);
    if (exact.length===1) { select(exact[0].place); return; }
    if (ranked.length) {
      status.textContent=exact.length ? "Choose your place, or add a state or country." : "Did you mean one of these places?";
      offer(exact.length?exact:ranked);
    } else {
      emptyOptions();
      status.textContent=response ? "No match. Try a nearby town, a local spelling or the country." : online() ?
        "The worldwide lookup could not connect. Try a nearby larger town, or choose Find on globe to retry." :
        "No match in the offline index. Try a larger town or country, or search again when connected.";
    }
  });
})();
