// Motor de la experiencia: scroll suave, el conductor que recorre la página,
// la red viva del hero, cargador y transición entre páginas.
// Todo el contenido vive en el HTML; esto solo lo anima.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
(window as any).__sanes = true;

const html = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

let lenis: Lenis | null = null;
let cleanups: Array<() => void> = [];
let covered = false;
let closeMenu: () => void = () => {};
const headerH = () => parseFloat(getComputedStyle(html).getPropertyValue('--header-h')) || 72;

/* ---------- Scroll suave ---------- */
function initLenis() {
  if (reduce) return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  });
}

function scrollToHash(hash: string, immediate = false) {
  let el: HTMLElement | null = null;
  try {
    el = hash.length > 1 ? $(hash) : null;
  } catch {
    return false;
  }
  if (!el) return false;
  const offset = 0;
  if (lenis) lenis.scrollTo(el, { offset, immediate, duration: 1.4, force: true });
  else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: immediate || reduce ? 'auto' : 'smooth' });
  return true;
}

/* ---------- Titulares por líneas ---------- */
function splitLines(el: HTMLElement, opts: { trigger?: boolean; delay?: number } = {}) {
  if (reduce) return;
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    aria: 'none',
    linesClass: 'line',
    autoSplit: true,
    onSplit(self) {
      gsap.set(el, { visibility: 'visible' });
      gsap.set($$('.line-mask', el), { paddingBlock: '0.12em', marginBlock: '-0.12em' });
      return gsap.from(self.lines, {
        yPercent: 112,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.085,
        delay: opts.delay ?? 0,
        scrollTrigger: opts.trigger === false ? undefined : { trigger: el, start: 'top 90%', once: true },
      });
    },
  });
}

function heroIntro(delay = 0) {
  const title = $('[data-hero-title]');
  if (title) splitLines(title, { trigger: false, delay });
  gsap.to('[data-reveal="hero"]', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: delay + 0.3 });
}

/* ---------- Cargador: 0 → 230 V ---------- */
function runLoader() {
  const loader = $('[data-loader]');
  const v = $('[data-loader-v]');
  const bar = $('[data-loader-bar]');
  if (!loader || !v || !bar) {
    html.classList.remove('is-loading');
    heroIntro();
    return;
  }
  lenis?.stop();
  const o = { v: 0 };
  gsap
    .timeline({ defaults: { ease: 'power2.inOut' } })
    .to(o, { v: 230, duration: 1.35, onUpdate: () => (v.textContent = String(Math.round(o.v)).padStart(3, '0')) })
    .to(bar, { scaleX: 1, duration: 1.35 }, 0)
    .to(loader, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, '+=0.12')
    .add(() => heroIntro(), '-=0.6')
    .add(() => {
      html.classList.remove('is-loading');
      try {
        sessionStorage.setItem('sanes:on', '1');
      } catch {}
      lenis?.start();
    });
}

/* ---------- El conductor ---------- */
function initRail() {
  const main = $('main');
  const fill = $('[data-rail]');
  const tip = $('[data-rail-tip]');
  if (!main || !fill || !tip) return;
  const update = () => {
    const r = main.getBoundingClientRect();
    const p = clamp((innerHeight * 0.55 - r.top) / r.height);
    fill.style.transform = `scaleY(${p})`;
    tip.classList.toggle('is-on', scrollY > 24 && p < 0.999);
  };
  update();
  const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
  cleanups.push(() => {
    st.kill();
    tip.classList.remove('is-on');
  });

  $$('[data-node]').forEach((el) => {
    if (reduce) return el.classList.add('is-live');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      onEnter: () => el.classList.add('is-live'),
      onLeaveBack: () => el.classList.remove('is-live'),
    });
  });
}

/* ---------- Cabecera ---------- */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  $$('.s-dark, .s-navy, .s-paper, .s-paper-2, .footer').forEach((sec) => {
    const light = sec.classList.contains('s-paper') || sec.classList.contains('s-paper-2');
    ScrollTrigger.create({
      trigger: sec,
      start: () => `top ${headerH() / 2}px`,
      end: () => `bottom ${headerH() / 2}px`,
      onToggle: (self) => self.isActive && header.classList.toggle('is-light', light),
    });
  });
  const dock = $('[data-dock]');
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      header.classList.toggle('is-stuck', scrollY > 40);
      header.classList.toggle('is-hidden', self.direction === 1 && scrollY > 500 && !header.classList.contains('is-open'));
      dock?.classList.toggle('is-on', scrollY > innerHeight * 0.5);
    },
  });

  // Menú móvil
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  const label = $('[data-burger-label]');
  if (!burger || !menu) return;
  const set = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (label) label.textContent = open ? 'Cerrar' : 'Menú';
    open ? lenis?.stop() : lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
  };
  closeMenu = () => menu.classList.contains('is-open') && set(false);
  const onBurger = () => set(!menu.classList.contains('is-open'));
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && set(false);
  burger.addEventListener('click', onBurger);
  window.addEventListener('keydown', onKey);
  $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  cleanups.push(() => {
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
    closeMenu = () => {};
  });
}

