(() => {
  "use strict";
  const hosts = [...document.querySelectorAll("[data-life-gallery]")];
  if (!hosts.length && !document.getElementById("road-overview-map")) return;
  const base = new URL(".", document.currentScript.src);
  const params = new URLSearchParams(location.search);
  const groups = {conferences:"Conferences",campus:"Campus life",personal:"Personal life"};
  const filterLabels = {conferences:"Conferences",campus:"Campus",personal:"Personal"};
  const groupIds = Object.keys(groups);
  const shapeOf = photo => Number(photo.height) > Number(photo.width) * 1.07 ? "portrait" : "landscape";
  const full = photo => new URL(photo.image,base).href;
  const thumb = photo => new URL(photo.thumb || photo.image,base).href;
  const details = photo => [photo.place, photo.date || photo.year].filter(Boolean).join(" · ");
  const arrow = direction => direction === "back"
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m11 5-7 7 7 7M5 12h15"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 5 7 7-7 7M19 12H4"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  const galleries = [];
  let records = [];
  let reader;

  function element(tag,className,text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function assetImage(image,source,alt) {
    image.alt = alt || "";
    if (image.getAttribute("src") !== source) image.src = source;
  }
  function showText(node,value) {
    node.textContent = value || "";
    node.hidden = !value;
  }
  function showCaption(heading, caption, photo) {
    if (window.atlasPhotoCaptions) {
      window.atlasPhotoCaptions.render(caption, photo, {titleNode:heading});
    } else {
      showText(heading, photo.title);
      showText(caption, photo.caption);
    }
  }
  function catalog() {
    if (Array.isArray(window.atlasPhotoJournal)) return Promise.resolve(window.atlasPhotoJournal);
    return new Promise((resolve,reject) => {
      const script = document.createElement("script");
      script.src = new URL("assets/life/catalog.js",base).href;
      script.onload = () => Array.isArray(window.atlasPhotoJournal) ? resolve(window.atlasPhotoJournal) : reject();
      script.onerror = reject;
      document.head.append(script);
    });
  }
  function recordForStop(id) {
    return id && records.find(photo => photo.travel === true && photo.archiveId === id);
  }
  function stopLink(id) {
    if (!recordForStop(id)) return null;
    const link = new URL("travels.html",base);
    link.searchParams.set("photoStop",id);
    link.hash = "travel-photographs";
    return link.href;
  }
  function conferenceLink(id) {
    const link = new URL("travels.html",base);
    link.searchParams.set("route",id);
    link.hash = new URLSearchParams({stop:id});
    return link.href;
  }
  function reducedMotion() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function journalOpener(photos, album, requested) {
    const key = "salman.journal.opening." + album;
    const ids = new Set(photos.map(photo => photo.id));
    const stores = [];
    let previous;
    for (const name of ["localStorage", "sessionStorage"]) {
      try {
        const storage = window[name];
        stores.push(storage);
        const record = JSON.parse(storage.getItem(key));
        if (!previous && Array.isArray(record?.seen)) previous = record;
      } catch { /* A gallery can run from a local file or with storage disabled. */ }
    }
    previous ||= history.state?.[key] || {};
    const seen = new Set(Array.isArray(previous.seen) ? previous.seen.filter(id => ids.has(id)) : []);
    if (seen.size === photos.length) seen.clear();
    const last = photos.find(photo => photo.id === previous.last);
    let first = photos.find(photo => photo.id === requested);
    if (!first) {
      const fresh = photos.filter(photo => !seen.has(photo.id));
      const otherGroups = fresh.filter(photo => photo.group !== last?.group);
      const otherPhotos = fresh.filter(photo => photo.id !== last?.id);
      const choices = otherGroups.length ? otherGroups : otherPhotos.length ? otherPhotos : fresh;
      first = choices[Math.floor(Math.random() * choices.length)];
    }
    seen.add(first.id);
    const record = {last:first.id, seen:[...seen]};
    for (const storage of stores) {
      try { storage.setItem(key, JSON.stringify(record)); } catch { /* The remaining stores stay usable. */ }
    }
    try { history.replaceState({...history.state, [key]:record}, ""); } catch {}
    return first;
  }
  function journalOrder(photos, first) {
    const groups = new Map();
    for (const photo of photos) {
      if (photo === first) continue;
      if (!groups.has(photo.group)) groups.set(photo.group, []);
      groups.get(photo.group).push(photo);
    }
    for (const bucket of groups.values()) shuffle(bucket);
    const order = [first];
    while (order.length < photos.length) {
      const round = shuffle([...groups.keys()].filter(group => groups.get(group).length));
      const previousGroup = order[order.length - 1].group;
      // Finish the first round with the other subjects before it starts again.
      if (order.length === 1 && round.length > 1 && round.includes(previousGroup)) {
        round.splice(round.indexOf(previousGroup), 1);
      } else if (round.length > 1 && round[0] === previousGroup) {
        [round[0], round[1]] = [round[1], round[0]];
      }
      for (const group of round) order.push(groups.get(group).pop());
    }
    return order;
  }
  function swipeOn(node,move) {
    let start,swipedAt = -Infinity;
    node.addEventListener("pointerdown",event => {
      if (event.isPrimary) swipedAt = -Infinity;
      start = event.isPrimary && event.pointerType === "touch" ? [event.clientX,event.clientY] : null;
    });
    node.addEventListener("pointerup",event => {
      if (start && event.isPrimary) {
        const dx = event.clientX - start[0],dy = event.clientY - start[1];
        if (Math.abs(dx) > 62 && Math.abs(dx) > 2 * Math.abs(dy)) {
          swipedAt = performance.now();move(dx < 0 ? 1 : -1);
        }
      }
      start = null;
    });
    node.addEventListener("pointercancel",() => {start = null;});
    return event => event.detail > 0 && performance.now() - swipedAt < 400;
  }

  function makeReader() {
    const dialog = element("dialog","lj-reader");
    dialog.setAttribute("aria-labelledby","lj-reader-title");
    dialog.innerHTML = `
      <div class="lj-reader-head">
        <span class="lj-reader-count"></span>
        <button type="button" class="lj-close" autofocus>${closeIcon}<span>Close</span></button>
      </div>
      <div class="lj-reader-stage"><img class="lj-reader-image" decoding="async" alt=""></div>
      <div class="lj-reader-footer">
        <div class="lj-reader-copy">
          <p class="lj-reader-meta"></p>
          <h2 id="lj-reader-title"></h2><p class="lj-reader-caption"></p>
          <p class="lj-reader-credit"></p>
        </div>
        <div class="lj-reader-steps" role="group" aria-label="Browse full photographs">
          <button type="button" data-step="-1" aria-label="Previous photograph">${arrow("back")}</button>
          <button type="button" data-step="1" aria-label="Next photograph">${arrow("next")}</button>
        </div>
      </div>
      <span class="lj-sr lj-reader-status" role="status"></span>`;
    document.body.append(dialog);
    const get = selector => dialog.querySelector(selector);
    const image = get(".lj-reader-image");
    let gallery, trigger;
    function refresh() {
      const {photo,index,items} = gallery;
      assetImage(image,full(photo),photo.alt);
      showCaption(get("#lj-reader-title"),get(".lj-reader-caption"),photo);
      showText(get(".lj-reader-meta"),details(photo));
      showText(get(".lj-reader-credit"),photo.credit);
      const count = (index + 1) + " of " + items.length;
      get(".lj-reader-count").textContent = "Photograph " + count;
      get(".lj-reader-status").textContent = "Photograph " + count + ". " + photo.title;
      get(".lj-reader-steps").hidden = items.length < 2;
      get(".lj-reader-credit").hidden = true;
    }
    function step(direction) {
      gallery.step(direction);
      refresh();
    }
    dialog.addEventListener("click",event => {
      if (event.target.closest(".lj-close") || event.target === dialog) dialog.close();
      const move = event.target.closest("[data-step]");
      if (move) step(Number(move.dataset.step));
    });
    dialog.addEventListener("keydown",event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (gallery.items.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      const onProfile = !!event.target.closest(".photo-profile");
      event.preventDefault();step(direction);
      if (onProfile) get('[data-step="'+direction+'"]').focus({preventScroll:true});
    });
    swipeOn(get(".lj-reader-stage"),step);
    dialog.addEventListener("close",() => {
      image.removeAttribute("src");
      if (trigger?.isConnected) trigger.focus({preventScroll:true});
    });
    return {
      open(active,button) {
        gallery = active;trigger = button;refresh();
        dialog.showModal();
        get(".lj-close").focus({preventScroll:true});
      }
    };
  }

  function addGallery(host,collection) {
    const traveling = host.dataset.lifeGallery === "travel";
    const requestedPhoto = params.get("photo");
    const requestedAlbum = params.get("album");
    const aliases = {academic:"conferences",utd:"campus"};
    const album = aliases[requestedAlbum] || requestedAlbum;
    let all = collection.filter(photo => traveling ? photo.travel === true : photo.journal !== false);
    if (!all.length) {host.hidden = true;return null;}
    if (!traveling) {
      const filtered = all.filter(photo => photo.group === album);
      const first = journalOpener(filtered.length ? filtered : all, filtered.length ? album : "all", requestedPhoto);
      all = journalOrder(all, first);
    }
    host.classList.add("life-journal");
    const sectionTitle = traveling ? "Conference photographs" : "Life in photographs";
    host.innerHTML = `
      <div class="lj-frame">
        <header class="lj-header"><h2 tabindex="-1"></h2><p class="lj-total"></p></header>
        <div class="lj-toolbar"><div class="lj-filters" role="group" aria-label="Photograph collections"></div>
          <p class="lj-stop-context" hidden><span></span><button type="button" class="lj-all-stops">See all trips</button></p>
        </div>
        <div class="lj-cover">
          <div class="lj-stage">
            <button class="lj-open" type="button">
              <img class="lj-main-image" decoding="async" alt="">

            </button>
          </div>
          <div class="lj-side">
            <div class="lj-story">
              <p class="lj-category"></p><h3 class="lj-title"></h3>
              <p class="lj-caption"></p><p class="lj-meta"></p>
              <a class="lj-event" hidden>View conference stop</a>
            </div>
            <div class="lj-controls" role="group" aria-label="Browse photographs">
              <span class="lj-position"></span>
              <div><button type="button" data-dir="-1" aria-label="Previous photograph">${arrow("back")}</button>
              <button type="button" data-dir="1" class="lj-next" aria-label="Next photograph">${arrow("next")}</button></div>
            </div>
          </div>
        </div>
        <div class="lj-strip" role="group" aria-label="Choose a photograph"></div>
        <span class="lj-sr lj-status" role="status"></span>
      </div>`;
    const q = selector => host.querySelector(selector);
    const heading = q(".lj-header h2"), strip = q(".lj-strip"), filters = q(".lj-filters");
    const pic = q(".lj-main-image"), openButton = q(".lj-open"), nextButton = q(".lj-next");
    const cover = q(".lj-cover"), side = q(".lj-side");
    const photosByGroup = groupIds.filter(id => all.some(photo => photo.group === id));
    const visitFor = id => window.PortfolioTravelsData?.events?.find(visit => visit.key === id);
    const tripYear = photo => visitFor(photo.archiveId)?.date.slice(0,4) || String(photo.year || "");
    const conferenceOf = photo => visitFor(photo.archiveId)?.org || "Other";
    const years = traveling ? [...new Set(all.map(conferenceOf))].sort() : [];
    const choices = traveling ? years : photosByGroup;
    let items = all, index = 0, filter = "all", stop = "", visible = false;
    let thumbObserver, thumbScrollFrame = 0, stripPending = true;
    strip.dataset.pending = "true";
    heading.textContent = sectionTitle;
    if (traveling) filters.setAttribute("aria-label","Filter photographs by conference");

    function nameOfFilter(id) {
      if (id === "all") return traveling ? "All trips" : "All photos";
      return traveling ? id.replace("UT Dallas PNM Research Conference","UT Dallas PNM") : filterLabels[id] || id;
    }
    if (choices.length > 1) {
      for (const id of ["all",...choices]) {
        const button = element("button","lj-filter",nameOfFilter(id));
        if (traveling && id !== "all") button.setAttribute("aria-label",id + " photographs");
        button.type = "button";button.dataset.filter = id;filters.append(button);
      }
    } else filters.hidden = true;
    function bringThumbIntoView(button) {
      if (!visible || !button) return;
      cancelAnimationFrame(thumbScrollFrame);
      // Let caption and thumbnail changes reach layout before measuring the rail.
      thumbScrollFrame = requestAnimationFrame(() => {
        thumbScrollFrame = requestAnimationFrame(() => {
          thumbScrollFrame = 0;
          if (!button.isConnected) return;
          const target = button.getBoundingClientRect(), rail = strip.getBoundingClientRect();
          let dx = 0;
          if (target.left < rail.left) dx = target.left - rail.left;
          else if (target.right > rail.right) dx = target.right - rail.right;
          if (dx) strip.scrollTo({left:strip.scrollLeft + dx,behavior:"instant"});
        });
      });
    }
    function markCurrentThumb() {
      for (const [n,button] of [...strip.children].entries()) {
        button.tabIndex = n === index ? 0 : -1;
        if (n === index) button.setAttribute("aria-current","true");
        else button.removeAttribute("aria-current");
      }
      bringThumbIntoView(strip.children[index]);
    }
    function update(announce = true) {
      const photo = items[index];
      q(".lj-category").textContent = photo.group === "conferences" && traveling ? "Conference travel" : (groups[photo.group] || "Photographs");
      showCaption(q(".lj-title"),q(".lj-caption"),photo);
      showText(q(".lj-meta"),details(photo));
      const eventLink = q(".lj-event");
      eventLink.hidden = photo.travel !== true || !photo.archiveId;
      if (!eventLink.hidden) eventLink.href = conferenceLink(photo.archiveId);
      else eventLink.removeAttribute("href");
      const count = (index + 1) + " / " + items.length;
      q(".lj-position").textContent = count;
      q(".lj-total").textContent = items.length + (items.length === 1 ? " photograph" : " photographs");
      side.querySelector(".lj-controls>div").hidden = items.length < 2;
      openButton.setAttribute("aria-label","Full view, " + photo.title);
      if (photo.alt) openButton.setAttribute("aria-description",photo.alt);
      else openButton.removeAttribute("aria-description");
      openButton.title = "Open full photograph";
      cover.dataset.shape = shapeOf(photo);
      window.PhotoFrame.apply(pic,openButton,photo,"journal");
      if (visible) assetImage(pic,full(photo),photo.alt);
      const next = items[(index + 1) % items.length];
      markCurrentThumb();
      if (announce) q(".lj-status").textContent = photo.title + ". Photograph " + (index + 1) + " of " + items.length + ".";
    }
    function paintThumb(image) {
      if (!image.src && image.dataset.src) image.src = image.dataset.src;
    }
    function observeThumbs() {
      thumbObserver?.disconnect();
      if (!visible) return;
      if ("IntersectionObserver" in window) {
        thumbObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              paintThumb(entry.target);
              thumbObserver.unobserve(entry.target);
            }
          }
        },{root:strip});
      }
      for (const image of strip.querySelectorAll("img")) {
        if (thumbObserver) thumbObserver.observe(image);
        else {image.loading = "lazy";paintThumb(image);}
      }
    }
    function rebuildStrip() {
      const fragment = document.createDocumentFragment();
      for (const [n,photo] of items.entries()) {
        const button = element("button","lj-tile");
        button.type = "button";button.dataset.index = String(n);
        button.dataset.photoId = photo.id;
        button.setAttribute("aria-label","Show photograph " + (n + 1) + ", " + photo.title);
        const media = element("span","lj-tile-media");
        const image = element("img");image.alt = "";image.decoding = "async";
        image.dataset.src = thumb(photo);
        window.PhotoFrame.apply(image,button,photo,"thumb");
        media.append(image);
        button.append(media,element("span","lj-tile-title",photo.title));
        fragment.append(button);
      }
      strip.replaceChildren(fragment);
      strip.hidden = items.length < 2;
      stripPending = false;
      delete strip.dataset.pending;
      observeThumbs();
    }
    function choose(filterId = "all",stopId = "",photoId = "") {
      const forStop = stopId ? all.filter(p => p.travel === true && p.archiveId === stopId) : [];
      if (forStop.length > 1) {
        const rank = p => p.leadEligible === false ? 2 : p.lead === true ? 0 : 1;
        forStop.sort((a,b) => rank(a) - rank(b));
      }
      stop = forStop.length ? stopId : "";
      filter = choices.includes(filterId) ? filterId : "all";
      items = stop ? forStop : filter === "all" ? all : all.filter(photo => traveling ? conferenceOf(photo) === filter : photo.group === filter);
      index = Math.max(0,items.findIndex(photo => photo.id === photoId));
      for (const button of filters.querySelectorAll("button")) button.setAttribute("aria-pressed",String(!stop && button.dataset.filter === filter));
      const context = q(".lj-stop-context");
      context.hidden = !stop;
      if (stop) {
        const visit = visitFor(stop);
        const heading = visit ? [visit.org, visit.city, visit.date.slice(0,4)].filter(Boolean).join(" · ") : "Selected stop";
        context.querySelector("span").textContent = heading;
      }
      stripPending = true;
      strip.hidden = items.length < 2;
      if (visible) rebuildStrip();
      update(false);
      q(".lj-status").textContent = (stop ? context.querySelector("span").textContent : nameOfFilter(filter)) + ". " + q(".lj-total").textContent + ".";
    }
    function step(amount) {
      index = (index + amount + items.length) % items.length;
      update();
    }
    function scrollHere() {
      host.scrollIntoView({block:"start",behavior:reducedMotion() ? "instant" : "smooth"});
      heading.focus({preventScroll:true});
    }
    const api = {
      get photo() {return items[index];},
      get index() {return index;},
      get items() {return items;},
      step,choose,scrollHere,traveling
    };
    filters.addEventListener("click",event => {
      const button = event.target.closest("[data-filter]");
      if (button) choose(button.dataset.filter);
    });
    q(".lj-all-stops").addEventListener("click",() => {
      choose();(filters.querySelector("button") || heading).focus({preventScroll:true});
    });
    host.addEventListener("click",event => {
      const direction = event.target.closest("[data-dir]");
      if (direction) step(Number(direction.dataset.dir));
    });
    cover.addEventListener("keydown",event => {
      if (items.length < 2 || event.altKey || event.ctrlKey || event.metaKey || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      const onProfile = !!event.target.closest(".photo-profile");
      event.preventDefault();step(direction);
      if (onProfile) q('[data-dir="'+direction+'"]').focus({preventScroll:true});
    });
    const justSwiped = swipeOn(openButton,step);

    openButton.addEventListener("click",event => {
      if (justSwiped(event)) return;
      reader ||= makeReader();
      reader.open(api,openButton);
    });
    strip.addEventListener("click",event => {
      const tile = event.target.closest("[data-index]");
      if (tile) {index = Number(tile.dataset.index);update();}
    });
    strip.addEventListener("keydown",event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home" || event.key === "End") {
        index = event.key === "Home" ? 0 : items.length - 1;update();
      } else step(event.key === "ArrowLeft" ? -1 : 1);
      strip.children[index].focus({preventScroll:true});
    });
    const requestedStop = params.get("photoStop");
    choose(album,requestedStop,requestedPhoto);
    function loadVisible() {
      if (visible) return;
      visible = true;
      if (stripPending) rebuildStrip();
      assetImage(pic,full(items[index]),items[index].alt);
      markCurrentThumb();
    }
    // Screen-reader and keyboard navigation can reach the journal before it scrolls into view.
    host.addEventListener("focusin",loadVisible,{once:true});
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {observer.disconnect();loadVisible();}
      },{rootMargin:"120px 0px"});
      observer.observe(host);
    } else loadVisible();
    if ((requestedPhoto && all.some(p => p.id === requestedPhoto)) || (requestedAlbum && filter !== "all") || stop) {
      loadVisible();
      let interacted=false;
      for(const key of ['pointerdown','wheel','keydown','touchstart'])window.addEventListener(key,()=>{interacted=true;},{passive:true,once:true});
      const anchor=()=>{if(!interacted)host.scrollIntoView({block:"start",behavior:"instant"});};
      requestAnimationFrame(anchor);
      const settled=()=>document.fonts.ready.then(()=>requestAnimationFrame(anchor));
      if(document.readyState==="complete")settled();
      else window.addEventListener("load",settled,{once:true});
    }
    return api;
  }

  function wireTravelStop(gallery) {
    if (!gallery) return;
    document.addEventListener("atlas:journal-stop",event => {
      if (recordForStop(event.detail?.id)) {gallery.choose("all",event.detail.id);gallery.scrollHere();}
    });
    const panel = document.querySelector(".travel-page .stop-panel");
    const jump = document.getElementById("travel-jump");
    const events = window.PortfolioTravelsData?.events;
    if (!jump || !panel || !Array.isArray(events) || document.querySelector("[data-stop-photo]")) return;
    const link = element("a","lj-stop-link");
    link.hidden = true;
    panel.querySelector(".stop-bottom")?.before(link);
    let currentId;
    function sync() {
      currentId = events[Number(jump.value)]?.key;
      const match = recordForStop(currentId);
      link.hidden = !match;
      if (match) {
        link.href = stopLink(currentId);
        const count = records.filter(photo => photo.travel === true && photo.archiveId === currentId).length;
        link.textContent = count === 1 ? "See the photograph for this stop" : "See " + count + " photographs for this stop";
      } else link.removeAttribute("href");
    }
    link.addEventListener("click",event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();gallery.choose("all",currentId);gallery.scrollHere();
    });
    const observer = new MutationObserver(sync);
    for (const node of panel.querySelectorAll(".event-line,.stop-count")) observer.observe(node,{childList:true,characterData:true,subtree:true});
    sync();
  }

  catalog().then(items => {
    records = items.filter(photo => photo && photo.id && photo.image && photo.title);
    for (const host of hosts) {
      const gallery = addGallery(host,records);
      if (gallery) galleries.push(gallery);
    }
    wireTravelStop(galleries.find(gallery => gallery.traveling));
    window.atlasPhotoJournalView = {stopLink,swipeOn,
      open(items,index,trigger,onChange) {
        reader ||= makeReader();
        reader.open({items, index, get photo(){return items[this.index];},
          step(dir){this.index=(this.index+dir+items.length)%items.length;onChange(this.index);}
        },trigger);
      }
    };
  }).catch(() => {
    for (const host of hosts) {
      host.classList.add("life-journal");
      const frame = element("div","lj-frame"), heading = element("h2","",host.dataset.lifeGallery === "travel" ? "Conference photographs" : "Life in photographs");
      frame.append(heading,element("p","","The photo journal could not be loaded. Please reload this page."));
      host.replaceChildren(frame);
    }
  });
})();
