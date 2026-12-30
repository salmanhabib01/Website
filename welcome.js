'use strict';
(() => {
  const dialog = document.getElementById('welcome');
  const destinations = { student: 'teaching.html', committee: 'hiring.html', researcher: 'research.html#studies', collaborator: 'agenda.html#plan' };
  const key = 'atlas-welcome-v2';
  let seen = false;
  try { seen = Boolean(localStorage.getItem(key)); } catch {}
  function remember(choice) {
    seen = true;
    try { localStorage.setItem(key, choice); } catch {}
  }
  function open() {
    if (!dialog.open) dialog.showModal();
  }
  // Visitors choose when to open this menu. Consent controls are independent.
  document.querySelector('[data-open-welcome]').addEventListener('click', open);
  dialog.addEventListener('close', () => { if (!seen) remember('exploring'); });
  dialog.addEventListener('click', event => {
    const option = event.target.closest('[data-audience]');
    const choice = option?.dataset.audience;
    if (choice && Object.hasOwn(destinations, choice)) {
      remember(choice);
      dialog.close();
      location.assign(destinations[choice]);
      return;
    }
    if (event.target.closest('[data-close-welcome]')) dialog.close();
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
    }
  });
})();