/* ---------- Red viva (hero): una malla de conductores por la que circula corriente ---------- */
type Net = { pts: number[][]; cum: number[]; len: number; pos: number; speed: number; tail: number; wait: number; col: string };

function initGrid() {
  $$('[data-grid]').forEach((el) => {
    const canvas = el as unknown as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const base = document.createElement('canvas');
    const hot = document.createElement('canvas');
    const tmp = document.createElement('canvas');
    const bctx = base.getContext('2d')!;
    const hctx = hot.getContext('2d')!;
    const tctx = tmp.getContext('2d')!;
    const AMBER = '255,176,32';
    const COLS = ['143,176,224', '143,176,224', AMBER, '143,176,224', '200,214,240'];
    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      visible = true,
      last = performance.now(),
      time = 0,
      fade = 1;
    let nets: Net[] = [];
    let flashes: { x: number; y: number; t: number; col: string }[] = [];
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0, active: false };
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      const cell = w < 700 ? 44 : 64;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const count = Math.round(clamp((w * h) / 48000, 9, 28));
      nets = [];
      for (let n = 0; n < count; n++) {
        let cx = Math.round(rnd(0, cols));
        let cy = Math.round(rnd(0, rows));
        // la mitad nace en un borde, como una acometida
        if (n % 2 === 0) Math.random() < 0.5 ? (cx = Math.random() < 0.5 ? 0 : cols) : (cy = Math.random() < 0.5 ? 0 : rows);
        let dir = Math.floor(rnd(0, 4));
        const pts = [[cx * cell, cy * cell]];
        const steps = Math.round(rnd(4, 9));
        for (let i = 0; i < steps; i++) {
          if (i) dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
          const run = Math.round(rnd(2, 6));
          const nx = clamp(cx + [1, 0, -1, 0][dir] * run, 0, cols);
          const ny = clamp(cy + [0, 1, 0, -1][dir] * run, 0, rows);
          if (nx === cx && ny === cy) continue;
          cx = nx;
          cy = ny;
          pts.push([cx * cell, cy * cell]);
        }
        if (pts.length < 3) continue;
        const cum = [0];
        for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]));
        const len = cum[cum.length - 1];
        nets.push({ pts, cum, len, pos: -1, speed: rnd(55, 105), tail: rnd(90, 170), wait: rnd(0, 14), col: COLS[n % COLS.length] });
      }

      for (const [c, x, alpha, node] of [
        [base, bctx, 0.1, 0.26],
        [hot, hctx, 0.3, 0.45],
      ] as [HTMLCanvasElement, CanvasRenderingContext2D, number, number][]) {
        c.width = canvas.width;
        c.height = canvas.height;
        x.setTransform(dpr, 0, 0, dpr, 0, 0);
        x.clearRect(0, 0, w, h);
        const rgb = c === hot ? AMBER : '143,176,224';
        // puntos de la retícula
        x.fillStyle = `rgba(${rgb},${alpha * 0.55})`;
        for (let gx = 0; gx <= cols; gx++) for (let gy = 0; gy <= rows; gy++) x.fillRect(gx * cell - 0.5, gy * cell - 0.5, 1, 1);
        x.lineWidth = 1;
        x.lineJoin = 'round';
        for (const net of nets) {
          x.strokeStyle = `rgba(${rgb},${alpha})`;
          x.beginPath();
          net.pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
          x.stroke();
          // bornes en los extremos
          for (const p of [net.pts[0], net.pts[net.pts.length - 1]]) {
            x.beginPath();
            x.arc(p[0], p[1], 3.5, 0, Math.PI * 2);
            x.fillStyle = '#030f24';
            x.fill();
            x.strokeStyle = `rgba(${rgb},${node})`;
            x.stroke();
          }
        }
      }
      tmp.width = canvas.width;
      tmp.height = canvas.height;
    };

    const at = (net: Net, d: number) => {
      d = clamp(d, 0, net.len);
      let i = 1;
      while (i < net.cum.length - 1 && net.cum[i] < d) i++;
      const t = (d - net.cum[i - 1]) / (net.cum[i] - net.cum[i - 1] || 1);
      const a = net.pts[i - 1];
      const b = net.pts[i];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };

    const draw = (dt: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = fade;
      ctx.drawImage(base, 0, 0);

      // zona iluminada: sigue al cursor o deambula sola
      if (ptr.on > 0.01) {
        const r = Math.max(220, Math.min(w, h) * 0.42);
        tctx.setTransform(1, 0, 0, 1, 0, 0);
        tctx.globalCompositeOperation = 'source-over';
        tctx.clearRect(0, 0, tmp.width, tmp.height);
        tctx.drawImage(hot, 0, 0);
        tctx.globalCompositeOperation = 'destination-in';
        const g = tctx.createRadialGradient(ptr.x * dpr, ptr.y * dpr, 0, ptr.x * dpr, ptr.y * dpr, r * dpr);
        g.addColorStop(0, `rgba(0,0,0,${0.7 * ptr.on})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        tctx.fillStyle = g;
        tctx.fillRect(0, 0, tmp.width, tmp.height);
        ctx.drawImage(tmp, 0, 0);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      for (const net of nets) {
        if (net.wait > 0) {
          net.wait -= dt;
          continue;
        }
        net.pos += net.speed * dt;
        if (net.pos - net.tail > net.len) {
          const e = net.pts[net.pts.length - 1];
          flashes.push({ x: e[0], y: e[1], t: 0, col: net.col });
          net.pos = 0;
          net.wait = rnd(5, 16);
          continue;
        }
        if (net.pos < 0) continue;
        // estela
        const from = Math.max(0, net.pos - net.tail);
        const to = Math.min(net.len, net.pos);
        let prev = at(net, from);
        for (let d = from + 7; d <= to + 0.01; d += 7) {
          const p = at(net, Math.min(d, to));
          const k = (d - (net.pos - net.tail)) / net.tail;
          ctx.strokeStyle = `rgba(${net.col},${k * k * 0.42})`;
          ctx.lineWidth = 1 + k * 0.5;
          ctx.beginPath();
          ctx.moveTo(prev[0], prev[1]);
          ctx.lineTo(p[0], p[1]);
          ctx.stroke();
          prev = p;
        }
        if (net.pos <= net.len) {
          const p = at(net, net.pos);
          ctx.shadowColor = `rgba(${net.col},0.5)`;
          ctx.shadowBlur = 8;
          ctx.fillStyle = `rgba(${net.col},0.7)`;
          ctx.beginPath();
          ctx.arc(p[0], p[1], 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      // destello al llegar al borne
      flashes = flashes.filter((f) => (f.t += dt) < 1.4);
      for (const f of flashes) {
        const k = f.t / 1.4;
        ctx.strokeStyle = `rgba(${f.col},${(1 - k) * 0.3})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4 + k * 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(${f.col},${(1 - k) * 0.6})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      if (!ptr.active) {
        ptr.tx = w * (0.68 + 0.22 * Math.sin(time * 0.09));
        ptr.ty = h * (0.42 + 0.22 * Math.sin(time * 0.12 + 1.3));
        ptr.ton = 0.6;
      }
      ptr.x += (ptr.tx - ptr.x) * 0.035;
      ptr.y += (ptr.ty - ptr.y) * 0.035;
      ptr.on += (ptr.ton - ptr.on) * 0.06;
      draw(dt);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - w) < 2 && Math.abs(r.height - h) < 120 && nets.length) return; // barra del navegador móvil
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ptr.x = ptr.tx = w * 0.7;
      ptr.y = ptr.ty = h * 0.4;
      build();
      if (reduce) {
        ptr.on = 0.8;
        nets.forEach((n, i) => ((n.pos = i % 3 ? -1 : n.len * 0.6), (n.wait = 0), (n.speed = 0)));
        draw(0);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom;
      ptr.active = inside;
      if (inside) {
        ptr.tx = e.clientX - r.left;
        ptr.ty = e.clientY - r.top;
        ptr.ton = 1;
      }
    };
    const onLeave = () => (ptr.active = false);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      ScrollTrigger.create({ trigger: canvas, start: 'top top', end: 'bottom top', onUpdate: (s) => (fade = 1 - s.progress * 0.8) });
    }
    resize();
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    });
  });
}

