"use strict";

(() => {
  const paperPaths={"fees":"/papers/revenue-reliance-vulnerability.html","canada":"/papers/canadian-charity-distress.html","merit":"/papers/merit-diversity.html","business":"/papers/unrelated-business-growth.html"};
  const allWorks = [...window.CONTENT.works, ...window.ADDITIONAL_WRITING];
  const grants = window.ATLAS_FUNDING;
  const plan = window.ATLAS_PLANS;
  const { escapeHTML: html, authorList, annotate } = window.atlasNames;
  const byId = id => document.getElementById(id);
  const search = byId("work-search");
  const typeSelect = byId("work-type");
  const statusSelect = byId("work-status");
  const list = byId("work-list");
  const expand = byId("work-expand");
  let expanded = false;
  let activityYear = "";
  const availableYears = [...new Set(allWorks.flatMap(work =>
    [String(work.year), ...(work.milestones || []).map(step => String(step.year))]))]
    .filter(year => /^\d{4}$/.test(year)).sort();
  const snapshotYear = 2026;
  let horizon = 3;
  let yearSelected = 1;

  function normalized(text) {
    return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("en-US").trim();
  }

  function populateSelect(select, key) {
    const names = [...new Set(allWorks.map(work => work[key]).filter(Boolean))].sort();
    for (const name of names) select.add(new Option(name, name));
  }

  function matchesFilters(work) {
    if (activityYear && String(work.year) !== activityYear && !(work.milestones || []).some(step => String(step.year) === activityYear)) return false;
    if (typeSelect.value && work.type !== typeSelect.value) return false;
    if (statusSelect.value && work.status !== statusSelect.value) return false;
    const text = normalized([work.title,work.summary,work.venue,work.year,work.dateLabel,work.type,work.status, annotate((work.authors || []).join(' '), false), ...(work.authors || [])].join(" "));
    return normalized(search.value).split(/\s+/).every(term => text.includes(term));
  }

  function workMarkup(work) {
    const source = work.studyId && work.studyId !== "green" && /^[a-z]+$/.test(work.studyId)
      ? '<a class="inline-link" href="research.html#study-' + work.studyId + '">Explore this study</a>' : "";
    const publication = work.publicationUrl
      ? '<a class="inline-link" href="' + html(work.publicationUrl) + '" target="_blank" rel="noopener noreferrer">' + html(work.publicationLabel || "Publisher") + '</a>' : "";
    const milestones = (work.milestones || []).map(step =>
      "<li>" + html(step.year) + " · " + annotate(step.label) + "</li>").join("");
    const selectedMilestones = (work.milestones || []).filter(step => String(step.year) === activityYear);
    const activity = selectedMilestones.length ? '<span class="activity-line">' + selectedMilestones.map(step => annotate(step.label, false)).join(" ") + '</span>' : "";
    const year = String(work.year);
    const label=String(work.dateLabel||'');
    const date=label.startsWith(work.status+' ')?label.slice(work.status.length).replace(/^\s*·?\s*/, ''):label;
    const metadata=date.split(' · ').filter(part=>!['Dissertation manuscript','Working manuscript','Comparative study in development','Revision stage','Interview proposal','Upcoming presentation','in '+year,year].includes(part));
    const by=metadata.length===1 && metadata[0].startsWith('by ');
    const details=[work.type,by?label:work.status,...(by?[]:metadata)].filter(Boolean);
    return '<details class="work-row" data-work="' + html(work.id) + '"><summary><span><span class="work-metadata">' +
      details.map(html).join(" · ") + '</span><span class="work-name">' + html(work.title) +
      '</span>' + activity + '</span><span class="detail-sign" aria-hidden="true"></span></summary><div class="work-info">' +
      (work.authors?.length ? '<p class="byline">' + authorList(work.authors) + '</p>' : '') +
      (work.venue ? '<p class="venue">' + html(work.venue) + '</p>' : '') +
      '<p>' + annotate(work.summary || "") + '</p>' +
      (milestones ? '<p class="history-label">Project history</p><ol>' + milestones + '</ol>' : '') +
      [paperPaths[work.studyId] ? '<a class="inline-link" href="' + paperPaths[work.studyId] + '">Read the study overview</a>' : '', publication, source].filter(Boolean).join(' ') + window.ResearchDisplay.details(work) + '</div></details>';
  }

  function renderWorks() {
    const matches = allWorks.filter(matchesFilters).sort((left,right) => String(right.year).localeCompare(String(left.year)));
    for (const button of byId("work-years").querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.value === activityYear));
    }
    const filtering = Boolean(activityYear || typeSelect.value || statusSelect.value || search.value.trim());
    const shown = filtering || expanded ? matches : matches.slice(0, 6);
    const years = activityYear ? [activityYear] : [...new Set(shown.map(work => String(work.year)))].sort((a,b) => (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0));
    list.innerHTML = years.map(year => {
      const heading = /^\d{4}$/.test(year) ? year : "Date unrecorded";
      const works = activityYear ? shown : shown.filter(work => String(work.year) === year);
      if (works.length === 0) return "";
      return '<section class="work-group"><h3>' + heading + '</h3><div>' + works.map(workMarkup).join("") + '</div></section>';
    }).join("") || '<p class="work-clue">No works match these filters. Try a topic or author name, or reset the search.</p>';
    byId("work-count").textContent = filtering
      ? matches.length + (matches.length === 1 ? " matching work" : " matching works")
      : shown.length + " of " + allWorks.length + " works";
    expand.hidden = filtering || allWorks.length <= 6;
    expand.setAttribute("aria-expanded", String(expanded));
    expand.textContent = expanded ? "Show fewer works" : "See all " + allWorks.length + " works";
  }

  function showLinkedWork() {
    if (!location.hash.startsWith("#work/")) return;
    const id = location.hash.slice(6);
    if (!allWorks.some(work => work.id === id)) return;
    activityYear = search.value = typeSelect.value = statusSelect.value = "";
    expanded = true;
    renderWorks();
    const target = [...list.querySelectorAll("details")].find(row => row.dataset.work === id);
    target.querySelector("summary").focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  }

  byId("work-years").innerHTML = ["", ...availableYears].map(year =>
    '<button type="button" value="' + year + '">' + (year ? year + (Number(year) > snapshotYear ? " · scheduled" : "") : "All years") + '</button>').join("");
  byId("work-years").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    activityYear = button.value;
    renderWorks();
  });
  populateSelect(typeSelect, "type");
  populateSelect(statusSelect, "status");
  search.addEventListener("input", renderWorks);
  typeSelect.addEventListener("change", renderWorks);
  statusSelect.addEventListener("change", renderWorks);
  byId("work-controls").addEventListener("submit", event => event.preventDefault());
  byId("work-reset").addEventListener("click", () => {
    activityYear = search.value = typeSelect.value = statusSelect.value = "";
    expanded = false;
    renderWorks();
    search.focus();
  });
  expand.addEventListener("click", () => {
    expanded = !expanded;
    renderWorks();
    const rows = list.querySelectorAll("summary");
    if (expanded && rows[6]) rows[6].focus();
    else rows[0]?.focus();
  });
  renderWorks();

  function renderSchedule() {
    byId("plan-statement").textContent = plan.statements[horizon];
    for (const control of document.querySelectorAll(".horizon button")) {
      control.setAttribute("aria-pressed", String(Number(control.value) === horizon));
    }
    byId("plan-years").innerHTML = plan.years.slice(0, horizon).map(item =>
      '<button type="button" value="' + item.year +
      '" aria-pressed="' + (item.year === yearSelected) + '"><small>Year ' + item.year +
      '</small> <span>' + html(item.title) + '</span></button>').join("");
    const current = plan.years[yearSelected - 1];
    byId("year-detail").innerHTML = '<p class="year-label">Year ' + current.year + ' · ' + html(current.title) +
      '</p><h3>' + html(current.prompt) + '</h3><dl class="year-lines">' +
      current.lines.map(([label, text]) => '<div><dt>' + html(label) + '</dt><dd>' + html(text) + '</dd></div>').join("") +
      '</dl><p class="target"><b>Planned outcome</b> &nbsp;' + html(current.output) +
      '</p><div class="year-links">' + current.studies.map(([id,label]) =>
        '<a href="research.html#study-' + id + '">' + html(label) + '</a>').join("") + '</div>';
  }

  function setHorizon(value) {
    horizon = value;
    yearSelected = value === 5 ? 5 : 1;
    renderSchedule();
  }

  document.querySelector(".horizon").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) setHorizon(Number(button.value));
  });
  byId("plan-years").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    yearSelected = Number(button.value);
    renderSchedule();
    byId("plan-years").querySelector('[value="' + yearSelected + '"]').focus({preventScroll:true});
  });
  renderSchedule();

  byId("funders").innerHTML = grants.map((grant, index) => {
    const url = new URL(grant.url);
    if (url.protocol !== "https:") throw new Error("Invalid funding source");
    return '<details class="funder"><summary><span><small>' + html(grant.kind) + '</small><strong>' + html(grant.sponsor) +
      '</strong></span><span class="detail-sign" aria-hidden="true"></span></summary><div class="funder-body"><h3>' +
      html(grant.name) + '</h3><p>' + html(grant.fit) + '</p><p>' + html(grant.route) +
      '</p><a class="inline-link" href="' + html(url.href) + '" target="_blank" rel="noopener noreferrer">Official funding program</a></div></details>';
  }).join("");

  function route() {
    showLinkedWork();
    if (location.hash === "#future") byId("plan").scrollIntoView({block:"start"});
    if (location.hash === "#five-year" || location.hash === "#three-year") {
      setHorizon(location.hash === "#five-year" ? 5 : 3);
      byId("plan").scrollIntoView({block:"start"});
    }
  }
  window.addEventListener("hashchange", route);
  route();
})();
