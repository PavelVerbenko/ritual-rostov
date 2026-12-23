(function () {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mainNav');
  if (!burger || !nav) return;

  const close = () => {
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  // Закрывать при клике по пункту
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

  // Закрывать по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Если окно расширили до десктопа — сбросить состояние
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) close();
  });
})();