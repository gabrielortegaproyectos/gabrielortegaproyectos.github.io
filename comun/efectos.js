// Efectos compartidos por las dos propuestas: tema, ojos que siguen el cursor,
// índice que marca la sección visible y halo opcional. Sin dependencias.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Tema claro/oscuro: respeta el sistema y recuerda la elección.
  try { const t = localStorage.getItem('tema'); if (t) root.dataset.theme = t; } catch (e) {}
  document.querySelectorAll('[data-tema]').forEach(btn => btn.addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('tema', root.dataset.theme); } catch (e) {}
  }));

  // Ojos: las pupilas miran el cursor y parpadean cada tanto.
  const ojos = [...document.querySelectorAll('[data-ojos]')];
  const MAX = 4.5; // desplazamiento máximo de la pupila, en unidades del viewBox
  function mirar(x, y) {
    ojos.forEach(svgWrap => {
      const svg = svgWrap.querySelector('svg');
      const r = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const sx = r.width / vb.width, sy = r.height / vb.height;
      svg.querySelectorAll('.pupila').forEach(p => {
        const cx = r.left + p.cx.baseVal.value * sx;
        const cy = r.top + p.cy.baseVal.value * sy;
        const dx = x - cx, dy = y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(MAX, d / 40);
        p.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px)`;
      });
    });
  }
  if (ojos.length && !reduce) {
    if (finePointer) addEventListener('pointermove', e => mirar(e.clientX, e.clientY), { passive: true });
    // En pantallas táctiles miran hacia donde se toca.
    addEventListener('pointerdown', e => mirar(e.clientX, e.clientY), { passive: true });
  }
  if (ojos.length && !reduce) {
    const parpadear = () => {
      ojos.forEach(o => o.classList.add('parpadeo'));
      setTimeout(() => ojos.forEach(o => o.classList.remove('parpadeo')), 140);
      setTimeout(parpadear, 3500 + Math.random() * 4000);
    };
    setTimeout(parpadear, 2500);
  }

  // Índice: la burbuja de la sección visible queda rellena, como en una hoja de respuestas.
  const enlaces = new Map();
  document.querySelectorAll('[data-indice] a[href^="#"]').forEach(a => enlaces.set(a.getAttribute('href').slice(1), a));
  if (enlaces.size && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (!en.isIntersecting) return;
        enlaces.forEach(a => a.removeAttribute('aria-current'));
        enlaces.get(en.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    enlaces.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Halo muy tenue que sigue al cursor (solo si la página lo pide).
  if (document.body.hasAttribute('data-halo') && finePointer && !reduce) {
    addEventListener('pointermove', e => {
      document.body.style.setProperty('--mx', e.clientX + 'px');
      document.body.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }
})();
