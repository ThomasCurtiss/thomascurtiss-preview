/* Lead form and CTA helpers. No dependencies. Demo mode: nothing is sent anywhere.
   To go live later, set data-handler="live" and point the form action at the approved free form handler
   (see PUBLISH-PATH.md). The handler should redirect to /thank-you/ on success. */
(function(){
  const forms = document.querySelectorAll('form.lead-form');
  forms.forEach(form => {
    const intent = form.querySelector('[name=intent]');
    const addrWrap = form.querySelector('.fld-addr');
    const err = form.querySelector('.form-error');
    const card = form.closest('.lead-card');
    const ok = card && card.querySelector('.form-ok');

    function syncAddr(){
      if(!intent || !addrWrap) return;
      addrWrap.hidden = !(intent.value === 'selling' || intent.value === 'both');
    }
    if(intent) intent.addEventListener('change', syncAddr);

    /* CTAs with data-intent preselect the form (for example Get my home value) */
    document.querySelectorAll('[data-intent]').forEach(a => {
      a.addEventListener('click', () => {
        if(intent && !a.closest('form')){ intent.value = a.getAttribute('data-intent'); syncAddr(); }
      });
    });

    form.addEventListener('submit', e => {
      const live = form.getAttribute('data-handler') === 'live';
      if(form.botcheck && form.botcheck.value){ e.preventDefault(); return; }
      const need = ['name','phone','email','intent','timeline'];
      const missing = need.filter(n => !form.elements[n] || !String(form.elements[n].value).trim());
      const emailOk = !form.elements.email.value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.elements.email.value);
      const digits = (form.elements.phone.value || '').replace(/\D/g,'');
      if(missing.length || !emailOk || (digits && digits.length < 10)){
        e.preventDefault();
        const first = missing.length ? form.elements[missing[0]] : (!emailOk ? form.elements.email : form.elements.phone);
        if(err){
          err.hidden = false;
          err.textContent = missing.length ? 'Please fill in every field so we can reach you.' :
            (!emailOk ? 'That email address looks incomplete.' : 'Please enter a phone number with area code.');
        }
        if(first && first.focus) first.focus();
        return;
      }
      if(err) err.hidden = true;
      if(live) return;           /* live handler takes over the submit */
      e.preventDefault();        /* demo: show the thank-you state only */
      const who = card.querySelector('.who');
      const first = String(form.elements.name.value).trim().split(/\s+/)[0];
      if(who) who.textContent = first ? ', ' + first : '';
      form.hidden = true;
      card.querySelectorAll('.demo-note, .lead-sub').forEach(n => n.hidden = true);
      if(ok){ ok.hidden = false; ok.setAttribute('tabindex','-1'); ok.focus({preventScroll:true}); }
      if(window.gtag){ try{ gtag('event','generate_lead',{form:'lead',demo:true}); }catch(_){} }
    });
  });
})();
