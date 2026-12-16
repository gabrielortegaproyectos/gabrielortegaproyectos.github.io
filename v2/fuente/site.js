// Tema claro u oscuro: respeta el sistema y recuerda la elección. Sin dependencias.
(() => {
  const root = document.documentElement;
  try { const t = localStorage.getItem('tema'); if (t) root.dataset.theme = t; } catch (e) {}
  document.querySelectorAll('[data-tema]').forEach(btn => btn.addEventListener('click', () => {
    const oscuro = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = oscuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', root.dataset.theme); } catch (e) {}
  }));
})();
