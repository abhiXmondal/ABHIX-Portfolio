(() => {
  const finePointer = matchMedia('(pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  document.documentElement.classList.add('has-premium-cursor');
  const make = (className) => { const node = document.createElement('span'); node.className = className; document.body.append(node); return node; };
  const dot = make('cursor-dot'); const ring = make('cursor-ring'); const label = make('cursor-label');
  const trails = Array.from({ length: 3 }, () => make('cursor-trail'));
  let targetX = innerWidth / 2, targetY = innerHeight / 2, ringX = targetX, ringY = targetY, visible = false, frame;
  const trailPoints = trails.map(() => ({ x: targetX, y: targetY }));
  const position = (node, x, y) => {
    if (node === label) node.style.transform = `translate3d(${x}px,${y}px,0) translate3d(-50%,-50%,0)`;
    else { const offset = node === dot ? 3.5 : node.classList.contains('cursor-trail') ? 2.5 : 0; node.style.transform = `translate3d(${x - offset}px,${y - offset}px,0)`; }
  };
  const render = () => {
    ringX += (targetX - ringX) * .17; ringY += (targetY - ringY) * .17;
    position(dot, targetX, targetY); position(ring, ringX, ringY); position(label, ringX, ringY);
    trailPoints.forEach((point, index) => { const speed = .12 - index * .025; point.x += (targetX - point.x) * speed; point.y += (targetY - point.y) * speed; position(trails[index], point.x, point.y); });
    frame = requestAnimationFrame(render);
  };
  const interactiveSelector = 'a,button,input,select,textarea,[role="button"],[data-cursor-label],.project-card,.project-image,img';
  const setState = (target) => {
    const interactive = target?.closest(interactiveSelector); const project = target?.closest('[data-cursor-label],.project-card');
    ring.classList.toggle('is-hovering', Boolean(interactive)); ring.classList.toggle('is-project', Boolean(project));
    const text = project?.dataset.cursorLabel || (project ? 'EXPLORE' : ''); label.textContent = text; label.classList.toggle('is-visible', Boolean(text));
    if (interactive?.matches('a,button,.nav-cta,[data-magnetic]')) interactive.classList.add('is-magnetic-target');
  };
  addEventListener('pointermove', event => { targetX = event.clientX; targetY = event.clientY; if (!visible) { visible = true; [dot,ring,label,...trails].forEach(el => el.style.opacity = '1'); trails.forEach(el => el.classList.add('is-active')); } setState(event.target); }, { passive:true });
  addEventListener('pointerleave', () => { [dot,ring,label,...trails].forEach(el => el.style.opacity = '0'); });
  addEventListener('pointerover', event => setState(event.target), { passive:true });
  document.querySelectorAll('[data-magnetic],.nav-cta').forEach(el => {
    el.addEventListener('pointermove', event => { const box = el.getBoundingClientRect(); const x = (event.clientX - box.left - box.width / 2) * .12; const y = (event.clientY - box.top - box.height / 2) * .12; el.style.transform = `translate3d(${x}px,${y}px,0)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  addEventListener('pagehide', () => cancelAnimationFrame(frame), { once:true });
  render();
})();
