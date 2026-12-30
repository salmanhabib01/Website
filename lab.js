'use strict';
(() => {
  const form = document.getElementById('lab-signup');
  const email = document.getElementById('lab-email');
  const consent = document.getElementById('lab-consent');
  const status = document.getElementById('lab-receipt');
  const button = form.querySelector('button');
  const clear = () => { status.textContent = ''; email.setCustomValidity(''); };
  form.addEventListener('input', clear);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity() || !consent.checked) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) || /\.invalid$/i.test(email.value.trim())) {
      email.setCustomValidity('Enter a valid email address, including the domain.');
      email.reportValidity();
      return;
    }
    const payload = {page:'Civic Intelligence Lab',list:'lab',email:email.value.trim(),consent:true};
    email.readOnly = button.disabled = consent.disabled = true;
    form.setAttribute('aria-busy','true');
    status.textContent = 'Saving your subscription…';
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), 15000);
    try {
      const response = await fetch('/api/subscribe', {
        method:'POST', credentials:'same-origin', cache:'no-store', signal:controller.signal,
        headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
      });
      if (!response.ok || (await response.json()).accepted !== true) throw new Error('No receipt');
      form.reset();
      status.textContent = 'You’re subscribed to Civic Intelligence Lab updates.';
    } catch {
      status.textContent = 'We couldn’t confirm your subscription. Please try again or email salman.habib@utdallas.edu.';
    } finally {
      clearTimeout(timer);
      form.removeAttribute('aria-busy');
      email.readOnly = button.disabled = consent.disabled = false;
    }
  });
  button.disabled = false;
})();
