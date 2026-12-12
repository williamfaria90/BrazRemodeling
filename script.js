// Header on scroll
const header = document.querySelector('.header');
const fab = document.querySelector('.fab');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
  if (fab) fab.classList.toggle('show', window.scrollY > window.innerHeight * 0.9);
};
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

// Quote form -> WhatsApp or SMS
(() => {
  const form = document.getElementById('quoteForm'); let via = 'whatsapp';
  form.querySelectorAll('[data-send]').forEach((b) => b.addEventListener('click', () => { via = b.dataset.send; }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const msg =
      `Hi Braz Remodeling! I'd like a quote.\n` +
      `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\n` +
      `Service: ${f.get('service')}\nCity: ${f.get('city') || '-'}\n` +
      `Details: ${f.get('message') || '-'}`;
    if (via === 'sms') {
      const sep = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? '&' : '?';
      window.location.href = `sms:+12679049949${sep}body=${encodeURIComponent(msg)}`;
    } else {
      window.open(`https://wa.me/12679049949?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    }
  });
})();


// ===== Gallery =====
(() => {
  const data = window.GALLERY || [], cats = window.GALLERY_CATEGORIES || [];
  const F = document.getElementById('gFilters'), G = document.getElementById('gGrid');
  const E = document.getElementById('gEmpty'), ET = document.getElementById('gEmptyText');
  if (!F) return;
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (id) => (cats.find((c) => c.id === id) || {}).label || '';
  const projects = window.GALLERY_PROJECTS || [];
  let current = 'all', list = [], shown = 3;
  const MW = document.getElementById('gMoreWrap');
  const projOf = (d) => projects.find((p) => p.id === d.project) || { id: '_' + (d.project || 'other'), cat: d.cat, title: label(d.cat), desc: '' };
  const countProj = (cat) => projects.filter((p) => cat === 'all' || p.cat === cat).filter((p) => data.some((d) => d.project === p.id)).length;

  F.innerHTML = cats.filter((c) => c.id === 'all' || countProj(c.id) > 0).map((c) => {
    const n = countProj(c.id);
    return `<button class="gfilter${c.id === 'all' ? ' active' : ''}" role="tab" data-cat="${c.id}">${esc(c.label)}${n ? ` <span>${n}</span>` : ''}</button>`;
  }).join('');

  const baMarkup = (d, cls = '') => `<div class="ba ${cls}"><img src="${esc(d.src)}" alt="After" loading="lazy" /><div class="ba__before"><img src="${esc(d.before)}" alt="Before" loading="lazy" /></div>
         <span class="ba__line"></span><span class="ba__tag ba__tag--b">Before</span><span class="ba__tag ba__tag--a">After</span>
         <input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after" /></div>`;
  const tile = (d, i) => d.before ? `
      <div class="gitem gitem--ba" data-i="${i}">
        ${baMarkup(d, 'ba--tile')}
        <span class="gitem__hint" aria-hidden="true">⇆ Drag to compare</span>
        <button class="gitem__zoom" data-open="${i}" aria-label="Open full screen">⤢</button>
        <span class="gitem__cap">${esc(d.title || '')}</span>
      </div>` : `
      <button class="gitem${d.wide ? ' gitem--wide' : ''}${d.video ? ' gitem--video' : ''}" data-i="${i}" aria-label="Open ${esc(d.title || label(d.cat))}">
        ${d.video && !d.src
          ? `<video src="${esc(d.video)}#t=0.5" muted playsinline preload="metadata"></video>`
          : `<img src="${esc(d.src)}" alt="${esc(d.title || label(d.cat))}" loading="lazy" />`}
        ${d.video ? '<span class="gitem__ba">▶ Video</span><span class="gitem__play" aria-hidden="true"></span>' : ''}
        <span class="gitem__cap">${esc(d.title || '')}</span>
      </button>`;
  const bindBA = (root) => root.querySelectorAll('.ba input').forEach((r) => {
    const box = r.closest('.ba'), hint = box.parentElement.querySelector('.gitem__hint');
    r.addEventListener('input', () => {
      box.querySelector('.ba__before').style.clipPath = `inset(0 ${100 - r.value}% 0 0)`;
      box.querySelector('.ba__line').style.left = r.value + '%';
      if (hint) hint.style.opacity = 0;
    });
  });

  const render = () => {
    const items = current === 'all' ? data : data.filter((d) => d.cat === current);
    const groups = [];
    items.forEach((d) => { const p = projOf(d); let g = groups.find((x) => x.p.id === p.id); if (!g) groups.push(g = { p, items: [] }); g.items.push(d); });
    const rank = (g) => { const i = projects.findIndex((p) => p.id === g.p.id); return i < 0 ? 999 : i; };
    groups.sort((x, y) => rank(x) - rank(y));
    const vis = groups.slice(0, shown);
    list = vis.flatMap((g) => g.items);
    let k = 0;
    G.innerHTML = vis.map((g) => {
      const nv = g.items.filter((d) => d.video).length, np = g.items.length - nv;
      const meta = [np ? `${np} photo${np > 1 ? 's' : ''}` : '', nv ? `${nv} video${nv > 1 ? 's' : ''}` : ''].filter(Boolean).join(' · ');
      return `<article class="gproj">
        <header class="gproj__head">
          <div>
            <span class="gproj__cat">${esc(label(g.p.cat))}</span>
            <h3>${esc(g.p.title)}</h3>
            ${g.p.desc ? `<p>${esc(g.p.desc)}</p>` : ''}
          </div>
          <span class="gproj__meta">${meta}</span>
        </header>
        <div class="gproj__grid">${g.items.map((d) => tile(d, k++)).join('')}</div>
      </article>`;
    }).join('');
    bindBA(G);
    E.hidden = items.length > 0;
    MW.hidden = groups.length <= shown;
    if (!items.length) ET.textContent = current === 'all'
      ? "We're adding photos of our latest work. Want to see examples now? Call or text us."
      : `Photos of our ${label(current).toLowerCase()} projects are coming soon. Want to see examples now? Call or text us.`;
  };

  F.addEventListener('click', (e) => {
    const b = e.target.closest('.gfilter'); if (!b) return;
    F.querySelectorAll('.gfilter').forEach((x) => x.classList.toggle('active', x === b));
    current = b.dataset.cat; shown = 3; render();
  });

  // Lightbox
  const lb = document.getElementById('lb'), st = document.getElementById('lbStage'), cap = document.getElementById('lbCap');
  let idx = 0, sx = null;
  const show = () => {
    const d = list[idx]; if (!d) return;
    st.innerHTML = d.video
      ? `<video src="${esc(d.video)}" ${d.src ? `poster="${esc(d.src)}"` : ''} controls autoplay playsinline class="lb__video"></video>`
      : d.before ? baMarkup(d) : `<img src="${esc(d.src)}" alt="${esc(d.title || label(d.cat))}" />`;
    cap.innerHTML = `<small>${esc(label(d.cat))}</small>${esc(d.title || '')}`;
    bindBA(st);
  };
  const open = (i) => { idx = i; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; };
  const close = () => { st.innerHTML = ''; lb.hidden = true; document.body.style.overflow = ''; };
  const step = (n) => { idx = (idx + n + list.length) % list.length; show(); };
  G.addEventListener('click', (e) => {
    const z = e.target.closest('[data-open]'); if (z) { open(+z.dataset.open); return; }
    const b = e.target.closest('button.gitem'); if (b) open(+b.dataset.i);
  });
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

  document.getElementById('gMore').addEventListener('click', () => { shown += 3; render(); });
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


// ===== Reel: autoplay when visible =====
(() => {
  const v = document.getElementById('reelVideo'); if (!v) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const exitFs = () => { if (!document.fullscreenElement) v.muted = true; };
  document.addEventListener('fullscreenchange', exitFs); v.addEventListener('webkitendfullscreen', () => { v.muted = true; });
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !reduce) { v.play().catch(() => {}); } else { v.pause(); }
  }), { threshold: 0.35 }).observe(v);
  document.getElementById('reelSound').addEventListener('click', () => {
    v.muted = false; v.currentTime = 0;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    v.play().catch(() => {});
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
