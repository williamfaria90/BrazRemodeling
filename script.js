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


// ===== Gallery =====
(() => {
  const data = window.GALLERY || [], cats = window.GALLERY_CATEGORIES || [];
  const F = document.getElementById('gFilters'), G = document.getElementById('gGrid');
  const E = document.getElementById('gEmpty'), ET = document.getElementById('gEmptyText');
  if (!F) return;
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (id) => (cats.find((c) => c.id === id) || {}).label || '';
  let current = 'all', list = [], shown = 9;
  const MW = document.getElementById('gMoreWrap');

  F.innerHTML = cats.map((c) => {
    const n = c.id === 'all' ? data.length : data.filter((d) => d.cat === c.id).length;
    return `<button class="gfilter${c.id === 'all' ? ' active' : ''}" role="tab" data-cat="${c.id}">${esc(c.label)}${n ? ` <span>${n}</span>` : ''}</button>`;
  }).join('');

  const render = () => {
    list = current === 'all' ? data : data.filter((d) => d.cat === current);
    G.innerHTML = list.slice(0, shown).map((d, i) => `
      <button class="gitem${d.wide ? ' gitem--wide' : ''}${d.video ? ' gitem--video' : ''}" data-i="${i}" style="animation-delay:${Math.min(i, 8) * 0.05}s" aria-label="Open ${esc(d.title || label(d.cat))}">
        ${d.video && !d.src
          ? `<video src="${esc(d.video)}#t=0.5" muted playsinline preload="metadata"></video>`
          : `<img src="${esc(d.src)}" alt="${esc(d.title || label(d.cat))}" loading="lazy" />`}
        ${d.before ? '<span class="gitem__ba">Before / After</span>' : d.video ? '<span class="gitem__ba">▶ Video</span>' : ''}
        ${d.video ? '<span class="gitem__play" aria-hidden="true"></span>' : ''}
        <span class="gitem__cap"><small>${esc(label(d.cat))}</small>${esc(d.title || '')}</span>
      </button>`).join('');
    E.hidden = list.length > 0;
    MW.hidden = list.length <= shown;
    if (!list.length) ET.textContent = current === 'all'
      ? "We're adding photos of our latest work. Want to see examples now? Call or text us."
      : `Photos of our ${label(current).toLowerCase()} projects are coming soon. Want to see examples now? Call or text us.`;
  };

  F.addEventListener('click', (e) => {
    const b = e.target.closest('.gfilter'); if (!b) return;
    F.querySelectorAll('.gfilter').forEach((x) => x.classList.toggle('active', x === b));
    current = b.dataset.cat; shown = 9; render();
  });

  // Lightbox
  const lb = document.getElementById('lb'), st = document.getElementById('lbStage'), cap = document.getElementById('lbCap');
  let idx = 0, sx = null;
  const show = () => {
    const d = list[idx]; if (!d) return;
    st.innerHTML = d.video
      ? `<video src="${esc(d.video)}" ${d.src ? `poster="${esc(d.src)}"` : ''} controls autoplay playsinline class="lb__video"></video>`
      : d.before
      ? `<div class="ba"><img src="${esc(d.src)}" alt="After" /><div class="ba__before"><img src="${esc(d.before)}" alt="Before" /></div>
         <span class="ba__line"></span><span class="ba__tag ba__tag--b">Before</span><span class="ba__tag ba__tag--a">After</span>
         <input type="range" min="0" max="100" value="50" aria-label="Compare before and after" /></div>`
      : `<img src="${esc(d.src)}" alt="${esc(d.title || label(d.cat))}" />`;
    cap.innerHTML = `<small>${esc(label(d.cat))}</small>${esc(d.title || '')}`;
    const r = st.querySelector('input');
    if (r) r.addEventListener('input', () => {
      st.querySelector('.ba__before').style.clipPath = `inset(0 ${100 - r.value}% 0 0)`;
      st.querySelector('.ba__line').style.left = r.value + '%';
    });
  };
  const open = (i) => { idx = i; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; };
  const close = () => { st.innerHTML = ''; lb.hidden = true; document.body.style.overflow = ''; };
  const step = (n) => { idx = (idx + n + list.length) % list.length; show(); };
  G.addEventListener('click', (e) => { const b = e.target.closest('.gitem'); if (b) open(+b.dataset.i); });
  document.getElementById('lbClose').onclick = close;
  document.getElementById('lbPrev').onclick = () => step(-1);
  document.getElementById('lbNext').onclick = () => step(1);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1);
  });
  lb.addEventListener('touchstart', (e) => { if (!e.target.closest('.ba')) sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  document.getElementById('gMore').addEventListener('click', () => { shown += 9; render(); });
  render();
})();


// ===== Hero slideshow =====
(() => {
  const slides = [...document.querySelectorAll('.hslide')], dots = document.getElementById('hDots');
  if (slides.length < 2) return;
  dots.innerHTML = slides.map((_, i) => `<span class="${i ? '' : 'on'}"></span>`).join('');
  const ds = [...dots.children];
  window.addEventListener('load', () => slides.forEach((sl) => { const im = sl.querySelector('img[data-src]'); if (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }));
  let i = 0;
  const go = (n) => { slides[i].classList.remove('active'); ds[i].classList.remove('on'); i = (n + slides.length) % slides.length; slides[i].classList.add('active'); ds[i].classList.add('on'); };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) setInterval(() => { if (!document.hidden) go(i + 1); }, 4800);
  slides.forEach((sl) => sl.addEventListener('click', () => {
    const b = document.querySelector(`.gfilter[data-cat="${sl.dataset.cat}"]`); if (b) b.click();
  }));
})();

document.getElementById('year').textContent = new Date().getFullYear();
