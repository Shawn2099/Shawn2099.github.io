(function () {
  var root = document.documentElement;
  root.classList.add('ready');

  // theme toggle
  var btn = document.querySelector('.theme');
  var metas = document.querySelectorAll('meta[name="theme-color"]');
  function applyTheme(t) {
    root.dataset.theme = t;
    if (btn) btn.setAttribute('aria-pressed', String(t === 'dark'));
    metas.forEach(function (m) { m.setAttribute('content', t === 'dark' ? '#111214' : '#F7F7F4'); });
  }
  applyTheme(root.dataset.theme || 'light');
  if (btn) btn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // header hairline once the page scrolls
  var top = document.querySelector('.top');
  var onScroll = function () { if (top) top.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  // gentle reveal; CSS shows everything anyway if this never runs
  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
