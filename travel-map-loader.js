(() => {
  "use strict";
  const overview = document.getElementById("road-overview-map");
  const root = overview || document.getElementById("travels");
  if (!root || !window.PortfolioTravelsData || root.dataset.travelReady) return;

  const controls = [...root.querySelectorAll("button, select")].filter(control => !control.disabled);
  const status = root.querySelector("[data-status]") || document.createElement("p");
  if (!status.parentElement) {
    status.className = "travel-vh";
    status.setAttribute("role", "status");
    root.append(status);
  }
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "link-button";
  retry.textContent = "Retry loading the map";
  retry.hidden = true;
  status.after(retry);
  for (const control of controls) control.disabled = true;
  root.setAttribute("aria-busy", "true");
  let pending = false;

  function loadScript(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./" + file;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Conference map unavailable"));
      };
      document.head.append(script);
    });
  }

  async function start() {
    if (pending || root.dataset.travelReady) return;
    pending = true;
    retry.hidden = true;
    status.textContent = "Loading the conference map.";
    root.setAttribute("aria-busy", "true");
    try {
      if (!window.PortfolioTravelsData.states) await loadScript("travels-geography.js");
      for (const control of controls) control.disabled = false;
      await loadScript("travels-map.js");
      if (!root.dataset.travelReady) throw new Error("Conference map could not start");
      status.textContent = "";
      retry.remove();
    } catch {
      for (const control of controls) control.disabled = true;
      status.textContent = "The conference map could not load. Please try again.";
      retry.hidden = false;
    } finally {
      pending = false;
      root.setAttribute("aria-busy", "false");
    }
  }

  retry.addEventListener("click", start);
  if (overview && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    }, {rootMargin: "300px"});
    observer.observe(root);
  } else start();
})();
