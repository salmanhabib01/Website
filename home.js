'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const get=k=>{try{return localStorage.getItem(k);}catch{return null;}};
  const set=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
  const O=window.CONTENT.observations;
  const studies={
    canada:{
      label:'Canadian charity finances',
      title:'How large a loss should prompt a closer look?',
      summary:'Nearly twice as many charities met the 20% cutoff as the 50% cutoff. A funder using declines in net assets as an early warning would flag a different set of charities depending on that choice.',
      heading:'Charities meeting each net asset loss threshold',
      labels:['20% cutoff','50% cutoff'], values:[21.9,11.9],
      describe:i=>i?'11.9% of the same 22,713 Canadian charities lost at least half their net assets. They also met the 20% cutoff.':'21.9% of 22,713 Canadian charities lost at least a fifth of their net assets between 2012 and 2015.',
      source:'Canadian charity returns · 2012 to 2015'
    },
    fees:{
      label:'Nonprofit financial vulnerability',
      title:'How often do charities cut program spending?',
      summary:'A charity can draw on reserves to keep a program running. Looking at spending and net assets separately shows how often each measure fell by at least 20% over three years.',
      heading:'Three-year declines of at least 20%',
      labels:['Program spending','Net assets'],
      values:[O.declines.program,O.declines.assets].map(d=>100*d.events/d.windows),
      describe:i=>{const d=i?O.declines.assets:O.declines.program;
        return (i?'Net assets':'Program spending')+' fell by at least 20% in '+fmt(d.events)+' of '+fmt(d.windows)+' comparisons after adjusting for inflation.';},
      source:'IRS Form 990 · 2013 to 2023'
    },
    texas:{
      label:'Texas property taxes',
      title:'Can a city cut its tax rate and still levy more?',
      summary:'When taxable property values rise, a lower rate can still produce a larger levy. Change the year to see how often that happened across Texas and in its smallest cities.',
      heading:'Cities with a larger levy after a rate cut',
      labels:['All Texas cities','Under 2,500 residents'],
      describe:(i,t)=>{const row=O.tx[i],j=t-2015;return 'In '+t+', '+row.up[j]+' of '+row.cuts[j]+' '+(i?'small cities':'cities')+' that cut their rate had a larger levy after inflation.';},
      source:'Texas municipal records · 2016 to 2024'
    },
    business:{
      label:'Unrelated business revenue',
      title:'How much business income comes from hospitals?',
      summary:'Hospitals account for a small share of charity filings. Their share grows sharply when we count the dollars earned from activities outside a charity’s primary mission.',
      heading:'Hospital share of each total',
      labels:['Eligible filings','Business revenue'],values:[1.8,50.7],
      describe:i=>i?'Hospitals accounted for 50.7% of all positive unrelated business revenue in the sample.':'Hospitals accounted for 1.8% of eligible public charity filings. A charity can file in more than one year.',
      source:'IRS Form 990 · 2013 to 2022'
    },
    community:{
      label:'Charity Navigator ratings',
      title:'Which charities have a community rating?',
      summary:'A rating tells us about a nonprofit only when a score is available. How much of the matched sample does the Culture and Community score cover?',
      heading:'Share of matched nonprofits',
      labels:['With a score','Without a score'],values:[17104/162290*100,(162290-17104)/162290*100],
      describe:i=>i?'145,186 nonprofits in the matched sample had no numerical rating. A missing score differs from zero.':'17,104 of 162,290 matched nonprofits had a numerical rating.',
      source:'Charity Navigator and IRS Form 990 · 2021 to 2022'
    }
  };
  const fmt=n=>n.toLocaleString('en-US');
  const selector=$('#feature-select'),yearInput=$('.feature-year input');
  const buttons=[...document.querySelectorAll('[data-home-choice]')],ids=Object.keys(studies);
  for(const id of ids)selector.add(new Option(studies[id].label,id));
  let active='',choice=0;
  function render(){
    const row=studies[active],tx=active==='texas',year=Number(yearInput.value);
    const values=tx?O.tx.slice(0,2).map(r=>100*r.up[year-2015]/r.cuts[year-2015]):row.values;
    $('#featured-title').textContent=row.title;
    $('#featured-question').textContent=row.summary;
    const work=window.CONTENT.studies.find(s=>s.id===active);
    $('#featured-version').textContent=work.status+' · '+(work.status==='Working paper'?'Findings may change.':'The published article may report updated findings.');
    $('#measure-title').textContent=row.heading;
    buttons.forEach((btn,i)=>{
      btn.setAttribute('aria-pressed',String(i===choice));
      btn.querySelector('.measure-label').textContent=row.labels[i];
      btn.querySelector('strong').textContent=values[i].toFixed(1)+'%';
      btn.querySelector('.measure-track span').style.width=values[i]+'%';
    });
    $('.feature-year').hidden=!tx;
    $('.feature-year output').textContent=year;
    $('.feature-result').textContent=row.describe(choice,year);
    $('.feature-source span').textContent=row.source;
    const params=new URLSearchParams();
    if(choice)params.set(tx?'choice':'mode',String(choice));
    if(tx&&year!==2024)params.set('year',String(year));
    $('#featured-link').href='research.html#study-'+active+(params.size?'?'+params:'');
    $('#featured-source').href='research.html#source-'+active;
  }
  function select(id){
    active=id;choice=0;selector.value=active;yearInput.value=2024;
    render();
  }
  function next(){select(ids[(ids.indexOf(active)+1)%ids.length]);}
  selector.onchange=()=>select(selector.value);
  $('#home-next-study').onclick=next;
  yearInput.oninput=render;
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{choice=i;render();}));
  const requested=new URLSearchParams(location.search).get('study');
  select(ids.includes(requested)?requested:'fees');
 function theme(t){document.documentElement.dataset.theme=t;$('#theme-toggle span').textContent=t==='dark'?'Light mode':'Dark mode';$('#theme-toggle').setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');}theme(get('guided-draft-theme')||'light');$('#theme-toggle').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);set('guided-draft-theme',t);};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.p-menu').open=false;});document.addEventListener('click',e=>{const m=document.querySelector('.p-menu');if(m.open&&!m.contains(e.target))m.open=false;});
})();
