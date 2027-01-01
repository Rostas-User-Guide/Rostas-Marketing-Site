"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* ReplacementDemo — auto-playing replacement chain.
   6 Dec 2026: the coordinator clicks Find sub on the Roster Board. Jamie (has the
   app) gets the request on the app's Home and taps Sorry, I can't. Priya (no app)
   gets a text with a short link, opens the Can you help? page and taps Yes.
   9 Dec 2026: each step is written directly above the screen it describes (the
   board, Jamie's phone or Priya's phone), and the screen being described is
   highlighted. On narrow screens, where they stack, the page scrolls to keep
   that screen in view while the sequence plays; with reduced motion it jumps
   instead of gliding, and it stops following once the reader scrolls. */

var CHAIN_STAGES = [{
  id: 'idle',
  screen: null,
  log: []
}, {
  id: 'scoring',
  screen: 'board',
  log: [{
    icon: 'search',
    text: 'Scoring available volunteers…',
    kind: 'scoring'
  }]
}, {
  id: 'ask-jamie',
  screen: 'jamie',
  log: [{
    icon: 'check_circle',
    text: 'Best match: Jamie K.',
    kind: 'success'
  }, {
    icon: 'notifications_active',
    text: 'Asked Jamie in the app…',
    kind: ''
  }]
}, {
  id: 'jamie-no',
  screen: 'jamie',
  log: [{
    icon: 'cancel',
    text: 'Jamie can\'t make it. Trying next best match.',
    kind: 'danger'
  }]
}, {
  id: 'text-priya',
  screen: 'priya',
  log: [{
    icon: 'send',
    text: 'Priya has no app: text sent with a link…',
    kind: ''
  }]
}, {
  id: 'priya-page',
  screen: 'priya',
  log: []
}, {
  id: 'priya-yes',
  screen: 'priya',
  log: [{
    icon: 'check_circle',
    text: 'Priya said yes on the page!',
    kind: 'success'
  }]
}, {
  id: 'roster',
  screen: 'board',
  log: [{
    icon: 'verified',
    text: 'Roster updated. Confirmation sent.',
    kind: 'success'
  }]
}];
var CHAIN_LAST = CHAIN_STAGES.length - 1;
var CHAIN_PRIYA_YES = 6;
// When each stage starts, in ms after Find sub is clicked (26 Dec 2026: 28 seconds
// in all; it was 22 at first, then 44).
var CHAIN_TIMES = [0, 0, 3500, 9000, 14000, 19000, 24000, 28000];
var CHAIN_BOARD_ROLES = ['Welcome team', 'Sound', 'Morning tea'];
// 1 Jan 2027: the cards carry the real board's badges. rel: 'tog' = Paired
// (rostered with their household or buddy), 'apart' = Not paired (they're on
// different dates); link = the same person on two linked roles that day.
// Maya Patel is Sam's household, so both show Not paired until Sam is off.
var CHAIN_BOARD_ROWS = [{
  d: 'Sun 31 May',
  dd: '31 May',
  c: [{
    n: 'Maya Patel',
    rel: 'apart',
    sam: true
  }, {
    n: 'Ben Nakamura',
    rel: 'tog'
  }, {
    n: 'Grace Hohepa',
    rel: 'tog'
  }]
}, {
  d: 'Sun 7 Jun',
  dd: '7 Jun',
  c: [null, {
    n: 'Rachel Osei'
  }, {
    n: 'Tom Bradshaw'
  }]
}, {
  d: 'Sun 14 Jun',
  dd: '14 Jun',
  c: [{
    n: 'Hannah Tane'
  }, {
    n: 'Liam Fraser',
    link: true
  }, {
    n: 'Liam Fraser',
    link: true
  }]
}];

/* The small circles at the bottom right of a card, as on the real board. */
function DeskBadges(_ref) {
  var rel = _ref.rel,
    link = _ref.link;
  if (!rel && !link) return null;
  return /*#__PURE__*/React.createElement("span", {
    className: "desk-badges",
    "aria-hidden": "true"
  }, link && /*#__PURE__*/React.createElement("span", {
    className: "desk-badge desk-badge--link"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "link")), rel && /*#__PURE__*/React.createElement("span", {
    className: "desk-badge desk-badge--" + rel
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "group")));
}

