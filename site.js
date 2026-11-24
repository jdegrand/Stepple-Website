// Meadow follows the visitor's time of day, like the app. Runs in <head> so the page never flashes the wrong look.
(function () {
  var h = new Date().getHours();
  document.documentElement.dataset.theme = h < 6 || h >= 20 ? 'meadow_night' : h < 8 || h >= 18 ? 'meadow_golden' : 'meadow_day';
})();
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement, meadow = root.dataset.theme;
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (id) { return document.getElementById(id); };
  // The browser's own bar takes the top color of the scene.
  function tint() { document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--top').trim(); }
  tint();
  if (!$('petb')) return; // the rest is the home page

  // Theme picker
  var panel = $('themes'), open = $('themeb');
  function pick(b) {
    root.dataset.theme = b.dataset.t || meadow; tint();
    document.querySelectorAll('.sw').forEach(function (s) { s.setAttribute('aria-pressed', s === b); });
    $('tname').textContent = b.getAttribute('aria-label');
    $('ttag').textContent = b.dataset.t ? 'Stepple+' : 'Free';
    $('ttag').className = b.dataset.t ? 'tag plus' : 'tag';
  }
  document.querySelectorAll('.sw').forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
  function toggle(on) { panel.classList.toggle('open', on); open.setAttribute('aria-expanded', on); }
  open.addEventListener('click', function () { var on = !panel.classList.contains('open'); if (on) scrollTo(0, 0); toggle(on); });
  $('themex').addEventListener('click', function () { toggle(false); open.focus(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  // Hatch: a random pet in a random color. Second number: empty space under the sprite, in % of its height.
  var pets = [['sparkle', 'Sparkle', 11.5], ['figgy', 'Figgy', 13], ['pancakes', 'Pancakes', 12], ['clinton', 'Clinton', 14], ['plato', 'Plato', 10.9], ['couscous', 'Couscous', 9], ['dash', 'Dash', 15.9], ['fuzzy', 'Fuzzy', 13], ['mittens', 'Mittens', 10.9], ['squash', 'Squash', 14], ['koko', 'Koko', 8], ['pebbles', 'Pebbles', 14], ['putter', 'Putter', 14.9], ['jarvis', 'Jarvis', 17]];
  var petb = $('petb'), body = petb.querySelector('.body'), blink = petb.querySelector('.bl'), last = 'sparkle', busy = false;
  function pop() { petb.classList.remove('pop'); void petb.offsetWidth; petb.classList.add('pop'); }
  $('hatch').addEventListener('click', function () {
    if (busy) return; busy = true; toggle(false);
    var p; do { p = pets[Math.floor(Math.random() * pets.length)]; } while (p[0] === last); last = p[0];
    var next = new Image(); next.src = '/assets/pets/' + p[0] + '.webp';
    function show() {
      body.src = next.src; blink.src = '/assets/pets/' + p[0] + '-blink.webp';
      petb.style.setProperty('--bp', p[2]); petb.style.setProperty('--hue', Math.floor(Math.random() * 360) + 'deg');
      $('pname').textContent = p[1]; petb.setAttribute('aria-label', p[1]); $('say').textContent = p[1] + ' hatched!';
      petb.classList.remove('hatching'); if (!calm.matches) pop(); busy = false;
    }
    if (calm.matches) return show();
    petb.classList.add('hatching'); setTimeout(show, 1500);
  });
  petb.addEventListener('click', function () { if (!calm.matches && !busy) pop(); });

  // Page wash and current tab
  var links = [].slice.call(document.querySelectorAll('.tabs a')), waiting = false;
  function onScroll() {
    waiting = false;
    root.style.setProperty('--w', Math.min(1, scrollY / (innerHeight * .55)).toFixed(3));
    if (scrollY > innerHeight * .5) toggle(false);
    var cur = links[0];
    links.forEach(function (a) { var s = document.querySelector(a.hash); if (s && s.getBoundingClientRect().top < innerHeight * .5) cur = a; });
    if (innerHeight + scrollY >= root.scrollHeight - 4) cur = links[links.length - 1];
    links.forEach(function (a) { a === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', function () { if (!waiting) { waiting = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll); onScroll();
});
