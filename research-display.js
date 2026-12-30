'use strict';
// Shared by the static generator, the Atlas and the agenda. Credit a work only
// after both the status and the verified publication address match its record.
(function(root,factory){
  if(typeof module==='object' && module.exports) module.exports=factory();
  else root.ResearchDisplay=factory();
})(typeof window==='undefined'?null:window,function(){
  const citations = {
    'green':['https://doi.org/10.1142/S3060901125500103','Roshid, M. M., Saiyed, S., Karim, R., Haque, T., Siddique, M. S. R., Haque, M. A., Kumar, V., & Habib, S. B. (2025). The role of green entrepreneurship in driving sustainable innovation in Bangladesh’s startup ecosystem: Insights from a Belt and Road emerging market. Environment, Innovation and Management, 1, 2550010.'],
    'national-libraries':['https://doi.org/10.1111/gove.70121','Habib, S. B. (2026). [Review of the book AI innovations in public services: The case of national libraries, edited by I. Mergel & C. Schmidt]. Governance, 39(2), e70121.'],
    'nonprofit-ai-review':['https://doi.org/10.1017/S0957876526000409','Habib, S. B. (2026). [Review of the book Nonprofit AI: A comprehensive guide to implementing artificial intelligence for social good, by N. Chappell & S. Rosenkrans]. VOLUNTAS: International Journal of Voluntary and Nonprofit Organizations, 37(3), 397–398.'],
    'crowded-out':['https://doi.org/10.1177/08997640261448818','Habib, S. B. (2026). [Review of the book Crowded out: The competitive landscape of contemporary international NGOs, by S. S. Bush & J. Hadden]. Nonprofit and Voluntary Sector Quarterly.'],
    'public-support':['https://patimes.org/social-enterprise-cannot-replace-public-support/','Habib, S. B. (2026, October 23). Social enterprise cannot replace public support. PA TIMES Online.']
  };
  function esc(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
  function ref(w){
    const c=citations[w.id];
    return w.status==='Published' && Array.isArray(c) && w.publicationUrl===c[0] ? c[1]+' '+c[0] : '';
  }
  function note(w){
    if(w.status==='Published')return '';
    if(w.status==='In press' || w.status==='Accepted')return w.type==='Journal article'
      ? 'This article is in press. The published version may include updated findings. Please check the journal for the latest version once it appears.'
      : 'This work has been accepted. Details may change before publication. The publisher’s version will be the most up to date.';
    if(/review|resubmit|submit|revision/i.test(w.status))return 'This manuscript is being reviewed or revised. The findings may change. If published, the journal article will have the latest results.';
    return 'This research is in progress. The analysis and findings may change before publication.';
  }
  function mail(w){return 'mailto:salman.habib@utdallas.edu?subject='+encodeURIComponent('Research inquiry - '+w.title)}
  function contact(w){return '<a class="research-email" href="'+esc(mail(w))+'">Email me about this study</a>'}
  function details(w){
    const line=ref(w);
    if(line) return '<details class="pub-reference" data-reference="'+esc(w.id)+'"><summary>How to cite</summary><p class="reference-text">'+esc(line)+'</p><button type="button" data-copy-reference hidden>Copy citation</button> <span role="status" aria-live="polite"></span></details>';
    if(w.status==='Published')return '';
    return '<div class="version-note"><p>'+esc(note(w))+'</p>'+contact(w)+'</div>';
  }
  if(typeof document!=='undefined'){
    function enable(){document.querySelectorAll('[data-copy-reference]').forEach(b=>{b.hidden=false})}
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enable);
    else enable();
    document.addEventListener('toggle',e=>{if(e.target.matches?.('details[open]'))enable()},true);
    document.addEventListener('click',async e=>{
      const b=e.target.closest('[data-copy-reference]'); if(!b)return;
      const node=b.closest('.pub-reference'),p=node.querySelector('.reference-text'),live=node.querySelector('[role=status]');
      try{await navigator.clipboard.writeText(p.textContent);live.textContent='Citation copied.'}
      catch{const r=document.createRange(),s=window.getSelection();r.selectNodeContents(p);s.removeAllRanges();s.addRange(r);live.textContent='Text selected. Use Copy on your device.'}
    });
  }
  return {ref,note,mail,contact,details};
});
