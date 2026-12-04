/* RotApé: navegação dos slides, contagem animada e modo apresentador. */
(() => {
  'use strict';

  const SPEAKERS = [
    { name: 'Felipe', topic: 'Abertura e problema', section: 'O problema', limit: 105 },
    { name: 'Fernando', topic: 'Validação, dor e persona', section: 'A escuta', limit: 105 },
    { name: 'Anthony', topic: 'Solução e protótipo', section: 'O protótipo', limit: 120 },
    { name: 'Pedro', topic: 'Diferenciais', section: 'Os diferenciais', limit: 60 },
    { name: 'Arthur', topic: 'Modelo de negócio', section: 'O negócio', limit: 75 },
    { name: 'Anna', topic: 'Cidade inteligente, ODS 15 e fechamento', section: 'O impacto', limit: 75 },
  ];
  const TOTAL_LIMIT = 600;
  const STEP_MS = 130;
  const BASE_MS = 220;

  const stage = document.getElementById('stage');
  const slides = Array.from(stage.querySelectorAll(':scope > .slide'));
  const mainCount = slides.filter((s) => !s.hasAttribute('data-support')).length;
  const progressBar = document.querySelector('.progress-bar');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ownLogo = ['s-cover', 's-close', 's-product', 's-question'];
  let idx = -1;

  /* ---------- Preparação de cada slide ---------- */
  slides.forEach((s, i) => {
    const support = s.hasAttribute('data-support');
    s.dataset.label = support ? 'A' + (i - mainCount + 1) : String(i + 1);
    s.querySelectorAll('[data-in]').forEach((el, j) => el.style.setProperty('--i', j));
    s.setAttribute('aria-hidden', 'true');

    const light = s.classList.contains('theme-light');
    const chrome = document.createElement('div');
    chrome.className = 'chrome';
    chrome.setAttribute('aria-hidden', 'true');
    const num = support ? 'Apoio ' + s.dataset.label : (i + 1) + ' de ' + mainCount;
    const logo = ownLogo.some((c) => s.classList.contains(c))
      ? ''
      : `<img class="chrome-logo" src="assets/logos/web/icone-${light ? 'positivo' : 'negativo'}.png" alt="">`;
    const who = SPEAKERS.find((x) => x.name === s.dataset.speaker);
    const section = support ? 'Perguntas' : (who && !s.classList.contains('s-cover') ? who.section : '');
    chrome.innerHTML = `${section ? `<span class="chrome-team">${section}</span>` : '<span></span>'}<span class="chrome-right"><span class="chrome-num">${num}</span>${logo}</span>`;
    s.appendChild(chrome);
  });

  /* ---------- Escala 1920x1080 ---------- */
  function fit() {
    const k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty('--k', k);
    stage.style.setProperty('--sx', (window.innerWidth - 1920 * k) / 2 + 'px');
    stage.style.setProperty('--sy', (window.innerHeight - 1080 * k) / 2 + 'px');
  }
  window.addEventListener('resize', fit);
  fit();

  /* ---------- Contagem animada ---------- */
  function fmt(v, dec, plain) {
    if (plain) return String(Math.round(v));
    return v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function finalText(el) {
    return fmt(parseFloat(el.dataset.count), +(el.dataset.dec || 0), el.hasAttribute('data-plain'));
  }
  function runCount(el, delay) {
    cancelAnimationFrame(el._raf);
    clearTimeout(el._wait);
    const target = parseFloat(el.dataset.count);
    const dec = +(el.dataset.dec || 0);
    const plain = el.hasAttribute('data-plain');
    if (reduced.matches || target === 0) { el.textContent = finalText(el); return; }
    const from = plain ? target - 30 : 0;
    const dur = 1300;
    el.textContent = fmt(from, dec, plain);
    el._wait = setTimeout(() => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(from + (target - from) * e, dec, plain);
        if (p < 1) el._raf = requestAnimationFrame(step);
        else el.textContent = finalText(el);
      };
      el._raf = requestAnimationFrame(step);
    }, delay);
  }
  function runCounts(slide) {
    slide.querySelectorAll('[data-count]').forEach((el) => {
      if (el.closest('[data-reveal]')) return;
      const host = el.closest('[data-in]');
      const delay = host ? (parseFloat(host.style.getPropertyValue('--i')) || 0) * STEP_MS + BASE_MS : 0;
      runCount(el, delay);
    });
  }
  function settleCounts(slide) {
    slide.querySelectorAll('[data-count]').forEach((el) => {
      cancelAnimationFrame(el._raf);
      clearTimeout(el._wait);
      el.textContent = finalText(el);
    });
  }

  /* ---------- Telas em sequência (slides 13 a 17) ---------- */
  const TAP_MS = 420;
  slides.forEach((s) => {
    const steps = Array.from(s.querySelectorAll('[data-step]')).map((el) => +el.dataset.step);
    s._max = steps.length ? Math.max(...steps) : 0;
    s._step = 0;
    s.querySelectorAll('.phone-seq').forEach((fig) => {
      const scr = Array.from(fig.querySelectorAll('.scr'));
      scr.forEach((im, i) => { if (scr[i + 1]) im.dataset.exit = scr[i + 1].dataset.enter || 'push'; });
    });
  });
  function lastUpTo(list, k) {
    let pick = null;
    list.forEach((el) => { if (+el.dataset.step <= k) pick = el; });
    return pick;
  }
  function applyStep(s, k, instant) {
    s._step = k;
    s.querySelectorAll('.phone-seq').forEach((fig) => {
      fig.classList.toggle('is-instant', !!instant);
      fig.classList.toggle('is-settled', !!instant);
      const scr = Array.from(fig.querySelectorAll('.scr'));
      const cur = lastUpTo(scr, k);
      scr.forEach((im) => {
        im.classList.toggle('is-on', im === cur);
        im.classList.toggle('is-past', !!cur && +im.dataset.step < +cur.dataset.step);
      });
      const caps = Array.from(fig.querySelectorAll('.cap'));
      const cap = lastUpTo(caps, k);
      caps.forEach((c) => c.classList.toggle('is-on', c === cap));
      if (instant) { void fig.offsetWidth; fig.classList.remove('is-instant'); }
    });
    s.querySelectorAll('[data-steps]').forEach((el) => {
      el.classList.toggle('is-dim', !el.dataset.steps.split(' ').includes(String(k)));
    });
    s.querySelectorAll('[data-reveal]').forEach((el) => {
      const show = +el.dataset.step <= k;
      const wasShown = el.classList.contains('is-shown');
      el.classList.toggle('is-shown', show);
      if (show && !wasShown) {
        el.querySelectorAll('[data-count]').forEach((c) => {
          if (instant) { cancelAnimationFrame(c._raf); clearTimeout(c._wait); c.textContent = finalText(c); }
          else runCount(c, 120);
        });
      }
    });
    renderPresenter();
  }
  function clearAuto(s) {
    if (s) clearTimeout(s._autoWait);
  }
  function scheduleAuto(s) {
    clearAuto(s);
    if (!s || s._step >= s._max) return;
    const nextEl = s.querySelector('[data-reveal][data-step="' + (s._step + 1) + '"][data-auto]');
    if (!nextEl) return;
    const ms = +nextEl.dataset.auto;
    if (ms > 0) s._autoWait = setTimeout(() => { if (slides[idx] === s) stepTo(s, s._step + 1); }, ms);
  }
  function stepTo(s, k) {
    clearTimeout(s._tapWait);
    clearAuto(s);
    const taps = s.querySelectorAll('.tap[data-step="' + k + '"]');
    s._step = k;
    if (!taps.length || reduced.matches) { applyStep(s, k); scheduleAuto(s); return; }
    taps.forEach((t) => { t.classList.remove('is-tapping'); void t.offsetWidth; t.classList.add('is-tapping'); });
    s._tapWait = setTimeout(() => { applyStep(s, k); scheduleAuto(s); }, TAP_MS);
    renderPresenter();
  }
  function next() {
    const s = slides[idx];
    if (s && s._step < s._max) { if (!T.started) startTimer(); stepTo(s, s._step + 1); }
    else userGo(idx + 1);
  }
  function prev() {
    const s = slides[idx];
    if (s && s._step > 0) { clearTimeout(s._tapWait); clearAuto(s); applyStep(s, s._step - 1); }
    else userGo(idx - 1);
  }

  /* ---------- Navegação ---------- */
  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === idx) return;
    if (idx >= 0) { settleCounts(slides[idx]); clearAuto(slides[idx]); }
    const back = n === idx - 1;
    if (slides[n]._max) { clearTimeout(slides[n]._tapWait); clearAuto(slides[n]); applyStep(slides[n], back ? slides[n]._max : 0, true); }
    idx = n;
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === n);
      s.classList.toggle('is-before', i < n);
      s.setAttribute('aria-hidden', i === n ? 'false' : 'true');
    });
    runCounts(slides[n]);
    if (!back) scheduleAuto(slides[n]);
    const p = n < mainCount ? n / (mainCount - 1) : 1;
    progressBar.style.setProperty('--p', p);
    try { history.replaceState(null, '', '#' + slides[n].dataset.label); } catch (err) { /* file:// sem histórico */ }
    renderPresenter();
  }
  function userGo(n) {
    if (!T.started && n !== idx && n > 0) startTimer();
    go(n);
  }
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    const i = slides.findIndex((s) => s.dataset.label === h);
    return i >= 0 ? i : 0;
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  }

  function onKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (e.target && e.target.closest && e.target.closest('button') && (k === ' ' || k === 'Enter')) return;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === 'Enter' || (k === ' ' && !e.shiftKey)) {
      e.preventDefault(); next();
    } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace' || (k === ' ' && e.shiftKey)) {
      e.preventDefault(); prev();
    } else if (k === 'Home') {
      e.preventDefault(); go(0);
    } else if (k === 'End') {
      e.preventDefault(); userGo(mainCount - 1);
    } else if (k === 'f' || k === 'F') {
      e.preventDefault(); toggleFullscreen();
    } else if (k === 'n' || k === 'N') {
      e.preventDefault(); openPresenter();
    } else if (k === 't' || k === 'T') {
      e.preventDefault(); toggleTimer();
    }
  }
  document.addEventListener('keydown', onKey);

  let touchX = null;
  document.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); }
    touchX = null;
  });

  /* Clique do mouse: esquerdo avança (com Shift volta), direito volta. Links e botões continuam funcionando. */
  document.addEventListener('click', (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('a, button, input, select, textarea, summary')) return;
    if (String(window.getSelection ? window.getSelection() : '').length) return;
    if (e.shiftKey) prev(); else next();
  });
  document.addEventListener('contextmenu', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('a, button, input, select, textarea, summary')) return;
    e.preventDefault();
    prev();
  });

  /* ---------- Cronômetro ---------- */
  const T = { running: false, started: false, last: 0, total: 0, per: {} };
  SPEAKERS.forEach((s) => { T.per[s.name] = 0; });

  function tick() {
    if (T.running) {
      const now = performance.now();
      const d = (now - T.last) / 1000;
      T.last = now;
      T.total += d;
      const sp = slides[idx] && slides[idx].dataset.speaker;
      if (sp && sp in T.per) T.per[sp] += d;
    }
    renderClock();
  }
  function startTimer() { T.started = true; T.running = true; T.last = performance.now(); }
  function toggleTimer() {
    if (T.running) { tick(); T.running = false; } else startTimer();
    renderClock();
  }
  function resetTimer() {
    T.running = false; T.started = false; T.total = 0;
    SPEAKERS.forEach((s) => { T.per[s.name] = 0; });
    renderClock();
  }
  setInterval(tick, 250);

  const mmss = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  /* ---------- Modo apresentador ---------- */
  let pw = null;
  const $ = (id) => pw.document.getElementById(id);

  function openPresenter() {
    if (pw && !pw.closed && pw.document.getElementById('pr-speaker')) { pw.focus(); return; }
    pw = window.open('', 'rotape-apresentador', 'width=1280,height=800');
    if (!pw) {
      window.alert('O navegador bloqueou a janela do apresentador. Permita pop-ups para este arquivo e aperte N de novo.');
      return;
    }
    const cssHref = new URL('styles.css', location.href).href;
    const sprite = document.querySelector('.sprite').outerHTML;
    pw.document.open();
    pw.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Apresentador, RotApé</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${cssHref}"></head>
<body class="presenter">${sprite}
<header class="pr-head">
  <div class="pr-who"><span class="pr-speaker" id="pr-speaker"></span><span class="pr-topic" id="pr-topic"></span></div>
  <div class="pr-clock"><span class="pr-time" id="pr-time">0:00</span><span class="pr-limit" id="pr-limit"></span></div>
  <div class="pr-buttons">
    <button type="button" class="pr-btn" id="pr-prev">Anterior</button>
    <button type="button" class="pr-btn pr-btn-main" id="pr-next">Próximo</button>
    <button type="button" class="pr-btn" id="pr-toggle">Iniciar</button>
    <button type="button" class="pr-btn" id="pr-reset">Zerar</button>
  </div>
</header>
<div class="pr-body">
  <section class="pr-notes" aria-label="Notas do slide atual">
    <p class="pr-slide" id="pr-slide"></p>
    <ul class="pr-keys" id="pr-keys"></ul>
    <div class="pr-text" id="pr-text"></div>
  </section>
  <aside class="pr-side">
    <span class="pr-label">Próximo slide</span>
    <div class="pr-preview" id="pr-preview"><div class="pr-preview-stage" id="pr-pv"></div></div>
    <p class="pr-next-who" id="pr-next-who"></p>
    <span class="pr-label">Tempo de cada integrante</span>
    <dl class="pr-board" id="pr-board"></dl>
    <p class="pr-total" id="pr-total"></p>
    <p class="pr-help">Setas, espaço ou Page Down passam o slide. T inicia ou pausa o cronômetro. Home volta à capa. A tela cheia (F) é na janela dos slides.</p>
  </aside>
</div>
</body></html>`);
    pw.document.close();
    pw.document.addEventListener('keydown', onKey);
    pw.addEventListener('resize', scalePreview);
    if (pw.ResizeObserver) new pw.ResizeObserver(scalePreview).observe($('pr-preview'));
    $('pr-prev').addEventListener('click', () => userGo(idx - 1));
    $('pr-next').addEventListener('click', () => userGo(idx + 1));
    $('pr-toggle').addEventListener('click', toggleTimer);
    $('pr-reset').addEventListener('click', () => {
      if (pw.confirm('Zerar o cronômetro de todos os integrantes?')) resetTimer();
    });
    renderPresenter();
    pw.focus();
  }

  function scalePreview() {
    if (!pw || pw.closed) return;
    const wrap = $('pr-preview');
    const pv = $('pr-pv');
    if (wrap && pv) pv.style.transform = `scale(${wrap.clientWidth / 1920})`;
  }

  function renderPresenter() {
    if (!pw || pw.closed || !pw.document.getElementById('pr-speaker')) return;
    const s = slides[idx];
    const sp = s.dataset.speaker;
    const info = SPEAKERS.find((x) => x.name === sp);
    $('pr-speaker').textContent = sp || 'Perguntas da banca';
    $('pr-topic').textContent = info ? info.topic : 'Slides de apoio, fora do tempo';
    const label = s.hasAttribute('data-support') ? 'Apoio ' + s.dataset.label : 'Slide ' + (idx + 1) + ' de ' + mainCount;
    const screens = s._max ? ' · tela ' + (s._step + 1) + ' de ' + (s._max + 1) : '';
    $('pr-slide').textContent = label + ': ' + (s.dataset.title || '') + screens;

    const notes = s.querySelector('.notes');
    const keys = notes && notes.dataset.keys ? notes.dataset.keys.split('|') : [];
    const ul = $('pr-keys');
    ul.replaceChildren(...keys.map((k) => { const li = pw.document.createElement('li'); li.textContent = k; return li; }));
    $('pr-text').innerHTML = notes ? notes.innerHTML : '';

    const pv = $('pr-pv');
    const next = slides[idx + 1];
    if (next) {
      const c = next.cloneNode(true);
      c.querySelectorAll('img').forEach((im, j) => {
        const src = next.querySelectorAll('img')[j];
        if (src) im.setAttribute('src', src.src);
      });
      c.classList.add('is-active');
      c.classList.remove('is-before');
      c.removeAttribute('aria-hidden');
      pv.replaceChildren(pw.document.importNode(c, true));
      const nsp = next.dataset.speaker;
      $('pr-next-who').textContent = nsp && nsp !== sp ? 'No próximo slide, ' + nsp + ' começa a falar' : (!nsp && sp ? 'Depois daqui, só slides de apoio' : '');
    } else {
      pv.replaceChildren();
      $('pr-next-who').textContent = 'Último slide';
    }
    scalePreview();
    pw.requestAnimationFrame(scalePreview);
    renderClock();
  }

  function renderClock() {
    if (!pw || pw.closed || !pw.document.getElementById('pr-time')) return;
    const sp = slides[idx] && slides[idx].dataset.speaker;
    const info = SPEAKERS.find((x) => x.name === sp);
    const t = info ? T.per[sp] : T.total;
    const limit = info ? info.limit : TOTAL_LIMIT;
    const time = $('pr-time');
    time.textContent = mmss(t);
    time.classList.toggle('is-over', t > limit);
    time.classList.toggle('is-warn', t <= limit && t > limit - 15);
    $('pr-limit').textContent = t > limit
      ? 'passou ' + mmss(t - limit) + ' do limite de ' + mmss(limit)
      : (info ? 'limite de ' + sp + ': ' : 'tempo total, limite: ') + mmss(limit);

    const board = $('pr-board');
    const frag = pw.document.createDocumentFragment();
    SPEAKERS.forEach((s) => {
      const dt = pw.document.createElement('dt');
      dt.textContent = s.name;
      if (s.name === sp) dt.className = 'is-now';
      const dd = pw.document.createElement('dd');
      dd.textContent = mmss(T.per[s.name]) + ' de ' + mmss(s.limit);
      if (T.per[s.name] > s.limit) dd.className = 'is-over';
      frag.append(dt, dd);
    });
    board.replaceChildren(frag);
    $('pr-total').textContent = 'Total: ' + mmss(T.total) + ' de ' + mmss(TOTAL_LIMIT) + ' (meta 9:00)';
    $('pr-toggle').textContent = T.running ? 'Pausar' : (T.started ? 'Continuar' : 'Iniciar');
  }

  window.addEventListener('beforeunload', () => { if (pw && !pw.closed) pw.close(); });
  window.addEventListener('hashchange', () => go(fromHash()));

  go(fromHash());
})();
