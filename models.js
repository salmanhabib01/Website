'use strict';
(()=>{
  const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const slider=(id,label,min,max,value,step=1)=>`<label><span>${label}</span><output></output><input aria-label="${label}" name="${id}" type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
  function mount(node,change=()=>{},initial={}){
    if(!node)return;
    const charity=node.dataset.example==='fees';
    const fields=charity?
      slider('gifts','Donations',0,100,45)+slider('charges','Program fees',0,100,35)+slider('grants','Grants',0,100,20):
      slider('base','Change in taxable value',-20,40,10)+slider('rate','Tax per $100 of value',.25,.75,.47,.01);
    node.classList.add('model');
    node.innerHTML=`<div class="model-head"><small>Illustrative example</small><button type="button">Reset</button></div>
      <h4>${charity?'Where does each $100 come from?':'Can the levy rise when the tax rate falls?'}</h4>
      ${charity?'<div class="split-funds" aria-hidden="true"><i></i><i></i><i></i></div>':'<p>Start with $1 billion in taxable property and a rate of $0.50 per $100. The city levies $5 million.</p>'}
      <div class="model-sliders">${fields}</div>
      <div class="model-result" aria-live="polite"></div>
      <p class="model-note">${charity?'Move any slider to redistribute the other two shares. Total revenue stays at $100.':'This calculation holds all other terms fixed. A levy is the amount billed across the city.'}</p>`;
    const inputs=[...node.querySelectorAll('input')];
    function draw(){
      const [a,b,c]=inputs.map(n=>+n.value);
      const message=node.querySelector('.model-result');
      inputs.forEach((x,i)=>{
        const v=charity?money(+x.value):i?'$'+Number(x.value).toFixed(2):(+x.value>0?'+':'')+x.value+'%';
        x.previousElementSibling.textContent=v;x.setAttribute('aria-valuetext',v);
        x.style.setProperty('--fill',(x.value-x.min)/(x.max-x.min)*100+'%');
      });
      if(charity){
        node.querySelectorAll('i').forEach((el,i)=>el.style.width=inputs[i].value+'%');
        message.innerHTML=`If donations fall by 20%, the charity keeps <strong>$${(100-a*.2).toFixed(2)}</strong> of each $100, assuming fees and grants stay the same.`;
      }else{
        const levy=Math.round(1000000000*(1+a/100)*b/100),diff=levy-5000000;
        message.innerHTML=`The new levy is <strong>${money(levy)}</strong>, ${diff===0?'the same as before':money(Math.abs(diff))+(diff>0?' more':' less')+' than before'}. ${b<.5&&diff>0?'Growth in taxable value more than offsets the rate cut.':''}`;
      }
    }
    function publish(){
      draw();change(Object.fromEntries(inputs.map(x=>[x.name,+x.value])));
    }
    inputs.forEach((x,i)=>x.oninput=()=>{
      if(charity){
        const y=inputs[(i+1)%3],z=inputs[(i+2)%3],remainder=100-x.value;
        const total=+y.value + +z.value;
        y.value=Math.round(remainder*(total?y.value/total:.5));z.value=remainder-y.value;
      }
      publish();
    });
    function restore(state){
      const values=inputs.map(x=>Number(state[x.name]??x.defaultValue));
      const valid=inputs.every((x,i)=>Number.isFinite(values[i])&&values[i]>=+x.min&&values[i]<=+x.max&&Math.abs(values[i]/x.step-Math.round(values[i]/x.step))<.0001);
      inputs.forEach((x,i)=>x.value=valid&&(!charity||values.reduce((a,b)=>a+b,0)===100)?values[i]:x.defaultValue);
      draw();
    }
    node.querySelector('button').onclick=()=>{restore({});publish()};
    restore(initial);
    return {restore};
  }
  window.FolioModel=mount;
  document.querySelectorAll('[data-example]').forEach(node=>mount(node));
})();
