(() => {
  "use strict";
  const overview = document.getElementById("road-overview-map");
  const mount = overview || document.querySelector("[data-travel-route]");
  if (!mount) return;
  if (overview) overview.classList.add("travel-page", "road-inline");
  const cityHeading = overview ? "h3" : "h2";
  function readAction(attribute, label, hidden = false) {
    const attributes = 'class="link-button" ' + attribute + (hidden ? " hidden" : "");
    return overview
      ? '<a href="#studies" ' + attributes + '>' + label + '</a>'
      : '<button type="button" ' + attributes + '>' + label + '</button>';
  }
  mount.innerHTML = `
    <section class="travel-atlas" aria-label="Conference map and itinerary">
      <div class="travel-toolbar"><div class="conference-toggles" data-conference-filters role="group" aria-label="Filter by conference"></div><select data-filter aria-label="Choose a conference"></select><div class="playback" role="group" aria-label="Travel controls"><button type="button" data-prev aria-label="Previous stop"><span aria-hidden="true">‹</span></button><button type="button" data-play class="play">Play route</button><button type="button" data-next aria-label="Next stop"><span aria-hidden="true">›</span></button></div></div>
      <div class="travel-board">
        <div class="map-column">
          <div class="map-shell">
            <div class="viewport" role="region" aria-label="Conference map. When zoomed in, use the arrow keys or drag to pan." tabindex="0">
              <div class="stage">
                <svg class="atlas" viewBox="-30 -31 760 448" preserveAspectRatio="xMidYMid meet" role="group" aria-labelledby="travel-map-title travel-map-descr">
                  <title id="travel-map-title">Conference travel in the United States</title>
                  <desc id="travel-map-descr">Country and state boundaries place the conference stops in context.</desc>
                  <defs data-defs></defs>
                  <g data-region-base></g><g data-world-base hidden></g>
                  <g data-shelf></g><g data-land></g><g data-geo-labels></g><g data-state-labels></g>
                  <g data-relief></g><g data-plan></g><g data-traces></g>
                  <path class="leg-track" data-leg-track></path><path class="leg" data-leg></path><g data-city-dots></g>
                  <circle class="leg-tip" data-leg-tip r="3" hidden></circle>
                  <g data-here><circle class="here-ring" r="6.2"></circle><circle class="here-dot" r="3"></circle></g>
                </svg>
                <div class="marker-layer" data-markers role="group" aria-label="Map locations"></div>
                <div class="coach" aria-hidden="true">
                  <div class="chassis"><img class="sprite" src="./assets/travels-shuttle.webp" alt="" draggable="false"><span class="decal"><img src="./assets/travels-shuttle.webp" alt="" draggable="false"></span>
                    <span class="coach-wheel rear"></span><span class="coach-wheel front"></span>
                    <span class="running-light"></span><span class="brake-light"></span>
                  </div>
                </div>
                <span class="sign" aria-hidden="true"></span>
              </div>
            </div>
            <div class="map-tools" role="group" aria-label="Map zoom">
              <button type="button" data-minus aria-label="Zoom out">−</button>
              <button type="button" data-plus aria-label="Zoom in">+</button>
              <button type="button" data-fit aria-label="Fit map to the current view">Fit</button>
            </div>
            <div class="map-key" aria-hidden="true"><span><i class="now"></i><b data-state-name></b></span><span><i class="before"></i>Visited</span><span><i class="planned"></i>Route ahead</span></div>
            <section class="map-popover" id="travel-marker-choices" data-popover hidden aria-labelledby="city-choices">
              <div class="pop-top"><h3 id="city-choices">Choose a visit</h3><button type="button" data-close-pop aria-label="Close visit choices">×</button></div>
              <div data-pop-list></div>
            </section>
          </div>
          <div class="map-baseline">
            <p data-map-hint>Select a state or city.</p>
            <div class="attribution">Natural Earth · U.S. Census Bureau</div>
          </div>
          <div class="stop-information">
          <div class="stop-head"><span class="stop-count"></span><span data-short-date></span></div>
          <${cityHeading} class="${overview ? "visit-city" : "city visit-city"}" id="current-city" tabindex="-1"></${cityHeading}>
          <p class="event-line"></p>
          <div class="papers" role="group" aria-label="Presentations at this stop"></div>
          <div class="activity" hidden><p class="kind"></p><h3></h3><p data-activity-note></p></div>
          ${readAction("data-read", "Read the study")}
          ${readAction("data-related", "Read the related study", true)}

          </div>
        </div>
        <aside class="stop-panel" aria-labelledby="current-city">
          <figure class="stop-photo" data-stop-photo hidden>
            <button type="button" data-stop-photos>
              <img loading="lazy" decoding="async" alt="" width="480" height="270">

            </button><div class="stop-photo-nav" role="group" aria-label="Photographs from this conference"><button type="button" data-stop-photo-prev aria-label="Previous conference photograph">‹</button><span data-stop-photo-count aria-live="polite"></span><button type="button" data-stop-photo-next aria-label="Next conference photograph">›</button></div>
            <figcaption data-stop-caption>
              <span data-photo-heading></span><span data-photo-meta></span>
              <span data-photo-copy></span>
            </figcaption>
          </figure>
          <p class="stop-photo-empty" data-no-stop-photo hidden><span>UT Dallas</span><strong>Three Minute Thesis</strong><a href="research.html#study-texas">Explore the Texas property tax study →</a></p>
        </aside>
      </div>
      <div class="itinerary">
        <div class="itinerary-head"><${cityHeading}>Conference timeline</${cityHeading}><label class="jump-field"><span aria-hidden="true">Jump to stop</span><select id="travel-jump" aria-label="Jump to a conference stop"></select></label></div>
        <nav class="stops" aria-label="Conference stops in chronological order"></nav>
      </div>
    </section>`;
  if (overview) {
    const status = document.createElement("p");
    status.className = "travel-vh";
    status.dataset.status = "";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    overview.append(status);
  }
})();
