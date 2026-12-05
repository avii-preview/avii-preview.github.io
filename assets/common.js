/* Shared behavior for inner pages */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn) {
    btn.addEventListener('click', () => { const o = nav.classList.toggle('is-open'); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', false); btn.textContent = 'Menu'; }));
  }

  requestAnimationFrame(() => document.body.classList.add('is-ready'));

  /* Page-hero motifs: a different Transparency Layer per page */
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); p && p.appendChild(n); return n; };
  const AR = 'M0 0L536 0L522 40L510 80L590 80L586 112L560 160L548 208L542 240L518 280L488 320L458 368L440 400L428 448L410 496L422 528L416 560L70 560L70 472L17 458L23 176Z';
  const motifs = {
    columns(g) { // colonnade elevation
      el('path', { d: 'M20 520H580M40 500H560M60 486H540', class: 'm' }, g);
      for (let i = 0; i < 7; i++) { const x = 80 + i * 72; el('path', { d: `M${x} 486V170M${x + 26} 486V170M${x - 6} 170h38M${x - 6} 486h38`, class: i % 3 ? 'm f' : 'm' }, g); for (let k = 1; k < 4; k++) el('path', { d: `M${x + k * 6.5} 180V476`, class: 'm f' }, g); }
      el('path', { d: 'M50 170H550V140H50ZM40 140L300 40L560 140', class: 'm' }, g);
      el('path', { d: 'M90 132L300 58L510 132', class: 'm f' }, g);
    },
    documents(g) { // stacked translucent sheets
      for (let i = 0; i < 6; i++) { const o = i * 22; el('path', { d: `M${150 + o} ${70 + o}h300v390h-300Z`, class: i === 5 ? 'm sheet' : 'm f sheet' }, g); }
      for (let l = 0; l < 12; l++) el('path', { d: `M${290} ${250 + l * 18}h${l % 4 === 3 ? 150 : 240}`, class: 'm f' }, g);
      el('path', { d: 'M290 210h200', class: 'm accent' }, g);
    },
    map(g) {
      const s = el('g', { transform: 'translate(40 20) scale(.88)' }, g);
      for (let x = 0; x <= 600; x += 60) el('path', { d: `M${x} -20V580`, class: 'm f' }, s);
      for (let y = 0; y <= 560; y += 80) el('path', { d: `M-20 ${y}H620`, class: 'm f' }, s);
      el('path', { d: AR, class: 'm strong' }, s);
      const lx = (-92.2896 + 94.62) * 120, ly = (36.5 - 34.7465) * 160;
      el('circle', { cx: lx, cy: ly, r: 5, class: 'm accent' }, s);
    },
    index(g) { // card catalogue
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 70 + c * 160, y = 60 + r * 110; el('path', { d: `M${x} ${y}h140v90h-140Z`, class: (r + c) % 4 ? 'm f' : 'm' }, g); el('path', { d: `M${x + 14} ${y + 22}h${60 + ((r * 3 + c) % 4) * 14}M${x + 14} ${y + 40}h90`, class: 'm f' }, g); }
      el('path', { d: 'M230 170h140v90h-140Z', class: 'm accent' }, g);
    },
    journal(g) {
      el('path', { d: 'M120 60h360v460H120Z', class: 'm' }, g);
      el('path', { d: 'M150 120h300M150 150h220', class: 'm' }, g);
      for (let l = 0; l < 14; l++) el('path', { d: `M150 ${200 + l * 20}h${l % 5 === 4 ? 160 : 300}`, class: 'm f' }, g);
      el('path', { d: 'M150 100h40', class: 'm accent' }, g);
    },
    catalogue(g) { // a row of index drawers, one pulled open
      el('path', { d: 'M20 230H1180', class: 'm' }, g);
      for (let i = 0; i < 10; i++) { const x = 40 + i * 114, up = i === 6 ? -46 : 0; el('path', { d: `M${x} ${120 + up}h100v100h-100Z`, class: i === 6 ? 'm accent' : (i % 3 ? 'm f' : 'm') }, g); el('path', { d: `M${x + 30} ${146 + up}h40v16h-40Z`, class: 'm f' }, g); el('path', { d: `M${x + 40} ${190 + up}h20`, class: 'm' }, g); }
      for (let k = 0; k < 4; k++) el('path', { d: `M${734 + k * 8} ${30 + k * 10}h${84 - k * 8}v40`, class: 'm f' }, g);
      el('path', { d: 'M20 110H1180', class: 'm f' }, g);
    },
    paths(g) { // converging lines: local → state
      for (let i = 0; i < 9; i++) el('path', { d: `M${40 + i * 65} 520C${40 + i * 65} 360 300 300 300 120`, class: i === 4 ? 'm accent' : 'm f' }, g);
      el('circle', { cx: 300, cy: 110, r: 10, class: 'm' }, g);
      el('path', { d: 'M20 520H580', class: 'm' }, g);
    },
  };
  document.querySelectorAll('[data-motif]').forEach(svg => {
    const g = el('g', {}, svg); (motifs[svg.dataset.motif] || (() => {}))(g);
    g.querySelectorAll('path,circle').forEach((p, i) => { p.setAttribute('pathLength', 1); if (!reduce) p.style.animationDelay = (0.15 + i * 0.025) + 's'; });
  });

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .1 });
  document.querySelectorAll('.rv').forEach(n => io.observe(n));

  /* Table of contents: active section */
  const toc = document.querySelectorAll('.toc a');
  if (toc.length) {
    const secs = [...toc].map(a => document.querySelector(a.getAttribute('href')));
    const spy = () => { let i = 0; secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) i = k; }); toc.forEach((a, k) => a.classList.toggle('is-active', k === i)); };
    addEventListener('scroll', spy, { passive: true }); spy();
  }

  /* Lite video embeds */
  document.addEventListener('click', e => {
    const b = e.target.closest('.vid__frame'); if (!b || b.querySelector('iframe')) return;
    b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  });
})();
