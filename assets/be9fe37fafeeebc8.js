"use strict";

/* PhoneFrame — minimal iOS-style device bezel.
   Used by all three marketing-site interactive demos.
   26 Dec 2026: AppPhone draws the volunteer app inside it, from the app's own
   markup (js/app.js, v208) with class names prefixed ap-. Their CSS is made
   by scripts/app_demo_css.js; see the README. */

function PhoneFrame(_ref) {
  var children = _ref.children,
    label = _ref.label,
    sm = _ref.sm;
  return /*#__PURE__*/React.createElement("div", {
    className: "phone-frame" + (sm ? " sm" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "phone-notch"
  }), /*#__PURE__*/React.createElement("div", {
    className: "phone-screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "phone-statusbar"
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    className: "phone-statusbar-r"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "signal_cellular_alt"), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "wifi"), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "battery_full"))), /*#__PURE__*/React.createElement("div", {
    className: "phone-content"
  }, children)), label ? /*#__PURE__*/React.createElement("div", {
    className: "phone-label"
  }, label) : null);
}
window.PhoneFrame = PhoneFrame;

/* The app's icons, as in its index.html and js/app.js. */
var AP_GEAR = /*#__PURE__*/React.createElement("svg", {
  className: "ap-app-header__gear",
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.25",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
}));
var AP_AWAY_TAB = /*#__PURE__*/React.createElement("svg", {
  className: "ap-app-tab__svg",
  "data-icon": "event_busy",
  "aria-hidden": "true",
  viewBox: "0 -960 960 960",
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("path", {
  d: "M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-40q0-17 11.5-28.5T280-880q17 0 28.5 11.5T320-840v40h320v-40q0-17 11.5-28.5T680-880q17 0 28.5 11.5T720-840v40h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M388-452l184 184M572-452l-184 184",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "72",
  strokeLinecap: "round"
}));
var AP_AWAY = /*#__PURE__*/React.createElement("svg", {
  className: "ap-avail-home__away",
  "aria-hidden": "true",
  viewBox: "0 -960 960 960",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "48",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M194-774h572q28 0 28 28v600q0 28-28 28H194q-28 0-28-28v-600q0-28 28-28ZM166-602h628M300-868v94M660-868v94M392-448l176 176M568-448l-176 176"
}));
var AP_CHEV = /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 12 26",
  width: "12",
  height: "26",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M10 6.5L4 13l6 6.5"
}));
function ApIcon(_ref2) {
  var n = _ref2.n,
    c = _ref2.c;
  return /*#__PURE__*/React.createElement("span", {
    className: "ap-msr" + (c ? " " + c : ""),
    "aria-hidden": "true"
  }, n);
}

/* The volunteer app in a phone: header, screen, bottom bar and any pop-up sheet.
   tab lights that icon. onHome and onAway make the photo and Away work; the
   rest of the bar is a picture. */
function AppPhone(_ref3) {
  var label = _ref3.label,
    sm = _ref3.sm,
    tab = _ref3.tab,
    sheet = _ref3.sheet,
    push = _ref3.push,
    onHome = _ref3.onHome,
    onAway = _ref3.onAway,
    children = _ref3.children;
  var photo = /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.avatar || "",
    alt: ""
  });
  var markClass = "ap-app-header__mark ap-app-header__mark--photo";
  var awayClass = "ap-app-tab" + (tab === 'away' ? " ap-app-tab--active" : "");
  var awayTab = /*#__PURE__*/React.createElement(React.Fragment, null, AP_AWAY_TAB, /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab__label"
  }, "Away"));
  return /*#__PURE__*/React.createElement(PhoneFrame, {
    label: label,
    sm: sm
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-root ap-root--framed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-app-header"
  }, tab ? /*#__PURE__*/React.createElement("span", {
    className: "ap-app-header__home-chev",
    "aria-hidden": "true"
  }, AP_CHEV) : null, onHome ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: markClass,
    onClick: onHome,
    "aria-label": "Go to Home"
  }, photo) : /*#__PURE__*/React.createElement("span", {
    className: markClass
  }, photo), /*#__PURE__*/React.createElement("div", {
    className: "ap-app-header__text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-app-header__title ap-app-header__title--church"
  }, "Riverside Community Church")), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-header__menu",
    "aria-hidden": "true"
  }, AP_GEAR)), /*#__PURE__*/React.createElement("div", {
    className: "ap-view"
  }, children), /*#__PURE__*/React.createElement("div", {
    className: "ap-app-tabs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ApIcon, {
    n: "campaign"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab__label"
  }, "Alerts")), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ApIcon, {
    n: "calendar_month"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab__label"
  }, "Roster")), onAway ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: awayClass,
    onClick: onAway,
    "aria-label": "Away, your availability"
  }, awayTab) : /*#__PURE__*/React.createElement("span", {
    className: awayClass,
    "aria-hidden": "true"
  }, awayTab), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ApIcon, {
    n: "newspaper"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab__label"
  }, "News")), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ApIcon, {
    n: "podcasts"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ap-app-tab__label"
  }, "Casts"))), push, sheet ? /*#__PURE__*/React.createElement("div", {
    className: "ap-modal-overlay"
  }, sheet) : null));
}

