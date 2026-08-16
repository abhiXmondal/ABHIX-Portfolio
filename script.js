const progress = document.querySelector('.scroll-progress');
const glow = document.querySelector('.cursor-glow');
const reveals = document.querySelectorAll('.reveal');
const hero = document.querySelector('.hero');
const photoCinema = document.querySelector('.photo-cinema');
const transitionSections = document.querySelectorAll('.about, .skills, .projects, .ambassador, .education');

function clamp(value, min = 0, max = 1) { return Math.min(Math.max(value, min), max); }

function updateScrollMotion() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / max) * 100}%`;
  const heroProgress = clamp(window.scrollY / (window.innerHeight * .78));
  hero.style.setProperty('--hero-scroll', heroProgress.toFixed(3));
  if (photoCinema) {
    photoCinema.style.setProperty('--photo-y', `${heroProgress * -22}px`);
    photoCinema.style.setProperty('--photo-scale', `${heroProgress * .08}`);
    photoCinema.style.setProperty('--slice-a', `${heroProgress * 27}px`);
    photoCinema.style.setProperty('--slice-opacity', clamp(heroProgress * 1.6).toFixed(2));
    photoCinema.style.setProperty('--scan-top', `${10 + heroProgress * 76}%`);
    photoCinema.style.setProperty('--code-opacity', `${.3 + heroProgress * .7}`);
  }
  transitionSections.forEach(section => {
    const bounds = section.getBoundingClientRect();
    const entry = clamp((window.innerHeight - bounds.top) / Math.min(bounds.height * .45, window.innerHeight * .85));
    section.style.setProperty('--entry', entry.toFixed(3));
  });
}

window.addEventListener('scroll', updateScrollMotion, { passive: true });
updateScrollMotion();

window.addEventListener('pointermove', (event) => {
  if (window.innerWidth > 800) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
reveals.forEach(item => observer.observe(item));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
