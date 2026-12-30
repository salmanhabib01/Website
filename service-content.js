(() => {
  "use strict";

  const archive = document.getElementById("service-timeline");
  if (!archive) return;
  const area = document.getElementById("svc-area");
  const year = document.getElementById("svc-year");
  const clear = document.getElementById("svc-clear");
  const count = document.getElementById("svc-count");
  const empty = document.getElementById("svc-empty");
  const years = Array.from(archive.querySelectorAll(".se-year"));
  const entries = Array.from(archive.querySelectorAll(".svc-entry"));
  const areaValues = new Set(Array.from(area.options, option => option.value));
  const yearValues = new Set(Array.from(year.options, option => option.value));
  const originalGroups = new Set(["leadership", "mentoring", "review", "honor", "travel"]);
  const narrowerGroups = new Set(["review", "honor", "travel"]);
  let originalArea = "";
  const quantity = n => n + (n === 1 ? " entry" : " entries");

  function updateFilter() {
    const subgroup = originalArea || (narrowerGroups.has(area.value) ? area.value : "");
    let total = 0;
    for (const entry of entries) {
      const matchesArea = subgroup ? entry.dataset.area === subgroup : !area.value || entry.dataset.topic === area.value;
      const matchesYear = !year.value || entry.dataset.years.split(" ").includes(year.value);
      entry.hidden = !(matchesArea && matchesYear);
      if (!entry.hidden) total++;
    }
    for (const group of years) {
      const matches = group.querySelectorAll(".svc-entry:not([hidden])").length;
      const beganEarlier = year.value && group.dataset.start !== year.value;
      group.hidden = matches === 0;
      group.open = !group.hidden && (!!area.value || !!year.value || !!originalArea);
      group.querySelector(".se-year-title").textContent = (beganEarlier ? "Began in " : "") + group.dataset.start;
      group.querySelector(".se-year-count").textContent = quantity(matches);
    }
    count.textContent = quantity(total);
    empty.hidden = total !== 0;
    clear.hidden = !(area.value || year.value || originalArea);
  }

  function filterHash() {
    if (originalArea) return "#service-filter/" + originalArea + "/" + (year.value || "all");
    return area.value || year.value ? "#record/" + (area.value || "all") + "/" + (year.value || "all") : "#service-timeline";
  }

  function saveHash(hash) {
    if (hash === location.hash) return;
    try {
      history.replaceState(history.state, "", hash);
    } catch {
      location.hash = hash;
    }
  }

  function reveal(element, focus) {
    requestAnimationFrame(() => {
      if (focus) element.focus({preventScroll: true});
      element.scrollIntoView({block: "start", behavior: "instant"});
    });
  }

  function followHash(focus) {
    const [route, key, selectedYear] = location.hash.slice(1).split("/");
    if (route === "service" && key) {
      const record = ["roppa", "nml", "pmr", "voluntas"].includes(key) ? "journal-peer-review" : key;
      const entry = document.getElementById("service/" + record);
      if (!entry || !archive.contains(entry)) return;
      if (entry.hidden) {
        originalArea = area.value = year.value = "";
        updateFilter();
      }
      if(!focus){reveal(entry.closest(".se-year").querySelector("summary"),false);return;}
      entry.closest(".se-year").open = true;
      entry.open = true;
      reveal(entry.querySelector("summary"), focus);
    } else if (["record", "service-filter", "service-timeline"].includes(route)) {
      originalArea = route === "service-filter" && originalGroups.has(key) ? key : "";
      const category = key === "mentoring" ? "mentorship" : key;
      area.value = areaValues.has(category) ? category : "";
      year.value = yearValues.has(selectedYear) ? selectedYear : "";
      updateFilter();
      reveal(document.getElementById("se-record-heading"), focus);
    } else if (!route) {
      originalArea = area.value = year.value = "";
      updateFilter();
    }
  }

  const gallery = document.querySelector(".se-gallery");
  if (gallery) {
    const buttons = Array.from(gallery.querySelectorAll("[data-show-program]"));
    const panels = Array.from(gallery.querySelectorAll("[data-program]"));
    function showProgram(key) {
      for (const panel of panels) panel.hidden = panel.dataset.program !== key;
      for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.showProgram === key));
    }
    for (const button of buttons) button.addEventListener("click", () => showProgram(button.dataset.showProgram));
    showProgram("rehearsal");
    gallery.querySelector(".se-gallery-controls").hidden = false;
  }

  area.addEventListener("change", () => {
    originalArea = "";
    updateFilter();
    saveHash(filterHash());
  });
  year.addEventListener("change", () => {
    updateFilter();
    saveHash(filterHash());
  });
  clear.addEventListener("click", () => {
    originalArea = area.value = year.value = "";
    updateFilter();
    saveHash(filterHash());
    area.focus({preventScroll: true});
  });

  for (const entry of entries) {
    entry.querySelector("summary").addEventListener("click", () => {
      saveHash(entry.open ? filterHash() : "#" + entry.id);
    });
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#']");
    // A repeated deep link still opens a record after the visitor has closed its year.
    if (!link || link.hash !== location.hash || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!/^#(service[/\-]|record\/)/.test(link.hash)) return;
    event.preventDefault();
    followHash(true);
  });
  window.addEventListener("hashchange", () => followHash(true));
  document.getElementById("svc-controls").hidden = false;
  updateFilter();
  followHash(false);
})();
