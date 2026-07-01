/* @ds-bundle: {"format":3,"namespace":"EBISDesignSystem_dfe407","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Checklist","sourcePath":"components/core/Checklist.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"27043582af5f","components/core/Button.jsx":"c69824e6dbd7","components/core/Card.jsx":"d1cecb737b85","components/core/Checklist.jsx":"863e229211ee","components/core/Eyebrow.jsx":"c6b6eb61822a","components/core/Stat.jsx":"1628d41dcd59"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.EBISDesignSystem_dfe407 = window.EBISDesignSystem_dfe407 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS Badge / pill label. EBIS marketing leans on ✓-prefixed feature pills. */
function Badge({
  tone = "teal",
  children,
  check = false,
  style,
  ...rest
}) {
  const tones = {
    teal: {
      background: "var(--ebis-teal-100)",
      color: "var(--ebis-teal-600)"
    },
    mint: {
      background: "var(--ebis-mint-100)",
      color: "#1F8268"
    },
    navy: {
      background: "var(--ebis-navy)",
      color: "#fff"
    },
    solid: {
      background: "var(--ebis-teal)",
      color: "#fff"
    },
    outline: {
      background: "transparent",
      color: "var(--ebis-navy)",
      boxShadow: "inset 0 0 0 1.5px var(--ebis-mist)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "0.8125rem",
      letterSpacing: "0.02em",
      padding: "5px 13px",
      borderRadius: "var(--radius-pill)",
      ...tones[tone],
      ...style
    }
  }, rest), check && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      fontWeight: 800
    }
  }, "\u2713"), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS Button — primary action uses brand teal; secondary is navy outline. */
function Button({
  variant = "primary",
  size = "md",
  children,
  disabled = false,
  iconLeft,
  iconRight,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: "0.8125rem"
    },
    md: {
      padding: "12px 22px",
      fontSize: "0.9375rem"
    },
    lg: {
      padding: "15px 30px",
      fontSize: "1.0625rem"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    fontFamily: "var(--font-display)",
    fontWeight: "var(--fw-bold)",
    letterSpacing: "0.01em",
    border: "2px solid transparent",
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "transform var(--dur-fast) var(--ease-standard), background var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)",
    whiteSpace: "nowrap",
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--accent-primary)",
      color: "#fff",
      boxShadow: "var(--shadow-sm)"
    },
    secondary: {
      background: "transparent",
      color: "var(--ebis-navy)",
      borderColor: "var(--ebis-navy)"
    },
    ghost: {
      background: "transparent",
      color: "var(--ebis-teal)"
    },
    light: {
      background: "#fff",
      color: "var(--ebis-navy)",
      boxShadow: "var(--shadow-sm)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseDown: e => !disabled && (e.currentTarget.style.transform = "translateY(1px)"),
    onMouseUp: e => e.currentTarget.style.transform = "",
    onMouseLeave: e => e.currentTarget.style.transform = ""
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS surface card. Soft rounding, low shadow, optional top accent bar. */
function Card({
  accent = false,
  dark = false,
  padding = "28px",
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      background: dark ? "var(--surface-dark)" : "var(--surface-card)",
      color: dark ? "var(--text-on-dark)" : "var(--text-body)",
      border: dark ? "none" : "var(--border-hairline)",
      borderRadius: "var(--radius-lg)",
      boxShadow: dark ? "var(--shadow-md)" : "var(--shadow-card)",
      padding,
      overflow: "hidden",
      ...style
    }
  }, rest), accent && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "5px",
      background: "var(--grad-teal)"
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Checklist.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS Checklist — ✓-prefixed bullet list, a core EBIS marketing pattern. */
function Checklist({
  items = [],
  onDark = false,
  columns = 1,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("ul", _extends({
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "grid",
      gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))`,
      gap: "14px 32px",
      ...style
    }
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "flex",
      gap: "12px",
      alignItems: "flex-start",
      fontFamily: "var(--font-body)",
      fontSize: "1.0625rem",
      lineHeight: 1.45,
      color: onDark ? "var(--text-on-dark)" : "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      flex: "none",
      width: "24px",
      height: "24px",
      marginTop: "1px",
      borderRadius: "var(--radius-pill)",
      background: onDark ? "var(--ebis-mint)" : "var(--ebis-teal-100)",
      color: onDark ? "var(--ebis-navy)" : "var(--ebis-teal-600)",
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      fontSize: "0.8rem"
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", null, it))));
}
Object.assign(__ds_scope, { Checklist });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Checklist.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS Eyebrow — wide-tracked uppercase label, often above a heading. */
function Eyebrow({
  children,
  onDark = false,
  withTick = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-eyebrow)",
      letterSpacing: "var(--tracking-eyebrow)",
      textTransform: "uppercase",
      color: onDark ? "var(--ebis-mint)" : "var(--text-accent)",
      ...style
    }
  }, rest), withTick && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      width: "22px",
      height: "3px",
      background: "currentColor",
      borderRadius: "2px"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EBIS Stat — large display figure with a label. Used for metrics / proof points. */
function Stat({
  value,
  label,
  onDark = false,
  accent = "teal",
  align = "left",
  style,
  ...rest
}) {
  const accentColor = accent === "mint" ? "var(--ebis-mint)" : "var(--ebis-teal)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: "3.25rem",
      lineHeight: 1,
      letterSpacing: "var(--tracking-tight)",
      color: onDark ? "#fff" : "var(--ebis-navy)"
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "8px",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      letterSpacing: "0.01em",
      color: onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: accentColor
    }
  }, "\u2014\xA0"), label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Checklist = __ds_scope.Checklist;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Stat = __ds_scope.Stat;

})();
