'use strict';
document.querySelector('[data-origin-study]')?.addEventListener('click',event=>{
  const id=event.currentTarget.dataset.studyId;
  if(id)window.DraftStudies.open(id);
});
