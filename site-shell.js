'use strict';
(() => {
  const toggle=document.getElementById('theme-toggle');
  function setTheme(theme){document.documentElement.dataset.theme=theme;toggle.querySelector('span').textContent=theme==='dark'?'Light mode':'Dark mode';toggle.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');}
  let saved;try{saved=localStorage.getItem('guided-draft-theme');}catch{}
  setTheme(saved||'light');toggle.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('guided-draft-theme',theme);}catch{}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelector('.p-menu').open=false;});
  document.addEventListener('click',event=>{const menu=document.querySelector('.p-menu');if(menu.open&&!menu.contains(event.target))menu.open=false;});
})();