/* The steps so far for one screen, shown directly above it. */
function ChainCaption(_ref2) {
  var screen = _ref2.screen,
    stageIdx = _ref2.stageIdx,
    children = _ref2.children;
  var entries = [];
  var _loop = function _loop(i) {
    if (CHAIN_STAGES[i].screen === screen) {
      CHAIN_STAGES[i].log.forEach(function (e) {
        return entries.push(e.kind === 'scoring' && i < stageIdx ? {
          icon: 'search',
          text: 'Scored available volunteers.',
          kind: ''
        } : e);
      });
    }
  };
  for (var i = 1; i <= stageIdx; i++) {
    _loop(i);
  }
  var active = CHAIN_STAGES[stageIdx].screen === screen;
  return /*#__PURE__*/React.createElement("div", {
    className: "chain-cap-slot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "chain-cap" + (active ? " is-active" : "") + (entries.length || children ? "" : " is-empty")
  }, /*#__PURE__*/React.createElement("div", {
    className: "chain-log",
    role: "status",
    "aria-live": "polite"
  }, entries.map(function (e, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: e.text,
      className: "entry " + (e.kind || '')
    }, e.kind === 'scoring' ? /*#__PURE__*/React.createElement("div", {
      className: "scoring"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pulse"
    }), /*#__PURE__*/React.createElement("span", null, e.text)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-rounded",
      "aria-hidden": "true"
    }, e.icon), /*#__PURE__*/React.createElement("span", null, e.text)));
  })), children));
}
function ReplacementDemo() {
  var _React$useState = React.useState(0),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    stageIdx = _React$useState2[0],
    setStageIdx = _React$useState2[1];
  var _React$useState3 = React.useState(false),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    running = _React$useState4[0],
    setRunning = _React$useState4[1];
  var timeoutsRef = React.useRef([]);
  var colRefs = {
    board: React.useRef(null),
    jamie: React.useRef(null),
    priya: React.useRef(null)
  };
  var followRef = React.useRef(false);
  function clearTimers() {
    timeoutsRef.current.forEach(function (t) {
      return clearTimeout(t);
    });
    timeoutsRef.current = [];
  }
  function schedule(fn, ms) {
    var t = setTimeout(fn, ms);
    timeoutsRef.current.push(t);
  }
  React.useEffect(function () {
    return function () {
      return clearTimers();
    };
  }, []);

  // Once the reader scrolls for themselves, stop moving the page for them.
  React.useEffect(function () {
    function stop() {
      followRef.current = false;
    }
    var opts = {
      passive: true
    };
    window.addEventListener('wheel', stop, opts);
    window.addEventListener('touchmove', stop, opts);
    window.addEventListener('keydown', stop);
    return function () {
      window.removeEventListener('wheel', stop, opts);
      window.removeEventListener('touchmove', stop, opts);
      window.removeEventListener('keydown', stop);
    };
  }, []);

  // Where the screens stack (phones), keep the one being described in view.
  React.useEffect(function () {
    var screen = CHAIN_STAGES[stageIdx].screen;
    if (!followRef.current || !screen || !window.matchMedia('(max-width: 960px)').matches) return;
    var raf = requestAnimationFrame(function () {
      var el = colRefs[screen].current;
      if (!el) return;
      var nav = document.querySelector('nav');
      var top = nav && getComputedStyle(nav).position === 'sticky' ? nav.getBoundingClientRect().bottom : 0;
      var r = el.getBoundingClientRect();
      var room = window.innerHeight - top;
      if (r.top >= top && r.bottom <= window.innerHeight) return; // already in view
      // Centre it in the room below the menu bar, or show its top if it's taller than that.
      var y = window.scrollY + r.top - top - Math.max(12, (room - r.height) / 2);
      var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: still ? 'auto' : 'smooth'
      });
    });
    return function () {
      return cancelAnimationFrame(raf);
    };
  }, [stageIdx]);
  function start() {
    if (running) return;
    followRef.current = true;
    setRunning(true);
    setStageIdx(1);
    var _loop2 = function _loop2(i) {
      schedule(function () {
        return setStageIdx(i);
      }, CHAIN_TIMES[i]);
    };
    for (var i = 2; i <= CHAIN_LAST; i++) {
      _loop2(i);
    }
    schedule(function () {
      setRunning(false);
      followRef.current = false;
    }, CHAIN_TIMES[CHAIN_LAST] + 600);
  }
  function reset() {
    clearTimers();
    followRef.current = false;
    setStageIdx(0);
    setRunning(false);
  }

  // The 7 Jun Welcome team card, in the board's own colours.
  var cellClass = 'is-filled is-selected';
  var cellName = 'Sam Patel';
  var cellMeta = '7 Jun';
  if (stageIdx === 1) {
    cellClass = 'is-chain';
    cellMeta = 'Finding a sub';
  } else if (stageIdx === 2 || stageIdx === 3) {
    cellClass = 'is-chain';
    cellName = 'Asking Jamie K.';
    cellMeta = 'Subs chain';
  } else if (stageIdx >= 4 && stageIdx < CHAIN_LAST) {
    cellClass = 'is-chain';
    cellName = 'Asking Priya R.';
    cellMeta = 'Subs chain';
  } else if (stageIdx === CHAIN_LAST) {
    cellClass = 'is-filled is-new';
    cellName = 'Priya R.';
  }
  var on = CHAIN_STAGES[stageIdx].screen;
  return /*#__PURE__*/React.createElement("div", {
    className: "chain-stage" + (stageIdx > 0 ? " is-playing" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "chain-col chain-col--board" + (on === 'board' ? " is-on" : ""),
    ref: colRefs.board
  }, /*#__PURE__*/React.createElement(ChainCaption, {
    screen: "board",
    stageIdx: stageIdx
  }, stageIdx === CHAIN_LAST && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "chain-reset",
    onClick: reset
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    "aria-hidden": "true"
  }, "restart_alt"), "Play again")), /*#__PURE__*/React.createElement("div", {
    className: "chain-coord chain-desk"
  }, /*#__PURE__*/React.createElement("div", {
    className: "desk-chrome",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "desk-url"
  }, "Riverside Community Church \xB7 Roster Board")), /*#__PURE__*/React.createElement("div", {
    className: "desk-bar" + (stageIdx === 0 ? " desk-bar--card" : "")
  }, stageIdx === 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "desk-bar-info"
  }, /*#__PURE__*/React.createElement("span", {
    className: "desk-bar-name"
  }, "Sam Patel"), /*#__PURE__*/React.createElement("span", {
    className: "desk-bar-prof"
  }, "Once every 4 weeks \xB7 Household: Maya Patel"), /*#__PURE__*/React.createElement("span", {
    className: "desk-bar-x material-symbols-rounded",
    "aria-hidden": "true"
  }, "close")), /*#__PURE__*/React.createElement("div", {
    className: "desk-bar-btns"
  }, /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--white"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "visibility"), "Profile"), /*#__PURE__*/React.createElement("span", {
    className: "desk-findsub"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "desk-btn desk-btn--blue",
    onClick: start
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "close"), "Find sub"), /*#__PURE__*/React.createElement("span", {
    className: "desk-hint"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "touch_app"), "Sam can't make it. Click Find sub")), /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--pink"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "ink_eraser"), "Empty"), /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--yellow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "sync_alt"), "Replace"), /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--orange"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "swap_horiz"), "Swap"), /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--green"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "add"), "Person"))) : /*#__PURE__*/React.createElement("span", {
    className: "desk-bar-note"
  }, stageIdx < CHAIN_LAST ? 'Finding a sub for Welcome team, Sun 7 Jun…' : 'Priya R. is on Welcome team, Sun 7 Jun')), /*#__PURE__*/React.createElement("div", {
    className: "desk-body" + (stageIdx === 0 ? " is-idle" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "desk-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, "Sunday Roster Board"), /*#__PURE__*/React.createElement("span", {
    className: "live"
  }, "Live roster")), /*#__PURE__*/React.createElement("div", {
    className: "desk-key",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "k k--f"
  }), "Filled"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "k k--p"
  }), "Pending"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "k k--v"
  }), "Unfilled"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "k k--c"
  }), "Subs chain"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "desk-badge desk-badge--tog"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "group")), "Paired"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "desk-badge desk-badge--apart"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "group")), "Not paired"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "desk-badge desk-badge--link"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "link")), "Linked roles")), /*#__PURE__*/React.createElement("div", {
    className: "desk-grid"
  }, /*#__PURE__*/React.createElement("div", null), CHAIN_BOARD_ROLES.map(function (r, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "desk-role"
    }, r);
  }), CHAIN_BOARD_ROWS.map(function (row, ri) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: ri
    }, /*#__PURE__*/React.createElement("div", {
      className: "desk-date"
    }, row.d), row.c.map(function (c, ci) {
      return c === null ? /*#__PURE__*/React.createElement("div", {
        key: ci,
        className: "desk-card desk-card--live " + cellClass,
        "aria-live": "polite"
      }, /*#__PURE__*/React.createElement("div", {
        className: "n"
      }, cellName), /*#__PURE__*/React.createElement("div", {
        className: "m"
      }, cellMeta, /*#__PURE__*/React.createElement(DeskBadges, {
        rel: stageIdx < CHAIN_LAST ? 'apart' : null
      }))) : /*#__PURE__*/React.createElement("div", {
        key: ci,
        className: "desk-card is-filled"
      }, /*#__PURE__*/React.createElement("div", {
        className: "n"
      }, c.n), /*#__PURE__*/React.createElement("div", {
        className: "m"
      }, row.dd, /*#__PURE__*/React.createElement(DeskBadges, {
        rel: c.sam && stageIdx === CHAIN_LAST ? null : c.rel,
        link: c.link
      })));
    }));
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "chain-col chain-col--jamie" + (on === 'jamie' ? " is-on" : "") + (stageIdx < 2 ? " is-waiting" : ""),
    ref: colRefs.jamie
  }, /*#__PURE__*/React.createElement(ChainCaption, {
    screen: "jamie",
    stageIdx: stageIdx
  }), /*#__PURE__*/React.createElement(AppReplacementPhone, {
    stageIdx: stageIdx,
    role: "Welcome team",
    date: "Sun 7 Jun"
  })), /*#__PURE__*/React.createElement("div", {
    className: "chain-col chain-col--priya" + (on === 'priya' ? " is-on" : "") + (stageIdx < 4 ? " is-waiting" : ""),
    ref: colRefs.priya
  }, /*#__PURE__*/React.createElement(ChainCaption, {
    screen: "priya",
    stageIdx: stageIdx
  }), /*#__PURE__*/React.createElement(TextReplacementPhone, {
    stageIdx: stageIdx,
    role: "Welcome team",
    date: "Sun 7 Jun"
  })));
}

