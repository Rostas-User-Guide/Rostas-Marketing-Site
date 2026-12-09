
/* Guided replacement on the Roster Board: each step shows a screenshot, outlines where to click
   and says what to do in a speech bubble. Spot boxes are in screenshot pixels (1632 x 820). */
(function(){
  var root = document.getElementById('rbw'); if (!root) return;
  var W = 1632, H = 820;
  var stage = root.querySelector('.rbw-stage'), shots = [].slice.call(root.querySelectorAll('.rbw-shot'));
  var spot = root.querySelector('.rbw-spot'), bub = root.querySelector('.rbw-bubble');
  var num = root.querySelector('.rbw-n'), say = root.querySelector('.rbw-say');
  var again = root.querySelector('.rbw-again'), start = root.querySelector('.rbw-start');
  var bar = root.querySelector('.rbw-bar'), closeBtn = root.querySelector('.rbw-close'), scroller = root.querySelector('.rbw-scroll');
  var phoneMq = window.matchMedia('(max-width: 760px), (max-height: 500px)'), full = false, pushed = false, wentFull = false;
  var STEPS = [
    { shot: 1, spot: [327, 260, 171, 68], label: 'Sophie Anderson, Baking and Morning Tea, Sunday 13 December',
      say: 'Sophie can’t make it on Sun 13 Dec. Click her card.' },
    { shot: 2, spot: [1318, 215, 98, 32], label: 'Replace',
      say: 'Everything you can do for Sophie’s spot is in this bar. Click Replace.' },
    { shot: 3, spot: [890, 315, 171, 64], label: 'Tom Bradshaw',
      say: 'Rostas lists the best fits first, with how recently each person was on. Click Tom Bradshaw.' },
    { shot: 4, spot: [327, 336, 171, 68], done: true,
      say: 'Done. Tom has Sophie’s place, and he’ll be told when the roster is sent.' }
  ];
  var cur = -1;
  function pct(v, t) { return (v / t * 100) + '%'; }
  function place() {
    if (cur < 0) return;
    var s = STEPS[cur].spot, sw = stage.clientWidth, sh = stage.clientHeight, k = sw / W;
    var cx = (s[0] + s[2] / 2) * k, top = s[1] * k, bot = (s[1] + s[3]) * k;
    var bw = bub.offsetWidth, bh = bub.offsetHeight;
    var left = Math.max(8, Math.min(sw - bw - 8, cx - bw / 2));
    var below = bot + 12 + bh <= sh - 4 || top - 12 - bh < 4;
    bub.setAttribute('data-side', below ? 'below' : 'above');
    bub.style.left = left + 'px';
    bub.style.top = (below ? bot + 12 : top - 12 - bh) + 'px';
    bub.style.setProperty('--ax', Math.max(16, Math.min(bw - 16, cx - left)) + 'px');
    if (full) follow(Math.min(s[0] * k, left), Math.min(top, bub.offsetTop), Math.max((s[0] + s[2]) * k, left + bw), Math.max(bot, bub.offsetTop + bh));
  }
  /* Full screen on phones: scroll the board so the outlined spot and the speech bubble are both in view. */
  function follow(x1, y1, x2, y2) {
    var pad = 12, vw = scroller.clientWidth, vh = scroller.clientHeight;
    var x = (x1 + x2) / 2 + pad - vw / 2, y = (y1 + y2) / 2 + pad - vh / 2;
    if (x2 - x1 > vw - 2 * pad) x = x1 + pad - 8;
    if (y2 - y1 > vh - 2 * pad) y = y1 + pad - 8;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { scroller.scrollTo({ left: Math.max(0, x), top: Math.max(0, y), behavior: still ? 'auto' : 'smooth' }); }
    catch (e) { scroller.scrollLeft = Math.max(0, x); scroller.scrollTop = Math.max(0, y); }
  }
  function reset() {
    cur = -1; spot.hidden = true; bub.hidden = true; start.hidden = false;
    shots.forEach(function(im){ im.classList.toggle('is-on', im.getAttribute('data-shot') === '1'); });
  }
  function openFull() {
    full = true; root.classList.add('is-full'); bar.hidden = false;
    /* The board is shown much bigger here, so ask for the full-size pictures rather than the phone copies. */
    shots.forEach(function(im){ if (im.hasAttribute('srcset')) { im.setAttribute('data-sizes', im.getAttribute('sizes') || ''); im.sizes = '1600px'; } });
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Roster Board demo');
    document.documentElement.classList.add('rbw-lock');
    try { history.pushState({ rbw: 1 }, ''); pushed = true; } catch (e) {}
    var turn = function(){ wentFull = true; try { screen.orientation.lock('landscape').catch(function(){}); } catch (e) {} };
    try {
      if (root.requestFullscreen) root.requestFullscreen({ navigationUI: 'hide' }).then(turn).catch(function(){});
      else if (root.webkitRequestFullscreen) { root.webkitRequestFullscreen(); wentFull = true; }
    } catch (e) {}
  }
  function closeFull(fromBack) {
    if (!full) return;
    full = false; root.classList.remove('is-full'); bar.hidden = true;
    shots.forEach(function(im){ if (im.hasAttribute('data-sizes')) { im.sizes = im.getAttribute('data-sizes'); im.removeAttribute('data-sizes'); } });
    root.removeAttribute('role'); root.removeAttribute('aria-modal'); root.removeAttribute('aria-label');
    document.documentElement.classList.remove('rbw-lock');
    try { if (document.fullscreenElement === root) document.exitFullscreen().catch(function(){}); else if (document.webkitFullscreenElement === root) document.webkitExitFullscreen(); } catch (e) {}
    try { screen.orientation.unlock(); } catch (e) {}
    wentFull = false; reset();
    if (pushed) { pushed = false; if (!fromBack) try { history.back(); } catch (e) {} }
    start.focus({ preventScroll: true });
  }
  closeBtn.addEventListener('click', function(){ closeFull(false); });
  document.addEventListener('keydown', function(e){ if (full && e.key === 'Escape') { e.preventDefault(); closeFull(false); } });
  window.addEventListener('popstate', function(){ if (full) { pushed = false; closeFull(true); } });
  function fsGone(){ if (full && wentFull && !document.fullscreenElement && !document.webkitFullscreenElement) closeFull(false); }
  document.addEventListener('fullscreenchange', fsGone);
  document.addEventListener('webkitfullscreenchange', fsGone);
  function show(i, focus) {
    cur = i; var st = STEPS[i], s = st.spot;
    shots.forEach(function(im){ im.classList.toggle('is-on', +im.getAttribute('data-shot') === st.shot); });
    spot.hidden = false;
    spot.style.left = pct(s[0], W); spot.style.top = pct(s[1], H);
    spot.style.width = pct(s[2], W); spot.style.height = pct(s[3], H);
    spot.classList.toggle('is-done', !!st.done);
    spot.disabled = !!st.done;
    if (st.label) spot.setAttribute('aria-label', st.label); else spot.removeAttribute('aria-label');
    num.textContent = st.done ? 'Done' : 'Step ' + (i + 1) + ' of 3';
    say.textContent = st.say;
    again.hidden = !st.done;
    bub.hidden = false;
    place();
    if (focus) (st.done ? again : spot).focus({ preventScroll: true });
  }
  start.addEventListener('click', function(){
    shots.forEach(function(im){ im.loading = 'eager'; });
    if (phoneMq.matches) openFull();
    start.hidden = true; show(0, true);
    if (full) setTimeout(place, 350);
  });
  spot.addEventListener('click', function(e){ e.stopPropagation(); if (cur < STEPS.length - 1) show(cur + 1, true); });
  again.addEventListener('click', function(e){ e.stopPropagation(); show(0, true); });
  stage.addEventListener('click', function(e){
    if (cur < 0 || STEPS[cur].done || bub.contains(e.target)) return;
    bub.classList.remove('nudge'); void bub.offsetWidth; bub.classList.add('nudge');
  });
  window.addEventListener('resize', place);
})();
