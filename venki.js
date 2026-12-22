// Карусель венков:
// ПК — бесконечная автопрокрутка + пауза при наведении.
// Мобильные — свайп пальцем без автопрокрутки.

(function () {
  const carousel = document.getElementById('venkiCarousel');
  if (!carousel) return;

  const track = carousel.querySelector('.venki-track');
  if (!track) return;

  const items = Array.from(track.children);
  if (!items.length) return;

  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  // Дублируем только для ПК-автопрокрутки
  if (!isTouch) {
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    carousel.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    carousel.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });
    carousel.addEventListener('focusin', () => {
      track.style.animationPlayState = 'paused';
    });
    carousel.addEventListener('focusout', () => {
      track.style.animationPlayState = 'running';
    });
  }
})();