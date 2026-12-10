// Header on scroll
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('menuToggle');
toggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('#nav a').forEach(a =>
  a.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.08}s`;
  io.observe(el);
});

// Quote form -> SMS
document.getElementById('quoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg =
    `Hi Braz Remodeling! I'd like a quote.\n` +
    `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\n` +
    `Service: ${f.get('service')}\nCity: ${f.get('city') || '-'}\n` +
    `Details: ${f.get('message') || '-'}`;
  const sep = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? '&' : '?';
  window.location.href = `sms:+12679049949${sep}body=${encodeURIComponent(msg)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