/* A card on the app's Home: icon, heading, then whatever is in it. */
function ApHomeCard(_ref4) {
  var icon = _ref4.icon,
    title = _ref4.title,
    time = _ref4.time,
    children = _ref4.children;
  return /*#__PURE__*/React.createElement("div", {
    className: "ap-home-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-notif-card__header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-home-card__header-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__icon"
  }, /*#__PURE__*/React.createElement(ApIcon, {
    n: icon
  })), /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__header-btn__pill"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__header-btn__label"
  }, title)), time ? /*#__PURE__*/React.createElement("span", {
    className: "ap-notif-card__time"
  }, time) : null)), children);
}

/* One date under Next Rostered. */
function ApNextDate(_ref5) {
  var date = _ref5.date,
    role = _ref5.role;
  return /*#__PURE__*/React.createElement("div", {
    className: "ap-next-assignment-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-next-assignment-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-home-card__title ap-next-assignment-item__title"
  }, /*#__PURE__*/React.createElement("span", null, date), /*#__PURE__*/React.createElement("span", {
    className: "ap-next-assignment-item__action"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ap-home-card__cant-make-it-link"
  }, "Can\u2019t make it"))), /*#__PURE__*/React.createElement("div", {
    className: "ap-home-card__body"
  }, role, " \u2014 Sunday")));
}

/* The card under Next Rostered for someone on one roster. */
function ApAwayCard(_ref6) {
  var dates = _ref6.dates,
    onOpen = _ref6.onOpen,
    children = _ref6.children;
  var strip = dates.map(function (d, i) {
    var cls = "ap-avail-strip__chip ap-avail-strip__chip--" + d.s.toLowerCase();
    var inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-strip__chip-day"
    }, d.d), /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-strip__chip-month"
    }, d.m.toUpperCase()), /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-strip__chip-icon"
    }, AP_SYMBOL[d.s]));
    return onOpen ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: i,
      className: cls,
      onClick: onOpen,
      "aria-label": "Sunday " + d.d + " " + d.m + ", " + d.s
    }, inner) : /*#__PURE__*/React.createElement("span", {
      key: i,
      className: cls
    }, inner);
  });
  var open = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "ap-avail-home__open-text"
  }, "Tap to change future availability"), /*#__PURE__*/React.createElement(ApIcon, {
    n: "chevron_right"
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "ap-home-card ap-home-card--avail" + (onOpen ? " ad-beckon" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-home__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ap-avail-home__icon"
  }, AP_AWAY), /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-home__title"
  }, "Away - Sunday")), /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-strip"
  }, strip), onOpen ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ap-avail-home__open",
    onClick: onOpen
  }, open) : /*#__PURE__*/React.createElement("span", {
    className: "ap-avail-home__open"
  }, open));
}
var AP_SYMBOL = {
  Available: "\u2713",
  Unsure: '?',
  Unavailable: "\u2717"
};

/* A pop-up sheet, as the app opens for every question. */
function ApSheet(_ref7) {
  var title = _ref7.title,
    body = _ref7.body,
    children = _ref7.children;
  return /*#__PURE__*/React.createElement("div", {
    className: "ap-modal-sheet"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-modal-sheet__header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-modal-sheet__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "ap-modal-sheet__close-btn",
    "aria-hidden": "true"
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "ap-modal-sheet__body"
  }, body), children);
}
Object.assign(window, {
  AppPhone: AppPhone,
  ApIcon: ApIcon,
  ApHomeCard: ApHomeCard,
  ApNextDate: ApNextDate,
  ApAwayCard: ApAwayCard,
  ApSheet: ApSheet,
  AP_SYMBOL: AP_SYMBOL
});
