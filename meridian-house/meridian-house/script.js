// ============ Mobile nav ============
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
if (burger) {
  burger.addEventListener('click', () => {
    navMobile.classList.toggle('open');
    burger.classList.toggle('open');
  });
  navMobile.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navMobile.classList.remove('open'));
  });
}

// ============ Region toggle (simple demo cycle) ============
const regions = ['Ships to India', 'Ships to UAE', 'Ships to Singapore', 'Ships to USA', 'Ships to UK'];
let regionIndex = 0;
const regionToggle = document.getElementById('regionToggle');
const regionLabel = document.getElementById('regionLabel');
if (regionToggle) {
  regionToggle.addEventListener('click', () => {
    regionIndex = (regionIndex + 1) % regions.length;
    regionLabel.textContent = regions[regionIndex];
  });
}

// ============ Atelier meridian map ============
const atelierPoints = document.querySelectorAll('.atelier-point');
const meridianCard = document.getElementById('meridianCard');
const cityEl = meridianCard ? meridianCard.querySelector('.meridian-card__city') : null;
const noteEl = meridianCard ? meridianCard.querySelector('.meridian-card__note') : null;

atelierPoints.forEach(point => {
  point.addEventListener('click', () => setActiveAtelier(point));
  point.addEventListener('mouseenter', () => setActiveAtelier(point));
});

function setActiveAtelier(point) {
  atelierPoints.forEach(p => p.classList.remove('active'));
  point.classList.add('active');
  const city = point.getAttribute('data-city');
  const note = point.getAttribute('data-note');
  if (meridianCard) {
    meridianCard.style.opacity = '0';
    setTimeout(() => {
      cityEl.textContent = city;
      noteEl.textContent = note;
      meridianCard.style.opacity = '1';
    }, 150);
  }
}

// ============ CTA form (demo submit) ============
const ctaForm = document.getElementById('ctaForm');
const ctaNote = document.getElementById('ctaNote');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = ctaForm.querySelector('input').value;
    ctaNote.textContent = `Thank you — we'll reach out to ${email} within two business days.`;
    ctaForm.querySelector('input').value = '';
  });
}

// ============ Scroll reveal ============
const revealTargets = document.querySelectorAll('.piece, .craft__row, .section-head, .statement p');
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ============ Nav background on scroll ============
const nav = document.getElementById('nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (nav) {
    nav.style.boxShadow = y > 10 ? '0 1px 0 rgba(30,35,32,0.08)' : 'none';
  }
  lastScroll = y;
});