/* Jamie has the app (v208): the request arrives on Home, Jamie opens it, taps
   Sorry, I can't, and gets the app's thank you. From the next step on the sheet
   is closed and Home shows the request as answered. */
var JAMIE_DATES = [['Jul', 5], ['Jul', 12], ['Jul', 19], ['Jul', 26]].map(function (_ref3) {
  var _ref4 = _slicedToArray(_ref3, 2),
    m = _ref4[0],
    d = _ref4[1];
  return {
    m: m,
    d: d,
    s: 'Available'
  };
});
function AppReplacementPhone(_ref5) {
  var stageIdx = _ref5.stageIdx,
    role = _ref5.role,
    date = _ref5.date;
  var _React$useState5 = React.useState(false),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    later = _React$useState6[0],
    setLater = _React$useState6[1]; // part-way through a step
  React.useEffect(function () {
    setLater(false);
    if (stageIdx !== 2 && stageIdx !== 3) return;
    var t = setTimeout(function () {
      return setLater(true);
    }, stageIdx === 2 ? 2800 : 1300);
    return function () {
      return clearTimeout(t);
    };
  }, [stageIdx]);
  if (stageIdx < 2) return null;
  var said = stageIdx > 3 || stageIdx === 3 && later;
  var ask = "Hi Jamie, can you cover " + role + " on " + date + "?";
  var sheet = null;
  if (stageIdx === 3 && later) {
    sheet = /*#__PURE__*/React.createElement(ApSheet, {
      title: "Thanks for letting us know",
      body: /*#__PURE__*/React.createElement(React.Fragment, null, "That\u2019s all good, Jamie. We\u2019ll see if someone else can cover ", /*#__PURE__*/React.createElement("strong", null, role), " on ", /*#__PURE__*/React.createElement("strong", null, date), ".")
    }, /*#__PURE__*/React.createElement("div", {
      className: "ap-response-sheet__btn ap-response-sheet__btn--yes"
    }, "Done"));
  } else if (stageIdx === 3 || stageIdx === 2 && later) {
    sheet = /*#__PURE__*/React.createElement(ApSheet, {
      title: "Can you help?",
      body: ask
    }, /*#__PURE__*/React.createElement("div", {
      className: "ap-response-sheet__btn ap-response-sheet__btn--yes"
    }, "Yes, I can help"), /*#__PURE__*/React.createElement("div", {
      className: "ap-response-sheet__btn ap-response-sheet__btn--no" + (stageIdx === 3 ? " ad-pressed" : "")
    }, "Sorry, I can\u2019t"));
  }
  var push = stageIdx === 2 && !later ? /*#__PURE__*/React.createElement("div", {
    className: "ad-push"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.rmark || "favicon-rmark.png",
    alt: ""
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "h"
  }, /*#__PURE__*/React.createElement("strong", null, "Riverside Community Church"), /*#__PURE__*/React.createElement("span", null, "now")), /*#__PURE__*/React.createElement("div", {
    className: "b"
  }, "Can you cover ", role, " on ", date, "?"))) : null;
  return /*#__PURE__*/React.createElement(AppPhone, {
    sm: true,
    label: "Volunteer \xB7 Jamie \xB7 app",
    sheet: sheet,
    push: push
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-home-screen ap-home-screen--tight"
  }, /*#__PURE__*/React.createElement(ApHomeCard, {
    icon: "campaign",
    title: "Notifications",
    time: "9.14am"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-notif-bubble-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-notif-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-notif-item__body"
  }, ask)), /*#__PURE__*/React.createElement("div", {
    className: "ap-notif-bubble-wrap__actions"
  }, said ? /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__answered ap-home-card__answered--no"
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "Responded"), /*#__PURE__*/React.createElement(ApIcon, {
    n: "close",
    c: "ap-home-card__answered-icon"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ap-sr-only"
  }, "Responded: no")) : /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__respond-link"
  }, "Respond")))), /*#__PURE__*/React.createElement(ApHomeCard, {
    icon: "calendar_month",
    title: "Next Rostered"
  }, /*#__PURE__*/React.createElement(ApNextDate, {
    date: "Sun 14 Jun",
    role: role
  })), /*#__PURE__*/React.createElement(ApAwayCard, {
    dates: JAMIE_DATES
  })));
}

