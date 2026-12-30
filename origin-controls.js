"use strict";

(() => {
  const theater = document.getElementById("research-places");
  const areas = document.getElementById("area-comparison");
  const shapes = document.getElementById("area-shapes");
  const studies = document.querySelector("[data-origin-study]");
  const clocks = [...document.querySelectorAll(".origin-clock")].map(clock => ({
    clock,
    formatter:new Intl.DateTimeFormat("en-US", {timeZone:clock.dataset.zone, weekday:"short", hour:"numeric", minute:"2-digit"})
  }));
  let timer;

  function updateTimes() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    for (const {clock, formatter} of clocks) {
      clock.dateTime = now.toISOString();
      clock.textContent = formatter.format(now);
    }
    timer = setTimeout(updateTimes, 60050 - (now.getTime() % 60000));
  }
  updateTimes();
  document.addEventListener("visibilitychange", updateTimes);

  function clearSelection() {
    studies.hidden = true;
    document.querySelectorAll(".origin-locate").forEach(b => b.setAttribute("aria-pressed","false"));
  }
  const destinations={
    Canada:['canada','Canadian charity finances'],
    Texas:['texas','Texas property taxes'],
    'United States':['fees','U.S. nonprofit finances']
  };
  document.addEventListener("origin:city",clearSelection);
  document.addEventListener("origin:visitor", clearSelection);
  document.addEventListener("origin:reset", clearSelection);
  document.addEventListener("origin:place", event => {
    const place = event.detail?.place;
    clearSelection();
    const target=destinations[place];
    if(!target)return;
    studies.dataset.studyId=target[0];
    studies.textContent=target[1];
    studies.hidden=false;
  });
  document.querySelector("[data-open-areas]").addEventListener("click", () => { areas.open = true; });
  function restoreSection() {
    if (location.hash === "#area-comparison") areas.scrollIntoView({block:"start"});
    if (location.hash === "#world-map") theater.scrollIntoView({block:"start"});
    const street = /^#street\/(dhaka|dallas)$/.exec(location.hash);
    if (street) document.querySelector('.origin-locate[data-orbit-city="' + street[1] + '"]').click();
    if (location.hash === "#findings") {
      const gallery = document.getElementById("studies");
      if (gallery) gallery.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", restoreSection);
  restoreSection();

  for (const button of document.querySelectorAll("[data-area-view]")) {
    button.addEventListener("click", () => {
      const overlay = button.dataset.areaView === "overlay";
      shapes.dataset.overlay = String(overlay);
      shapes.querySelector("desc").textContent = overlay
        ? "Bangladesh is centered over Texas. Both outlines use the same number of pixels per kilometer."
        : "An outline of Texas beside a smaller outline of Bangladesh. The shapes use the same number of pixels per kilometer.";
      document.querySelectorAll("[data-area-view]").forEach(b => b.setAttribute("aria-pressed", String(button === b)));
    });
  }
})();
