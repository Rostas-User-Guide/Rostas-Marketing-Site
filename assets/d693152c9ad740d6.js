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
// When each stage starts, in ms after Find sub is clicked (10 Dec 2026: half the
// original speed, so each step can be read).
var CHAIN_TIMES = [0, 0, 6000, 14000, 22000, 30000, 38000, 44000];
var CHAIN_BOARD_ROLES = ['Welcome team', 'Sound', 'Morning tea'];
var CHAIN_BOARD_ROWS = [{
  d: 'Sun 31 May',
  dd: '31 May',
  c: ['Alex Moore', 'Ben Nakamura', 'Grace Hohepa']
}, {
  d: 'Sun 7 Jun',
  dd: '7 Jun',
  c: [null, 'Rachel Osei', 'Tom Bradshaw']
}, {
  d: 'Sun 14 Jun',
  dd: '14 Jun',
  c: ['Hannah Tane', 'Liam Fraser', 'Emma Larsen']
}];

/* The steps so far for one screen, shown directly above it. */
function ChainCaption(_ref) {
  var screen = _ref.screen,
    stageIdx = _ref.stageIdx,
    children = _ref.children;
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
    className: "desk-bar"
  }, stageIdx === 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--white"
  }, "Open Sam's Profile"), /*#__PURE__*/React.createElement("span", {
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
  }, "Empty"), /*#__PURE__*/React.createElement("span", {
    className: "desk-tell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "box"
  }, '✓'), "Tell Sam"), /*#__PURE__*/React.createElement("span", {
    className: "desk-btn desk-btn--yellow"
  }, "Replace")) : /*#__PURE__*/React.createElement("span", {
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
    }, row.d), row.c.map(function (n, ci) {
      return n === null ? /*#__PURE__*/React.createElement("div", {
        key: ci,
        className: "desk-card desk-card--live " + cellClass,
        "aria-live": "polite"
      }, /*#__PURE__*/React.createElement("div", {
        className: "n"
      }, cellName), /*#__PURE__*/React.createElement("div", {
        className: "m"
      }, cellMeta)) : /*#__PURE__*/React.createElement("div", {
        key: ci,
        className: "desk-card is-filled"
      }, /*#__PURE__*/React.createElement("div", {
        className: "n"
      }, n), /*#__PURE__*/React.createElement("div", {
        className: "m"
      }, row.dd));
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
var CHAIN_APP_BAR = /*#__PURE__*/React.createElement("div", {
  className: "ad-apphead app-bar"
}, /*#__PURE__*/React.createElement("img", {
  className: "ad-avatar",
  src: window.__resources && window.__resources.avatar || "",
  alt: ""
}), /*#__PURE__*/React.createElement("span", {
  className: "ad-church"
}, "Riverside Community Church"), /*#__PURE__*/React.createElement("span", {
  className: "ad-menu",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("svg", {
  className: "ad-gear",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.4",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
}))));

/* Jamie has the app: the request arrives on Home, then the Can you help? sheet.
   10 Dec 2026: once Jamie has answered (from the next step on), the sheet closes
   and Home shows the request marked Can't make it, so his phone says he declined. */
function AppReplacementPhone(_ref2) {
  var stageIdx = _ref2.stageIdx,
    role = _ref2.role,
    date = _ref2.date;
  if (stageIdx < 2) return null;
  var declined = stageIdx >= 3;
  var answered = stageIdx >= 4;
  return /*#__PURE__*/React.createElement(PhoneFrame, {
    sm: true,
    label: "Volunteer \xB7 Jamie \xB7 app"
  }, /*#__PURE__*/React.createElement("div", {
    className: "apph-screen rp-home"
  }, CHAIN_APP_BAR, /*#__PURE__*/React.createElement("div", {
    className: "apph-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "apph-pill"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "campaign"), "Notifications", /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded chev"
  }, "chevron_right")), /*#__PURE__*/React.createElement("div", {
    className: "rp-req"
  }, "Can you cover ", /*#__PURE__*/React.createElement("strong", null, role), " on ", date, "?"), answered ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "rp-cant"
  }, "Can't make it"), /*#__PURE__*/React.createElement("div", {
    className: "rp-cant-note"
  }, "You said you can't make it. Rostas is asking someone else.")) : /*#__PURE__*/React.createElement("span", {
    className: "rp-respond"
  }, "Respond")), /*#__PURE__*/React.createElement("div", {
    className: "apph-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "apph-pill"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "event_available"), "Rosters", /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded chev"
  }, "chevron_right")), /*#__PURE__*/React.createElement("div", {
    className: "apph-row"
  }, /*#__PURE__*/React.createElement("strong", null, "Sun 14 Jun"), /*#__PURE__*/React.createElement("span", null, "Welcome team"))), !declined && /*#__PURE__*/React.createElement("div", {
    className: "apph-push rp-push"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.rmark || "favicon-rmark.png",
    alt: ""
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "h"
  }, /*#__PURE__*/React.createElement("strong", null, "Rostas"), /*#__PURE__*/React.createElement("span", null, "now")), /*#__PURE__*/React.createElement("div", {
    className: "b"
  }, "Can you cover ", role, " on ", date, "?"))), declined && !answered && /*#__PURE__*/React.createElement("div", {
    className: "mapp-dim rp-dim"
  }, /*#__PURE__*/React.createElement("div", {
    className: "apph-sheet"
  }, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, "Can you help?"), /*#__PURE__*/React.createElement("div", {
    className: "q"
  }, "Can you cover ", role, " on ", date, "?"), /*#__PURE__*/React.createElement("div", {
    className: "apph-btn apph-btn--yes rp-unchosen"
  }, "Yes, I can help"), /*#__PURE__*/React.createElement("div", {
    className: "apph-btn apph-btn--no pressed"
  }, "Sorry, I can't"), /*#__PURE__*/React.createElement("div", {
    className: "apph-note"
  }, "Thanks for letting us know.")))));
}

/* Priya has no app: a text with a short link, which opens the Can you help? page. */
function TextReplacementPhone(_ref3) {
  var stageIdx = _ref3.stageIdx,
    role = _ref3.role,
    date = _ref3.date;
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