/* Priya has no app: a text with a short link, which opens the Can you help? page. */
function TextReplacementPhone(_ref6) {
  var stageIdx = _ref6.stageIdx,
    role = _ref6.role,
    date = _ref6.date;
  if (stageIdx < 4) return null;
  if (stageIdx === 4) {
    return /*#__PURE__*/React.createElement(PhoneFrame, {
      sm: true,
      label: "Volunteer \xB7 Priya \xB7 text"
    }, /*#__PURE__*/React.createElement("div", {
      className: "sms-header"
    }, /*#__PURE__*/React.createElement("span", {
      className: "back"
    }, "<"), /*#__PURE__*/React.createElement("div", {
      className: "contact"
    }, /*#__PURE__*/React.createElement("div", {
      className: "avatar"
    }, "R"), /*#__PURE__*/React.createElement("div", {
      className: "name"
    }, "Rostas")), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 16
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "sms-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "sms-time"
    }, "9:14 AM"), /*#__PURE__*/React.createElement("div", {
      className: "sms-bubble"
    }, "Hi Priya, we've had a cancellation. Can you cover ", role, " on ", date, "? ", /*#__PURE__*/React.createElement("span", {
      className: "rp-link"
    }, "rostas.app/r?t=k7Pq2")), /*#__PURE__*/React.createElement("div", {
      className: "rp-taplink"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-rounded"
    }, "touch_app"), "Priya taps the link")));
  }
  var yes = stageIdx >= CHAIN_PRIYA_YES;
  return /*#__PURE__*/React.createElement(PhoneFrame, {
    sm: true,
    label: "Volunteer \xB7 Priya \xB7 link"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rp-web"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rp-url"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "lock"), "rostas.app"), /*#__PURE__*/React.createElement("div", {
    className: "rp-webhead"
  }, "Riverside Community Church"), /*#__PURE__*/React.createElement("div", {
    className: "rp-card"
  }, !yes ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "rp-hi"
  }, "Hi Priya!"), /*#__PURE__*/React.createElement("div", {
    className: "rp-detail"
  }, "Can you help with ", /*#__PURE__*/React.createElement("strong", null, role), " on ", /*#__PURE__*/React.createElement("strong", null, "Sun. 7th Jun"), "?"), /*#__PURE__*/React.createElement("div", {
    className: "rp-btn rp-btn--yes rp-btn--tap"
  }, "Yes, I can help"), /*#__PURE__*/React.createElement("div", {
    className: "rp-btn rp-btn--no"
  }, "Sorry, I can't")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "rp-done"
  }, "You're rostered in!"), /*#__PURE__*/React.createElement("div", {
    className: "rp-detail"
  }, "Thanks for stepping up, ", /*#__PURE__*/React.createElement("strong", null, "Priya"), "! You're rostered for ", /*#__PURE__*/React.createElement("strong", null, role), " on ", /*#__PURE__*/React.createElement("strong", null, "Sun. 7th Jun"), ". See you there!")), /*#__PURE__*/React.createElement("div", {
    className: "rp-foot"
  }, "Riverside Community Church Roster System"))));
}
window.ReplacementDemo = ReplacementDemo;
