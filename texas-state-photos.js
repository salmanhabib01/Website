(() => {
  "use strict";
  const region = document.querySelector(".tx-graduation");
  const controls = region?.querySelector(".tx-photo-choices");
  if (!controls) return;

  const photos = [...controls.querySelectorAll("button[aria-controls]")].map(button => ({
    button,
    photo: document.getElementById(button.getAttribute("aria-controls"))
  }));
  if (photos.length < 2 || photos.some(entry => !region.contains(entry.photo))) return;

  function choose(button) {
    for (const entry of photos) {
      const selected = entry.button === button;
      entry.photo.hidden = !selected;
      entry.button.setAttribute("aria-pressed", String(selected));
    }
  }

  controls.addEventListener("click", event => {
    const button = event.target.closest("button[aria-controls]");
    if (button) choose(button);
  });
  choose(photos[0].button);
  controls.hidden = false;
})();
