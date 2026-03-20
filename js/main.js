/* =====================================================
   I-Pro Solutions + AccellX — main.js
   =====================================================
   SITE_CONFIG — edit these to update contact details
   ===================================================== */
const SITE_CONFIG = {
  wa:       '919324090425',
  phone:    '+91 93240 90425',
  email:    'help@iprosolutions.co.in',
  address:  '102, Ahmed Manor, Mazgaon, Mumbai – 400010',
  formId:   'YOUR_FORM_ID',
};

/* ── WhatsApp links ─────────────────────────────── */
function initWA() {
  document.querySelectorAll('[data-wa]').forEach(el => {
    const msg = el.dataset.wa || 'Hello! I need help with IP services.';
    const url = `https://wa.me/${SITE_CONFIG.wa}?text=${encodeURIComponent(msg)}`;
    if (el.tagName === 'A') { el.href = url; el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    else { el.addEventListener('click', () => window.open(url, '_blank', 'noopener')); }
  });
}

/* ── Topbar ─────────────────────────────────────── */
function initTopbar() {
  const bar = document.getElementById('topbar');
  const x   = document.getElementById('topbar-x');
  if (!bar) return;
  if (!sessionStorage.getItem('tb_x')) bar.style.display = 'block';
  if (x) x.addEventListener('click', () => { bar.style.display = 'none'; sessionStorage.setItem('tb_x','1'); });
}

/* ── Nav ────────────────────────────────────────── */
function initNav() {
  const nav  = document.getElementById('main-nav');
  const ham  = document.getElementById('nav-ham');
  const list = document.getElementById('nav-links');
  if (!nav) return;

  // scroll effect + light mode for light-bg pages
  const lightPage = document.body.dataset.navLight === 'true';
  if (lightPage) nav.classList.add('light');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 50);
  }, { passive: true });

  if (ham && list) {
    ham.addEventListener('click', () => {
      list.classList.toggle('open');
      ham.setAttribute('aria-expanded', String(list.classList.contains('open')));
    });
    list.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => list.classList.remove('open')));
  }

  // active link
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(l => {
    const href = (l.getAttribute('href') || '').split('/').pop();
    l.classList.toggle('active', href === cur);
  });
}

/* ── Modal ─────────────────────────────────────── */
function initModal() {
  const ov = document.getElementById('lead-modal');
  const x  = document.getElementById('modal-x');
  if (!ov) return;
  document.querySelectorAll('[data-modal]').forEach(b => b.addEventListener('click', () => ov.classList.add('open')));
  if (x) x.addEventListener('click', () => ov.classList.remove('open'));
  ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('open'); });
  if (!sessionStorage.getItem('exit_s')) {
    document.addEventListener('mouseleave', e => {
      if (e.clientY < 0) { ov.classList.add('open'); sessionStorage.setItem('exit_s','1'); }
    });
  }
}

/* ── FAQ ────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });
}

/* ── Scroll reveal ──────────────────────────────── */
function initReveal() {
  const cls = ['.reveal', '.reveal-left', '.reveal-right'];
  const all = document.querySelectorAll(cls.join(','));
  if (!all.length) return;
  if (!('IntersectionObserver' in window)) { all.forEach(el => el.classList.add('visible')); return; }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  all.forEach(el => obs.observe(el));
}

/* ── Animated counters ──────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '+';
      const dur    = 1600;
      const start  = performance.now();
      function step(now) {
        const p   = Math.min((now - start) / dur, 1);
        const ease= 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target) + (p < 1 ? '' : suffix);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach(el => obs.observe(el));
}

/* ── Forms (Formspree) ──────────────────────────── */
function initForms() {
  document.querySelectorAll('.ipro-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn  = form.querySelector('[type=submit]');
      const ok   = form.querySelector('.form-ok');
      const orig = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…';
      const action = form.action.includes('YOUR_FORM_ID')
        ? `https://formspree.io/f/${SITE_CONFIG.formId}` : form.action;
      try {
        const res = await fetch(action, { method:'POST', body: new FormData(form), headers:{ Accept:'application/json' } });
        if (res.ok) {
          if (ok) ok.style.display = 'block';
          form.reset(); btn.textContent = 'Sent ✓';
          setTimeout(() => { btn.disabled = false; btn.textContent = orig; document.getElementById('lead-modal')?.classList.remove('open'); }, 3500);
        } else throw new Error();
      } catch { btn.disabled = false; btn.textContent = 'Try again'; }
    });
  });
}

/* ── Smooth tab anchors (#consulting etc) ────────── */
function initAnchorTabs() {
  const hash = location.hash;
  if (hash) {
    const el = document.querySelector(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior:'smooth', block:'start' }), 300);
  }
}

/* ── Boot ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initWA();
  initTopbar();
  initNav();
  initModal();
  initFAQ();
  initReveal();
  initCounters();
  initForms();
  initAnchorTabs();
});

/*
 * ═══════════════════════════════════════════════════
 * HOW TO ADD A NEW PAGE
 * 1. Copy pages/about.html → pages/your-page.html
 * 2. In EVERY page add to nav-links:
 *      <li><a href="your-page.html" class="nav-link">Label</a></li>
 *    (or "../pages/your-page.html" from root index.html)
 * 3. Add footer link under appropriate column
 * 4. Add svc-card on index.html if it's a new service
 *
 * TO ADD ACCELLX SUB-SERVICE:
 * 1. Add section with id="your-service" in accellx.html
 * 2. Link to it as pages/accellx.html#your-service
 * ═══════════════════════════════════════════════════
 */