/* ---------- Secciones ---------- */
function initSections() {
  // Manifiesto: las palabras se «encienden» con el scroll
  $$('[data-words]').forEach((el) => {
    const words = (el.textContent || '').trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
    const spans = $$('.w', el);
    if (reduce) return spans.forEach((s) => s.classList.add('on'));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      end: 'bottom 48%',
      onUpdate: (self) => {
        const n = Math.round(self.progress * spans.length);
        spans.forEach((s, i) => s.classList.toggle('on', i < n));
      },
    });
  });

  if (reduce) {
    $$('[data-in], .circuit, .step').forEach((el) => el.classList.add('is-in', 'is-on'));
    return;
  }

  $$('[data-split]').forEach((el) => splitLines(el));

  ScrollTrigger.batch('[data-reveal]:not([data-reveal="hero"])', {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });

  $$('[data-clip]').forEach((el) => {
    gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    const img = $('img', el);
    if (img) gsap.fromTo(img, { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('[data-in]').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => el.classList.add('is-in') }));

  // Cuadro general: los magnetotérmicos se arman al llegar
  $$('.circuit').forEach((el) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 70%',
      onEnter: () => el.classList.add('is-on'),
      onLeaveBack: () => el.classList.remove('is-on'),
    }),
  );

  // Proceso: de la fuente a tierra
  const steps = $('.steps');
  const line = $('.steps__line i');
  if (steps && line) {
    gsap.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 58%', end: 'bottom 58%', scrub: true } });
    $$('.step', steps).forEach((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 58%',
        onEnter: () => el.classList.add('is-on'),
        onLeaveBack: () => el.classList.remove('is-on'),
      }),
    );
  }

  // Marquesina de municipios: acelera con el scroll
  $$('.marquee').forEach((m, i) => {
    const dir = i % 2 ? 1 : -1;
    const tw = gsap.fromTo($$('.marquee__track', m), { xPercent: dir > 0 ? -100 : 0 }, { xPercent: dir > 0 ? 0 : -100, duration: 46, ease: 'none', repeat: -1 });
    const st = ScrollTrigger.create({
      trigger: m,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = clamp(Math.abs(self.getVelocity()) / 900, 0, 5);
        gsap.to(tw, { timeScale: 1 + v, duration: 0.3, overwrite: true });
      },
      onToggle: (self) => (self.isActive ? tw.play() : tw.pause()),
    });
    cleanups.push(() => {
      tw.kill();
      st.kill();
    });
  });
}

