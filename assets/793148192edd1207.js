
(function(){
  var root = document.getElementById('appdemo'); if (!root) return;
  var steps = [].slice.call(root.querySelectorAll('.appdemo-step'));
  var screens = [].slice.call(root.querySelectorAll('.ad-screen:not(.ad-subscreen)'));
  var notesEl = root.querySelector('#ad-screen-notes'), respModal = root.querySelector('[data-resp-modal]');
  var caption = root.querySelector('.appdemo-caption');
  
  var cur = 0;
  var tryit = root.querySelector('[data-tryit]');
  var TRYIT = ['Try it: tap Respond', 'Try it: tap Yes or Sorry', 'Try it: tap Can’t make it', 'Try it: tap a date to change it'];
  root.querySelector('.appdemo-phone').addEventListener('click', function(e){ if (e.target.closest('button')) root.classList.add('is-touched'); });
  
  function go(i){
    cur = i;
    steps.forEach(function(s,k){ s.classList.toggle('is-active', k===i); s.querySelector('.appdemo-tab').setAttribute('aria-current', k===i ? 'step' : 'false'); });
    screens.forEach(function(s,k){ s.hidden = k!==i; s.scrollTop = 0; }); notesEl.hidden = true; respModal.hidden = true; if (i===0) screens[0].scrollTop = screens[0].scrollHeight;
    caption.textContent = steps[i].querySelector('.appdemo-side').textContent;
    tryit.textContent = TRYIT[i];
    if (typeof markTab === 'function') markTab(['home','alerts','roster','away'][i]); showSub('');
  }
  steps.forEach(function(s,k){ s.querySelector('.appdemo-tab').addEventListener('click', function(){ go(k); }); });
  requestAnimationFrame(function(){ screens[0].scrollTop = screens[0].scrollHeight; });
  window.addEventListener('load', function(){ if (cur===0) screens[0].scrollTop = screens[0].scrollHeight; });
  root.querySelector('[data-next]').addEventListener('click', function(){ go((cur+1)%4); });
  var TABCAP = { news: 'News: this week’s news sheet, in the same app as the roster.', casts: 'Casts: Sunday messages to listen to again, any time.' };
  function showSub(k){ ['news','casts'].forEach(function(n){ var s = root.querySelector('#ad-screen-' + n); s.hidden = n !== k; s.scrollTop = 0; }); }
  function openSub(k){
    go(0); cur = -1; screens[0].hidden = true; showSub(k); markTab(k);
    steps.forEach(function(s){ s.classList.remove('is-active'); s.querySelector('.appdemo-tab').setAttribute('aria-current','false'); });
    caption.textContent = TABCAP[k]; tryit.textContent = 'Try it: tap the icons along the bottom';
  }
  root.querySelectorAll('[data-play]').forEach(function(b){ b.addEventListener('click', function(){
    var on = !b.classList.contains('is-playing');
    root.querySelectorAll('[data-play]').forEach(function(o){ var y = on && o === b; o.classList.toggle('is-playing', y); o.querySelector('[data-play-word]').textContent = y ? 'Playing' : 'Play'; });
  }); });
  function showHome(){ go(0); var f = screens[0].querySelector('.ad-navpill'); if (f) f.focus(); }
  function openCant(date){ go(2); var b = root.querySelector('.ad-rcard[data-date="'+date+'"] [data-cant]'); if (b && !b.hidden) b.click(); }
  root.querySelector('[data-home-notes]').addEventListener('click', function(){ go(0); screens[0].hidden = true; notesEl.hidden = false; markTab('alerts'); notesEl.scrollTop = 0; notesEl.querySelector('.ad-back').focus(); });
  var respBtn = root.querySelector('[data-home-resp]'), respNote = root.querySelector('[data-home-resp-note]');
  function closeResp(){ respModal.hidden = true; if (!respBtn.hidden) respBtn.focus(); }
  respBtn.addEventListener('click', function(){ respModal.hidden = false; respModal.querySelector('[data-resp="yes"]').focus(); });
  respModal.querySelector('[data-resp-close]').addEventListener('click', closeResp);
  respModal.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeResp(); });
  respModal.querySelectorAll('[data-resp]').forEach(function(b){ b.addEventListener('click', function(){
    respNote.textContent = b.getAttribute('data-resp') === 'yes' ? 'You’re rostered in! Thanks for stepping up.' : 'Thanks for letting us know. That’s all good.';
    respNote.hidden = false; respBtn.parentNode.hidden = true; respModal.hidden = true; respNote.setAttribute('tabindex','-1'); respNote.focus();
  }); });
  root.querySelectorAll('[data-home]').forEach(function(b){ b.addEventListener('click', showHome); });
  var mockTabs = [].slice.call(root.querySelectorAll('[data-mock-tab]'));
  function markTab(k){ mockTabs.forEach(function(t){ var on = t.getAttribute('data-mock-tab')===k; t.classList.toggle('is-on', on); if (on) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current'); }); }
  mockTabs.forEach(function(t){ t.addEventListener('click', function(){ var k = t.getAttribute('data-mock-tab'); if (k==='news' || k==='casts') openSub(k); else if (k==='roster') go(2); else if (k==='away') go(3); else root.querySelector('[data-home-notes]').click(); markTab(k); }); });
  root.querySelectorAll('[data-home-go]').forEach(function(b){ b.addEventListener('click', function(){ go(parseInt(b.getAttribute('data-home-go'),10)); }); });
  root.querySelectorAll('[data-home-cant]').forEach(function(b){ b.addEventListener('click', function(){ openCant(b.getAttribute('data-home-cant')); }); });

  var q = root.querySelector('.ad-ask-q');
  root.querySelectorAll('[data-ask]').forEach(function(b){ b.addEventListener('click', function(){
    q.hidden = true; var r = root.querySelector('[data-result="'+b.getAttribute('data-ask')+'"]'); r.hidden = false; r.focus();
  }); });
  root.querySelectorAll('[data-reset]').forEach(function(b){ b.addEventListener('click', function(){
    root.querySelectorAll('[data-result]').forEach(function(r){ r.hidden = true; }); q.hidden = false; q.querySelector('[data-ask="yes"]').focus();
  }); });

  var modal = root.querySelector('#ad-screen-3 .ad-modal'), mDate = modal.querySelector('[data-cant-date]'), activeCard = null, opener = null;
  function closeModal(){ modal.hidden = true; if (opener) opener.focus(); }
  function sheetPart(k){ [].forEach.call(modal.querySelector('.ad-sheet').children, function(c){ c.hidden = (' ' + (c.getAttribute('data-part') || '') + ' ').indexOf(' ' + k + ' ') === -1; }); }
  var modalScreen = modal.parentNode;
  new MutationObserver(function(){ if (modal.hidden) { modalScreen.style.overflowY = ''; modal.style.top = modal.style.bottom = ''; } }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
  function pinModal(){ var y = modalScreen.scrollTop; modal.style.top = y + 'px'; modal.style.bottom = (-y) + 'px'; modalScreen.style.overflowY = 'hidden'; }
  root.querySelectorAll('[data-cant]').forEach(function(b){ b.addEventListener('click', function(){
    activeCard = b.closest('.ad-rcard'); opener = b; mDate.textContent = activeCard.getAttribute('data-short'); modal.querySelector('[data-cant-role]').textContent = b.getAttribute('data-role');
    modal.querySelector('#ad-cant-h').textContent = 'Can’t make it?'; sheetPart('ask'); pinModal();
    modal.hidden = false; modal.querySelector('[data-cant-yes]').focus();
  }); });
  modal.querySelector('[data-cant-yes]').addEventListener('click', function(){
    var chip = activeCard.querySelector('[data-you]'); chip.classList.add('is-finding'); chip.textContent = 'Finding a replacement…';
    var note = activeCard.querySelector('.ad-note'); note.textContent = 'Thanks for letting us know. We’ll find a replacement.'; note.hidden = false;
    opener.hidden = true; opener = null;
    sheetPart('done');
    var done = modal.querySelector('[data-cant-done]'); done.hidden = false; done.focus();
  });
  modal.querySelector('[data-cant-no]').addEventListener('click', function(){
    var note = activeCard.querySelector('.ad-note'); note.textContent = 'You’re still down for ' + activeCard.getAttribute('data-date') + '.'; note.hidden = false; closeModal();
  });
  modal.querySelector('[data-cant-close]').addEventListener('click', closeModal);
  var fMate = modal.querySelector('[data-found-mate]'), fOk = modal.querySelector('[data-found-ok]'), fBook = modal.querySelector('[data-found-book]');
  function foundReady(){ fBook.disabled = !(fMate.value && fOk.checked); }
  fMate.addEventListener('change', foundReady); fOk.addEventListener('change', foundReady);
  modal.querySelector('[data-cant-found]').addEventListener('click', function(){
    modal.querySelector('#ad-cant-h').textContent = 'Who’s covering for you?';
    modal.querySelector('[data-found-what]').textContent = (opener ? opener.getAttribute('data-role') : '') + ' on ' + activeCard.getAttribute('data-short');
    fMate.value = ''; fOk.checked = false; foundReady(); sheetPart('found'); fMate.focus();
  });
  function backToAsk(){ modal.querySelector('#ad-cant-h').textContent = 'Can’t make it?'; sheetPart('ask'); modal.querySelector('[data-cant-found]').focus(); }
  modal.querySelector('[data-found-back]').addEventListener('click', backToAsk);
  fBook.addEventListener('click', function(){
    if (fBook.disabled) return; var who = fMate.value, first = who.split(' ')[0];
    var chip = activeCard.querySelector('[data-you]'); chip.className = 'ad-chip ad-chip--other'; chip.removeAttribute('data-you'); chip.textContent = first;
    var note = activeCard.querySelector('.ad-note'); note.textContent = first + ' is covering for you. Thanks for sorting it.'; note.hidden = false;
    opener.hidden = true; opener = null;
    modal.querySelector('[data-found-msg]').innerHTML = '<b>' + who + '</b> is now rostered for ' + modal.querySelector('[data-found-what]').textContent + ', and we’ve let them know.';
    modal.querySelector('#ad-cant-h').textContent = 'Can’t make it?';
    sheetPart('founddone'); var d = modal.querySelector('[data-part="founddone"]'); d.focus();
  });
  modal.querySelector('[data-found-ok-done]').addEventListener('click', function(){ modal.hidden = true; var n = activeCard && activeCard.querySelector('.ad-note'); if (n) { n.setAttribute('tabindex','-1'); n.focus(); } });
  modal.querySelector('[data-cant-ok]').addEventListener('click', function(){ modal.hidden = true; var n = activeCard && activeCard.querySelector('.ad-note'); if (n) { n.setAttribute('tabindex','-1'); n.focus(); } });
  modal.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });

  var labels = ['Available','Unsure','Unavailable'], syms = ['✓','?','✗'], names = ['Available','Unsure','Unavailable'];
  var status = root.querySelector('[data-av-status]'), t;
  root.querySelectorAll('.ad-av').forEach(function(b){ b.addEventListener('click', function(){
    var n = (parseInt(b.getAttribute('data-state'),10)+1)%3; b.setAttribute('data-state', n);
    b.querySelector('.s').textContent = labels[n]; b.querySelector('.sym').textContent = syms[n];
    var idx = [].indexOf.call(b.parentNode.children, b), mini = root.querySelector('[data-mini="'+idx+'"]'); if (mini) { mini.setAttribute('data-state', n); mini.querySelector('i').textContent = syms[n]; }
    b.setAttribute('aria-label', b.querySelector('.d').textContent + ': ' + names[n] + '. Tap to change.');
    status.textContent = 'Saving…'; status.classList.remove('ad-saved'); clearTimeout(t);
    t = setTimeout(function(){ status.textContent = 'Saved — thank you!'; status.classList.add('ad-saved'); }, 800);
  }); });
})();
