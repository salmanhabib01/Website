(() => {
  "use strict";

  const main = document.querySelector("#tx-main");
  const nav = main?.querySelector(".tx-case-nav");
  const choice = main?.querySelector("#tx-choice");
  if (!nav || !choice) return;

  const projects = [...main.querySelectorAll(".tx-article")];
  const byId = new Map(projects.map(project => [project.id, project]));
  const links = [...nav.querySelectorAll("a")];
  if (!projects.length || links.some(link => !byId.has(link.hash.slice(1)))) return;

  function setLens(exhibit, target) {
    exhibit.querySelectorAll("[data-show]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.show === target));
    });
    exhibit.querySelectorAll(".tx-panel").forEach(panel => {
      panel.hidden = panel.id !== target;
    });
  }

  main.querySelectorAll(".tx-exhibit").forEach(exhibit => {
    const buttons = [...exhibit.querySelectorAll("[data-show]")];
    if (!buttons.length) return;
    buttons.forEach(button => {
      button.addEventListener("click", () => setLens(exhibit, button.dataset.show));
    });
    setLens(exhibit, buttons[0].dataset.show);
  });

  function showProject(id) {
    projects.forEach(project => { project.hidden = project.id !== id; });
    links.forEach(link => {
      if (link.hash === "#" + id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    choice.value = id;
  }

  function goToProject(id, fromIndex) {
    if (!byId.has(id)) return;
    showProject(id);
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    const article = byId.get(id);
    if (!fromIndex || article.getBoundingClientRect().top < -40) {
      article.scrollIntoView({block: "start"});
    }
    article.querySelector("h3").focus({preventScroll: true});
  }

  function syncLocation(event) {
    const fragment = location.hash.slice(1);
    if (byId.has(fragment)) {
      showProject(fragment);
      return;
    }
    const supplement = document.getElementById(fragment);
    if (event && supplement?.matches(".tx-other-items details")) supplement.open = true;
    if (!fragment || !choice.value) showProject(projects[0].id);
  }

  main.classList.add("tx-enhanced");
  showProject(projects[0].id);
  syncLocation();
  main.addEventListener("click", event => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || !byId.has(link.hash.slice(1))) return;
    event.preventDefault();
    goToProject(link.hash.slice(1), nav.contains(link));
  });
  choice.addEventListener("change", () => goToProject(choice.value, true));
  window.addEventListener("popstate", syncLocation);
  window.addEventListener("hashchange", syncLocation);
})();
