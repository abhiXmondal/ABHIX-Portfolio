(() => {
  const ensureStyle = href => { if (!document.querySelector(`link[href="${href}"]`)) { const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.append(link); } };
  ensureStyle('brand.css'); ensureStyle('cursor.css'); ensureStyle('interaction-motion.css');
  const brandMarkup = '<a href="index.html" class="abhix-brand" aria-label="ABHIX — AI, Software, Innovation"><img src="assets/abhix-logo.png" alt="ABHIX logo"><span><b>ABHIX</b><small>AI • SOFTWARE • INNOVATION</small></span></a>';
  const subnav = document.querySelector('.subnav');
  if (subnav && !subnav.querySelector('.abhix-brand')) {
    const legacyTitle = subnav.querySelector('strong');
    if (legacyTitle) legacyTitle.outerHTML = brandMarkup;
  }
  if (subnav && !document.querySelector('script[src="cursor.js"]')) { const cursorScript = document.createElement('script'); cursorScript.src = 'cursor.js'; document.body.append(cursorScript); }
  const veil = document.createElement('div'); veil.className = 'page-transition is-entering'; document.body.appendChild(veil);
  setTimeout(() => veil.remove(), 850);
  document.querySelectorAll('a[href$=".html"]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || link.target === '_blank') return;
    event.preventDefault(); veil.className = 'page-transition is-leaving'; document.body.appendChild(veil);
    setTimeout(() => { window.location.href = link.href; }, 420);
  }));
  const portrait = document.querySelector('[data-live-portrait]');
  const stage = document.querySelector('.photo-stage');
  const update = () => {
    if (!portrait || !stage) return;
    const rect = stage.getBoundingClientRect(); const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    portrait.style.setProperty('--portrait-shift', `${(progress - .5) * -75}px`);
    portrait.style.setProperty('--portrait-scale', `${1.03 + progress * .12}`);
  };
  addEventListener('scroll', update, {passive:true}); update();
  const motionTargets = document.querySelectorAll('.page-section,.silver-hero,.metal-band,.lab-unit,.project-spec>div,.glass-card,.photo-stage,.case-copy,.skill-group,.ambassador-card,.edu-card,.project-card');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-in-view'); motionObserver.unobserve(entry.target); } }), { threshold:.12, rootMargin:'0px 0px -6% 0px' });
    motionTargets.forEach(element => { if (!element.classList.contains('reveal')) { element.classList.add('scroll-enter'); motionObserver.observe(element); } });
  }
})();
