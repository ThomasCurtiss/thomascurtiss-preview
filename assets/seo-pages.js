(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.primary');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if(reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* reading progress */
  const bar = document.querySelector('.read-progress i');
  if(bar){
    gsap.to(bar, {scaleX:1, ease:'none', scrollTrigger:{trigger:document.body, start:'top top', end:'bottom bottom', scrub:0.3}});
  }

  /* hero headline reveal + scroll parallax */
  const hero = document.querySelector('.seo-hero');
  if(hero){
    const words = hero.querySelectorAll('.word');
    const rest = hero.querySelectorAll('.eyebrow, .lead, .cta-row');
    gsap.set(words, {yPercent:110, opacity:0});
    gsap.set(rest, {y:20, opacity:0});
    const tl = gsap.timeline({delay:0.1});
    tl.to(words, {yPercent:0, opacity:1, duration:0.9, ease:'power3.out', stagger:0.08});
    tl.to(rest, {y:0, opacity:1, duration:0.65, ease:'power2.out', stagger:0.1}, '-=0.45');
    const copy = hero.querySelector('.copy');
    const glow = hero.querySelector('.sun-glow');
    const flare = hero.querySelector('.flare');
    ScrollTrigger.create({
      trigger: hero, start:'top top', end:'bottom top', scrub:0.6,
      onUpdate: self => {
        const p = self.progress;
        if(copy) copy.style.transform = 'translate3d(0,' + (-p*70) + 'px,0)';
        if(glow) glow.style.transform = 'translate3d(' + (-p*40) + 'px,' + (p*30) + 'px,0) scale(' + (1+p*0.2) + ')';
        if(flare) flare.style.transform = 'translate3d(' + (p*60) + 'px,' + (-p*20) + 'px,0) rotate(' + (p*10) + 'deg)';
      }
    });
  }

  /* question hero */
  const qh = document.querySelector('.q-hero');
  if(qh){
    const w = qh.querySelectorAll('h1 .word');
    gsap.set(w, {y:26, opacity:0});
    gsap.to(w, {y:0, opacity:1, duration:0.7, ease:'power3.out', stagger:0.05, delay:0.1});
    gsap.from(qh.querySelectorAll('.eyebrow, .answer, .byline'), {y:16, opacity:0, duration:0.6, stagger:0.1, delay:0.35, ease:'power2.out'});
    const g = qh.querySelector('.sun-glow');
    if(g) ScrollTrigger.create({trigger:qh, start:'top top', end:'bottom top', scrub:0.6,
      onUpdate:self => { g.style.transform = 'translate3d(' + (-self.progress*30) + 'px,' + (self.progress*24) + 'px,0)'; }});
  }

  /* palette sweeps and gold rules */
  gsap.utils.toArray('.palette-sweep').forEach(b => {
    const sw = b.querySelectorAll('.sw');
    gsap.set(sw, {scaleX:0});
    gsap.to(sw, {scaleX:1, duration:0.8, ease:'power2.out', stagger:0.1, scrollTrigger:{trigger:b, start:'top 96%'}});
  });
  gsap.utils.toArray('.gold-rule').forEach(r => {
    gsap.to(r, {scaleX:1, duration:0.9, ease:'power2.out', delay:0.4, scrollTrigger:{trigger:r, start:'top 96%'}});
  });

  /* section reveals */
  gsap.utils.toArray('.reveal-sec .wrap > *, .article > *').forEach(el => {
    gsap.from(el, {y:20, opacity:0, duration:0.6, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 92%'}});
  });

  /* fact cards and count-up for large numbers */
  const facts = gsap.utils.toArray('.fact');
  if(facts.length){
    gsap.from(facts, {y:30, opacity:0, duration:0.6, ease:'power3.out', stagger:0.1, scrollTrigger:{trigger:'.fact-grid', start:'top 88%'}});
    facts.forEach(f => {
      const v = f.querySelector('.fv[data-count]');
      if(!v) return;
      const end = +v.dataset.count, label = v.textContent;
      if(end < 5000) return;
      const o = {n:0};
      ScrollTrigger.create({trigger:f, start:'top 90%', once:true, onEnter:() => {
        gsap.to(o, {n:end, duration:1.2, ease:'power2.out',
          onUpdate:() => { v.textContent = Math.round(o.n).toLocaleString('en-US'); },
          onComplete:() => { v.textContent = label; }});
      }});
    });
  }

  /* route map: line draws as you scroll, nodes pop */
  const route = document.querySelector('.route');
  if(route){
    const draw = route.querySelector('.draw');
    const nodes = route.querySelectorAll('.node');
    gsap.set(nodes, {opacity:0, y:8});
    gsap.to(draw, {strokeDashoffset:0, ease:'none', scrollTrigger:{trigger:route, start:'top 85%', end:'bottom 45%', scrub:0.6}});
    gsap.to(nodes, {opacity:1, y:0, duration:0.5, stagger:0.25, ease:'back.out(1.6)', scrollTrigger:{trigger:route, start:'top 80%'}});
  }

  /* related cards */
  const rels = gsap.utils.toArray('.rel');
  if(rels.length) gsap.from(rels, {y:26, opacity:0, duration:0.55, ease:'power3.out', stagger:0.07, scrollTrigger:{trigger:'.rel-grid', start:'top 90%'}});

  /* cta band */
  const cta = document.querySelector('.cta-band .wrap');
  if(cta) gsap.from(cta.children, {y:20, opacity:0, duration:0.6, stagger:0.1, ease:'power3.out', scrollTrigger:{trigger:cta, start:'top 85%'}});
})();
