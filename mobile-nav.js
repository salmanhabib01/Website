/* The small-screen menu includes the research links that appear below the desktop header. */
(() => {
  const menu=document.querySelector('.p-menu');
  if(!menu)return;
  const research=menu.querySelector('a[href="research.html"],a[href="/research.html"]');
  if(!research)return;
  const links=document.createElement('div');
  links.className='mobile-research';
  for(const [href,name] of [['research.html#studies','Explore the studies'],['agenda.html','Research agenda'],['travels.html','Conference travels'],['texas-state.html','Texas State & other projects']]){
    const a=document.createElement('a');
    a.href="/"+href;
    a.textContent=name;
    links.appendChild(a);
  }
  research.after(links);
  menu.addEventListener("click",e=>{if(e.target.closest('a'))menu.open=false;});
})();


// Reuse the existing links and event handlers at every width. All original
// navigation remains readable if scripts are unavailable.
(()=>{
  const foot=document.querySelector('footer.site-footer');
  if(!foot)return;
  const grid=foot.querySelector('.site-footer-inner');
  const sections=Array.from(grid.querySelectorAll(':scope > nav'));
  const identity=grid.querySelector('.site-footer-identity');
  const cv=grid.querySelector('a[href="/Salman-Habib-CV.pdf"]');
  if(!cv||!identity||sections.length!==3)return;
  const cvText=cv.textContent,cvParent=cv.parentNode,cvNext=cv.nextSibling;
  const copyright=grid.querySelector('.site-footer-bottom p');
  const fullCredit=copyright.textContent;
  const tools=Array.from(grid.querySelectorAll('.visitor-tools button'));
  const labels=tools.map(b=>b.textContent);
  const short={'Visitor menu':'Visitors','Research updates':'Updates','Privacy & preferences':'Privacy'};
  const narrow=matchMedia('(max-width:1100px)');
  const row=document.createElement('div');
  row.className='footer-disclosures';
  row.setAttribute('role','group');
  row.setAttribute('aria-label','Footer links');
  grid.insertBefore(row,sections[0]);
  const controls=sections.map((panel,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=['Explore','Profiles','Contact'][i];
    panel.id='footer-links-'+i;
    button.setAttribute('aria-controls',panel.id);
    button.addEventListener('click',()=>reveal(panel.hidden?i:-1));
    row.appendChild(button);
    return button;
  });
  function reveal(chosen){
    sections.forEach((panel,i)=>{
      panel.hidden=narrow.matches&&i!==chosen;
      controls[i].setAttribute('aria-expanded',String(!panel.hidden));
    });
    // A disclosure at the very end of the document can otherwise open below the fold.
    if(chosen>=0){
      const panel=sections[chosen];
      const bounds=panel.getBoundingClientRect();
      if(bounds.bottom>innerHeight-10){
        const offset=Math.min(bounds.bottom-innerHeight+12,row.getBoundingClientRect().top-78);
        if(offset>0)window.scrollBy({top:offset,behavior:'instant'});
      }
    }
  }
  function layout(){
    row.hidden=!narrow.matches;
    foot.classList.toggle('compact-footer',narrow.matches);
    if(narrow.matches){
      identity.appendChild(cv);
      cv.classList.add('footer-cv');
      cv.textContent='CV';
      cv.setAttribute('aria-label','CV, open PDF in a new tab');
      copyright.textContent=fullCredit.match(/©\s*\d{4}/)?.[0]||fullCredit;
      copyright.setAttribute('aria-label',fullCredit);
    }else{
      cvParent.insertBefore(cv,cvNext);
      cv.classList.remove('footer-cv');
      cv.textContent=cvText;
      cv.removeAttribute('aria-label');
      copyright.textContent=fullCredit;
      copyright.removeAttribute('aria-label');
    }
    tools.forEach((button,i)=>{
      const label=labels[i];
      button.textContent=narrow.matches?(short[label]||label):label;
      if(narrow.matches) {
        button.setAttribute('aria-label',label==='Visitor menu'?'Visitors menu':label);
        button.title=label;
      }else{
        button.removeAttribute('aria-label');
        button.removeAttribute('title');
      }
    });
    reveal(-1);
  }
  foot.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||!narrow.matches)return;
    const i=sections.findIndex(panel=>!panel.hidden);
    if(i>=0){reveal(-1);controls[i].focus({preventScroll:true});}
  });
  narrow.addEventListener('change',layout);
  layout();
  // Leave the exact space occupied by the optional consent banner.
  const banner=document.querySelector('.consent-notice');
  if(banner&&'ResizeObserver' in window)new ResizeObserver(()=>{
    foot.style.setProperty('--notice-space',banner.offsetHeight+'px');
  }).observe(banner);
})();
