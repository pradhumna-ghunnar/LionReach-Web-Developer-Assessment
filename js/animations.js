// Scroll reveal and number count-up. Skipped if the visitor has turned animations off.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm && 'IntersectionObserver' in window) {
  // 1. Fade and slide up when a block scrolls into view
  const items = document.querySelectorAll('main h2, .card, .slider, .stats > div, details, .split > div > .photo, .ticks li, .chips li, .field, .foot > *');

  const reveal = new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('wait');
      entry.target.animate(
        [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: order++ * 100, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
      );
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  items.forEach(el => {
    if (el.closest('.hero') || el.id === 'success') return;
    el.classList.add('wait');
    reveal.observe(el);
  });

  // 2. Count numbers up, for example 0 to 430
  const count = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const [, number, suffix] = el.textContent.match(/(\d+)(.*)/);
      const start = performance.now();
      const step = now => {
        const progress = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(number * (1 - (1 - progress) ** 3)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      count.unobserve(el);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stats dd').forEach(el => count.observe(el));
}
