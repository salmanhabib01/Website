"use strict";

(() => {
  const page = document.querySelector(".teaching-main");
  if (!page) return;
  page.classList.add("teaching-ready");

  const models = {
    rational: "Which option best meets the criteria you set for protecting services?",
    process: "Which response can the organization carry out with its current routines, staff and capabilities?",
    politics: "Whose priorities could shape the choice, and who has the authority to make it?"
  };
  const model = page.querySelector("#te-decision-model");
  const prompt = page.querySelector("#te-model-question");
  function showModel() {
    prompt.textContent = models[model.value];
  }
  if(model && prompt){model.addEventListener("change", showModel);showModel();}

  const stepButtons = [...page.querySelectorAll("[data-step]")];
  const stepPanels = [...page.querySelectorAll("[data-step-panel]")];
  function showAssignment(selected) {
    for (const button of stepButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.step === selected));
    }
    for (const panel of stepPanels) panel.hidden = panel.dataset.stepPanel !== selected;
  }
  for (const button of stepButtons) {
    button.addEventListener("click", () => showAssignment(button.dataset.step));
  }
  showAssignment("0");

  for (const select of page.querySelectorAll(".rating-select")) {
    const feedback = select.closest(".course-feedback");
    function showRating() {
      const answer = select.selectedOptions[0];
      feedback.querySelector(".rating-number").textContent = answer.value;
      feedback.querySelector(".rating-count").textContent = answer.dataset.count + " responses";
      feedback.querySelector(".rating-track span").style.width = (Number(answer.value) / 5 * 100) + "%";
    }
    select.addEventListener("change", showRating);
    showRating();
  }

  const filters = [...page.querySelectorAll("[data-filter]")];
  const lectures = [...page.querySelectorAll(".guest-record")];
  const count = page.querySelector("#guest-count");
  function filterLectures(level) {
    let matches = 0;
    for (const lecture of lectures) {
      lecture.hidden = level !== "All" && lecture.dataset.level !== level;
      if (!lecture.hidden) matches++;
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === level));
    }
    count.textContent = matches + (matches === 1 ? " session" : " sessions");
  }
  for (const button of filters) {
    button.addEventListener("click", () => filterLectures(button.dataset.filter));
  }

  function openLink(hash, move) {
    const target = document.getElementById(hash.slice(1));
    if (!target || !page.contains(target)) return;
    const record = target.closest(".course-record,.guest-record");
    if (!record) return;
    if (record.hidden) filterLectures("All");
    record.open = true;
    if (target.hasAttribute("data-step-panel")) showAssignment(target.dataset.stepPanel);
    if (move) target.scrollIntoView({block:"start"});
  }
  // Also reopen a manually collapsed disclosure when the same fragment is followed twice.
  page.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) openLink(link.hash, link.hash === location.hash);
  });
  window.addEventListener("hashchange", () => openLink(location.hash, true));
  if (location.hash) openLink(location.hash,true);
})();

// Native disclosure activation works with mouse, keyboard, and touch.
// Wait until the browser has changed the open state before saving a bookmark.
function rememberTeachingSelection(event){
  if(event.defaultPrevented)return;
  const button=event.target.closest('[data-step],[data-filter]');
  const summary=event.target.closest('summary');
  const record=summary?.closest('.course-record,.guest-record');
  if(!button&&!record)return;
  const replace=id=>history.replaceState(history.state,'','#'+id);
  if(button){
    if(button.hasAttribute('data-step'))replace(button.getAttribute('aria-controls'));
    else replace('guest-lectures');
    return;
  }
  requestAnimationFrame(()=>{
    if(event.defaultPrevented)return;
    if(record.open)replace(record.id);
    else if(record.contains(document.getElementById(location.hash.slice(1))))
      replace(record.closest('.te-section').id);
  });
}
document.querySelector('.teaching-main')?.addEventListener('click',rememberTeachingSelection);