/* ---------- Formulario: sin backend, abre WhatsApp o el correo ---------- */
function initForm() {
  const form = $<HTMLFormElement>('[data-form]' as any) as unknown as HTMLFormElement | null;
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const via = ((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value || 'wa';
    const g = (k: string) => String(fd.get(k) || '').trim();
    const lines = [
      `Hola, soy ${g('nombre')}.`,
      `Necesito: ${g('servicio')}`,
      g('tipo') && `Soy: ${g('tipo')}`,
      g('telefono') && `Teléfono: ${g('telefono')}`,
      g('email') && `Email: ${g('email')}`,
      g('mensaje') && `\n${g('mensaje')}`,
    ].filter(Boolean);
    const text = lines.join('\n');
    if (via === 'mail') {
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Solicitud de presupuesto — ' + g('servicio'))}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    const note = $('[data-form-status]', form);
    if (note) note.textContent = via === 'mail' ? 'Abriendo tu correo con la solicitud preparada…' : 'Abriendo WhatsApp con la solicitud preparada…';
  });
}

/* ---------- Ciclo de vida ---------- */
function destroy() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ScrollTrigger.getAll().forEach((s) => s.kill());
  gsap.globalTimeline.getChildren(true, true, true).forEach((a) => a.kill());
}

function init() {
  html.classList.add('js');
  initLenis();
  initHeader();
  initRail();
  initGrid();
  initSections();
  initForm();

  if (reduce) {
    html.classList.remove('is-loading');
  } else if (html.classList.contains('is-loading')) {
    runLoader();
  } else {
    heroIntro(covered ? 0.35 : 0);
  }

  if (location.hash) requestAnimationFrame(() => scrollToHash(location.hash, true));
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// Anclas de la misma página: scroll suave con Lenis
document.addEventListener(
  'click',
  (e) => {
    const a = (e.target as HTMLElement).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    closeMenu();
    if (scrollToHash(url.hash)) {
      e.preventDefault();
      e.stopPropagation();
      history.pushState(null, '', url.hash);
    }
  },
  true,
);

/* ---------- Transición entre páginas: cae el telón y se traza la línea ---------- */
const pt = () => $('[data-pt]');
function cover() {
  const el = pt();
  if (!el || reduce) return Promise.resolve();
  covered = true;
  const path = el.querySelector('path');
  gsap.set(el, { visibility: 'visible', y: 0, yPercent: 101 });
  gsap.set(path, { strokeDashoffset: 1 });
  return new Promise<void>((res) => {
    gsap
      .timeline({ onComplete: res })
      .to(el, { yPercent: 0, duration: 0.6, ease: 'expo.inOut' })
      .to(path, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, 0.2);
  });
}
function uncover() {
  const el = pt();
  if (!el || !covered) return;
  gsap.to(el, {
    yPercent: -101,
    duration: 0.8,
    ease: 'expo.inOut',
    delay: 0.05,
    onComplete: () => {
      gsap.set(el, { visibility: 'hidden' });
      covered = false;
    },
  });
}

document.addEventListener('astro:before-preparation', (e: any) => {
  const load = e.loader;
  e.loader = async () => {
    await Promise.all([load(), cover()]);
  };
});
document.addEventListener('astro:before-swap', destroy);
document.addEventListener('astro:after-swap', () => html.classList.add('js'));
document.addEventListener('astro:page-load', () => {
  init();
  uncover();
});
