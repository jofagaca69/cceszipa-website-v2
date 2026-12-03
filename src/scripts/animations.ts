import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const SVGNS = 'http://www.w3.org/2000/svg';

/* ------------------------------------------------------------------
 * 1. Entrada del hero: la única secuencia automática de la página.
 * ------------------------------------------------------------------ */
function heroIntro() {
  const q = (s: string) => document.querySelectorAll(`[data-hero="${s}"]`);
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  tl.from(q('photo'), { scale: 1.08, duration: 1.6, ease: 'power3.out' }, 0)
    .fromTo(q('ring'), { autoAlpha: 0, scale: 0.94, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1.4, stagger: 0.12 }, 0.15)
    .fromTo(q('kicker'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.1)
    .fromTo(q('line'), { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, duration: 1.1, stagger: 0.1 }, 0.2)
    .fromTo(q('fade'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.55)
    .fromTo(
      q('sabi'),
      { autoAlpha: 0, y: 60, rotation: -8, transformOrigin: '50% 100%' },
      { autoAlpha: 1, y: 0, rotation: 0, duration: 1, ease: 'back.out(1.7)' },
      0.75,
    )
    .fromTo(
      q('tag'),
      { autoAlpha: 0, y: -40, rotation: 16, transformOrigin: '50% 0%' },
      { autoAlpha: 1, y: 0, rotation: 0, duration: 1.4, ease: 'elastic.out(1, 0.5)' },
      1.05,
    );
  return tl;
}

/* Páginas internas: la cabecera entra con un solo movimiento corto. */
function pageIntro() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  gsap.fromTo(els, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out', delay: 0.05 });
}

/* ------------------------------------------------------------------
 * 2. El sendero (manual p. 18): un solo trazo punteado en miel que va
 *    del botón "Agenda una visita" del hero hasta el formulario,
 *    pasando por la parada de cada sección. Se dibuja con el scroll.
 *    Solo en pantallas anchas, donde corre por el margen sin tocar el texto.
 * ------------------------------------------------------------------ */
function buildSendero(host: HTMLElement) {
  host.querySelector('.sendero')?.remove();

  const hostBox = host.getBoundingClientRect();
  const top = hostBox.top + window.scrollY;
  const start = document.querySelector<HTMLElement>('[data-sendero-start]');
  const paradas = Array.from(document.querySelectorAll<HTMLElement>('[data-parada]'));
  if (!start || paradas.length < 2) return null;

  const center = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - hostBox.left, y: r.top + window.scrollY - top + r.height / 2 };
  };
  const first = center(paradas[0]);
  const s = start.getBoundingClientRect();
  const pts = [{ x: first.x, y: s.top + window.scrollY - top + s.height / 2 }, ...paradas.map(center)];
  const gutter = Math.max(18, Math.min(34, first.x * 0.35));

  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dy = b.y - a.y;
    const side = i % 2 ? -1 : 1;
    d += ` C${a.x + side * gutter} ${a.y + dy * 0.35} ${b.x - side * gutter} ${b.y - dy * 0.4} ${b.x} ${b.y}`;
  }

  const w = host.scrollWidth;
  const h = host.scrollHeight;
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('class', 'sendero');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('width', String(w));
  svg.setAttribute('height', String(h));
  svg.innerHTML = `
    <defs>
      <mask id="sendero-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">
        <path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" data-reveal />
      </mask>
    </defs>
    <path d="${d}" fill="none" stroke="#C27A1E" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0 11" mask="url(#sendero-mask)" />
    <circle cx="${pts[0].x}" cy="${pts[0].y}" r="6" fill="#C27A1E" data-head />`;
  host.prepend(svg);

  const reveal = svg.querySelector<SVGPathElement>('[data-reveal]')!;
  const head = svg.querySelector<SVGCircleElement>('[data-head]')!;
  const len = reveal.getTotalLength();
  reveal.style.strokeDasharray = `${len} ${len}`;
  reveal.style.strokeDashoffset = String(len);

  const progress = { p: 0 };
  const trigger = gsap.to(progress, {
    p: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: start,
      start: 'center 70%',
      endTrigger: paradas[paradas.length - 1],
      end: 'center 70%',
      scrub: 0.6,
    },
    onUpdate: () => {
      const l = len * progress.p;
      reveal.style.strokeDashoffset = String(len - l);
      const pt = reveal.getPointAtLength(l);
      head.setAttribute('cx', String(pt.x));
      head.setAttribute('cy', String(pt.y));
    },
  });

  // Cada parada se enciende cuando el sendero llega a ella.
  paradas.forEach((p) =>
    ScrollTrigger.create({
      trigger: p,
      start: 'center 70%',
      onEnter: () => p.classList.add('is-reached'),
      onLeaveBack: () => p.classList.remove('is-reached'),
    }),
  );

  return { svg, trigger };
}

/* ------------------------------------------------------------------
 * 3. Detalles que responden a la lectura: hitos, brújula, galería.
 * ------------------------------------------------------------------ */
function sectionDetails() {
  const hitos = gsap.utils.toArray<HTMLElement>('[data-hito]');
  if (hitos.length) {
    ScrollTrigger.create({
      trigger: '[data-hitos]',
      start: 'top 72%',
      once: true,
      onEnter: () => hitos.forEach((h, i) => gsap.delayedCall(i * 0.35, () => h.classList.add('is-on'))),
    });
  }

  const aguja = document.querySelector('[data-aguja]');
  if (aguja) {
    gsap.fromTo(
      aguja,
      { rotation: -70, svgOrigin: '0 0' },
      {
        rotation: 0,
        svgOrigin: '0 0',
        duration: 2.2,
        ease: 'elastic.out(1, 0.35)',
        scrollTrigger: { trigger: aguja, start: 'top 80%', toggleActions: 'play none none reverse' },
      },
    );
  }

  if (document.querySelector('[data-form-sabi]')) document.addEventListener('form:success', () => {
    gsap.fromTo('[data-form-sabi]', { scale: 0.5, rotation: -12, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.9, ease: 'back.out(2)' });
  });
}

function galleryParallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax] img').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -4, scale: 1.1 },
      {
        yPercent: 4,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

/* ------------------------------------------------------------------ */
const mm = gsap.matchMedia();

mm.add(
  {
    motion: '(prefers-reduced-motion: no-preference)',
    wide: '(min-width: 85rem)',
    desktop: '(min-width: 56rem)',
  },
  (ctx) => {
    const { motion, wide, desktop } = ctx.conditions as Record<string, boolean>;
    if (!motion) {
      root.classList.remove('js-anim');
      document.querySelectorAll('[data-hito]').forEach((h) => h.classList.add('is-on'));
      return;
    }

    if (document.querySelector('.hero')) heroIntro();
    else pageIntro();
    sectionDetails();
    if (desktop) galleryParallax();

    if (wide) {
      const host = document.querySelector<HTMLElement>('[data-sendero-host]');
      if (host) {
        let built = buildSendero(host);
        const rebuild = () => {
          built?.trigger.scrollTrigger?.kill();
          built?.trigger.kill();
          built = buildSendero(host);
          ScrollTrigger.refresh();
        };
        let t: number | undefined;
        const onResize = () => {
          clearTimeout(t);
          t = window.setTimeout(rebuild, 250);
        };
        window.addEventListener('resize', onResize);
        document.fonts?.ready.then(rebuild);
        window.addEventListener('load', rebuild, { once: true });
        return () => {
          window.removeEventListener('resize', onResize);
          built?.svg.remove();
        };
      }
    }
  },
);
