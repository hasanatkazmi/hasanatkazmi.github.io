// ─── Mobile nav toggle ────────────────────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A') navLinks.classList.remove('open');
});

// ─── Lightbox ─────────────────────────────────────────────────────
const lightbox   = document.getElementById('lightbox');
const lbImg      = lightbox.querySelector('.lightbox-img');
const lbClose    = lightbox.querySelector('.lightbox-close');
const lbPrev     = lightbox.querySelector('.lightbox-prev');
const lbNext     = lightbox.querySelector('.lightbox-next');

let photos = [];
let current = 0;

function openLightbox(index) {
  current = index;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].alt;
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function showPrev() {
  current = (current - 1 + photos.length) % photos.length;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].alt;
}

function showNext() {
  current = (current + 1) % photos.length;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].alt;
}

document.querySelectorAll('.photo').forEach((fig, i) => {
  const img = fig.querySelector('img');
  photos.push({ src: img.src, alt: img.alt });
  fig.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (lightbox.getAttribute('aria-hidden') === 'true') return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   showPrev();
  if (e.key === 'ArrowRight')  showNext();
});

// ─── Smooth nav highlight on scroll ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--fg)';
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => observer.observe(s));
