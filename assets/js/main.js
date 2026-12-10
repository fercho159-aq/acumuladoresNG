/* =========================================================================
   Acumuladores Nueva Generación — interacción y animaciones
   Librerías: GSAP 3 (ScrollTrigger + SplitText) + Lenis (scroll suave)
   ========================================================================= */
(() => {
  'use strict';

  const C = window.ANG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- WhatsApp ---------- */
  const waLink = (msg = '') =>
    `https://wa.me/${C.whatsapp}?text=${encodeURIComponent((C.mensajeBase || '') + msg)}`;

  const wireWA = (scope = document) => {
    $$('[data-wa]', scope).forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  };
  wireWA();

  /* ---------- Datos fijos ---------- */
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  const mapQ = encodeURIComponent(C.mapsQuery || C.direccion || '');
  const map = $('[data-map]');
  if (map) map.src = `https://maps.google.com/maps?q=${mapQ}&z=15&output=embed`;
  $$('[data-directions]').forEach((a) => (a.href = `https://www.google.com/maps/dir/?api=1&destination=${mapQ}`));

  /* ---------- Horario, estado "abierto" y cuenta regresiva (hora CDMX) ---------- */
  const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const H = C.horario || {};
  const fmtHour = (h) => {
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    const suf = hh >= 12 ? 'pm' : 'am';
    const h12 = ((hh + 11) % 12) + 1;
    return `${h12}:${String(mm).padStart(2, '0')} ${suf}`;
  };
  const nowMX = () => {
    const p = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const g = (t) => p.find((x) => x.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    return { day, secs: (+g('hour') % 24) * 3600 + +g('minute') * 60 + +g('second') };
  };
  const getStatus = () => {
    const { day, secs } = nowMX();
    const today = H[day];
    if (today && secs >= today[0] * 3600 && secs < today[1] * 3600) {
      return { open: true, left: today[1] * 3600 - secs, closeAt: today[1] };
    }
    // siguiente apertura
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7, slot = H[d];
      if (!slot) continue;
      const openSecs = slot[0] * 3600 + i * 86400;
      if (openSecs > secs) {
        return { open: false, left: openSecs - secs, when: i === 0 ? 'hoy' : i === 1 ? 'mañana' : `el ${DAYS[d].toLowerCase()}`, openAt: slot[0] };
      }
    }
    return { open: false, left: 0, when: '', openAt: 0 };
  };
  const fmtLeft = (s) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return h > 0 ? `${h} h ${m} min` : `${m} min`;
  };

  const hoursList = $('[data-hours]');
  if (hoursList) {
    const today = nowMX().day;
    [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
      const li = document.createElement('li');
      const s = H[d];
      li.innerHTML = `<span>${DAYS[d]}</span><span>${s ? `${fmtHour(s[0])} – ${fmtHour(s[1])}` : 'Cerrado'}</span>`;
      if (d === today) li.className = 'is-today';
      hoursList.appendChild(li);
    });
  }

  let lastOpen = null;
  const tickStatus = () => {
    const st = getStatus();
    $$('[data-status-dot]').forEach((d) => {
      d.classList.toggle('is-open', st.open);
      d.classList.toggle('is-closed', !st.open);
    });
    const top = $('[data-status-text]');
    const short = $('[data-status-short]');
    const label = $('[data-countdown-label]');
    if (st.open) {
      if (top) top.innerHTML = `<b>Abierto</b> · cerramos en ${fmtLeft(st.left)}<span class="tb-x"> — te atendemos hoy</span>`;
      if (short) short.textContent = `Abierto ahora · hasta las ${fmtHour(st.closeAt)}`;
      if (label) label.textContent = 'Hoy cerramos en';
    } else {
      if (top) top.innerHTML = `<b>Cerrado</b> · abrimos ${st.when} ${fmtHour(st.openAt)}<span class="tb-x"> — déjanos tu mensaje</span>`;
      if (short) short.textContent = `Cerrado · abrimos ${st.when} ${fmtHour(st.openAt)}`;
      if (label) label.textContent = 'Abrimos en';
    }
    const h = Math.floor(st.left / 3600), m = Math.floor((st.left % 3600) / 60), s = st.left % 60;
    const set = (sel, v) => { const el = $(sel); if (el) el.textContent = String(v).padStart(2, '0'); };
    set('[data-cd-h]', h); set('[data-cd-m]', m); set('[data-cd-s]', s);
    if (lastOpen !== st.open) { lastOpen = st.open; updateBubbleMsgs(st.open); }
  };

  /* ---------- Baterías SVG de marca ---------- */
  let uid = 0;
  const battSVG = (o) => {
    const id = `bb${uid++}`;
    const label = o.label || 'ANG';
    const size = Math.min(62, 150 / (label.length * 0.52));
    return `<svg viewBox="0 0 240 180" role="img" aria-label="Batería ${label}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2d33"/><stop offset="1" stop-color="#0b0b0d"/></linearGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect x="40" y="6" width="32" height="18" rx="4" fill="#c4c5cc"/>
      <rect x="168" y="6" width="32" height="18" rx="4" fill="${o.accent || '#e5262c'}"/>
      <rect x="8" y="18" width="224" height="30" rx="9" fill="#1f1f24"/>
      <rect x="14" y="42" width="212" height="132" rx="13" fill="url(#${id})" stroke="rgba(255,255,255,.08)"/>
      <rect x="28" y="60" width="184" height="96" rx="9" fill="${o.labelBg || '#fff'}"/>
      ${o.stripe ? `<rect x="28" y="134" width="184" height="9" fill="${o.stripe}"/>` : ''}
      <text x="120" y="${o.small ? 120 : 122}" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-style="italic" font-weight="900" font-size="${size}" fill="${o.labelFg || '#111'}">${label}</text>
      ${o.stripe ? '' : `<path d="M50 136 Q120 122 190 132" stroke="${o.accent || '#e5262c'}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
      <rect x="14" y="42" width="212" height="132" rx="13" fill="url(#${id}s)" pointer-events="none"/>
    </svg>`;
  };
  $$('[data-batt]').forEach((el) => {
    try { el.innerHTML = battSVG(JSON.parse(el.dataset.batt)); } catch (e) { /* noop */ }
  });

  /* ---------- Stats, historias y reseñas ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtNum = (n) => Math.round(n).toLocaleString('es-MX');

  const statsEl = $('[data-stats]');
  if (statsEl && C.stats) {
    statsEl.innerHTML = C.stats.map((s) => `
      <div class="stat" data-reveal>
        <b data-count="${s.valor}" data-prefix="${esc(s.prefijo || '')}" data-suffix="${esc(s.sufijo || '')}">${esc(s.prefijo || '')}${fmtNum(s.valor)}${esc(s.sufijo || '')}</b>
        <span>${esc(s.label)}</span>
      </div>`).join('');
  }

  const storiesEl = $('[data-stories]');
  if (storiesEl && C.historias) {
    storiesEl.innerHTML = C.historias.map((h) => `
      <article class="tale" data-reveal>
        <header class="tale__head">
          <span class="tale__av">${esc(h.cliente.trim()[0])}</span>
          <div><h3>${esc(h.titulo)}</h3><small>${esc(h.cliente)}</small></div>
        </header>
        <div class="tale__row tale__row--bad"><span>Antes</span><p>${esc(h.antes)}</p></div>
        <div class="tale__row"><span>Hicimos</span><p>${esc(h.hicimos)}</p></div>
        <div class="tale__row tale__row--good"><span>Después</span><p>${esc(h.despues)}</p></div>
      </article>`).join('');
  }

  const stars = '<svg class="ic"><use href="#i-star"/></svg>'.repeat(5);
  const reviewHTML = (r) => `
    <article class="review">
      <div class="review__stars" aria-label="5 de 5 estrellas">${stars}</div>
      <p>“${esc(r.texto)}”</p>
      <footer><i>${esc(r.nombre[0])}</i><div><b>${esc(r.nombre)}</b><small>${esc(r.vehiculo)} · ${esc(r.lugar)}</small></div></footer>
    </article>`;
  if (C.resenas) {
    const half = Math.ceil(C.resenas.length / 2);
    [C.resenas.slice(0, half), C.resenas.slice(half)].forEach((list, i) => {
      const row = $(`[data-reviews="${i}"]`);
      if (!row) return;
      const html = list.map(reviewHTML).join('');
      row.innerHTML = html + html.replace(/<article class="review">/g, '<article class="review" aria-hidden="true">');
    });
  }
  if (C.resenasDeEjemplo) { const n = $('[data-sample-note]'); if (n) n.hidden = false; }

  /* ---------- Checador de síntomas ---------- */
  const meter = $('[data-meter]');
  let vehiculo = 'auto';
  const LEVELS = [
    { val: 'Sin señales marcadas', msg: (v) => `Marca las señales que has notado en tu ${v}.`, cta: 'Pregúntanos por WhatsApp' },
    { val: 'Riesgo moderado', msg: () => 'Tu batería podría estar perdiendo fuerza. Revísala antes de que empeore.', cta: 'Revisar mi batería hoy' },
    { val: 'Riesgo alto', msg: () => 'Hay señales claras de falla. Puede dejarte tirado en cualquier momento.', cta: 'Quiero que la revisen HOY' },
    { val: 'Riesgo crítico', msg: () => 'Tu batería está al límite. No esperes a que no arranque: resuélvelo hoy mismo.', cta: '¡Resolverlo ahora mismo!' },
  ];
  const updateMeter = () => {
    if (!meter) return;
    const picked = $$('.symptom[aria-pressed="true"]').map((b) => b.dataset.sym);
    const n = picked.length;
    const total = $$('.symptom').length;
    const lvl = n === 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : 3;
    const L = LEVELS[lvl];
    meter.dataset.level = lvl;
    $('[data-meter-val]').textContent = n ? `${L.val} · ${n}/${total}` : L.val;
    $('[data-meter-msg]').textContent = L.msg(vehiculo);
    $('[data-meter-cta-txt]').textContent = L.cta;
    const fill = $('[data-meter-fill]');
    fill.style.width = `${(n / total) * 100}%`;
    fill.style.backgroundPosition = `${(n / total) * 100}% 0`;
    const msg = n
      ? `Mi ${vehiculo} tiene estas señales:\n${picked.map((p) => `• ${p}`).join('\n')}\n¿Me pueden revisar hoy?`
      : `Tengo dudas sobre la batería de mi ${vehiculo}.`;
    $('[data-meter-cta]').href = waLink(msg);
    $('[data-meter-cta]').target = '_blank';
    if (hasGSAP && !reduceMotion && n) gsap.fromTo('[data-meter-val]', { scale: 1.15 }, { scale: 1, duration: .4, ease: 'back.out(3)' });
  };
  $$('.symptom').forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    if (navigator.vibrate) navigator.vibrate(8);
    updateMeter();
  }));
  $$('[data-veh]').forEach((b) => b.addEventListener('click', () => {
    vehiculo = b.dataset.veh;
    $$('[data-veh]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    updateMeter();
  }));
  updateMeter();

  /* ---------- Cotizador → WhatsApp ---------- */
  const quote = $('[data-quote]');
  if (quote) {
    quote.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(quote);
      const veh = (f.get('vehiculo') || '').trim();
      const input = quote.elements.vehiculo;
      if (!veh) {
        input.classList.remove('is-error'); void input.offsetWidth; input.classList.add('is-error');
        input.focus();
        return;
      }
      input.classList.remove('is-error');
      const msg = `Quiero cotizar una batería:\n• Tipo: ${f.get('tipo')}\n• Vehículo: ${veh}\n• Marca: ${f.get('marca')}\n• Urgencia: ${f.get('urgencia')}`;
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* ---------- Header, menú móvil, barra móvil ---------- */
  const header = $('[data-header]');
  const nav = $('[data-nav]');
  const burger = $('[data-burger]');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = `<svg class="ic"><use href="#i-${open ? 'x' : 'menu'}"/></svg>`;
  };
  burger?.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (!nav.classList.contains('is-open')) header.classList.toggle('is-hidden', y > lastY && y > 400);
    lastY = y;
  }, { passive: true });

  const mbar = $('[data-mbar]');
  const heroCtas = $('.hero__ctas');
  if (mbar && heroCtas && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting && en.boundingClientRect.top < 0;
      mbar.classList.toggle('is-on', show);
      document.body.classList.toggle('mbar-on', show);
    }).observe(heroCtas);
  }

  /* ---------- Burbuja de WhatsApp ---------- */
  const bubble = $('[data-wa-bubble]');
  const bubbleTxt = $('[data-wa-bubble-txt]');
  let bubbleMsgs = [];
  let bi = 0;
  function updateBubbleMsgs(open) {
    bubbleMsgs = [
      '¿Tu auto no arranca? Escríbenos ahora 👇',
      'Cotiza tu batería LTH o Gonher en 1 minuto ⚡',
      open ? 'Estamos abiertos: llega hoy mismo, sin cita 🔧' : 'Déjanos tu mensaje y te respondemos a primera hora ⏰',
      'Diagnóstico y evaluación sin compromiso ✅',
    ];
  }
  updateBubbleMsgs(true);
  const bubbleClosed = sessionStorage.getItem('ang-bubble') === '0';
  if (bubble && !bubbleClosed) {
    // Aparece 7 s, se oculta y vuelve cada ~20 s con otro mensaje (no tapa el contenido todo el tiempo).
    let closed = false;
    const cycle = () => {
      if (closed) return;
      bubbleTxt.textContent = bubbleMsgs[bi];
      bi = (bi + 1) % bubbleMsgs.length;
      bubble.classList.add('is-on');
      setTimeout(() => { bubble.classList.remove('is-on'); setTimeout(cycle, 20000); }, 7000);
    };
    setTimeout(cycle, 4500);
    bubble.addEventListener('click', (e) => { if (e.target.closest('[data-wa-close]')) closed = true; }, true);
    bubble.addEventListener('click', (e) => {
      if (e.target.closest('[data-wa-close]')) {
        bubble.classList.remove('is-on');
        sessionStorage.setItem('ang-bubble', '0');
        return;
      }
      window.open(waLink('Hola, necesito ayuda con mi batería.'), '_blank', 'noopener');
    });
  }

  tickStatus();
  setInterval(tickStatus, 1000);

  /* =======================================================================
     ANIMACIONES
     ======================================================================= */
  const loader = $('.loader');
  const cells = $$('.hb-cell');
  const hbPct = $('[data-hb-pct]');

  const noAnim = () => {
    root.classList.add('no-anim', 'anim-ok');
    loader?.remove();
    cells.forEach((c) => c.classList.add('is-on'));
    // Anclas sin Lenis
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  };

  if (!hasGSAP || reduceMotion) { noAnim(); return; }

  root.classList.add('anim-ok', 'gsap-ready');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  gsap.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []));

  /* --- Lenis: scroll suave sincronizado con ScrollTrigger --- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }));

  /* --- Estados iniciales --- */
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 });
  $$('[data-stagger]').forEach((g) => gsap.set(g.children, { autoAlpha: 0, y: 40 }));

  /* --- Hero (animación de entrada) --- */
  const heroIntro = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    const title = $('[data-hero-title]');
    gsap.set(title, { visibility: 'visible' });
    if (window.SplitText) {
      const split = SplitText.create(title, { type: 'words,chars', charsClass: 'ch' });
      tl.from(split.chars, { yPercent: 115, rotate: 10, autoAlpha: 0, duration: 1, stagger: 0.022 });
    } else {
      tl.from(title.children, { y: 60, autoAlpha: 0, stagger: .1, duration: 1 });
    }
    tl.fromTo('.hero__eyebrow', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8 }, 0.1)
      .fromTo('[data-hero-fade]', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .9, stagger: .1 }, 0.45)
      .fromTo('[data-hero-visual]', { autoAlpha: 0, scale: .82, rotate: -6 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4 }, 0.25)
      .add(() => {
        cells.forEach((c, i) => gsap.delayedCall(i * 0.16, () => c.classList.add('is-on')));
        const o = { v: 0 };
        gsap.to(o, { v: 100, duration: cells.length * 0.16 + .2, ease: 'none', onUpdate: () => (hbPct.textContent = Math.round(o.v)) });
      }, 0.7)
      .from('[data-float]', { autoAlpha: 0, y: 30, scale: .9, stagger: .15, duration: .9 }, 1);

    // flotación continua
    gsap.to('[data-float]', { y: -10, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .8, delay: 2 });
    gsap.to('.hb-bolt', { opacity: .55, duration: .08, repeat: -1, yoyo: true, repeatDelay: 2.6, ease: 'steps(1)' });
    // relámpagos parpadeando
    $$('.spark').forEach((s, i) => {
      const fl = gsap.timeline({ repeat: -1, repeatDelay: 2.5 + i * 1.7, delay: 1.5 + i });
      fl.to(s, { opacity: 1, duration: .05 }).to(s, { opacity: .2, duration: .05 }).to(s, { opacity: .9, duration: .05 }).to(s, { opacity: 0, duration: .4 });
    });
    return tl;
  };

  const startSite = () => {
    document.fonts.ready.then(() => {
      heroIntro();
      initScroll();
    });
  };

  /* --- Loader solo en la primera visita de la sesión --- */
  if (loader && !sessionStorage.getItem('ang-loaded')) {
    sessionStorage.setItem('ang-loaded', '1');
    const pct = $('[data-loader-pct]');
    const o = { v: 0 };
    gsap.timeline({ onComplete: () => loader.remove() })
      .to('.loader__fill', { width: '100%', duration: 1.1, ease: 'power2.inOut' })
      .to(o, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => (pct.textContent = Math.round(o.v)) }, 0)
      .to('.loader__batt, .loader__pct, .loader__txt', { scale: 1.1, autoAlpha: 0, duration: .35, ease: 'power2.in', stagger: .04 })
      .to(loader, { clipPath: 'circle(0% at 50% 50%)', duration: .8, ease: 'expo.inOut' }, '-=.1')
      .add(startSite, '-=.55');
    gsap.set(loader, { clipPath: 'circle(150% at 50% 50%)' });
  } else {
    loader?.remove();
    startSite();
  }

  /* --- Animaciones con scroll --- */
  function initScroll() {
    const mm = gsap.matchMedia();

    // Títulos: líneas que suben con máscara
    $$('[data-split]').forEach((el) => {
      if (!window.SplitText) { gsap.from(el, { autoAlpha: 0, y: 40, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); return; }
      SplitText.create(el, {
        type: 'lines,words', mask: 'lines', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 110, duration: 1.1, stagger: .09, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      });
    });

    // Elementos individuales
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .1, overwrite: true }),
    });
    // Grupos escalonados
    $$('[data-stagger]').forEach((g) => {
      ScrollTrigger.create({
        trigger: g, start: 'top 85%', once: true,
        onEnter: () => gsap.to(g.children, { autoAlpha: 1, y: 0, duration: .8, ease: 'expo.out', stagger: .08 }),
      });
    });

    // Parallax de luces del hero
    $$('[data-parallax]').forEach((el) => {
      gsap.to(el, { yPercent: parseFloat(el.dataset.parallax) * 100, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    gsap.to('.hero__visual', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Marquee con velocidad reactiva al scroll
    const track = $('[data-marquee]');
    if (track) {
      const loop = gsap.to(track, { xPercent: -50, duration: 24, ease: 'none', repeat: -1 });
      let dir = 1;
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (self.direction !== dir) { dir = self.direction; }
          gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 400, 6), duration: .2, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1, delay: .2, ease: 'power2.out' });
        },
      });
    }

    // Contadores
    $$('[data-count]').forEach((el) => {
      const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      const o = { v: 0 };
      el.textContent = pre + '0' + suf;
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = pre + fmtNum(o.v) + suf) }),
      });
    });

    // Barra de riesgo: aparece con pulso
    gsap.from('.symptom__ic', { scale: 0, rotate: -40, duration: .7, ease: 'back.out(2)', stagger: .06, scrollTrigger: { trigger: '.symptoms', start: 'top 80%', once: true } });

    // Línea de pasos que se dibuja
    mm.add({ mobile: '(max-width: 959px)', desktop: '(min-width: 960px)' }, (ctx) => {
      const { desktop } = ctx.conditions;
      gsap.fromTo('[data-steps-line]', desktop ? { scaleX: 0 } : { scaleY: 0 }, {
        ...(desktop ? { scaleX: 1 } : { scaleY: 1 }), ease: 'none',
        scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 55%', scrub: .6 },
      });
      gsap.from('.step__n', { scale: .3, autoAlpha: 0, ease: 'back.out(2.5)', duration: .7, stagger: .2, scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', once: true } });

      // Historia horizontal fijada (desktop) / tarjetas en cascada (móvil)
      const storyTrack = $('[data-story-track]');
      if (desktop && storyTrack) {
        const dist = () => storyTrack.scrollWidth - innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '[data-story]', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        tl.to(storyTrack, { x: () => -dist(), ease: 'none' }, 0)
          .fromTo('[data-story-bar]', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
        $$('.panel', storyTrack).forEach((p) => {
          gsap.from(p.querySelector('.panel__ic'), {
            rotate: -90, scale: 0, ease: 'back.out(2)',
            scrollTrigger: { trigger: p, containerAnimation: tl.getChildren()[0], start: 'left 85%', toggleActions: 'play none none reverse' },
          });
        });
      } else if (storyTrack) {
        $$('.panel', storyTrack).forEach((p, i) => {
          gsap.from(p, { x: i % 2 ? 40 : -40, autoAlpha: 0, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 88%', once: true } });
        });
      }
    });

    // Inclinación 3D de las tarjetas de marca (solo con mouse)
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $$('[data-tilt]').forEach((card) => {
        const rx = gsap.quickTo(card, 'rotationX', { duration: .5, ease: 'power3' });
        const ry = gsap.quickTo(card, 'rotationY', { duration: .5, ease: 'power3' });
        gsap.set(card, { transformPerspective: 1000 });
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - .5) * 12);
          rx(-((e.clientY - r.top) / r.height - .5) * 10);
        });
        card.addEventListener('pointerleave', () => { rx(0); ry(0); });
      });
    }

    // Baterías de marca flotando suavemente
    gsap.to('.brand__art svg, .tile__art svg', { y: -8, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .5 });

    // Caja de urgencia: brillo de borde
    gsap.to('.urgent', { boxShadow: '0 30px 90px -30px rgba(255,184,0,.9)', duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    // CTA final: título escala con el scroll
    gsap.from('.final .h2', { scale: .9, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'top 30%', scrub: true } });

    ScrollTrigger.refresh();
  }
})();
