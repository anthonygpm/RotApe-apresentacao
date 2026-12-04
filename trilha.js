/* RotApé: a trilha do rodapé. O caminhante anda um trecho a cada slide,
   cada integrante é um marco no caminho e, na troca de quem fala, passa um vento de folhas. */
(() => {
  'use strict';
  const stage = document.getElementById('stage');
  const layer = document.getElementById('trail');
  if (!stage || !layer) return;

  const slides = Array.from(stage.querySelectorAll(':scope > .slide'));
  const main = slides.filter((s) => !s.hasAttribute('data-support'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const walked = layer.querySelector('.trail-walked');
  const walker = layer.querySelector('.trail-walker');
  const pinsG = layer.querySelector('.trail-pins');
  const gust = layer.querySelector('.trail-gust');
  const NS = 'http://www.w3.org/2000/svg';

  const L = walked.getTotalLength();
  const at = (i) => (main.length > 1 ? i / (main.length - 1) : 0) * L;
  walked.style.strokeDasharray = L + ' ' + L;
  walked.style.strokeDashoffset = L;

  /* um marco no começo do trecho de cada integrante */
  const pins = [];
  main.forEach((s, i) => {
    if (i > 0 && s.dataset.speaker === main[i - 1].dataset.speaker) return;
    const p = walked.getPointAtLength(at(i));
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', p.x.toFixed(1));
    c.setAttribute('cy', p.y.toFixed(1));
    c.setAttribute('r', '7');
    c.setAttribute('class', 'trail-pin');
    pinsG.appendChild(c);
    pins.push({ i, el: c });
  });

  /* o caminhante segue a curva da trilha ponto a ponto */
  let cur = 0;
  let raf = 0;
  function putWalker(d) {
    const p = walked.getPointAtLength(Math.max(0, Math.min(L, d)));
    walker.style.transform = 'translate(' + (p.x - 23).toFixed(1) + 'px, ' + (p.y - 58).toFixed(1) + 'px)';
  }
  function walkTo(d, instant) {
    cancelAnimationFrame(raf);
    if (instant || reduced.matches) { cur = d; putWalker(d); return; }
    const from = cur;
    const t0 = performance.now();
    const dur = 1200;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cur = from + (d - from) * e;
      putWalker(cur);
      if (k < 1) raf = requestAnimationFrame(step);
      else arrive(d);
    };
    raf = requestAnimationFrame(step);
  }

  function arrive(d) {
    const p = walked.getPointAtLength(d);
    const ring = document.createElementNS(NS, 'circle');
    ring.setAttribute('cx', p.x.toFixed(1));
    ring.setAttribute('cy', p.y.toFixed(1));
    ring.setAttribute('r', '7');
    ring.setAttribute('class', 'trail-ping');
    ring.addEventListener('animationend', () => ring.remove());
    pinsG.appendChild(ring);
  }

  function place(i, instant) {
    const d = at(i);
    walked.style.strokeDashoffset = L - d;
    walkTo(d, instant);
    pins.forEach((p) => p.el.classList.toggle('is-passed', p.i <= i));
    layer.classList.toggle('is-done', i === main.length - 1);
  }

  /* vento de folhas cruzando a tela */
  const COLORS = ['olive', 'yellow', 'olive', 'cream', 'green'];
  function blow(dir, light) {
    if (reduced.matches) return;
    for (let k = 0; k < 13; k++) {
      const el = document.createElement('i');
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      el.className = 'gust-leaf lf-' + (light && c === 'cream' ? 'green' : c);
      const y0 = 140 + Math.random() * 760;
      el.style.setProperty('--x0', (dir > 0 ? -60 - Math.random() * 420 : 1980 + Math.random() * 420) + 'px');
      el.style.setProperty('--x1', (dir > 0 ? 2060 + Math.random() * 300 : -140 - Math.random() * 300) + 'px');
      el.style.setProperty('--y0', y0 + 'px');
      el.style.setProperty('--y1', (y0 + (Math.random() * 260 - 80)) + 'px');
      el.style.setProperty('--lift', (60 + Math.random() * 140) + 'px');
      el.style.setProperty('--r', (dir * (240 + Math.random() * 420)) + 'deg');
      el.style.setProperty('--s', (30 + Math.random() * 36) + 'px');
      el.style.setProperty('--dur', (1.7 + Math.random() * 1.1) + 's');
      el.style.setProperty('--delay', (Math.random() * 0.45) + 's');
      el.innerHTML = '<svg><use href="#i-folha"/></svg>';
      el.addEventListener('animationend', () => el.remove());
      gust.appendChild(el);
    }
  }

  let last = -1;
  let walkWait = 0;
  function update() {
    const a = slides.find((s) => s.classList.contains('is-active'));
    if (!a) return;
    const i = main.indexOf(a);
    if (i === last) return;
    layer.classList.toggle('is-on', i >= 0);
    layer.dataset.theme = a.classList.contains('theme-light') ? 'light' : 'dark';
    if (i >= 0) {
      if (last < 0) {
        layer.classList.add('is-instant');
        place(i, true);
        void layer.offsetWidth;
        layer.classList.remove('is-instant');
      } else {
        walker.classList.toggle('is-back', i < last);
        walker.classList.add('is-walking');
        clearTimeout(walkWait);
        walkWait = setTimeout(() => walker.classList.remove('is-walking'), 1300);
        place(i);
        if (a.dataset.speaker !== main[last].dataset.speaker) blow(i > last ? 1 : -1, layer.dataset.theme === 'light');
      }
    }
    last = i;
  }

  new MutationObserver(update).observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
  update();
})();
