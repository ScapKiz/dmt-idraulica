(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: solid on scroll, hide on scroll down ---------- */
  const header = document.querySelector('[data-header]');
  let lastY = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const menuOpen = header.classList.contains('menu-open');
    const goingDown = y > lastY && y > window.innerHeight * 0.6;
    header.classList.toggle('is-hidden', goingDown && !menuOpen && !header.contains(document.activeElement));
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateHeader); ticking = true; }
  }, { passive: true });
  updateHeader();

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const toggleLabel = toggle.querySelector('.sr-only');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'Chiudi il menu' : 'Apri il menu';
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
    } else {
      menu.classList.remove('is-open');
      setTimeout(() => { if (toggle.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, reduceMotion ? 0 : 300);
    }
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1025px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Reveal on scroll (with stagger per group) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    // stagger siblings that share a parent
    const groups = new Map();
    reveals.forEach((el) => {
      const p = el.parentElement;
      const i = groups.get(p) || 0;
      el.style.setProperty('--d', `${Math.min(i, 5) * 80}ms`);
      groups.set(p, i + 1);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }

  /* Method timeline line */
  const steps = document.querySelector('.steps');
  if (steps) {
    if (reduceMotion || !('IntersectionObserver' in window)) steps.classList.add('is-visible');
    else {
      const so = new IntersectionObserver(([e]) => { if (e.isIntersecting) { steps.classList.add('is-visible'); so.disconnect(); } }, { threshold: 0.3 });
      so.observe(steps);
    }
  }

  /* ---------- Count-up stats ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const fmt = new Intl.NumberFormat('it-IT');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const start = performance.now();
        const dur = 1600;
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = fmt.format(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = '0'; co.observe(el); });
  } else {
    counters.forEach((el) => { el.textContent = fmt.format(Number(el.dataset.count)); });
  }

  /* ---------- Subtle parallax on the photo break ---------- */
  const par = document.querySelector('[data-parallax]');
  if (par && !reduceMotion) {
    const section = par.closest('section');
    let active = false;
    const po = new IntersectionObserver(([e]) => { active = e.isIntersecting; }, { rootMargin: '100px' });
    po.observe(section);
    const move = () => {
      if (active) {
        const r = section.getBoundingClientRect();
        const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        par.style.transform = `translate3d(0, ${progress * -60}px, 0)`;
      }
      requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
  }

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const no = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            const on = a.getAttribute('href') === `#${entry.target.id}`;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => no.observe(s));
  }

  /* ---------- Contact form (client-side validation + demo submit) ---------- */
  const form = document.querySelector('[data-form]');
  if (form) {
    const rules = {
      name: (v) => (v.trim().length >= 2 ? '' : 'Inserisci il tuo nome e cognome.'),
      phone: (v) => (/^[+\d][\d\s().-]{5,}$/.test(v.trim()) ? '' : 'Inserisci un numero di telefono valido, es. 333 123 4567.'),
      email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Controlla l’indirizzo email, es. nome@dominio.it.'),
    };
    const showError = (input, msg) => {
      const err = document.getElementById(input.getAttribute('aria-describedby'));
      input.closest('.field')?.classList.toggle('has-error', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
    };
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      input.addEventListener('blur', () => { if (input.value) showError(input, rules[name](input.value)); });
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') showError(input, rules[name](input.value)); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      Object.keys(rules).forEach((name) => {
        const input = form.elements[name];
        const msg = rules[name](input.value);
        showError(input, msg);
        if (msg && !firstInvalid) firstInvalid = input;
      });
      const privacy = form.elements.privacy;
      const pErr = document.getElementById('f-privacy-err');
      pErr.textContent = privacy.checked ? '' : 'Per inviare la richiesta è necessario il consenso privacy.';
      if (!privacy.checked && !firstInvalid) firstInvalid = privacy;
      if (firstInvalid) { firstInvalid.focus(); return; }

      const btn = form.querySelector('.btn-submit');
      const label = btn.querySelector('.btn-label');
      btn.setAttribute('aria-busy', 'true');
      label.textContent = 'Invio in corso…';
      // TODO: collegare a un endpoint reale (es. Formspree, Netlify Forms o backend aziendale)
      setTimeout(() => {
        btn.removeAttribute('aria-busy');
        label.textContent = 'Invia la richiesta';
        form.reset();
        const ok = form.querySelector('.form-success');
        ok.hidden = false;
        setTimeout(() => { ok.hidden = true; }, 8000);
      }, 900);
    });
  }

  /* ---------- Year ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
