// The loupe over the painting: it opens once in the hero, then follows the secret being read (computers only, phones show a loupe in each card).
(() => {
  const hero = document.querySelector('.reveal'), canvas = document.getElementById('canvas'), items = [...document.querySelectorAll('.secrets li')];
  if (hero) new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); setTimeout(() => hero.classList.add('on'), 500); } }, { threshold: .5 }).observe(hero);
  if (!canvas || !items.length) return;
  const lenses = [...canvas.querySelectorAll('.lens')], wide = matchMedia('(min-width:900px)');
  let cur = -2;
  const pick = () => {
    let n = -1;
    if (wide.matches) {
      const mid = innerHeight / 2;
      const top = items[0].getBoundingClientRect().top, bottom = items[items.length - 1].getBoundingClientRect().bottom;
      if (top < mid && bottom > 0) n = items.reduce((b, li, i) => li.getBoundingClientRect().top < mid ? i : b, 0);
    }
    if (n === cur) return;
    cur = n;
    canvas.classList.toggle('zoomed', n >= 0);
    lenses.forEach((l, i) => l.classList.toggle('on', i === n));
    items.forEach((li, i) => li.classList.toggle('now', i === Math.max(n, 0)));
  };
  let busy = false;
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(() => { busy = false; pick(); }); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); pick();
})();
