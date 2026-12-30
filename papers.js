'use strict';
document.querySelector('.p-menu')?.addEventListener('click',e=>{
  if(e.target.closest('a'))e.currentTarget.open=false;
});
