"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* AvailabilityDemo — the volunteer app's Home and Away screens (v208), for
   someone on one roster. Tap a date to change it; it saves by itself, as in
   the app (js/app.js: showHome, showAvailability_). AppPhone and the Ap…
   pieces are in the PhoneFrame script. */

var AVAIL_START = [['Jun', 7], ['Jun', 14], ['Jun', 21], ['Jun', 28], ['Jul', 5], ['Jul', 12]].map(function (_ref) {
  var _ref2 = _slicedToArray(_ref, 2),
    m = _ref2[0],
    d = _ref2[1];
  return {
    m: m,
    d: d,
    s: 'Available'
  };
});
var NEXT_STATUS = {
  Available: 'Unsure',
  Unsure: 'Unavailable',
  Unavailable: 'Available'
};
function AvailabilityDemo() {
  var _React$useState = React.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    away = _React$useState2[0],
    setAway = _React$useState2[1];
  var _React$useState3 = React.useState(AVAIL_START),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    dates = _React$useState4[0],
    setDates = _React$useState4[1];
  var _React$useState5 = React.useState(''),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    saved = _React$useState6[0],
    setSaved = _React$useState6[1];
  var timer = React.useRef(null);
  React.useEffect(function () {
    return function () {
      return clearTimeout(timer.current);
    };
  }, []);
  function cycle(idx) {
    setDates(function (prev) {
      return prev.map(function (d, i) {
        return i === idx ? _objectSpread(_objectSpread({}, d), {}, {
          s: NEXT_STATUS[d.s]
        }) : d;
      });
    });
    setSaved('saving');
    clearTimeout(timer.current);
    timer.current = setTimeout(function () {
      return setSaved('saved');
    }, 1200);
  }
  var open = function open() {
    return setAway(true);
  };
  if (!away) {
    return /*#__PURE__*/React.createElement(AppPhone, {
      label: "Volunteer \xB7 Alex",
      onAway: open
    }, /*#__PURE__*/React.createElement("div", {
      className: "ap-home-screen ap-home-screen--tight"
    }, /*#__PURE__*/React.createElement(ApHomeCard, {
      icon: "campaign",
      title: "Notifications"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ap-home-card__body"
    }, "Replacement requests and reminders will show up here as they arrive.")), /*#__PURE__*/React.createElement(ApHomeCard, {
      icon: "calendar_month",
      title: "Next Rostered"
    }, /*#__PURE__*/React.createElement(ApNextDate, {
      date: "Sun 31 May",
      role: "Welcome team"
    })), /*#__PURE__*/React.createElement(ApAwayCard, {
      dates: dates,
      onOpen: open
    }), /*#__PURE__*/React.createElement("div", {
      className: "ad-taphint",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-rounded"
    }, "touch_app"), "Tap to set your availability")));
  }
  return /*#__PURE__*/React.createElement(AppPhone, {
    label: "Volunteer \xB7 Alex",
    tab: "away",
    onHome: function onHome() {
      return setAway(false);
    },
    onAway: open
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-home-screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-header-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-eyebrow"
  }, "Availability")), /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-roster-title"
  }, "Future Availability - Sunday"), /*#__PURE__*/React.createElement("p", {
    className: "ap-avail-key"
  }, Object.keys(AP_SYMBOL).map(function (s) {
    return /*#__PURE__*/React.createElement("span", {
      key: s,
      className: "ap-avail-key__item ap-avail-key__item--" + s.toLowerCase()
    }, /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-key__sym",
      "aria-hidden": "true"
    }, AP_SYMBOL[s]), " ", s);
  })), /*#__PURE__*/React.createElement("p", {
    className: "ap-avail-save-status" + (saved === 'saved' ? " ap-avail-save-status--saved" : ""),
    role: "status"
  }, saved === 'saving' ? 'Saving…' : saved === 'saved' ? "\u2713 Saved" : 'Tap a date to change it. Saves as you go.'), /*#__PURE__*/React.createElement("div", {
    className: "ap-avail-grid"
  }, dates.map(function (d, i) {
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: i,
      className: "ap-avail-card ap-avail-card--" + d.s.toLowerCase() + (i === 0 && !saved ? " ad-beckon" : ""),
      onClick: function onClick() {
        return cycle(i);
      },
      "aria-label": "Sunday " + d.d + " " + d.m + ", " + d.s
    }, /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-card__display"
    }, "Sunday, ", d.d, " ", d.m), /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-card__icon",
      "aria-hidden": "true"
    }, AP_SYMBOL[d.s]), /*#__PURE__*/React.createElement("span", {
      className: "ap-avail-card__status"
    }, d.s));
  })))));
}
window.AvailabilityDemo = AvailabilityDemo;
