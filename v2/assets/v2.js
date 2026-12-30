(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 760px)').matches;

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Click-to-play video facades (zero autoplay in HTML; video loads only on click)
  const playButtons = document.querySelectorAll('.vplay[data-video]');
  playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.vfacade');
      if (!wrap) return;
      // Pause any other active video
      document.querySelectorAll('.vfacade video').forEach(v => {
        try { v.pause(); } catch (_) {}
      });
      const src = btn.getAttribute('data-video');
      const poster = btn.getAttribute('data-poster') || '';
      const title = btn.getAttribute('data-title') || 'Team video';
      const video = document.createElement('video');
      video.src = src;
      if (poster) video.poster = poster;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', title);
      wrap.innerHTML = '';
      wrap.appendChild(video);
      video.play().catch(() => {});
    });
  });

  // Video slider Prev/Next controls
  const rail = document.getElementById('video-rail');
  document.querySelectorAll('.slider-btn[data-dir]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!rail) return;
      const dir = Number(btn.getAttribute('data-dir')) || 1;
      rail.scrollBy({ left: dir * 310, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // Subtle scroll reveals (only activated once JS is running; JS-off shows full content)
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(el => io.observe(el));
  }

  // Scroll-driven image sequences (GSAP ScrollTrigger + Lenis)
  const scenes = document.querySelectorAll('.scene[data-seq]');
  if (reduce || !scenes.length || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.08, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  function setupScene(el) {
    const seq = el.dataset.seq;
    const base = el.dataset.seqBase || '../assets/seq/';
    const total = Number(mobile ? (el.dataset.nm || 36) : (el.dataset.n || 72));
    const folder = mobile ? 'm' : 'd';
    const cv = el.querySelector('canvas.cv');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const frames = new Array(total);
    let cur = 0;

    function fit() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = el.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      draw(cur);
    }

    function draw(idx) {
      const img = frames[idx] || frames.find(f => f && f.complete && f.naturalWidth);
      if (!img || !img.naturalWidth) return;
      const cw = cv.width, ch = cv.height;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw = cw, dh = ch, dx = 0, dy = 0;
      if (ir > cr) { dw = ch * ir; dx = (cw - dw) / 2; }
      else { dh = cw / ir; dy = (ch - dh) / 2; }
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    for (let i = 0; i < total; i++) {
      const im = new Image();
      const num = String(i + 1).padStart(3, '0');
      im.src = base + seq + '/' + folder + '/f' + num + '.jpg';
      if (i === 0) im.onload = () => draw(0);
      frames[i] = im;
    }

    fit();
    window.addEventListener('resize', fit, { passive: true });

    const obj = { f: 0 };
    const isLong = el.dataset.pin === 'long';
    gsap.to(obj, {
      f: total - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: isLong ? (mobile ? '+=110%' : '+=155%') : (mobile ? '+=80%' : '+=120%'),
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
      onUpdate: () => {
        const next = Math.round(obj.f);
        if (next !== cur) {
          cur = next;
          draw(cur);
        }
      },
    });
  }

  scenes.forEach(setupScene);
})();
