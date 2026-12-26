
/* The phone in "The Rostas app" section: the volunteer app's own markup
   (js/app.js, v208, 23 Dec 2026) and its own CSS (class names prefixed ap-,
   made by scripts/app_demo_css.js), with made-up data and no network.
   Each *Html function mirrors the function of the same job in the app. */
(function(){
  var root = document.getElementById('appdemo'); if (!root) return;
  var phone = root.querySelector('.appdemo-phone'), app = root.querySelector('.ap-root');
  var view = app.querySelector('[data-ap-view]'), sheet = app.querySelector('[data-ap-sheet]'), say = app.querySelector('[data-ap-say]');
  var chev = app.querySelector('[data-ap-chev]'), mark = app.querySelector('[data-ap-home]');
  var steps = [].slice.call(root.querySelectorAll('.appdemo-step'));
  var caption = root.querySelector('.appdemo-caption'), tryit = root.querySelector('[data-tryit]');
  var TRYIT = ['Try it: tap Respond', 'Try it: tap Yes or Sorry', 'Try it: tap Can’t make it', 'Try it: tap a date to change it'];
  var EXPLORE = 'Try it: tap the icons along the bottom';
  var SUBCAP = {
    alerts: 'Alerts: every message Rostas has sent, with the answer you gave.',
    news: 'News: this week’s news sheet, in the same app as the roster.',
    casts: 'Casts: Sunday messages to listen to again, any time.'
  };
  var ROSTERS = [['Sunday', 'church'], ['Community Meal', 'soup_kitchen']];
  var STATUS = ['Available', 'Unsure', 'Unavailable'], SYM = ['✓', '?', '✗'], KEY = ['available', 'unsure', 'unavailable'];
  var AWAY = '<svg class="ap-avail-home__away" aria-hidden="true" viewBox="0 -960 960 960" fill="none" stroke="currentColor" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"><path d="M194-774h572q28 0 28 28v600q0 28-28 28H194q-28 0-28-28v-600q0-28 28-28ZM166-602h628M300-868v94M660-868v94M392-448l176 176M568-448l-176 176"/></svg>';
  var CASTS = [['Waiting well', 'Ruth', 'Sunday 11 October'], ['Good news for everyone', 'Tom', 'Sunday 4 October'], ['Small towns, big hope', 'Fiona', 'Sunday 27 September']];
  var MATES = ['Hannah Tane', 'Liam Fraser', 'Grace Hohepa'];

  var st, screen = 'home', cur = 0, opener = null, saveTimer = null, ask = null;
  function fresh(){
    clearTimeout(saveTimer);
    st = {
      answered: '', roster: 'Sunday', saved: '', playing: -1,
      dates: [
        { id: 'a1', day: 'Sunday 18 Oct', short: 'Sun 18 Oct', role: 'Welcome', on: true, roles: [['Welcome', ['Alex', '*Sam']], ['Music', ['Jordan', 'Priya']]] },
        { id: 'a2', day: 'Sunday 25 Oct', short: 'Sun 25 Oct', role: 'Sound', on: false, roles: [['Sound', ['*Sam']], ['Music', ['Taylor', 'Priya']]] },
        { id: 'a3', day: 'Sunday 1 Nov', short: 'Sun 1 Nov', role: 'Music', on: true, roles: [['Music', ['Taylor', '*Sam']], ['Welcome', ['?Chris']]] }
      ],
      avail: {
        'Sunday': [[8, 'Nov'], [15, 'Nov'], [22, 'Nov'], [29, 'Nov'], [6, 'Dec'], [13, 'Dec']].map(function(d){ return { wd: 'Sunday', d: d[0], m: d[1], s: 0 }; }),
        'Community Meal': [[9, 'Nov'], [16, 'Nov'], [23, 'Nov'], [30, 'Nov'], [7, 'Dec'], [14, 'Dec']].map(function(d){ return { wd: 'Monday', d: d[0], m: d[1], s: 0 }; })
      }
    };
  }
  function icon(n, c){ return '<span class="ap-msr' + (c ? ' ' + c : '') + '" aria-hidden="true">' + n + '</span>'; }
  function byId(id){ return st.dates.filter(function(d){ return d.id === id; })[0]; }
  function mine(){ return st.dates.filter(function(d){ return d.on; }); }

  /* ── screens ── */
  function respondHtml(){
    if (!st.answered) return '<button type="button" class="ap-home-card__respond-link" data-do="respond">Respond</button>';
    var yes = st.answered === 'yes';
    return '<span class="ap-home-card__answered ap-home-card__answered--' + st.answered + '"><span aria-hidden="true">Responded</span>' + icon(yes ? 'check' : 'close', 'ap-home-card__answered-icon') + '<span class="ap-sr-only">Responded: ' + st.answered + '</span></span>';
  }
  function cantHtml(d){ return '<button type="button" class="ap-home-card__cant-make-it-link" data-do="cant" data-id="' + d.id + '" aria-label="Can’t make it: ' + d.role + ' on ' + d.day + '">Can’t make it</button>'; }
  function tabsHtml(home){
    return '<div class="ap-avail-roster-type-row' + (home ? ' ap-avail-home__tabs' : '') + '" role="group" aria-label="Rosters">' + ROSTERS.map(function(r){
      var on = r[0] === st.roster;
      return '<button type="button" class="ap-avail-roster-type-pill' + (home ? ' ap-avail-home__tab' : '') + (on ? ' ap-avail-roster-type-pill--active' : '') + '" aria-pressed="' + on + '" data-do="pick" data-roster="' + r[0] + '">' + icon(r[1], 'ap-roster-icon') + '<span class="ap-avail-home__tab-name">' + r[0] + '</span></button>';
    }).join('') + '</div>';
  }
  function head(eyebrow, title, sub){
    return '<div class="ap-page-header"><div class="ap-avail-header-row"><div class="ap-eyebrow">' + eyebrow + '</div></div><h3 class="ap-page-header__h1">' + title + '</h3>' + (sub ? '<p class="ap-page-header__subtitle">' + sub + '</p>' : '') + '</div>';
  }
  var HTML = {
    home: function(){
      var next = mine().slice(0, 2);
      return '<div class="ap-home-screen ap-home-screen--tight">' +
        '<div class="ap-home-card"><div class="ap-notif-card__header"><button type="button" class="ap-home-card__header-btn" data-do="tab" data-tab="alerts" aria-label="Notifications, latest 9.41am"><span class="ap-home-card__icon ap-home-card__icon--gold">' + icon('campaign') + '</span><span class="ap-home-card__header-btn__pill"><span class="ap-home-card__header-btn__label">Notifications</span></span><span class="ap-notif-card__time">9.41am</span></button></div>' +
          '<div class="ap-notif-bubble-wrap"><div class="ap-notif-item"><div class="ap-notif-item__body">Hi Sam, can you cover Sound on Sun 25 Oct?</div></div><div class="ap-notif-bubble-wrap__actions">' + respondHtml() + '</div></div></div>' +
        '<div class="ap-home-card"><button type="button" class="ap-home-card__header-btn" data-do="tab" data-tab="roster"><span class="ap-home-card__icon ap-home-card__icon--navy">' + icon('calendar_month') + '</span><span class="ap-home-card__header-btn__pill"><span class="ap-home-card__header-btn__label">Next Rostered</span></span></button><div class="ap-next-assignment-list">' +
          (next.length ? next.map(function(d, i){
            return '<div class="ap-next-assignment-item' + (i ? ' ap-next-assignment-item--stacked' : '') + '"><div class="ap-home-card__title ap-next-assignment-item__title"><span>' + d.short + '</span><span class="ap-next-assignment-item__action">' + cantHtml(d) + '</span></div><div class="ap-home-card__body">' + d.role + ' — Sunday</div></div>';
          }).join('') : '<div class="ap-home-card__title">No upcoming assignment</div><div class="ap-home-card__body">You’re not currently rostered for anything upcoming.</div>') + '</div></div>' +
        '<div class="ap-home-card ap-home-card--avail"><div class="ap-avail-home__head"><span class="ap-avail-home__icon">' + AWAY + '</span><h3 class="ap-avail-home__title">Away</h3>' + tabsHtml(true) + '</div>' +
          '<div class="ap-avail-strip">' + st.avail[st.roster].map(function(d, i){
            return '<button type="button" class="ap-avail-strip__chip ap-avail-strip__chip--' + KEY[d.s] + '" data-do="strip" data-i="' + i + '" aria-label="' + d.wd + ' ' + d.d + ' ' + d.m + ', ' + STATUS[d.s] + '"><span class="ap-avail-strip__chip-day">' + d.d + '</span><span class="ap-avail-strip__chip-month">' + d.m.toUpperCase() + '</span><span class="ap-avail-strip__chip-icon">' + SYM[d.s] + '</span></button>';
          }).join('') + '</div>' +
          '<button type="button" class="ap-avail-home__open" data-do="tab" data-tab="away"><span class="ap-avail-home__open-text">Tap to change future availability</span>' + icon('chevron_right') + '</button></div>' +
      '</div>';
    },
    alerts: function(){
      var list = [
        ['Hi Sam, can you cover Sound on Sun 25 Oct?', '14 Oct · 9:41 am', respondHtml()],
        ['Hi Sam, your Sunday roster is ready. Tap Roster to see dates.', '5 Oct · 6:30 pm', '<button type="button" class="ap-home-card__respond-link ap-home-card__respond-link--open" data-do="tab" data-tab="roster">Roster</button>'],
        ['Hi Sam, reminder: you’re on Music this Sun 27 Sept.', '24 Sept · 5:00 pm', '']
      ];
      return '<div class="ap-home-screen"><div>' + head('Notifications', 'Your notifications', 'The last few updates sent to this device.') + '</div><div>' + list.map(function(n){
        return '<div class="ap-notif-item"><div class="ap-notif-item__title">Riverside Community Church</div><div class="ap-notif-item__body">' + n[0] + '</div><div class="ap-notif-item__time">' + n[1] + '</div>' + (n[2] ? '<div class="ap-notif-item__actions">' + n[2] + '</div>' : '') + '</div>';
      }).join('') + '</div></div>';
    },
    roster: function(){
      var list = mine();
      return '<div class="ap-home-screen"><div class="ap-avail-header-row"><div class="ap-eyebrow ap-eyebrow--roster">Roster</div></div><div class="ap-page-header"><h3 class="ap-page-header__h1">Your roster</h3></div>' +
        '<p class="ap-roster-key">' + [['me', 'You'], ['other', 'Others on your roster'], ['pending', 'Awaiting confirmation']].map(function(k){ return '<span class="ap-roster-key__item"><span class="ap-roster-key__swatch ap-roster-key__swatch--' + k[0] + '" aria-hidden="true"></span>' + k[1] + '</span>'; }).join('') + '</p>' +
        (list.length ? list.map(function(d, i){
          return '<div class="ap-roster-card' + (i ? '' : ' ap-roster-card--next') + '"><div class="ap-roster-card__header">' + (i ? '' : '<span class="ap-roster-card__next-badge">Next up</span><br>') + d.day + '</div>' + d.roles.map(function(r){
            return '<div class="ap-roster-role"><div class="ap-roster-role__label">' + r[0] + '</div><div class="ap-roster-role__chips">' + r[1].map(function(n){
              if (n.charAt(0) === '*') return '<span class="ap-roster-me-row"><span class="ap-roster-chip ap-roster-chip--me">' + n.slice(1) + '</span>' + cantHtml(d) + '</span>';
              if (n.charAt(0) === '?') return '<span class="ap-roster-chip ap-roster-chip--pending">' + n.slice(1) + ' <span class="ap-roster-chip__pending-dot">awaiting</span></span>';
              return '<span class="ap-roster-chip">' + n + '</span>';
            }).join('') + '</div></div>';
          }).join('') + '</div>';
        }).join('') : '<div class="ap-avail-empty">You have no upcoming roster assignments.<br>Check back after the next roster is published.</div>') +
        '<button type="button" class="ap-btn ap-btn--ghost" data-do="hint" data-hint="On a real phone this adds your dates to your calendar">Add my dates to my calendar</button></div>';
    },
    away: function(){
      return '<div class="ap-home-screen"><div class="ap-avail-header-row"><div class="ap-eyebrow">Availability</div></div>' + tabsHtml(false) +
        '<div class="ap-avail-panel"><h3 class="ap-avail-roster-title">Future Availability - ' + st.roster + '</h3><p class="ap-avail-key">' + STATUS.map(function(s, i){ return '<span class="ap-avail-key__item ap-avail-key__item--' + KEY[i] + '"><span class="ap-avail-key__sym" aria-hidden="true">' + SYM[i] + '</span> ' + s + '</span>'; }).join(' ') + '</p>' +
        '<p class="ap-avail-save-status" data-ap-status></p><div class="ap-avail-grid">' + st.avail[st.roster].map(function(d, i){ return '<button type="button" data-do="cycle" data-i="' + i + '"' + cardAttrs(d) + '>' + cardHtml(d) + '</button>'; }).join('') + '</div></div></div>';
    },
    news: function(){
      return '<div class="ap-home-screen ap-news-screen"><div>' + head('News', 'News sheet', 'Sunday 18 October') + '</div><div class="ad-news"><div class="ad-news-top"><b>Riverside News</b><span>Sunday 18 October</span></div>' +
        '<h4>Working bee</h4><p>Saturday 24 October, 9am. Bring gloves and a spade if you have them.</p><h4>Community Meal</h4><p>Two more pairs of hands would help in the kitchen on Monday.</p><h4>Summer holiday programme</h4><p>Sign up at the welcome desk from this Sunday.</p></div></div>';
    },
    casts: function(){
      return '<div class="ap-home-screen ap-podcast-screen"><div>' + head('Podcasts', 'Sunday messages', 'Tap Play to listen. Each one is a large file, so Wi-Fi is best.') + '</div><ul class="ap-podcast-list">' + CASTS.map(function(c, i){
        var on = st.playing === i;
        return '<li class="ap-podcast-card' + (on ? ' ap-podcast-card--playing' : '') + '"><div class="ap-podcast-card__head"><div class="ap-podcast-card__text"><div class="ap-podcast-card__title">' + c[0] + '</div></div></div><div class="ap-podcast-card__row"><button type="button" class="ap-podcast-play' + (on ? ' ap-podcast-play--playing' : '') + '" data-do="play" data-i="' + i + '" aria-label="' + (on ? 'Pause ' : 'Play ') + c[0] + '">' + icon(on ? 'pause' : 'play_arrow') + '<span class="ap-podcast-play__word">' + (on ? 'Pause' : 'Play') + '</span></button><div class="ap-podcast-card__who"><div class="ap-podcast-card__speaker">' + c[1] + '</div><div class="ap-podcast-card__meta">' + c[2] + '</div></div></div></li>';
      }).join('') + '</ul></div>';
    }
  };
  function cardAttrs(d){ return ' class="ap-avail-card ap-avail-card--' + KEY[d.s] + '" aria-label="' + d.wd + ' ' + d.d + ' ' + d.m + ', ' + STATUS[d.s] + '"'; }
  function cardHtml(d){ return '<span class="ap-avail-card__display">' + d.wd + ', ' + d.d + ' ' + d.m + '</span><span class="ap-avail-card__icon" aria-hidden="true">' + SYM[d.s] + '</span><span class="ap-avail-card__status">' + STATUS[d.s] + '</span>'; }
  function showStatus(){
    var el = view.querySelector('[data-ap-status]'); if (!el) return;
    el.className = 'ap-avail-save-status' + (st.saved === 'saved' ? ' ap-avail-save-status--saved' : '');
    el.textContent = st.saved === 'saving' ? 'Saving…' : st.saved === 'saved' ? '✓ Saved' : 'Tap a date to change it. Saves as you go.';
  }
  /* Home opens a touch scrolled, so the Notifications heading and the line at
     the foot of Away ("Tap to change future availability") both show. */
  function homeTop(){
    var y = view.offsetTop, head = view.querySelector('.ap-home-card__header-btn__label'), foot = view.querySelector('.ap-avail-home__open');
    var at = function(el){ var t = 0; for (; el && el !== view && view.contains(el); el = el.offsetParent) t += el.offsetTop; return t; };
    var bar = app.querySelector('.ap-app-tabs').offsetTop - y;
    return Math.max(0, Math.min(at(foot) + foot.offsetHeight - bar, at(head) - 10));
  }
  function draw(keepPlace){
    var top = view.scrollTop;
    view.innerHTML = HTML[screen]();
    view.scrollTop = keepPlace ? top : screen === 'home' ? homeTop() : 0;
    showStatus(); beckon();
    chev.hidden = screen === 'home';
    [].forEach.call(app.querySelectorAll('.ap-app-tab'), function(t){
      var on = t.getAttribute('data-tab') === screen;
      t.classList.toggle('ap-app-tab--active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
  }
  /* The button to try first pulses until the visitor taps something. */
  function beckon(){
    [].forEach.call(app.querySelectorAll('.ad-beckon'), function(b){ b.classList.remove('ad-beckon'); });
    var b = !sheet.hidden ? sheet.querySelector('[data-do="yes"]') : view.querySelector({ home: '[data-do="respond"]', roster: '[data-do="cant"]', away: '[data-do="cycle"]' }[screen] || '.none');
    if (b) b.classList.add('ad-beckon');
  }
  function announce(t){ say.textContent = ''; setTimeout(function(){ say.textContent = t; }, 50); }

  /* ── pop-up sheets ── */
  function btn(kind, act, label, extra){ return '<button type="button" class="ap-response-sheet__btn ap-response-sheet__btn--' + kind + '" data-do="' + act + '"' + (extra || '') + '>' + label + '</button>'; }
  function openSheet(title, body, buttons, quiet){
    sheet.innerHTML = '<div class="ap-modal-sheet"><div class="ap-modal-sheet__header"><h3 class="ap-modal-sheet__title" id="ad-sheet-title" tabindex="-1">' + title + '</h3><button type="button" class="ap-modal-sheet__close-btn" data-do="close" aria-label="Close">×</button></div><div class="ap-modal-sheet__body">' + body + '</div>' + buttons + '</div>';
    sheet.hidden = false; beckon();
    if (!quiet) sheet.querySelector('#ad-sheet-title').focus({ preventScroll: true });
  }
  function closeSheet(quiet){
    if (sheet.hidden) return;
    sheet.hidden = true; sheet.innerHTML = ''; beckon();
    if (quiet) return;
    var back = opener && view.querySelector(opener);
    (back || mark).focus({ preventScroll: true });
  }
  function done(title, body){ openSheet(title, body, btn('yes', 'close', 'Done')); }
  function what(d, asking){ return '<strong>' + d.role + '</strong> on <strong>' + (asking && screen === 'roster' ? d.day : d.short) + '</strong>'; }
  function helpSheet(quiet){
    opener = '[data-do="respond"]';
    openSheet('Can you help?', 'Can you cover Sound on Sun 25 Oct?', btn('yes', 'yes', 'Yes, I can help') + btn('no', 'no', 'Sorry, I can’t'), quiet);
  }
  function cantSheet(){
    openSheet('Can’t make it?', 'Are you sure you can’t make ' + what(ask, true) + '? We’ll ask someone else to cover for you.', btn('danger', 'find', 'Yes, please find a replacement') + btn('found ap-response-sheet__btn--gold', 'found', 'I’ve found a replacement') + btn('yes', 'stay', 'Actually, I can make it'));
  }
  function foundSheet(){
    openSheet('Who’s covering for you?', 'Choose the person who has agreed to do ' + what(ask, true) + '. We’ll book them in and let them know.',
      '<div class="ap-found-form"><label class="ap-found-form__label" for="ad-found-mate">Who’s covering</label><select class="ap-found-form__select" id="ad-found-mate"><option value="">Choose a name…</option>' + MATES.map(function(m){ return '<option>' + m + '</option>'; }).join('') + '</select><p class="ap-found-form__note">Only people who do this role and are free that day are listed.</p><label class="ap-found-form__check"><input type="checkbox" id="ad-found-ok"><span>I’ve checked with them and they’ve said yes</span></label></div>' +
      btn('yes', 'book', 'Book them in', ' disabled') + btn('found', 'cantback', 'Back'));
  }
  sheet.addEventListener('change', function(){
    var m = sheet.querySelector('#ad-found-mate'), ok = sheet.querySelector('#ad-found-ok');
    if (m) sheet.querySelector('[data-do="book"]').disabled = !(m.value && ok.checked);
  });
  sheet.addEventListener('keydown', function(e){
    if (e.key === 'Escape') { closeSheet(); return; }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(sheet.querySelectorAll('button,select,input'), function(x){ return !x.disabled; }), first = f[0], last = f[f.length - 1], at = document.activeElement;
    if (e.shiftKey && (at === first || !sheet.contains(at) || at.id === 'ad-sheet-title')) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  });

  /* ── steps on the left, and where you are ── */
  function mark_(i, text, tip){
    cur = i;
    steps.forEach(function(s, k){ s.classList.toggle('is-active', k === i); s.querySelector('.appdemo-tab').setAttribute('aria-current', k === i ? 'step' : 'false'); });
    caption.textContent = text; tryit.textContent = tip;
  }
  function side(i){ return steps[i].querySelector('.appdemo-side').textContent; }
  /* A step keeps what the visitor has done. Steps 1 and 2 need a request to
     answer, and step 3 a date to give up, so only those come back. */
  function go(i){
    closeSheet(true); st.playing = -1;
    if (i < 2) { st.answered = ''; byId('a2').on = false; }
    if (i === 2 && !mine().length) byId('a1').on = byId('a3').on = true;
    screen = ['home', 'home', 'roster', 'away'][i]; draw();
    mark_(i, side(i), TRYIT[i]);
    if (i === 1) helpSheet(true);
  }
  function open(k){   /* moving around inside the phone keeps your answers */
    closeSheet(true); st.playing = -1; screen = k; draw();
    var i = { home: 0, roster: 2, away: 3 }[k];
    if (i === undefined) mark_(-1, SUBCAP[k], k === 'alerts' && !st.answered ? TRYIT[0] : EXPLORE);
    else mark_(i, side(i), k === 'home' && st.answered ? EXPLORE : TRYIT[i]);
  }
  steps.forEach(function(s, k){ s.querySelector('.appdemo-tab').addEventListener('click', function(){ go(k); }); });
  root.querySelector('[data-next]').addEventListener('click', function(){ go((cur + 1) % 4); });

  var DO = {
    home: function(){ open('home'); },
    tab: function(b){ open(b.getAttribute('data-tab')); if (!b.classList.contains('ap-app-tab')) mark.focus({ preventScroll: true }); },
    hint: function(b){ tryit.textContent = b.getAttribute('data-hint'); },
    respond: function(){ if (screen === 'home') mark_(1, side(1), TRYIT[1]); helpSheet(); },
    yes: function(){ st.answered = 'yes'; byId('a2').on = true; draw(true); done('You’re rostered in!', 'Thanks for stepping up, Sam! You’re down for ' + what(byId('a2')) + '. See you there!'); },
    no: function(){ st.answered = 'no'; draw(true); done('Thanks for letting us know', 'That’s all good, Sam. We’ll see if someone else can cover ' + what(byId('a2')) + '.'); },
    close: function(){ closeSheet(); if (st.answered && cur === 1) tryit.textContent = EXPLORE; },
    cant: function(b){ ask = byId(b.getAttribute('data-id')); opener = '[data-do="cant"][data-id="' + ask.id + '"]'; cantSheet(); },
    cantback: function(){ cantSheet(); },
    find: function(){ ask.on = false; draw(true); done('No problem', 'Thanks for letting us know, Sam. We’ll find someone to cover ' + what(ask) + '.'); },
    found: function(){ foundSheet(); },
    book: function(){ var who = sheet.querySelector('#ad-found-mate').value; if (!who) return; ask.on = false; draw(true); done('All sorted, thank you!', 'Thanks, Sam. <strong>' + who + '</strong> is now rostered for ' + what(ask) + ', and we’ve let them know.'); },
    stay: function(){ done('That’s great!', 'You’re still down for ' + what(ask) + '. See you there!'); },
    pick: function(b){
      st.roster = b.getAttribute('data-roster'); st.saved = ''; clearTimeout(saveTimer); draw(true);
      view.querySelector('[data-roster="' + st.roster + '"]').focus({ preventScroll: true });
    },
    strip: function(b){
      open('away'); var c = view.querySelectorAll('.ap-avail-card')[+b.getAttribute('data-i')];
      view.scrollTop = Math.max(0, c.offsetTop - view.clientHeight / 2); c.classList.add('ap-avail-card--focus'); c.focus({ preventScroll: true });
      setTimeout(function(){ c.classList.remove('ap-avail-card--focus'); }, 2000);
    },
    cycle: function(b){
      var d = st.avail[st.roster][+b.getAttribute('data-i')]; d.s = (d.s + 1) % 3;
      b.className = 'ap-avail-card ap-avail-card--' + KEY[d.s]; b.innerHTML = cardHtml(d); b.setAttribute('aria-label', d.wd + ' ' + d.d + ' ' + d.m + ', ' + STATUS[d.s]);
      st.saved = 'saving'; showStatus(); announce(STATUS[d.s]); clearTimeout(saveTimer);
      saveTimer = setTimeout(function(){ st.saved = 'saved'; showStatus(); announce('Saved'); }, 1200);
    },
    play: function(b){ var i = +b.getAttribute('data-i'); st.playing = st.playing === i ? -1 : i; draw(true); view.querySelectorAll('[data-do="play"]')[i].focus({ preventScroll: true }); }
  };
  app.addEventListener('click', function(e){
    if (e.target === sheet) { closeSheet(); return; }
    var b = e.target.closest('[data-do]'); if (!b || b.disabled) return;
    root.classList.add('is-touched'); DO[b.getAttribute('data-do')](b);
  });

  /* The app is drawn at its 372px width and scaled to the phone. */
  function fit(){ var w = phone.clientWidth; if (w) app.style.setProperty('--s', w / 372); if (screen === 'home' && !root.classList.contains('is-touched') && view.firstChild) view.scrollTop = homeTop(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('resize', fit); window.addEventListener('load', fit); fit();
  fresh(); go(0);
})();
